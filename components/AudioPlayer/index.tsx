import React, { useEffect, useRef } from 'react'
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import styles from './styles.module.scss'
import Waveform from './Waveform'
import { RootState } from '../../store'
import { useDispatch, useSelector } from 'react-redux'
import { playingStatus, updateTime, updateDuration, updateSeekTo } from '../../store/playerSlice'
import { isEmpty } from 'lodash'
import TrackIcons from '../Tracks/TrackIcons'


const Audio = () => {
  const dispatch = useDispatch()
  const { id, title, currentTime, duration, track, isPlaying, seekTo, peakData, item } = useSelector((state: RootState) => state.player)
  const player = useRef()

  useEffect(() => {
    if (seekTo !== 0) {
      // @ts-ignore
      player.current.audio.current.currentTime = (player.current.audio.current.duration * seekTo)
      dispatch(updateSeekTo(0))
    }
  }, [seekTo])

  useEffect(() => {
    if (item) {
      if ((id !== 0) && !isPlaying) {
        // @ts-ignore
        player.current.audio.current.pause()
      } else {
        // @ts-ignore
        player.current.audio.current.play()
      }
    }
  }, [isPlaying])

  return (
    <>
      {
        item &&
        <div className={styles.player} >
          <AudioPlayer
            autoPlay={false}
            playsinline={true}
            src={`https://audiosocket-all-tracks-staging.s3.amazonaws.com/104834020/104834020_randall-crissman_spy.opus`}
            // @ts-ignore
            ref={player}
            layout='horizontal-reverse'
            showJumpControls={false}
            onLoadedMetaData={e => // @ts-ignore  
              e.target && dispatch(updateDuration(e.target.duration))
            }
            onPlay={e => dispatch(playingStatus(true))}
            onPause={e => dispatch(playingStatus(false))}
            onListen={e => // @ts-ignore  
              dispatch(updateTime(e.target.currentTime))
            }
            customProgressBarSection={[
              <div className={styles.waveform} key='audio-player-waveform' >
                {
                  // @ts-ignore 
                  !isEmpty(track) && <Waveform duration={duration} time={currentTime} peakData={peakData} />
                }
              </div>,
              RHAP_UI.PROGRESS_BAR,
              RHAP_UI.CURRENT_TIME,
              <TrackIcons track={item} key='audio-actions' />
            ]}
            customControlsSection={
              [
                <>{title}</>,
                RHAP_UI.MAIN_CONTROLS,

              ]
            }
          />
        </div>
      }
    </>
  )
}

export default Audio;