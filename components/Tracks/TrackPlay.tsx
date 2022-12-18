import React from 'react'
import Image from "next/image"
import { useDispatch, useSelector } from 'react-redux'
import ArtistName from './ArtistName'
import { ITrack } from '../../store/tracksSlice'
import PlayIcon from "../../images/playIcon.svg"
import PauseIcon from "../../images/pause.svg"
import { changeTrack, playingStatus } from "../../store/playerSlice"
import { AppDispatch, RootState } from '../../store'

interface ITrackProps {
  music: ITrack;
}

const TrackPlay = ({ music }: ITrackProps) => {
  const { id, isPlaying } = useSelector(
    (state: RootState) => state.player,
  );
  const dispatch = useDispatch<AppDispatch>()
  return (
    <div className='rowParticipant artistName'>
      {music.id === id && isPlaying ? (

        <Image
          src={PauseIcon}
          alt='pauseIcon'
          style={{ width: "40px" }}
          onClick={() => dispatch(playingStatus(false))}
        />

      ) : (

        <Image
          src={PlayIcon}
          alt='playIcon'
          style={{ width: "40px" }}
          onClick={() =>
            dispatch(
              changeTrack({
                id: music.id,
                title: music.title,
                track: music.opusFile,
                peakData: music.peakDataFile,
                artist: music.artist,
                item: music
              }),
            )
          }
        />
      )}

      <div className='playButtonIcon'>
        <span className='PlayTitle'>{music.title}</span>
        <a className='fire'></a>
        <ArtistName artist={music.artist} performedBy={music.performedBy} />
      </div>
    </div>
  )
}

export default TrackPlay