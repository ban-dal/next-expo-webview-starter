import Constants from "expo-constants";
import { createWebAppUrl } from "@starter/webview-bridge/navigation/native";

const DEFAULT_WEB_BASE_URL = "http://localhost:3000";
const WEB_PORT = "3000";

export function createWebViewSource(path = "/home") {
  const baseUrl = process.env.EXPO_PUBLIC_WEB_BASE_URL ?? getDefaultWebBaseUrl();
  return {
    uri: createWebAppUrl({ baseUrl, path }),
  };
}

function getDefaultWebBaseUrl(): string {
  const debuggerHost =
    Constants.expoConfig?.hostUri ?? Constants.manifest2?.extra?.expoGo?.debuggerHost;
  const host = debuggerHost?.split(":")[0];

  if (!host) {
    return DEFAULT_WEB_BASE_URL;
  }

  return `http://${host}:${WEB_PORT}`;
}
