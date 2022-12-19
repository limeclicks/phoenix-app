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
            // playsinline={true}
            src={`https://audiosocket-all-tracks-staging.s3.us-east-1.amazonaws.com/104834020/104834020_randall-crissman_spy.mp3?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjECsaCmFwLXNvdXRoLTEiSDBGAiEA%2FsboZn8VOsknt47etvC7F2SmCoOFx0CI9SDhQAbGnV0CIQDmY9%2F4BaRLjCrU158zfs%2BiFgnuXnWt%2BA5RWqYyEmgUmiqFAwhkEAAaDDM5NDkzOTk1NDQxMyIMJLofAga%2F5JvWPtmDKuICZz9CarUeNffW85N66quLHDr2g7Y4tS5Gmt57X6xaOTWnB49cd79gS5KycrLOQk1CK4Ts678o%2BuASEEiAQ4Gd7O4%2BP77Spg0cw5PMFGH3YgS1b04Cdq3R6Tk%2FnKgQESOlVRwtUtLhTAZxHpMAV4lg8VGMjUHQcTKFPSJA4gW1jtUWkF8Rr4dcp51hntfV30QEcEOpsQRGNufX3tIXfKbFtoQ4mOxfQAmrPENllQ3MGK7Q%2FZlGNiCHwR5THSJThDGINKsSjDTLRUyXFDUUvysFygRYSjINsNQ%2Fi5aULKjIiKvEo31qF8U%2BqH39g4llxlqUwz3a137qEp871v3u2M6z%2FUOx5aQljSi9SCxMorecghBxkuHRUTYY0JBJNINTnvY4I1RgDnTRynAY7QIoNSEWEfU0uA%2Fo8h%2B0C0FHHF2KS6sivFecLnyhNch3GxQmu5RvCdvqq3cFdfGmZrBWE1nM5p8TMPfbgp0GOrICO2lQEvyQnDb3NOEMa5C3GA9F%2F54prUVba4z4Ybtas9FxPx3Veb78wA0lVeLpNzjr%2F%2Fty8MZqzJq3QT1S1awQapvtoJrWr1GRqV4VgYVB23jF1PC1C1Ue78%2FKMXsjPPexyvEtRXc6gDmpLEcZ3kyZqWrRjNwQ1Q31X30B1pmsGOMYdL8w4W4BelOj3jRI9CbnsaS%2BZ9BTRjKrvC47BzQ6q4jbJ95Jq%2F4gvxJ%2BinJR9YE9cBkxNDHdRz2OiCqeN%2FsIf78DqWKfK%2BuUGcB3Mk2BSSQsBGsuoJJoadGtc1SCoPrRXY5gH1K1XijaIZIROMWH%2BTUcxBARtEPz22Oz5%2B28PvkaR8NBHwj7zL9cpjAiOB16C63KgOgWJq73kEsRCMQE4zV587mkZo362rei8T8xOtJG&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20221219T194839Z&X-Amz-SignedHeaders=host&X-Amz-Expires=1800&X-Amz-Credential=ASIAVX5CBOTW26NFF6FS%2F20221219%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Signature=6354d6228968f360bedd9da537356b8b7e611464485d0265858d1bc68462ac68`}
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