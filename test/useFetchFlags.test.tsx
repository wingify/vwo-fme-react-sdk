/**
 * Copyright 2025-2026 Wingify Software Pvt. Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import React from 'react';
import { waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react-hooks';
import { useFetchFlags } from '../lib/useFetchFlags';
import { getLogger } from '../lib/services/LoggerService';
import { VWOProvider } from '../lib/VWOProvider';
import { IVWOClient, IVWOContextModel, Flag } from 'vwo-fme-node-sdk';
import { buildMessage } from '../lib/utils/LogMessageUtil';
import { LogMessageEnum } from '../lib/enum/LogMessageEnum';
import { HookEnum } from '../lib/enum/HookEnum';

jest.mock('../lib/services/LoggerService');

const mockLogger = {
  error: jest.fn(),
  info: jest.fn(),
};

// Client stand-in. This hook should call fetchFlags, not getFlags.
const mockVwoClient: Partial<IVWOClient> = {
  getFlags: jest.fn(),
  fetchFlags: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
  (getLogger as jest.Mock).mockReturnValue(mockLogger);
});

describe('useFetchFlags hook', () => {
  const mockContext: IVWOContextModel = { id: 'user-1234' };

  const checkoutFlag = {
    isEnabled: jest.fn().mockReturnValue(true),
    exposeResult: jest.fn().mockResolvedValue(true),
  } as unknown as Flag;

  // Wraps the hook in a provider so it can read the client and the user.
  const wrapperWith =
    (userContext: IVWOContextModel | null) =>
    ({ children }: { children: React.ReactNode }) => (
      <VWOProvider client={mockVwoClient as IVWOClient} userContext={userContext as IVWOContextModel}>
        {children}
      </VWOProvider>
    );

  // fetchFlags returns the decision now and holds the impression for a later exposeResult call.
  it('loads flags with fetchFlags and leaves exposeResult to the caller', async () => {
    (mockVwoClient.fetchFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    const { result } = renderHook(() => useFetchFlags(['checkout']), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(mockVwoClient.fetchFlags).toHaveBeenCalledWith(['checkout'], mockContext);
      expect(result.current.flags.checkout.isEnabled()).toBe(true);
      expect(result.current.isReady).toBe(true);
    });

    // Impressions stay on the flag until the screen calls exposeResult.
    expect(checkoutFlag.exposeResult).not.toHaveBeenCalled();
    expect(mockVwoClient.getFlags).not.toHaveBeenCalled();
  });

  // null means every flag in settings, same as omitting the list on getFlags.
  it('passes null when the list is omitted, so every flag is evaluated', async () => {
    (mockVwoClient.fetchFlags as jest.Mock).mockResolvedValueOnce({});

    renderHook(() => useFetchFlags(null), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(mockVwoClient.fetchFlags).toHaveBeenCalledWith(null, mockContext);
    });
  });

  // Consent lives on the user context and must reach fetchFlags unchanged.
  it('passes hasConsented on the user context', async () => {
    const deniedContext: IVWOContextModel = { id: 'user-1234', hasConsented: false };
    (mockVwoClient.fetchFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useFetchFlags(['checkout']), { wrapper: wrapperWith(deniedContext) });

    await waitFor(() => {
      expect(mockVwoClient.fetchFlags).toHaveBeenCalledWith(['checkout'], deniedContext);
    });
  });

  // Custom attributes live on the user context and must reach fetchFlags unchanged.
  it('passes customAttributes on the user context', async () => {
    const contextWithAttributes: IVWOContextModel = { id: 'user-1234', customAttributes: { plan: 'gold' } };
    (mockVwoClient.fetchFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useFetchFlags(['checkout']), { wrapper: wrapperWith(contextWithAttributes) });

    await waitFor(() => {
      expect(mockVwoClient.fetchFlags).toHaveBeenCalledWith(['checkout'], contextWithAttributes);
    });
  });

  // A string is not a flag list, so the hook logs and does not call the client.
  it('logs and skips the call when flagNames is not a list', async () => {
    const { result } = renderHook(() => useFetchFlags('checkout' as unknown as string[]), {
      wrapper: wrapperWith(mockContext),
    });

    await waitFor(() => {
      expect(mockLogger.error).toHaveBeenCalledWith(
        buildMessage(LogMessageEnum.VWO_FETCH_FLAGS_INVALID_FLAG_NAMES, { hookName: HookEnum.VWO_FETCH_FLAGS }),
      );
    });

    expect(mockVwoClient.fetchFlags).not.toHaveBeenCalled();
    expect(result.current.isReady).toBe(false);
  });

  // fetchFlags needs a user id. With no context the hook stays not ready and skips the call.
  it('logs and returns no flags when the user context is invalid', async () => {
    const { result } = renderHook(() => useFetchFlags(['checkout']), { wrapper: wrapperWith(null) });

    await waitFor(() => {
      expect(mockLogger.error).toHaveBeenCalledWith(
        buildMessage(LogMessageEnum.INVALID_CONTEXT, { hookName: HookEnum.VWO_FETCH_FLAGS }),
      );
    });

    expect(mockVwoClient.fetchFlags).not.toHaveBeenCalled();
    expect(result.current.isReady).toBe(false);
  });
});
