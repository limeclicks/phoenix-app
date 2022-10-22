import React, { useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'

const Waveform = () => {
  const containerRef = useRef()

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
    waveSurfer.load('http://localhost:3000/file.mp3')

    return () => {
      waveSurfer.destroy()
    }
  })

  return <div ref={containerRef} />
}

export default Waveform