import React, { useEffect, useRef } from 'react'
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player'
import styles from './styles.module.scss'
import Waveform from './Waveform'
import { RootState } from '../../store'
import { useDispatch, useSelector } from 'react-redux'
import { playingStatus, updateTime, updateDuration, updateSeekTo } from '../../store/playerSlice'
import { isEmpty } from 'lodash'
import TrackInfo from '../Tracks/TrackInfo'
import AddToFavorites from '../Tracks/AddToFavorites'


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
            src={`${process.env.cloudFront}/${track}`}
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
              RHAP_UI.VOLUME_CONTROLS,
              <a className='action-icon' key='audio-player-similar' >
                <svg xmlns="http://www.w3.org/2000/svg" width="26.536" height="26.536" viewBox="0 0 26.536 26.536"><g id="icon-like-tracks" transform="translate(0.5 0.5)"><path id="Path_1" data-name="Path 1" d="M310.243,311.623a10.621,10.621,0,1,0-10.621,10.62A10.623,10.623,0,0,0,310.243,311.623Z" transform="translate(-289 -301)" fill="#fff" stroke="#6e7377" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"></path><line id="Line_2" data-name="Line 2" x2="7.706" y2="6.672" transform="translate(17.624 18.659)" fill="none" stroke="#6e7377" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"></line><g id="Icon_-_Mag-note" data-name="Icon - Mag-note" transform="translate(5.818 5.227)"><path id="Shape_1577" data-name="Shape 1577" d="M244.306,2627.369c0,1.034-1.241,1.871-2.773,1.871s-2.773-.837-2.773-1.871,1.241-1.87,2.773-1.87S244.306,2626.334,244.306,2627.369Z" transform="translate(-238.759 -2618.826)" fill="none" stroke="#6e7377" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"></path><path id="Shape_1578" data-name="Shape 1578" d="M248.693,2622.028v-7.518a1.109,1.109,0,0,1,1.664-.963l2.219,1.27" transform="translate(-243.228 -2613.398)" fill="none" stroke="#6e7377" stroke-linecap="round" stroke-linejoin="round" stroke-width="1"></path></g></g></svg>
              </a>,
              <TrackInfo track={item} />,
              <AddToFavorites id={id} /> 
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