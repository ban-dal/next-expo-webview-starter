"use client";

import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import type { NativeNavigationOptions } from "@starter/navigation-contract";
import { appNavigator, type AppNavigator } from "./app-navigate";

export interface AppLinkProps
  extends
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href" | "onClick">,
    Pick<LinkProps, "href" | "replace" | "prefetch" | "scroll"> {
  children: ReactNode;
  navigator?: AppNavigator;
  native?: NativeNavigationOptions;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function AppLink({
  children,
  href,
  native,
  navigator = appNavigator,
  onClick,
  replace,
  ...props
}: AppLinkProps) {
  const router = useRouter();
  const hrefString = typeof href === "string" ? href : href.toString();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    void navigator.navigate(hrefString, router, { native, replace });
  }

  return (
    <Link href={href} onClick={handleClick} replace={replace} {...props}>
      {children}
    </Link>
  );
}
