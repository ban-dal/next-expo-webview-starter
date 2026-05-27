"use client";

import { useState } from "react";
import { Button } from "@starter/ui";
import { bridge } from "@/lib/bridge";
import { reportError } from "@/lib/error-reporting";

export function NativeActions() {
  const [result, setResult] = useState("No native call yet.");

  async function runCamera() {
    try {
      const canUseCamera = await bridge.can("camera.open");
      if (!canUseCamera) {
        setResult("Camera is unavailable here. Browser mock can be enabled in bridge.ts.");
        return;
      }

      const image = await bridge.call("camera.open", { quality: 0.8 });
      setResult(`Image: ${image.uri}`);
    } catch (error) {
      reportError(error);
      setResult(error instanceof Error ? error.message : "Unknown bridge error");
    }
  }

  async function runBleScan() {
    try {
      const scan = await bridge.call("ble.scan", { timeoutMs: 1500 });
      setResult(
        `BLE devices: ${scan.devices.map((device) => device.name ?? device.id).join(", ") || "none"}`,
      );
    } catch (error) {
      reportError(error);
      setResult(error instanceof Error ? error.message : "Unknown bridge error");
    }
  }

  return (
    <div className="detail-stack">
      <div className="actions">
        <Button onClick={() => void runCamera()}>Camera</Button>
        <Button onClick={() => void runBleScan()} tone="secondary">
          BLE scan
        </Button>
      </div>
      <p className="metric-copy">{result}</p>
    </div>
  );
}
