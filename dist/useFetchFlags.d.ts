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
import { IVWOContextModel } from './sdk';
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
export declare const useFetchFlags: (flagNames?: string[] | null, context?: IVWOContextModel) => IFlags;
