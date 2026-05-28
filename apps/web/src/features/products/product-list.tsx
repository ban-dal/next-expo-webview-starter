"use client";

import { useState } from "react";
import { Button, StatusPill } from "@starter/ui";
import { useRouter } from "next/navigation";
import { products } from "./data";
import { navigate } from "@/lib/navigation";
import { appNavigator } from "@starter/webview-bridge/navigation/web";

const showNavigationDebug = process.env.NODE_ENV !== "production";

export function ProductList() {
  const router = useRouter();
  const [debugMessage, setDebugMessage] = useState("navigation debug: idle");

  async function openProduct(product: (typeof products)[number]) {
    const href = `/products_A/${product.id}`;
    setDebugMessage(`navigation debug: clicked ${href}`);

    try {
      const canUseNativeNavigation = await appNavigator.canUseNativeNavigation();
      setDebugMessage(`navigation debug: native=${String(canUseNativeNavigation)} href=${href}`);

      await navigate(href, router, {
        webview: "new",
        presentation: "push",
        title: product.name,
        webAppId: "commerce",
      });

      setDebugMessage(`navigation debug: requested ${href}`);
    } catch (error) {
      setDebugMessage(
        `navigation debug: ${error instanceof Error ? error.message : "unknown error"}`,
      );
    }
  }

  return (
    <div className="product-list">
      {showNavigationDebug ? (
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-900">
          Navigation Debug: {debugMessage}
        </div>
      ) : null}
      {products.map((product) => (
        <article className="product-row" key={product.id}>
          <div>
            <h3>{product.name}</h3>
            <p>
              {product.price.toLocaleString("ko-KR")}원 · 재고 {product.stock}
            </p>
          </div>
          <div className="actions">
            <StatusPill tone={product.stock > 10 ? "good" : "warning"}>
              {product.stock > 10 ? "Ready" : "Low"}
            </StatusPill>
            <Button onClick={() => void openProduct(product)} tone="secondary">
              Open
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
