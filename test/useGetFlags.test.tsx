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
import { useGetFlags } from '../lib/useGetFlags';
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

// Client stand-in. Only getFlags should be called by this hook.
const mockVwoClient: Partial<IVWOClient> = {
  getFlags: jest.fn(),
  fetchFlags: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
  (getLogger as jest.Mock).mockReturnValue(mockLogger);
});

describe('useGetFlags hook', () => {
  const mockContext: IVWOContextModel = { id: 'user-1234' };

  const checkoutFlag = {
    isEnabled: jest.fn().mockReturnValue(true),
    exposeResult: jest.fn(),
  } as unknown as Flag;

  const pricingFlag = {
    isEnabled: jest.fn().mockReturnValue(false),
    exposeResult: jest.fn(),
  } as unknown as Flag;

  // Wraps the hook in a provider so it can read the client and the user.
  const wrapperWith =
    (userContext: IVWOContextModel | null) =>
    ({ children }: { children: React.ReactNode }) => (
      <VWOProvider client={mockVwoClient as IVWOClient} userContext={userContext as IVWOContextModel}>
        {children}
      </VWOProvider>
    );

  // A normal call should ask the client for those keys and return each flag by name.
  it('evaluates the requested flags and returns them by feature key', async () => {
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({
      checkout: checkoutFlag,
      pricing: pricingFlag,
    });

    const { result } = renderHook(() => useGetFlags(['checkout', 'pricing']), {
      wrapper: wrapperWith(mockContext),
    });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith(['checkout', 'pricing'], mockContext);
      expect(result.current.flags.checkout.isEnabled()).toBe(true);
      expect(result.current.flags.pricing.isEnabled()).toBe(false);
      expect(result.current.isReady).toBe(true);
    });

    // getFlags sends impressions itself. The hook must not expose them again.
    expect(checkoutFlag.exposeResult).not.toHaveBeenCalled();
    expect(mockVwoClient.fetchFlags).not.toHaveBeenCalled();
  });

  // No list means every flag in settings. The hook passes null through to the client.
  it('passes null when no flag list is given, so the client evaluates every flag', async () => {
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useGetFlags(), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith(null, mockContext);
    });
  });

  // An empty list is valid and also means every flag. It must not be treated as a missing argument.
  it('passes an empty list through, which also means every flag', async () => {
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({});

    renderHook(() => useGetFlags([]), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith([], mockContext);
    });
  });

  // Consent lives on the user context and must reach getFlags unchanged.
  it('passes hasConsented on the user context', async () => {
    const deniedContext: IVWOContextModel = { id: 'user-1234', hasConsented: false };
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useGetFlags(['checkout']), { wrapper: wrapperWith(deniedContext) });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith(['checkout'], deniedContext);
    });
  });

  // Custom attributes live on the user context and must reach getFlags unchanged.
  it('passes customAttributes on the user context', async () => {
    const contextWithAttributes: IVWOContextModel = { id: 'user-1234', customAttributes: { plan: 'gold' } };
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useGetFlags(['checkout']), { wrapper: wrapperWith(contextWithAttributes) });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith(['checkout'], contextWithAttributes);
    });
  });

  // A context passed to the hook overrides the one given to the provider.
  it('uses the hook context when it is passed, instead of the provider context', async () => {
    const hookContext: IVWOContextModel = { id: 'user-from-hook' };
    (mockVwoClient.getFlags as jest.Mock).mockResolvedValueOnce({ checkout: checkoutFlag });

    renderHook(() => useGetFlags(['checkout'], hookContext), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(mockVwoClient.getFlags).toHaveBeenCalledWith(['checkout'], hookContext);
    });
  });

  // A string is not a flag list, so the hook logs and does not call the client.
  it('logs and skips the call when flagNames is not a list', async () => {
    const { result } = renderHook(() => useGetFlags('checkout' as unknown as string[]), {
      wrapper: wrapperWith(mockContext),
    });

    await waitFor(() => {
      expect(mockLogger.error).toHaveBeenCalledWith(
        buildMessage(LogMessageEnum.VWO_GET_FLAGS_INVALID_FLAG_NAMES, { hookName: HookEnum.VWO_GET_FLAGS }),
      );
    });

    expect(mockVwoClient.getFlags).not.toHaveBeenCalled();
    expect(result.current.isReady).toBe(false);
    expect(result.current.flags).toEqual({});
  });

  // getFlags needs a user id. With no context the hook stays not ready and skips the call.
  it('logs and returns no flags when the user context is invalid', async () => {
    const { result } = renderHook(() => useGetFlags(['checkout']), { wrapper: wrapperWith(null) });

    await waitFor(() => {
      expect(mockLogger.error).toHaveBeenCalledWith(
        buildMessage(LogMessageEnum.INVALID_CONTEXT, { hookName: HookEnum.VWO_GET_FLAGS }),
      );
    });

    expect(mockVwoClient.getFlags).not.toHaveBeenCalled();
    expect(result.current.isReady).toBe(false);
  });

  // A failed client call is logged. Loading still finishes, with an empty flag map.
  it('logs when getFlags throws and still finishes loading', async () => {
    (mockVwoClient.getFlags as jest.Mock).mockRejectedValueOnce(new Error('network down'));

    const { result } = renderHook(() => useGetFlags(['checkout']), { wrapper: wrapperWith(mockContext) });

    await waitFor(() => {
      expect(result.current.isReady).toBe(true);
      expect(mockLogger.error).toHaveBeenCalledWith(
        buildMessage(LogMessageEnum.VWO_GET_FLAGS_ERROR, {
          hookName: HookEnum.VWO_GET_FLAGS,
          error: new Error('network down'),
        }),
      );
    });

    expect(result.current.flags).toEqual({});
  });
});
