import { Card, StatusPill } from "@starter/ui";
import { AppNav } from "@/features/shell/app-nav";

export default function SettingsPage() {
  return (
    <>
      <AppNav />
      <Card eyebrow="Capabilities" title="Settings">
        <StatusPill tone="neutral">browser + app</StatusPill>
        <p className="metric-copy" style={{ marginTop: 12 }}>
          환경별 capability를 확인하고 native-only 기능을 숨기거나 대체 UI로 전환하는 위치입니다.
        </p>
      </Card>
    </>
  );
}

