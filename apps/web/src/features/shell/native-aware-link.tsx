"use client";

import { AppLink } from "@starter/navigation-web";
import type { AppLinkProps } from "@starter/navigation-web";

export function NativeAwareLink(props: AppLinkProps) {
  return <AppLink {...props} />;
}
