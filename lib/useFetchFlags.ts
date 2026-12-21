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

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useVWOContext } from './VWOContext';
import { getLogger } from './services/LoggerService';
import { isObject } from './utils/WingifyPackages';
import { Flag, IVWOContextModel } from './sdk';
import { LogMessageEnum } from './enum/LogMessageEnum';
import { buildMessage, logHookError } from './utils/LogMessageUtil';
import { HookEnum } from './enum/HookEnum';
import { IFlags } from './useGetFlags';

export type { IFlags } from './useGetFlags';

/**
 * Evaluates several feature flags without sending impressions.
 *
 * Same shape as useGetFlag, but it calls vwoClient.fetchFlags.
 * The decision comes back now. Call flag.exposeResult() later, when the variation is shown.
 * This hook does not call exposeResult. Pass null, omit the list, or pass an empty list
 * to evaluate every flag in settings.
 *
 * @param {string[] | null} [flagNames] - Feature keys to evaluate. Null or empty evaluates every flag.
 * @param {IVWOContextModel} [context] - User context. Uses the provider context when omitted.
 * @returns {IFlags} Flags keyed by feature key, and whether the call has finished.
 */
export const useFetchFlags = (flagNames?: string[] | null, context?: IVWOContextModel): IFlags => {
  const { vwoClient, userContext, setUserContext, isReady } = useVWOContext();
  const [flags, setFlags] = useState<Record<string, Flag>>({});
  const [isLoading, setIsLoading] = useState(true);

  const logger = getLogger();

  // store the flag names in a stable memoized value
  const stableFlagNames = useMemo(() => {
    return flagNames ?? null;
  }, [JSON.stringify(flagNames ?? null)]);

  // store the user context in a stable memoized value
  const stableUserContext = useMemo(() => {
    return (context || userContext || {}) as IVWOContextModel;
  }, [JSON.stringify(context || userContext || {})]);

  // fetch flags function
  const fetchFlags = useCallback(async () => {
    try {
      if (!isReady) {
        logger.error(LogMessageEnum.VWO_NOT_READY_IN_USE_FETCH_FLAGS);
        return;
      }
      // call fetchFlags method
      const flagsByFeatureKey = await vwoClient.fetchFlags(stableFlagNames, stableUserContext);
      setFlags(flagsByFeatureKey);
      setUserContext(stableUserContext);
    } catch (error) {
      logHookError(logger, { error, hookName: HookEnum.VWO_FETCH_FLAGS }, LogMessageEnum.VWO_FETCH_FLAGS_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, [stableFlagNames, stableUserContext, isReady]);

  useEffect(() => {
    try {
      // A string or object is not a flag list. An empty array is valid and means every flag.
      if (stableFlagNames !== null && !Array.isArray(stableFlagNames)) {
        logger.error(
          buildMessage(LogMessageEnum.VWO_FETCH_FLAGS_INVALID_FLAG_NAMES, { hookName: HookEnum.VWO_FETCH_FLAGS }),
        );
        return;
      }
      // check if the user context is valid
      if (!isObject(stableUserContext) || !stableUserContext.id) {
        logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, { hookName: HookEnum.VWO_FETCH_FLAGS }));
        return;
      }
      // call fetchFlags function if the vwoClient is ready and the user context is valid
      if (isReady && vwoClient && stableUserContext) {
        fetchFlags();
      }
    } catch (error) {
      logHookError(logger, { error, hookName: HookEnum.VWO_FETCH_FLAGS }, LogMessageEnum.VWO_FETCH_FLAGS_ERROR);
    }
  }, [JSON.stringify(stableFlagNames), JSON.stringify(stableUserContext), isReady]);

  return {
    flags,
    isReady: !isLoading,
  };
};
