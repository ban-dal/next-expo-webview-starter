import { createBridgeServer } from "@starter/webview-bridge/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { normalizePath } from "@starter/webview-bridge/navigation/native";
import type { RootStackParamList } from "../../App";

export function createNativeBridgeServer(
  navigation: NativeStackNavigationProp<RootStackParamList>,
) {
  return createBridgeServer({
    "system.ping": ({ sentAt }) => ({
      pong: true,
      receivedAt: Date.now() || sentAt,
    }),
    "camera.open": async () => ({
      uri: "native://camera/mock-image.jpg",
      width: 1200,
      height: 800,
    }),
    "ocr.scanText": async ({ imageUri }) => ({
      text: `Mock OCR result for ${imageUri}`,
      confidence: 0.92,
    }),
    "push.getToken": async () => ({
      token: "ExponentPushToken[starter-mock]",
      provider: "expo",
    }),
    "ble.scan": async () => ({
      devices: [
        { id: "ble-001", name: "Starter Reader", rssi: -52 },
        { id: "ble-002", name: "Checkout Beacon", rssi: -68 },
      ],
    }),
    "payment.start": async ({ orderId }) => ({
      status: "started",
      checkoutUrl: `https://payments.example.test/native/${orderId}`,
    }),
    "webview.open": ({ title, url, webview }) => {
      if (webview === "reuse") {
        navigation.navigate("RootWebView", {
          path: normalizePath(url).replace(/^\//, ""),
        });
        return { opened: true };
      }

      navigation.push("StackWebView", {
        url,
        title: title ?? "WebView",
      });

      return { opened: true };
    },
  });
}
