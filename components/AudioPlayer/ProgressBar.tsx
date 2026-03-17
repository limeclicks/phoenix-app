import React, { useCallback, useRef } from "react";

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (fraction: number) => void;
}

const ProgressBar = ({ currentTime, duration, onSeek }: ProgressBarProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const getFraction = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return 0;
      const rect = containerRef.current.getBoundingClientRect();
      return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    },
    []
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      isDragging.current = true;
      onSeek(getFraction(e.clientX));

      const handleMouseMove = (e: MouseEvent) => {
        if (isDragging.current) {
          onSeek(getFraction(e.clientX));
        }
      };

      const handleMouseUp = (e: MouseEvent) => {
        isDragging.current = false;
        onSeek(getFraction(e.clientX));
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [getFraction, onSeek]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      isDragging.current = true;
      onSeek(getFraction(e.touches[0].clientX));
    },
    [getFraction, onSeek]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (isDragging.current) {
        onSeek(getFraction(e.touches[0].clientX));
      }
    },
    [getFraction, onSeek]
  );

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="as-progress-container"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="slider"
      aria-label="Audio progress"
      aria-valuemin={0}
      aria-valuemax={duration}
      aria-valuenow={currentTime}
      tabIndex={0}
    >
      <div className="as-progress-bar">
        <div
          className="as-progress-filled"
          style={{ width: `${percent}%` }}
        />
        <div
          className="as-progress-indicator"
          style={{ left: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
