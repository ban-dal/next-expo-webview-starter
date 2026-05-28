import type { BridgeClient } from "../../core/client";
import { createBridgeClient } from "../../core/client";
import { createEnvironmentBridgeAdapter } from "../../core/adapter";
import type { BridgeInput, BridgeOutput } from "../../schema";

export interface CameraClient {
  open(input?: BridgeInput<"camera.open">): Promise<BridgeOutput<"camera.open">>;
}

export function createCameraClient(bridge: BridgeClient): CameraClient {
  return {
    open(input = {}) {
      return bridge.call("camera.open", input);
    },
  };
}

export const camera = createCameraClient(createBridgeClient(createEnvironmentBridgeAdapter({})));
