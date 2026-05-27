import { describe, expect, it } from "vitest";
import { createNavigationIntent, normalizePath } from "./policy";

describe("navigation intent", () => {
  it("defaults to plain web navigation when no native intent is provided", () => {
    expect(createNavigationIntent()).toEqual({ mode: "web" });
  });

  it("creates native-stack intent at the Link or router call site", () => {
    expect(
      createNavigationIntent({ webview: "new", presentation: "push", title: "Product" }),
    ).toEqual({
      mode: "native-stack",
      webview: "new",
      presentation: "push",
      title: "Product",
      webAppId: undefined,
    });
  });

  it("supports explicit reuse strategy without a central route registry", () => {
    expect(
      createNavigationIntent({ webview: "reuse", presentation: "modal", webAppId: "commerce" }),
    ).toEqual({
      mode: "native-stack",
      webview: "reuse",
      presentation: "modal",
      title: undefined,
      webAppId: "commerce",
    });
  });

  it("normalizes absolute and relative paths for native URL helpers", () => {
    expect(normalizePath("https://commerce.example.com/products_A/1?tab=info")).toBe(
      "/products_A/1",
    );
    expect(normalizePath("/products_A/1/")).toBe("/products_A/1");
  });
});
