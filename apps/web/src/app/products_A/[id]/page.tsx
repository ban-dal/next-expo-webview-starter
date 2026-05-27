import { notFound } from "next/navigation";
import { Button, Card, StatusPill } from "@starter/ui";
import { getProduct } from "@/features/products/data";
import { AppNav } from "@/features/shell/app-nav";
import { NativeAwareLink } from "@/features/shell/native-aware-link";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    notFound();
  }

  return (
    <>
      <AppNav />
      <main className="detail-stack">
        <Card eyebrow="Native stack candidate" title={product.name}>
          <StatusPill tone="good">/products_A/[id]</StatusPill>
          <p className="metric-copy" style={{ marginTop: 12 }}>
            앱 WebView에서는 이 화면이 React Navigation native-stack push로 열릴 수 있습니다.
          </p>
          <div className="actions" style={{ marginTop: 16 }}>
            <NativeAwareLink
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-transparent bg-emerald-800 px-3.5 font-semibold text-white transition hover:bg-emerald-900"
              href={`/products_A/${product.id}/order`}
              native={{
                webview: "new",
                presentation: "push",
                title: "Order",
                webAppId: "commerce",
              }}
            >
              Create order
            </NativeAwareLink>
            <Button tone="secondary">{product.price.toLocaleString("ko-KR")}원</Button>
          </div>
        </Card>
      </main>
    </>
  );
}
