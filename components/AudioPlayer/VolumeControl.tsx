import React, { useState, useEffect, useCallback, useRef } from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

interface VolumeControlProps {
  audioRef: React.RefObject<HTMLAudioElement>;
}

const VOLUME_KEY = "as-player-volume";

function getStoredVolume(): number {
  if (typeof window === "undefined") return 1;
  const stored = localStorage.getItem(VOLUME_KEY);
  return stored !== null ? parseFloat(stored) : 1;
}

const VolumeControl = ({ audioRef }: VolumeControlProps) => {
  const [volume, setVolume] = useState(getStoredVolume);
  const [isMuted, setIsMuted] = useState(false);
  const [isDraggingState, setIsDraggingState] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, audioRef]);

  useEffect(() => {
    localStorage.setItem(VOLUME_KEY, String(volume));
  }, [volume]);

  const getFraction = useCallback((clientY: number) => {
    if (!barRef.current) return 0;
    const rect = barRef.current.getBoundingClientRect();
    // Invert: top of bar = 1, bottom = 0
    return Math.max(0, Math.min(1, (rect.bottom - clientY) / rect.height));
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      isDragging.current = true;
      setIsDraggingState(true);
      const frac = getFraction(e.clientY);
      setVolume(frac);
      setIsMuted(false);

      const handleMouseMove = (e: MouseEvent) => {
        if (isDragging.current) {
          setVolume(getFraction(e.clientY));
        }
      };

      const handleMouseUp = () => {
        isDragging.current = false;
        setIsDraggingState(false);
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [getFraction]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const displayVolume = isMuted ? 0 : volume;

  return (
    <div
      className={`as-volume-controls${isDraggingState ? " as-volume-dragging" : ""}`}
    >
      <button
        className="as-button-clear as-volume-button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute" : "Mute"}
        type="button"
      >
        {isMuted || volume === 0 ? (
          <FaVolumeMute color="#C1D72E" />
        ) : (
          <FaVolumeUp color="#C1D72E" />
        )}
      </button>
      <div className="as-volume-popup">
        <div
          className="as-volume-bar-area"
          ref={barRef}
          onMouseDown={handleMouseDown}
        >
          <div className="as-volume-bar">
            <div
              className="as-volume-filled"
              style={{ height: `${displayVolume * 100}%` }}
            />
            <div
              className="as-volume-indicator"
              style={{ bottom: `${displayVolume * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolumeControl;
