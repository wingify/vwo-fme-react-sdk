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
import { Flag, IVWOContextModel } from './sdk';
/**
 * Several feature flags, keyed by feature key, plus whether the call has finished.
 */
export interface IFlags {
  flags: Record<string, Flag>;
  isReady: boolean;
}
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
export declare const useGetFlags: (flagNames?: string[] | null, context?: IVWOContextModel) => IFlags;
