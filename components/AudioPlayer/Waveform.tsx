import React, { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";

type WaveProps = {
  duration: number;
  time: number;
  track: string;
};

const Waveform = ({ duration, time, track }: WaveProps) => {
  const containerRef = useRef<HTMLDivElement>();

  const [waveSurf, setWaveSurf] = useState<WaveSurfer | null>(null);

  useEffect(() => {
    const waveSurfer = WaveSurfer.create({
      container: containerRef.current!,
      progressColor: "#C1D72E",
      cursorColor: "",
      cursorWidth: 0,
      barWidth: 3,
      barRadius: 0,
      responsive: true,
      barHeight: 47,
      height: 50,
      barGap: 1,
      normalize: true,
      partialRender: true,
    });
    waveSurfer.load(track);
    setWaveSurf(waveSurfer);

    return () => {
      waveSurfer.destroy();
    };
  }, [track]);

  useEffect(() => {
    if (waveSurf && duration !== 0) {
      const progress = (time / duration).toFixed(2);
      waveSurf.drawer!.progress(progress);
    }
  }, [duration, time, waveSurf]);

  return (
    <div
      style={{ width: "100%" }}
      ref={containerRef as React.RefObject<HTMLDivElement>}
    />
  );
};

export default Waveform;
