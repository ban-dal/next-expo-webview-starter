export const bridgeProbeScript = `
  (function () {
    function sendProbe(stage) {
      if (!window.ReactNativeWebView || !window.ReactNativeWebView.postMessage) {
        return;
      }

      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: "bridge.probe",
        stage: stage,
        href: window.location.href,
        hasReactNativeWebView: Boolean(window.ReactNativeWebView)
      }));
    }

    sendProbe("before-content-loaded");
    window.addEventListener("load", function () {
      sendProbe("window-load");
    });
  })();
  true;
`;
