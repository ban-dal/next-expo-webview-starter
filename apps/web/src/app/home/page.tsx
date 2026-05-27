import { Card, StatusPill } from "@starter/ui";
import { NativeActions } from "@/features/native/native-actions";
import { ProductList } from "@/features/products/product-list";
import { AppNav } from "@/features/shell/app-nav";
import { NativeAwareLink } from "@/features/shell/native-aware-link";

export default function HomePage() {
  return (
    <>
      <AppNav />
      <header className="page-header">
        <StatusPill tone="good">Hybrid Ready</StatusPill>
        <h1 className="page-title">Next.js product app, Expo native host.</h1>
        <p className="page-copy">
          브라우저에서는 순수 Next.js 앱으로 동작하고, 앱 WebView에서는 route policy와 bridge가
          native 기능을 보강합니다.
        </p>
      </header>
      <main className="dashboard-grid">
        <Card className="span-8" eyebrow="CRUD" title="Products">
          <ProductList />
        </Card>
        <Card className="span-4" eyebrow="Native" title="Bridge actions">
          <NativeActions />
        </Card>
        <Card className="span-6" eyebrow="Payment" title="Checkout placeholder">
          <p className="metric-copy">
            결제는 Next.js flow에서 시작하고, 앱 환경에서는 bridge를 통해 native checkout으로 확장할
            수 있습니다.
          </p>
          <div className="actions" style={{ marginTop: 14 }}>
            <NativeAwareLink
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-stone-300 bg-stone-100 px-3.5 font-semibold text-stone-900 transition hover:bg-stone-200"
              href="/products_A/1/order"
              native={{
                webview: "new",
                presentation: "push",
                title: "Order",
                webAppId: "commerce",
              }}
            >
              Open order flow
            </NativeAwareLink>
          </div>
        </Card>
        <Card className="span-6" eyebrow="Routing" title="Native stack policy">
          <p className="metric-copy">
            `/products_A`는 root WebView이고 `/products_A/1`은 앱에서 native-stack push로
            승격됩니다.
          </p>
        </Card>
      </main>
    </>
  );
}
