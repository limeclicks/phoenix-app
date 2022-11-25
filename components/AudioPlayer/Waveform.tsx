import React, { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from '../../store'
import { updateSeekTo } from "../../store/playerSlice";

type WaveProps = {
  trackId: number,
  duration: number;
  time: number;
  track: string;
  peakData: string;
};

const Waveform = ({ trackId, duration, time, track, peakData }: WaveProps) => {
  const containerRef = useRef<HTMLDivElement>();
  const dispatch = useDispatch();
  const { id } = useSelector((state: RootState) => state.player)
  const [waveSurf, setWaveSurf] = useState<WaveSurfer | null>(null);

  useEffect(() => {
    const waveSurfer = WaveSurfer.create({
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
    })

    // waveSurfer.load(`${process.env.cloudFront}/${track}`)

    // waveSurfer.on('ready', function () {
    //   const pcmData = waveSurfer.exportPCM(1024, 10000, false);
    //   console.log("*******************************************")
    //   console.log("*******************************************")  
    //   console.log(pcmData)
    //   console.log("*******************************************")
    //   console.log("*******************************************")
    // });

    fetch(`${process.env.cloudFront}/${peakData}`,
      {
        method: "get",
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      },
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("HTTP error " + response.status);
        }
        return response.json();
      })
      .then((peaks) => {
        // load peaks into wavesurfer.js
        waveSurfer.load(
          "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU2LjM2LjEwMAAAAAAAAAAAAAAA//OEAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAEAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV6urq6urq6urq6urq6urq6urq6urq6urq6v////////////////////////////////8AAAAATGF2YzU2LjQxAAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//MUZAAAAAGkAAAAAAAAA0gAAAAATEFN//MUZAMAAAGkAAAAAAAAA0gAAAAARTMu//MUZAYAAAGkAAAAAAAAA0gAAAAAOTku//MUZAkAAAGkAAAAAAAAA0gAAAAANVVV",
          peaks.data,
        );
      })
      .catch((e) => {
        console.error("error", e);
      });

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

  useEffect(() => {
    if (waveSurf && id !== 0) {
      waveSurf.on("seek", function (position) {
        if (trackId === id) {
          dispatch(updateSeekTo(parseFloat(position.toFixed("2"))));
        }
      });
    }
  }, [id])




  return (
    <div
      style={{ width: "100%" }}
      ref={containerRef as React.RefObject<HTMLDivElement>}
    />
  );
};

export default Waveform;
