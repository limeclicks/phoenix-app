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
      if (event.data && event.data.status === "done") {
        router.push("/thank-you");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    
    const handleIframeLoad = () => {
      try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        if (iframeDoc) {
          const style = iframeDoc.createElement("style");
          style.textContent = `
            .next-button {
              background-color: #c1d72e !important;
              color: #1a1c1d !important;
              border-radius: 50px !important; /* Adjust the value to achieve the roundness you desire */
              /* You can add more custom styles as needed */
            }
          `;
          iframeDoc.head.appendChild(style);
        }
      } catch (error) {
        console.error("Unable to inject styles into the iframe:", error);
      }
    };

    // Add load event listener so we know when the content is ready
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
