import { Card, StatusPill } from "@starter/ui";
import { notFound } from "next/navigation";
import { getProduct } from "@/features/products/data";
import { AppNav } from "@/features/shell/app-nav";

export default async function ProductOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    notFound();
  }

  return (
    <>
      <AppNav />
      <Card eyebrow="Order flow" title={`${product.name} 주문`}>
        <StatusPill tone="warning">payment placeholder</StatusPill>
        <p className="metric-copy" style={{ marginTop: 12 }}>
          결제는 웹 flow로 구현하고 앱에서 필요한 경우 `payment.start` bridge contract로 native 결제
          SDK를 연결합니다.
        </p>
      </Card>
    </>
  );
}
