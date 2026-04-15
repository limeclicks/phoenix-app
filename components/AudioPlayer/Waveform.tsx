import React, { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { updateSeekTo } from "../../store/playerSlice";

type WaveProps = {
  trackId: number;
  duration: number;
  time: number;
  track: string;
  peakData: string;
};

const SILENT_MP3 =
  "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU2LjM2LjEwMAAAAAAAAAAAAAAA//OEAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAEAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV6urq6urq6urq6urq6urq6urq6urq6urq6v////////////////////////////////8AAAAATGF2YzU2LjQxAAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//MUZAAAAAGkAAAAAAAAA0gAAAAATEFN//MUZAMAAAGkAAAAAAAAA0gAAAAARTMu//MUZAYAAAGkAAAAAAAAA0gAAAAAOTku//MUZAkAAAGkAAAAAAAAA0gAAAAANVVV";

const Waveform = ({ trackId, duration, time, track, peakData }: WaveProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveSurferRef = useRef<WaveSurfer | null>(null);
  const dispatch = useDispatch();
  const { id } = useSelector((state: RootState) => state.player);

  // Create WaveSurfer once on mount
  useEffect(() => {
    const ws = WaveSurfer.create({
      container: containerRef.current!,
      progressColor: "#C1D72E",
      cursorColor: "",
      cursorWidth: 0,
      barWidth: 1,
      barRadius: 0,
      responsive: true,
      barHeight: 47,
      height: 50,
      barGap: 1,
      normalize: true,
      partialRender: true,
    });

    waveSurferRef.current = ws;

    return () => {
      ws.destroy();
      waveSurferRef.current = null;
    };
  }, []);

  // Load peak data when track changes
  useEffect(() => {
    const ws = waveSurferRef.current;
    if (!ws || !peakData) return;

    const cloudFrontUrl = process.env.NEXT_PUBLIC_CLOUD_FRONT;
    if (!cloudFrontUrl) return;

    fetch(`${cloudFrontUrl}/${peakData}`)
      .then((response) => {
        if (!response.ok) return null;
        return response.json();
      })
      .then((peaks) => {
        if (!peaks || !waveSurferRef.current) return;
        waveSurferRef.current.load(SILENT_MP3, peaks);
      })
      .catch(() => {});
  }, [peakData]);

  // Seek listener — properly cleaned up
  useEffect(() => {
    const ws = waveSurferRef.current;
    if (!ws || id === 0) return;

    const handleSeek = (position: number) => {
      if (trackId === id) {
        dispatch(updateSeekTo(parseFloat(position.toFixed(2))));
      }
    };

    ws.on("seek", handleSeek);
    return () => {
      ws.un("seek", handleSeek);
    };
  }, [id, trackId, dispatch]);

  // Update progress visualization
  useEffect(() => {
    const ws = waveSurferRef.current;
    if (ws && duration && duration !== 0) {
      const durationFloat = parseFloat(duration.toFixed(1));
      const progress = (time / durationFloat).toFixed(2);
      ws.drawer!.progress(progress);
    }
  }, [duration, time]);

  return (
    <div
      style={{ width: "100%" }}
      ref={containerRef as React.RefObject<HTMLDivElement>}
    />
  );
};

export default Waveform;
