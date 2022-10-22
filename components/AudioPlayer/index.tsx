import React, { useEffect, useRef } from 'react'
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import styles from './styles.module.scss'
import Waveform from './Waveform'

const Audio = () => {
  return (
    <div className={styles.player} >
      <div className={styles.waveform}>
        <Waveform />
      </div>
      <AudioPlayer
        autoPlay
        src="https://file-examples.com/storage/fe4b4c6261634c76e91986b/2017/11/file_example_MP3_2MG.mp3"
        onPlay={e => console.log("onPlay")}
        showSkipControls
        customProgressBarSection={[
          RHAP_UI.PROGRESS_BAR
        ]}
        customControlsSection={
          [
            RHAP_UI.VOLUME_CONTROLS,
            RHAP_UI.MAIN_CONTROLS,
            RHAP_UI.CURRENT_TIME,
            RHAP_UI.DURATION
          ]
        }
      />
    </div>

  )
}

export default Audio;