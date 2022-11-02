import React from 'react'
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import styles from './styles.module.scss'
import Waveform from './Waveform'
import { RootState } from '../../store'
import { useDispatch, useSelector } from 'react-redux'
import { updateTime, updateDuration } from '../../store/playerSlice'


const Audio = () => {
  const dispatch = useDispatch()
  const { currentTime, duration, track } = useSelector( (state: RootState) => state.player )

  return (
    <div className={styles.player} >
      <div className={styles.waveform}>
        <Waveform duration={duration} time={currentTime} track={track} />
      </div>
      <AudioPlayer
        autoPlay={false}
        src={track}
        onLoadedMetaData={e => // @ts-ignore  
          e.target && dispatch(updateDuration(e.target.duration))
        }
        onPlay={e => console.log(e)}
        onListen={e => // @ts-ignore  
          dispatch(updateTime(e.target.currentTime))
        }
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