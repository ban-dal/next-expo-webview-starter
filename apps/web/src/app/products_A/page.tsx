import { Card } from "@starter/ui";
import { AppNav } from "@/features/shell/app-nav";
import { ProductList } from "@/features/products/product-list";
import { NativeNavigationStatus } from "@/features/native/native-navigation-status";

export default function ProductsPage() {
  return (
    <>
      <AppNav />
      <header className="page-header">
        <h1 className="page-title">Products A</h1>
        <NativeNavigationStatus />
        <p className="page-copy">
          이 route는 root WebView surface입니다. 상세 route는 앱에서 native-stack entry로
          승격됩니다.
        </p>
      </header>
      <Card title="Catalog">
        <ProductList />
      </Card>
    </>
  );
}
