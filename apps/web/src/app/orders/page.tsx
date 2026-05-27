import { Card, StatusPill } from "@starter/ui";
import { AppNav } from "@/features/shell/app-nav";

export default function OrdersPage() {
  return (
    <>
      <AppNav />
      <Card eyebrow="Root surface" title="Orders">
        <StatusPill>root WebView</StatusPill>
        <p className="metric-copy" style={{ marginTop: 12 }}>
          주문 목록은 일반 웹과 앱 WebView 모두에서 같은 Next.js route로 렌더링됩니다.
        </p>
      </Card>
    </>
  );
}

