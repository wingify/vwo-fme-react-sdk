
/**
 * Copyright 2025 Wingify Software Pvt. Ltd.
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
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('react'), require('wingify-fme-node-sdk'), require('@wingify/service-logger'), require('@wingify/util-data-type')) :
  typeof define === 'function' && define.amd ? define(['exports', 'react', 'wingify-fme-node-sdk', '@wingify/service-logger', '@wingify/util-data-type'], factory) :
  (global = global || self, factory(global['wingify-fme-react-sdk'] = {}, global.React, global.wingifyFmeNodeSdk, global.serviceLogger, global.utilDataType));
}(this, (function (exports, React, wingifyFmeNodeSdk, serviceLogger, utilDataType) { 'use strict';

  var React__default = 'default' in React ? React['default'] : React;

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
  function resolveExports(module, probeKey) {
    return module && module[probeKey] ? module : module.default;
  }
  const serviceLoggerExports = /*#__PURE__*/resolveExports(serviceLogger, 'LogManager');
  const utilDataTypeExports = /*#__PURE__*/resolveExports(utilDataType, 'isObject');
  const LogManager = serviceLoggerExports.LogManager;
  const isFunction = utilDataTypeExports.isFunction;
  const isObject = utilDataTypeExports.isObject;
  const isString = utilDataTypeExports.isString;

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
  let logger = null;
  let isLoggerConfigApplied = false;
  /**
   * Initializes the global logger instance.
   * This function should be called inside `VWOProvider` before logging is used anywhere in the application.
   *
   * A default logger created earlier by `getLogger` is replaced by the first logger config that is provided;
   * later configs are ignored.
   *
   * @param {object} config - The logger configuration object.
   * @param {object} config.logger - Optional logging configuration (e.g., log level, transports).
   * @returns {LogManager} The global logger instance.
   */
  function initLogger(config) {
    if (!isLoggerConfigApplied && config != null && config.logger) {
      // `isAlwaysNewInstance` is needed because LogManager is a singleton that otherwise returns the default logger.
      // The config is copied because LogManager writes its defaults into the object it receives.
      logger = new LogManager({
        ...config.logger,
        isAlwaysNewInstance: true
      });
      isLoggerConfigApplied = true;
    }
    return getLogger();
  }
  /**
   * Retrieves the global logger instance.
   * Ensures that `initLogger` has been called before attempting to use logging.
   *
   * @returns {LogManager} The global logger instance.
   */
  function getLogger() {
    if (!logger) {
      logger = new LogManager({
        level: 'error'
      });
    }
    return logger;
  }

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
  var LogMessageEnum;
  (function (LogMessageEnum) {
    // common messages
    LogMessageEnum["VWO_CLIENT_MISSING"] = "{brand} Client is missing in {hookName} hook. Ensure VWOProvider is correctly initialized.";
    LogMessageEnum["INVALID_CONTEXT"] = "Invalid user context in {hookName} hook. Ensure a valid userContext is provided.";
    LogMessageEnum["HOOK_ERROR"] = "Error in {hookName} hook: {error}";
    LogMessageEnum["INVALID_HOOK_USAGE"] = "{hookName} must be used within a VWOProvider !!";
    // VWO Provider Messages
    LogMessageEnum["VWO_PROVIDER_CLIENT_CONFIG_WARNING"] = "{brand}Provider Warning: Both `client` and `config` are provided. The `client` prop will take precedence, and the `config` props will be disregarded.";
    LogMessageEnum["VWO_PROVIDER_CONFIG_REQUIRED"] = "{brand}Provider Error: Either `client` or `config` must be provided.";
    LogMessageEnum["VWO_SDK_INITIALIZATION_FAILED"] = "{logPrefix} Initialization failed: {error}";
    // useTrackEvent Messages
    LogMessageEnum["VWO_TRACK_EVENT_NAME_REQUIRED"] = "Event name is required for useTrackEvent hook and it should be a string";
    LogMessageEnum["VWO_TRACK_EVENT_ERROR"] = "Error tracking event - {eventName}: {error}";
    // useSetAttribute Messages
    LogMessageEnum["VWO_SET_ATTRIBUTE_MAP_REQUIRED"] = "attributeMap (object having key-value pairs of user attributes) is required for useSetAttribute hook";
    LogMessageEnum["VWO_SET_ATTRIBUTE_ERROR"] = "Error setting attributes: {error}";
    LogMessageEnum["VWO_SET_ATTRIBUTE_SUCCESS"] = "User attributes set: {attributes}";
    // useGetFlag Messages
    LogMessageEnum["VWO_NOT_READY_IN_USE_GET_FLAG"] = "{brand} is not ready in useGetFlag hook";
    LogMessageEnum["VWO_GET_FLAG_FEATURE_KEY_REQUIRED"] = "Feature key is required for useGetFlag hook";
    LogMessageEnum["VWO_GET_FLAG_ERROR"] = "Error fetching feature flag - {featureKey}: {error}";
    // useGetFlags Messages
    LogMessageEnum["VWO_NOT_READY_IN_USE_GET_FLAGS"] = "{brand} is not ready in useGetFlags hook";
    LogMessageEnum["VWO_GET_FLAGS_INVALID_FLAG_NAMES"] = "flagNames in {hookName} must be an array of feature keys, or null to evaluate every flag";
    LogMessageEnum["VWO_GET_FLAGS_ERROR"] = "Error fetching feature flags in {hookName}: {error}";
    // useFetchFlags Messages
    LogMessageEnum["VWO_NOT_READY_IN_USE_FETCH_FLAGS"] = "{brand} is not ready in useFetchFlags hook";
    LogMessageEnum["VWO_FETCH_FLAGS_INVALID_FLAG_NAMES"] = "flagNames in {hookName} must be an array of feature keys, or null to evaluate every flag";
    LogMessageEnum["VWO_FETCH_FLAGS_ERROR"] = "Error fetching feature flags in {hookName}: {error}";
    // useGetFlagVariable Messages
    LogMessageEnum["VWO_GET_FLAG_VARIABLES_FLAG_REQUIRED"] = "Flag is required for useGetFlagVariables hook and should be an object";
    LogMessageEnum["VWO_GET_FLAG_VARIABLES_ERROR"] = "Error getting flag variables: {error}";
    LogMessageEnum["VWO_GET_FLAG_VARIABLE_REQUIRED"] = "Flag and variable key are required for useGetFlagVariable hook";
    LogMessageEnum["VWO_GET_FLAG_VARIABLE_ERROR"] = "Error getting flag variable: {error}";
  })(LogMessageEnum || (LogMessageEnum = {}));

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
  const _brand =  "wingify" ;
  const isWingify = _brand === 'wingify';
  const BRAND_DISPLAY_NAME =  'Wingify' ;
  const LOG_PREFIX =  'Wingify-React-SDK' ;
  const SDK_NAME =  'wingify-fme-react-sdk' ;
  const SDK_VERSION = '1.110.0';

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
  const nargs = /\{([0-9a-zA-Z_]+)\}/g;
  /**
   * Constructs a message by replacing placeholders in a template with corresponding values from a data object.
   *
   * @param {string} template - The message template containing placeholders in the format `{key}`.
   * @param {Record<string, any>} data - An object containing keys and values used to replace the placeholders in the template.
   * @returns {string} The constructed message with all placeholders replaced by their corresponding values from the data object.
   */
  function buildMessage(template = '', data = {}) {
    const payload = {
      brand: BRAND_DISPLAY_NAME,
      logPrefix: LOG_PREFIX,
      ...data
    };
    try {
      return template.replace(nargs, (match, key, index) => {
        // Check for escaped placeholders
        if (template[index - 1] === '{' && template[index + match.length] === '}') {
          return key;
        }
        // Retrieve the value from the data object
        const value = payload[key];
        // If the key does not exist or the value is null/undefined, return an empty string
        if (value === undefined || value === null) {
          return '';
        }
        // If the value is a function, evaluate it
        return isFunction(value) ? value() : value;
      });
    } catch (err) {
      return template; // Return the original template in case of an error
    }
  }
  /**
   * Logs a hook error message.
   * @param {LogManager} logger - The logger instance.
   * @param {Record<string, any>} data - The data object containing error details.
   * @param {string} template - The message template.
   */
  function logHookError(logger, data, template) {
    if (logger) {
      logger.error(buildMessage(template, data));
    } else {
      console.error(buildMessage(template, data));
    }
  }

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
  var HookEnum;
  (function (HookEnum) {
    HookEnum["VWO_CLIENT"] = "useVWOClient";
    HookEnum["VWO_CONTEXT"] = "useVWOContext";
    HookEnum["VWO_GET_FLAG"] = "useGetFlag";
    HookEnum["VWO_GET_FLAGS"] = "useGetFlags";
    HookEnum["VWO_FETCH_FLAGS"] = "useFetchFlags";
    HookEnum["VWO_GET_FLAG_VARIABLE"] = "useGetFlagVariable";
    HookEnum["VWO_GET_FLAG_VARIABLES"] = "useGetFlagVariables";
    HookEnum["VWO_TRACK_EVENT"] = "useTrackEvent";
    HookEnum["VWO_SET_ATTRIBUTE"] = "useSetAttribute";
  })(HookEnum || (HookEnum = {}));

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
  const VWOContext = /*#__PURE__*/React.createContext({
    vwoClient: null,
    userContext: null,
    setUserContext: undefined,
    isReady: false
  });
  const useVWOContext = () => {
    let logger;
    try {
      logger = getLogger();
      // Fetch the context
      const context = React.useContext(VWOContext);
      // If the context is not found, throw an error
      if (!context) {
        logger.error(buildMessage(LogMessageEnum.INVALID_HOOK_USAGE, {
          hookName: HookEnum.VWO_CONTEXT
        }));
        return null;
      }
      return context;
    } catch (error) {
      logHookError(logger, {
        error,
        hookName: HookEnum.VWO_CONTEXT
      }, LogMessageEnum.HOOK_ERROR);
      return null;
    }
  };

  var _React$startTransitio;
  // React < 18 has no startTransition; run the callback synchronously there.
  const startTransition = (_React$startTransitio = React__default.startTransition) != null ? _React$startTransitio : callback => callback();
  /**
   * VWOProvider component to provide VWO client and configuration context to child components.
   *
   * @param props - The props for the VWOProvider component.
   * @returns A React element that provides the VWO client and configuration context to child components.
   */
  function VWOProvider(props) {
    const {
      userContext,
      children,
      fallbackComponent
    } = props;
    const client = 'client' in props ? props.client : null;
    const config = 'config' in props ? props.config : null;
    const [vwoClient, setVwoClient] = React.useState(client || null);
    const [context, setContext] = React.useState(userContext || null);
    const [isReady, setIsReady] = React.useState(false);
    const memoizedConfig = React.useMemo(() => config || (client == null ? void 0 : client.options), []);
    let logger;
    // Runs during render, not in an effect: children's effects (where hooks log) run before this component's effects.
    try {
      logger = initLogger((client == null ? void 0 : client.options) || config);
    } catch (error) {
      // Reported by the effect below, which retries the same call.
    }
    // Initialize the VWO SDK instance only once when the component mounts or if config is updated
    React.useEffect(() => {
      try {
        logger = initLogger((client == null ? void 0 : client.options) || config);
        if (config && vwoClient) {
          logger.warn(LogMessageEnum.VWO_PROVIDER_CLIENT_CONFIG_WARNING);
        }
        if (vwoClient) {
          startTransition(() => setIsReady(true));
          return;
        } else if (!config) {
          logger.error(LogMessageEnum.VWO_PROVIDER_CONFIG_REQUIRED);
          return;
        }
        const initializeVWO = async () => {
          if (!vwoClient && config) {
            // Initialize the VWO SDK instance if vwoClient is not already initialized
            const instance = await wingifyFmeNodeSdk.init(isObject(config) ? {
              // add sdkMeta to the config if its an object
              ...config,
              sdkMeta: {
                ...config.sdkMeta,
                ...(isWingify ? {
                  _wingify_sdkName: SDK_NAME,
                  _wingify_sdkVersion: SDK_VERSION
                } : {
                  _vwo_sdkName: SDK_NAME,
                  _vwo_sdkVersion: SDK_VERSION
                })
              }
            } : config);
            startTransition(() => {
              setVwoClient(instance);
              setIsReady(true);
            });
          }
        };
        // Initialized only once
        if (!vwoClient && config) {
          initializeVWO();
        }
      } catch (error) {
        logHookError(logger, error, LogMessageEnum.VWO_SDK_INITIALIZATION_FAILED);
      }
    }, [memoizedConfig]); // Re-run only when config changes
    return /*#__PURE__*/React__default.createElement(VWOContext.Provider, {
      value: {
        vwoClient,
        userContext: context,
        setUserContext: setContext,
        isReady
      }
    }, fallbackComponent && !isReady ? fallbackComponent : children);
  }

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
  const defaultVwoClientResult = {
    vwoClient: null,
    isReady: false
  };
  /**
   * Returns the VWO SDK client instance
   * @returns VWO SDK client instance
   */
  const useVWOClient = () => {
    let logger;
    try {
      logger = getLogger();
      const context = useVWOContext();
      if (!context) {
        logger.error(buildMessage(LogMessageEnum.INVALID_HOOK_USAGE, {
          hookName: HookEnum.VWO_CLIENT
        }));
        return defaultVwoClientResult;
      }
      if (!context.isReady) {
        return defaultVwoClientResult;
      }
      return {
        vwoClient: context.vwoClient,
        isReady: true
      };
    } catch (error) {
      logHookError(logger, {
        error,
        hookName: HookEnum.VWO_CLIENT
      }, LogMessageEnum.HOOK_ERROR);
      return defaultVwoClientResult;
    }
  };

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
  const createDefaultFlag = () => ({
    isEnabled: () => false,
    getVariables: () => [],
    getVariable: (key, defaultValue) => defaultValue
  });
  /**
   * Custom hook to retrieve a feature flag using VWO client.
   *
   * @param {string} featureKey - The key of the feature flag to retrieve.
   * @param {Object} [context] - Optional user context to use for fetching the flag.
   * @returns {FlagResult} An object containing the flag and a readiness status.
   */
  const useGetFlag = (featureKey, context) => {
    const defaultFlagResult = {
      flag: createDefaultFlag(),
      isReady: false
    };
    const {
      vwoClient,
      userContext,
      setUserContext,
      isReady
    } = useVWOContext();
    const [flag, setFlag] = React.useState(defaultFlagResult.flag);
    const [isLoading, setIsLoading] = React.useState(true);
    const logger = getLogger();
    const stableUserContext = React.useMemo(() => {
      return context || userContext || {};
    }, [JSON.stringify(context || userContext || {})]);
    const getFlag = React.useCallback(async () => {
      try {
        if (!isReady) {
          logger.error(LogMessageEnum.VWO_NOT_READY_IN_USE_GET_FLAG);
          return;
        }
        const result = await vwoClient.getFlag(featureKey, stableUserContext);
        setFlag(result);
        setUserContext(stableUserContext);
      } catch (error) {
        logHookError(logger, {
          error,
          featureKey
        }, LogMessageEnum.VWO_GET_FLAG_ERROR);
      } finally {
        setIsLoading(false);
      }
    }, [featureKey, stableUserContext, isReady]);
    React.useEffect(() => {
      try {
        if (!featureKey) {
          logger.error(LogMessageEnum.VWO_GET_FLAG_FEATURE_KEY_REQUIRED);
          return;
        }
        if (!isObject(stableUserContext) || !stableUserContext.id) {
          logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, {
            hookName: HookEnum.VWO_GET_FLAG
          }));
          return;
        }
        // Check if all required dependencies are available
        // stableUserContext && stableUserContext.id - check is added to handle the case where VWOProvider is not initialized
        if (isReady && vwoClient && stableUserContext) {
          getFlag();
        }
      } catch (error) {
        logHookError(logger, {
          error,
          featureKey
        }, LogMessageEnum.VWO_GET_FLAG_ERROR);
      }
    }, [featureKey, JSON.stringify(stableUserContext), isReady]);
    return {
      flag,
      isReady: !isLoading && !!flag
    };
  };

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
  /**
   * Evaluates several feature flags and sends impressions immediately.
   *
   * Same shape as useGetFlag, but it calls vwoClient.getFlags instead of getFlag.
   * Pass the feature keys you need. Pass null, omit the list, or pass an empty list
   * to evaluate every flag in settings. Impressions are sent during this call.
   * The hook does not take a tracking flag. The client default sends impressions.
   *
   * @param {string[] | null} [flagNames] - Feature keys to evaluate. Null or empty evaluates every flag.
   * @param {IVWOContextModel} [context] - User context. Uses the provider context when omitted.
   * @returns {IFlags} Flags keyed by feature key, and whether the call has finished.
   */
  const useGetFlags = (flagNames, context) => {
    const {
      vwoClient,
      userContext,
      setUserContext,
      isReady
    } = useVWOContext();
    const [flags, setFlags] = React.useState({});
    const [isLoading, setIsLoading] = React.useState(true);
    const logger = getLogger();
    // store the flag names in a stable variable to avoid unnecessary re renders.
    const stableFlagNames = React.useMemo(() => {
      // return flag names if they are provided, otherwise return null
      return flagNames != null ? flagNames : null;
    }, [JSON.stringify(flagNames != null ? flagNames : null)]);
    // similarly store the user context in stable variable to avoid unnecessary re renders.
    const stableUserContext = React.useMemo(() => {
      return context || userContext || {};
    }, [JSON.stringify(context || userContext || {})]);
    const getFlags = React.useCallback(async () => {
      try {
        // check if the client is ready
        if (!isReady) {
          logger.error(LogMessageEnum.VWO_NOT_READY_IN_USE_GET_FLAGS);
          return;
        }
        // Two arguments only. The client sends impressions. Callers cannot drop them.
        const flagsByFeatureKey = await vwoClient.getFlags(stableFlagNames, stableUserContext);
        setFlags(flagsByFeatureKey);
        setUserContext(stableUserContext);
      } catch (error) {
        logHookError(logger, {
          error,
          hookName: HookEnum.VWO_GET_FLAGS
        }, LogMessageEnum.VWO_GET_FLAGS_ERROR);
      } finally {
        setIsLoading(false);
      }
    }, [stableFlagNames, stableUserContext, isReady]);
    React.useEffect(() => {
      try {
        // A string or object is not a flag list. An empty array is valid and means every flag.
        if (stableFlagNames !== null && !Array.isArray(stableFlagNames)) {
          logger.error(buildMessage(LogMessageEnum.VWO_GET_FLAGS_INVALID_FLAG_NAMES, {
            hookName: HookEnum.VWO_GET_FLAGS
          }));
          return;
        }
        if (!isObject(stableUserContext) || !stableUserContext.id) {
          logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, {
            hookName: HookEnum.VWO_GET_FLAGS
          }));
          return;
        }
        if (isReady && vwoClient && stableUserContext) {
          getFlags();
        }
      } catch (error) {
        logHookError(logger, {
          error,
          hookName: HookEnum.VWO_GET_FLAGS
        }, LogMessageEnum.VWO_GET_FLAGS_ERROR);
      }
    }, [JSON.stringify(stableFlagNames), JSON.stringify(stableUserContext), isReady]);
    return {
      flags,
      isReady: !isLoading
    };
  };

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
  const useFetchFlags = (flagNames, context) => {
    const {
      vwoClient,
      userContext,
      setUserContext,
      isReady
    } = useVWOContext();
    const [flags, setFlags] = React.useState({});
    const [isLoading, setIsLoading] = React.useState(true);
    const logger = getLogger();
    // store the flag names in a stable memoized value
    const stableFlagNames = React.useMemo(() => {
      return flagNames != null ? flagNames : null;
    }, [JSON.stringify(flagNames != null ? flagNames : null)]);
    // store the user context in a stable memoized value
    const stableUserContext = React.useMemo(() => {
      return context || userContext || {};
    }, [JSON.stringify(context || userContext || {})]);
    // fetch flags function
    const fetchFlags = React.useCallback(async () => {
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
        logHookError(logger, {
          error,
          hookName: HookEnum.VWO_FETCH_FLAGS
        }, LogMessageEnum.VWO_FETCH_FLAGS_ERROR);
      } finally {
        setIsLoading(false);
      }
    }, [stableFlagNames, stableUserContext, isReady]);
    React.useEffect(() => {
      try {
        // A string or object is not a flag list. An empty array is valid and means every flag.
        if (stableFlagNames !== null && !Array.isArray(stableFlagNames)) {
          logger.error(buildMessage(LogMessageEnum.VWO_FETCH_FLAGS_INVALID_FLAG_NAMES, {
            hookName: HookEnum.VWO_FETCH_FLAGS
          }));
          return;
        }
        // check if the user context is valid
        if (!isObject(stableUserContext) || !stableUserContext.id) {
          logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, {
            hookName: HookEnum.VWO_FETCH_FLAGS
          }));
          return;
        }
        // call fetchFlags function if the vwoClient is ready and the user context is valid
        if (isReady && vwoClient && stableUserContext) {
          fetchFlags();
        }
      } catch (error) {
        logHookError(logger, {
          error,
          hookName: HookEnum.VWO_FETCH_FLAGS
        }, LogMessageEnum.VWO_FETCH_FLAGS_ERROR);
      }
    }, [JSON.stringify(stableFlagNames), JSON.stringify(stableUserContext), isReady]);
    return {
      flags,
      isReady: !isLoading
    };
  };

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
  /**
   * Hook to get all variables from a flag
   * @param flag - The flag to get the variables from
   * @returns The variables from the flag
   */
  const useGetFlagVariables = flag => {
    let logger;
    try {
      logger = getLogger();
      if (!flag || !isObject(flag)) {
        logger.error(LogMessageEnum.VWO_GET_FLAG_VARIABLES_FLAG_REQUIRED);
        return [];
      }
      return flag.getVariables();
    } catch (error) {
      logHookError(logger, {
        error
      }, LogMessageEnum.VWO_GET_FLAG_VARIABLES_ERROR);
      return [];
    }
  };
  /**
   * Hook to get a flag variable
   * @param flag - The flag to get the variable from
   * @param variableKey - The key of the variable to get
   * @param defaultValue - The default value to return if the variable is not found
   * @returns The value of the variable
   */
  const useGetFlagVariable = (flag, variableKey, defaultValue) => {
    let logger;
    try {
      logger = getLogger();
      if (!flag || !isObject(flag)) {
        return defaultValue;
      }
      if (!variableKey) {
        logger.error(LogMessageEnum.VWO_GET_FLAG_VARIABLE_REQUIRED);
        return defaultValue;
      }
      return flag.getVariable(variableKey, defaultValue);
    } catch (error) {
      logHookError(logger, {
        error
      }, LogMessageEnum.VWO_GET_FLAG_VARIABLE_ERROR);
      return defaultValue;
    }
  };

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
  /**
   * Hook to provide the trackEvent function for tracking events.
   * @returns {ITrackEvent} Object containing trackEvent function and isReady boolean
   */
  const useTrackEvent = () => {
    let logger;
    let vwoClient;
    let userContext;
    let isReady;
    try {
      logger = getLogger();
      // Fetch the vwoClient and userContext from the context
      ({
        vwoClient,
        userContext,
        isReady
      } = useVWOContext());
    } catch (error) {
      logHookError(logger, {
        error
      }, LogMessageEnum.VWO_TRACK_EVENT_ERROR);
      return {
        trackEvent: () => Promise.resolve({}),
        isReady: false
      };
    }
    /**
     * trackEvent function to be returned by the hook
     * @param eventName - The name of the event to track
     * @param eventProperties - The properties of the event (optional)
     */
    const trackEvent = async (eventName, eventProperties = {}) => {
      try {
        if (!isReady) {
          logger.error(buildMessage(LogMessageEnum.VWO_CLIENT_MISSING, {
            hookName: HookEnum.VWO_TRACK_EVENT
          }));
          return Promise.resolve({});
        }
        if (!eventName || !isString(eventName)) {
          logger.error(LogMessageEnum.VWO_TRACK_EVENT_NAME_REQUIRED);
          return Promise.resolve({});
        }
        // Ensure userContext is valid
        if (!userContext || !isObject(userContext) || !userContext.id) {
          logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, {
            hookName: HookEnum.VWO_TRACK_EVENT
          }));
          return Promise.resolve({});
        }
        return await vwoClient.trackEvent(eventName, userContext, eventProperties);
      } catch (error) {
        logHookError(logger, {
          error: error instanceof Error ? error.message : error,
          eventName
        }, LogMessageEnum.VWO_TRACK_EVENT_ERROR);
        return Promise.resolve({});
      }
    };
    return {
      trackEvent,
      isReady
    };
  };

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
  /**
   * Hook to return a function for setting user attributes.
   * @returns {ISetAttribute} Object containing setAttribute function and isReady boolean
   */
  const useSetAttribute = () => {
    let logger;
    let vwoClient;
    let userContext;
    let isReady;
    try {
      logger = getLogger();
      // Fetch the vwoClient and userContext from the context
      ({
        vwoClient,
        userContext,
        isReady
      } = useVWOContext());
    } catch (error) {
      logHookError(logger, {
        error
      }, LogMessageEnum.VWO_SET_ATTRIBUTE_ERROR);
      return {
        setAttribute: () => {},
        isReady: false
      };
    }
    /**
     * Function to set user attributes dynamically
     * @param attributeMap - The map of attributes to set
     */
    const setAttribute = attributeMap => {
      try {
        // Return a no-op function if vwoClient or userContext is not available
        if (!isReady) {
          logger.error(buildMessage(LogMessageEnum.VWO_CLIENT_MISSING, {
            hookName: HookEnum.VWO_SET_ATTRIBUTE
          }));
          return;
        }
        if (!userContext || !isObject(userContext) || !userContext.id) {
          logger.error(buildMessage(LogMessageEnum.INVALID_CONTEXT, {
            hookName: HookEnum.VWO_SET_ATTRIBUTE
          }));
          return;
        }
        if (!attributeMap || !isObject(attributeMap) || Object.keys(attributeMap).length === 0) {
          logger.error(LogMessageEnum.VWO_SET_ATTRIBUTE_MAP_REQUIRED);
          return;
        }
        vwoClient.setAttribute(attributeMap, userContext); // Set the attributes
        logger.info(buildMessage(LogMessageEnum.VWO_SET_ATTRIBUTE_SUCCESS, {
          attributes: JSON.stringify(attributeMap)
        }));
      } catch (error) {
        logHookError(logger, {
          error
        }, LogMessageEnum.VWO_SET_ATTRIBUTE_ERROR);
      }
    };
    return {
      setAttribute,
      isReady
    };
  };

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
  function WingifyProvider(props) {
    return /*#__PURE__*/React__default.createElement(VWOProvider, props);
  }

  Object.defineProperty(exports, 'Flag', {
    enumerable: true,
    get: function () {
      return wingifyFmeNodeSdk.Flag;
    }
  });
  Object.defineProperty(exports, 'LogLevelEnum', {
    enumerable: true,
    get: function () {
      return wingifyFmeNodeSdk.LogLevelEnum;
    }
  });
  Object.defineProperty(exports, 'StorageConnector', {
    enumerable: true,
    get: function () {
      return wingifyFmeNodeSdk.StorageConnector;
    }
  });
  Object.defineProperty(exports, 'getUUID', {
    enumerable: true,
    get: function () {
      return wingifyFmeNodeSdk.getUUID;
    }
  });
  Object.defineProperty(exports, 'init', {
    enumerable: true,
    get: function () {
      return wingifyFmeNodeSdk.init;
    }
  });
  exports.WingifyProvider = WingifyProvider;
  exports.useFetchFlags = useFetchFlags;
  exports.useGetFlag = useGetFlag;
  exports.useGetFlagVariable = useGetFlagVariable;
  exports.useGetFlagVariables = useGetFlagVariables;
  exports.useGetFlags = useGetFlags;
  exports.useSetAttribute = useSetAttribute;
  exports.useTrackEvent = useTrackEvent;
  exports.useWingifyClient = useVWOClient;
  exports.useWingifyContext = useVWOContext;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
//# sourceMappingURL=wingify-fme-react-sdk.umd.development.js.map
