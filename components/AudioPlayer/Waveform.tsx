import React, { useEffect, useRef, useState } from 'react'
// @ts-ignore
import WaveSurfer from 'wavesurfer.js'

type WaveProps = {
  duration: number,
  time: number,
  track: string
}


const Waveform = ({ duration, time, track }: WaveProps) => {
  const containerRef = useRef()

  const [waveSurf, setWaveSurf] = useState(null);

  useEffect(() => {
    const waveSurfer = WaveSurfer.create({
      container: containerRef.current,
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
      partialRender: true
    })
    waveSurfer.load(track)
    setWaveSurf(waveSurfer)

    return () => {
      waveSurfer.destroy()
    }
  }, [])

  useEffect( () => {
    if (duration !== 0) {
      const progress = ((time / duration)).toFixed(2)
      // @ts-ignore
      waveSurf.drawer.progress(progress)
    }
  }, [time])

// @ts-ignore
  return <div ref={containerRef} />
}

export default Waveform