import type { BridgeHandlers } from "../../core/server";

export type CameraOpenHandler = NonNullable<BridgeHandlers["camera.open"]>;

export function createCameraHandler(
  handler: CameraOpenHandler,
): Pick<BridgeHandlers, "camera.open"> {
  return {
    "camera.open": handler,
  };
}
