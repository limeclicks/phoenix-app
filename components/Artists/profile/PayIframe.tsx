import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../store";
import { fetchTipaltiIframeUrl } from "../../../store/services/artist";
import { useRouter } from "next/router";

const PayIframe = () => {
  const { tipaltiIframeUrl, loading } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    dispatch(fetchTipaltiIframeUrl());
  }, [dispatch]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      console.log("Received updated URL from iframe:", event.data.url);
      if (event.data && event.data.status === "done") {
        router.push("/thank-you");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  window.addEventListener("hashchange", () => {
    window.parent.postMessage({ url: window.location.href }, "*");
    console.log("Check URL change:", window.location.href);
  });

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleIframeLoad = () => {
      // The load event fires when the iframe navigates to a new page
      console.log("Iframe loaded:", iframe.src);
      // Trigger your API call here if needed
    };

    iframe.addEventListener("load", handleIframeLoad);
    return () => {
      iframe.removeEventListener("load", handleIframeLoad);
    };
  }, [tipaltiIframeUrl]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return tipaltiIframeUrl ? (
    <div style={{ height: "80vh", backgroundColor: "#f0f0f0" }}>
      <iframe
        ref={iframeRef}
        src={tipaltiIframeUrl}
        title="Tipalti Payment"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    </div>
  ) : (
    <div>No payment link available. Kindly contact support team.</div>
  );
};

export default PayIframe;
