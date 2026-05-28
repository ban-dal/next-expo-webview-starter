import type { BridgeInput, BridgeKey, BridgeOutput } from "../schema";
import type { BridgeAdapter } from "./adapter";

export interface BridgeClient {
  can(key: BridgeKey): Promise<boolean>;
  call<TKey extends BridgeKey>(key: TKey, payload: BridgeInput<TKey>): Promise<BridgeOutput<TKey>>;
}

export function createBridgeClient(adapter: BridgeAdapter): BridgeClient {
  return {
    can(key) {
      return adapter.can(key);
    },
    call(key, payload) {
      return adapter.call(key, payload);
    },
  };
}
