import { normalizePath } from "@starter/navigation-contract";

export interface WebAppUrlOptions {
  baseUrl: string;
  path: string;
}

export function createWebAppUrl({ baseUrl, path }: WebAppUrlOptions): string {
  return new URL(normalizePath(path), baseUrl).toString();
}

export function getPathFromDeepLink(url: string): string {
  return normalizePath(url);
}

