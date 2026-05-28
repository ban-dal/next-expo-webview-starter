"use client";

import { AppLink } from "@starter/webview-bridge/navigation/web";
import type { AppLinkProps } from "@starter/webview-bridge/navigation/web";

export function NativeAwareLink(props: AppLinkProps) {
  return <AppLink {...props} />;
}
