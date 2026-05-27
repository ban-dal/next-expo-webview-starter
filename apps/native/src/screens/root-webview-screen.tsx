import { useMemo, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import WebView, { type WebViewMessageEvent } from "react-native-webview";
import { createNativeBridgeServer } from "../bridge/handlers";
import { bridgeProbeScript } from "../webview/bridge-probe";
import { createWebViewSource } from "../webview/create-webview-source";
import type { RootStackParamList } from "../../App";

export function RootWebViewScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const webViewRef = useRef<WebView>(null);
  const bridgeServer = useMemo(() => createNativeBridgeServer(navigation), [navigation]);
  const path =
    "params" in route && route.params && typeof route.params === "object" && "path" in route.params
      ? `/${String(route.params.path)}`
      : "/home";

  async function handleMessage(event: WebViewMessageEvent) {
    const rawMessage = event.nativeEvent.data;
    logWebViewEvent("onMessage", rawMessage);
    if (isProbeMessage(rawMessage)) {
      return;
    }

    const response = await bridgeServer.handleMessage(event.nativeEvent.data);
    webViewRef.current?.postMessage(JSON.stringify(response));
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        domStorageEnabled
        injectedJavaScriptBeforeContentLoaded={__DEV__ ? bridgeProbeScript : undefined}
        javaScriptEnabled
        onError={(event) => logWebViewEvent("error", event.nativeEvent)}
        onHttpError={(event) => logWebViewEvent("http-error", event.nativeEvent)}
        onLoadEnd={(event) => logWebViewEvent("load-end", event.nativeEvent.url)}
        onLoadStart={(event) => logWebViewEvent("load-start", event.nativeEvent.url)}
        source={createWebViewSource(path)}
        onMessage={(event) => void handleMessage(event)}
        sharedCookiesEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

function isProbeMessage(message: string) {
  try {
    return JSON.parse(message)?.type === "bridge.probe";
  } catch {
    return false;
  }
}

function logWebViewEvent(label: string, payload: unknown) {
  if (__DEV__) {
    console.log(`[webview:root:${label}]`, payload);
  }
}
