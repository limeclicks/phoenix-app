import React, { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import AudioPlayer, { RHAP_UI } from "react-h5-audio-player";
import styles from "./styles.module.scss";
import Waveform from "./Waveform";
import { AppDispatch, RootState } from "../../store";
import { useDispatch, useSelector } from "react-redux";
import {
  playingStatus,
  updateTime,
  updateDuration,
  updateSeekTo,
  changeTrack,
  hideStatus,
} from "../../store/playerSlice";
import { findIndex, isEmpty } from "lodash";
import PlayerTrackIcons from "../SearchTracks/PlayerTrackIcons"
import { FloatButton } from "antd";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import ArtistName from "../SearchTracks/ArtistName";
import { recordEvent } from "../../store/services/events";

const Audio = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const {
    id,
    title,
    currentTime,
    duration,
    track,
    isPlaying,
    seekTo,
    peakData,
    item,
    hide,
  } = useSelector((state: RootState) => state.player);
  const { tracks } = useSelector((state: RootState) => state.tracks);
  const { current } = useSelector((state: RootState) => state.playList);
  const { user } = useSelector((state: RootState) => state.auth);
  const player = useRef();

  useEffect(() => {
    // Add a guard clause to return early if seekTo is undefined
    if (seekTo === undefined || seekTo === 0) return;

    // Ensure the audio element and its metadata have loaded
    if (
      player.current &&
      // @ts-ignore
      player.current.audio.current &&
      // @ts-ignore
      isFinite(player.current.audio.current.duration)
    ) {
      // @ts-ignore
      player.current.audio.current.currentTime = player.current.audio.current.duration * seekTo;
      dispatch(updateSeekTo(0));
    }
  }, [seekTo]);

  useEffect(() => {
    if (item) {
      if (id !== 0 && !isPlaying) {
        // @ts-ignore
        player.current.audio.current.pause();
      } else if (isPlaying) {
        // @ts-ignore
        player.current.audio.current.play().catch(() => {
          // Play may fail if audio source is still loading after a track change.
          // onLoadedMetaData will handle auto-play once the new track is ready.
        });
      }
    }
  }, [isPlaying, id]);

  const playNext = () => {
    const currentTracks = router.pathname.includes("playlist")
      ? current.trackItems
      : tracks;
    const currentTrackIndex = findIndex(currentTracks, (track) => {
      // @ts-ignore
      return track.id === id;
    });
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
  };

  return (
    <>
      {item && (
        <>
          <div className={`${styles.player} ${hide ? styles.hide : ""}`}>
            <AudioPlayer
              autoPlay={false}
              src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT}/${track}`}
              // @ts-ignore
              ref={player}
              layout="horizontal-reverse"
              showJumpControls={false}
              onLoadedMetaData={(
                e // @ts-ignore
              ) => {
                if (e.target) {
                  // @ts-ignore
                  dispatch(updateDuration(e.target.duration))
                  if (user) {
                    dispatch(recordEvent({
                      body: {
                        eventType: 'played',
                        trackIds: [id],
                      },
                      type: 'track'
                    }));
                  }
                  // Auto-play once the new track's metadata is ready
                  if (isPlaying) {
                    // @ts-ignore
                    player.current.audio.current.play().catch(() => {});
                  }
                }
              }}
              onPlay={(e) => dispatch(playingStatus(true))}
              onPause={(e) => dispatch(playingStatus(false))}
              onListen={(
                e // @ts-ignore
              ) => dispatch(updateTime(e.target.currentTime))}
              onEnded={(e) => playNext()}
              customProgressBarSection={[
                <div className={styles.waveform} key="audio-player-waveform">
                  {
                    !isEmpty(track) && (
                      <Waveform
                        // @ts-ignore
                        trackId={track.id} duration={duration} time={currentTime} track={track} peakData={peakData} />
                    )
                  }
                </div>,
                RHAP_UI.PROGRESS_BAR,
                RHAP_UI.CURRENT_TIME,
                <PlayerTrackIcons track={item} key="audio-actions-mob" />,
              ]}
              customControlsSection={[
                <div key={`AudioControl${item.id}`}>
                  <div>{title}</div>
                  <div className="sticky-player-artist-name" style={{ marginTop: '5px' }} >
                    <ArtistName artist={item.artist} performedBy={item.performedBy} />

                  </div>
                </div>,
                RHAP_UI.MAIN_CONTROLS,
              ]}
            />
          </div>
        </>
      )}
    </>
  );
};

export default Audio;
