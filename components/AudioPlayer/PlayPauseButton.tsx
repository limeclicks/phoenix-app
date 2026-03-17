import React from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import type { PlaybackState } from "./types";

interface PlayPauseButtonProps {
  wantToPlay: boolean;
  playbackState: PlaybackState;
  onToggle: () => void;
}

const PlayPauseButton = ({
  wantToPlay,
  playbackState,
  onToggle,
}: PlayPauseButtonProps) => {
  const isLoading = playbackState === "loading";

  return (
    <button
      className="as-button-clear as-play-pause-button"
      onClick={onToggle}
      aria-label={isLoading ? "Loading" : wantToPlay ? "Pause" : "Play"}
      type="button"
    >
      {isLoading ? (
        <span className="as-loading-spinner" />
      ) : wantToPlay ? (
        <FaPause size={14} color="#fff" />
      ) : (
        <FaPlay size={14} color="#fff" style={{ marginLeft: 2 }} />
      )}
    </button>
  );
};

export default PlayPauseButton;
