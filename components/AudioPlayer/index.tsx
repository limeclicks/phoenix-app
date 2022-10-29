import React from 'react'
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import styles from './styles.module.scss'
import Waveform from './Waveform'
import { useDispatch } from 'react-redux'
import { updateTime } from '../../store/playerSlice'

const Audio = () => {
  const dispatch = useDispatch()

  return (
    <div className={styles.player} >
      <div className={styles.waveform}>
        <Waveform />
      </div>
      <AudioPlayer
        autoPlay
        src="http://localhost:3000/file.mp3"
        onPlay={e => console.log(e)}
        onListen={e => dispatch(updateTime(e.target.currentTime))}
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