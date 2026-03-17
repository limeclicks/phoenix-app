import React, { useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import styles from "./styles.module.scss";
import Waveform from "./Waveform";
import ProgressBar from "./ProgressBar";
import PlayPauseButton from "./PlayPauseButton";
import VolumeControl from "./VolumeControl";
import { AppDispatch, RootState } from "../../store";
import { useDispatch, useSelector } from "react-redux";
import {
  playingStatus,
  updateTime,
  updateDuration,
  updateSeekTo,
  changeTrack,
  setPlaybackState,
  clearSeek,
} from "../../store/playerSlice";
import { findIndex, isEmpty } from "lodash";
import PlayerTrackIcons from "../SearchTracks/PlayerTrackIcons";
import ArtistName from "../SearchTracks/ArtistName";
import { recordEvent } from "../../store/services/events";

const formatTime = (seconds: number): string => {
  if (!seconds || !isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const Audio = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const {
    id,
    title,
    currentTime,
    duration,
    track,
    wantToPlay,
    playbackState,
    seekTo,
    peakData,
    item,
    hide,
  } = useSelector((state: RootState) => state.player);
  const { tracks } = useSelector((state: RootState) => state.tracks);
  const { current } = useSelector((state: RootState) => state.playList);
  const { user } = useSelector((state: RootState) => state.auth);

  // Play/pause intent (same track)
  useEffect(() => {
    if (!audioRef.current || !item) return;
    if (wantToPlay) {
      if (audioRef.current.readyState >= 2) {
        audioRef.current.play().catch(() => {});
      }
      // else: onCanPlay will handle it
    } else {
      audioRef.current.pause();
    }
  }, [wantToPlay]);

  // Seek
  useEffect(() => {
    if (!seekTo || seekTo === 0 || !audioRef.current) return;
    if (isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = audioRef.current.duration * seekTo;
      dispatch(clearSeek());
    }
  }, [seekTo]);

  const playNext = useCallback(() => {
    const currentTracks = router.pathname.includes("playlist")
      ? current.trackItems
      : tracks;
    const currentTrackIndex = findIndex(currentTracks, (t: any) => t.id === id);
    if (currentTrackIndex !== currentTracks.length - 1) {
      const nextTrack = currentTracks[currentTrackIndex + 1];
      dispatch(
        changeTrack({
          id: nextTrack.id,
          title: nextTrack.title,
          track: nextTrack.opusFile,
          peakData: nextTrack.peakDataFile,
          artist: nextTrack.artist,
          item: nextTrack,
        })
      );
    }
  }, [router.pathname, current, tracks, id, dispatch]);

  const handleAutoplayBlocked = useCallback(() => {
    dispatch(playingStatus(false));
  }, [dispatch]);

  const handleLoadedMetadata = useCallback(
    (e: React.SyntheticEvent<HTMLAudioElement>) => {
      const target = e.currentTarget;
      dispatch(updateDuration(target.duration));
      if (user) {
        dispatch(
          recordEvent({
            body: {
              eventType: "played",
              trackIds: [id],
            },
            type: "track",
          })
        );
      }
    },
    [dispatch, user, id]
  );

  const handleCanPlay = useCallback(() => {
    if (wantToPlay && audioRef.current) {
      audioRef.current.play().catch(handleAutoplayBlocked);
    }
  }, [wantToPlay, handleAutoplayBlocked]);

  const handlePlay = useCallback(() => {
    dispatch(setPlaybackState("playing"));
  }, [dispatch]);

  const handlePause = useCallback(() => {
    dispatch(setPlaybackState("paused"));
  }, [dispatch]);

  const handleTimeUpdate = useCallback(
    (e: React.SyntheticEvent<HTMLAudioElement>) => {
      dispatch(updateTime(e.currentTarget.currentTime));
    },
    [dispatch]
  );

  const handleEnded = useCallback(() => {
    playNext();
  }, [playNext]);

  const handleError = useCallback(() => {
    dispatch(setPlaybackState("error"));
  }, [dispatch]);

  const handleWaiting = useCallback(() => {
    dispatch(setPlaybackState("loading"));
  }, [dispatch]);

  const handleProgressSeek = useCallback(
    (fraction: number) => {
      if (audioRef.current && isFinite(audioRef.current.duration)) {
        audioRef.current.currentTime = audioRef.current.duration * fraction;
      }
    },
    []
  );

  const handlePlayPauseToggle = useCallback(() => {
    dispatch(playingStatus(!wantToPlay));
  }, [dispatch, wantToPlay]);

  return (
    <>
      {item && (
        <div className={`${styles.player} ${hide ? styles.hide : ""}`}>
          <audio
            ref={audioRef}
            src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT}/${track}`}
            preload="auto"
            onLoadedMetadata={handleLoadedMetadata}
            onCanPlay={handleCanPlay}
            onPlay={handlePlay}
            onPause={handlePause}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onError={handleError}
            onWaiting={handleWaiting}
            onPlaying={handlePlay}
          />
          <div className="as-container as-horizontal-reverse">
            <div className="as-progress-section">
              <div className={styles.waveform}>
                {!isEmpty(track) && (
                  <Waveform
                    trackId={id}
                    duration={duration}
                    time={currentTime}
                    track={track}
                    peakData={peakData}
                  />
                )}
              </div>
              <ProgressBar
                currentTime={currentTime}
                duration={duration}
                onSeek={handleProgressSeek}
              />
              <span className="as-time">{formatTime(currentTime)}</span>
              <VolumeControl audioRef={audioRef} />
              <PlayerTrackIcons track={item} key="audio-actions-mob" />
            </div>
            <div className="as-controls-section">
              <div key={`AudioControl${item.id}`}>
                <div>{title}</div>
                <div
                  className="sticky-player-artist-name"
                  style={{ marginTop: "5px" }}
                >
                  <ArtistName
                    artist={item.artist}
                    performedBy={item.performedBy}
                  />
                </div>
              </div>
              <div className="as-main-controls">
                <PlayPauseButton
                  wantToPlay={wantToPlay}
                  playbackState={playbackState}
                  onToggle={handlePlayPauseToggle}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Audio;
