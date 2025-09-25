import React from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { RootState } from "../../store";

const NavigationLoader = () => {
  const { isNavigating } = useSelector((state: RootState) => state.navigation);
  const router = useRouter();

  // Hide on search page or when not navigating
  if (router.pathname === '/search' || !isNavigating) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        zIndex: 9999,
        backgroundColor: "#1A1C1D",
        margin: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          backgroundColor: "#C1D72E",
          background: "linear-gradient(90deg, #C1D72E 0%, #A8C400 50%, #C1D72E 100%)",
          animation: "navigationProgress 1.5s ease-in-out infinite",
          transformOrigin: "left",
        }}
      />
      <style jsx>{`
        @keyframes navigationProgress {
          0% {
            transform: scaleX(0.1);
          }
          50% {
            transform: scaleX(0.7);
          }
          100% {
            transform: scaleX(0.95);
          }
        }
      `}</style>
    </div>
  );
};

export default NavigationLoader;