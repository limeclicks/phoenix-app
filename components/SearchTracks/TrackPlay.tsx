import React from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import ArtistName from "./ArtistName";
import { ITrack } from "../../store/tracksSlice";
import PlayIcon from "../../images/playIcon.svg";
import PauseIcon from "../../images/pause.svg";
import { changeTrack, playingStatus } from "../../store/playerSlice";
import { AppDispatch, RootState } from "../../store";
import { Checkbox, Tooltip } from "antd";
import { BiMove } from "react-icons/bi";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { cloneDeep, findIndex } from "lodash";
import { setDrawerStatus, updateItems } from "../../store/playListSlice";
import Link from "next/link";

interface ITrackProps {
  music: ITrack;
  showCheckbox?: Boolean;
  wrapTitle?: Boolean;
  showMoveBtn?: Boolean;
}

const TrackPlay = ({
  music,
  showCheckbox = true,
  wrapTitle = false,
  showMoveBtn = false,
}: ITrackProps) => {
  const { id, isPlaying } = useSelector((state: RootState) => state.player);
  const { drawer, items, canEdit } = useSelector(
    (state: RootState) => state.playList
  );
  const dispatch = useDispatch<AppDispatch>();
  const exists = findIndex(items, (item) => music.id === item.id);

  const updatePlayList = () => {
    let clonedItems = cloneDeep(items);
    if (exists >= 0) {
      clonedItems.splice(exists, 1);
    } else {
      clonedItems.push(music);
    }
    dispatch(updateItems(clonedItems));
    dispatch(setDrawerStatus(true));
  };

  return (
    <div className="rowParticipant artistName">
      {drawer && showCheckbox && (
        <Checkbox onChange={updatePlayList} checked={exists >= 0} />
      )}
      {showMoveBtn && <BiMove size={20} />}
      {music && music.id === id && isPlaying ? (
        <Image
          src={PauseIcon}
          alt="pauseIcon"
          style={{ width: "40px" }}
          onClick={() => dispatch(playingStatus(false))}
        />
      ) : (
        <Image
          src={PlayIcon}
          alt="playIcon"
          style={{ width: "40px" }}
          onClick={() =>
            dispatch(
              changeTrack({
                id: music.id,
                title: music.title,
                track: music.opusFile,
                peakData: music.peakDataFile,
                artist: music.artist,
                item: music,
              })
            )
          }
        />
      )}
      {music && (
        <div className="playButtonIcon">
          <div className='PlayTitle'>
            <Link className={`PlayHref ${wrapTitle && "wrap-txt"}`} href={`/tracks/${music.title.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_").toLowerCase()}/${music.id}`} >
              {music.title}
            </Link>
          </div>
          {!wrapTitle && music.featured && (
            <Tooltip title="Featured">
              <a className="fire" />
            </Tooltip>
          )}
          <ArtistName artist={music.artist} performedBy={music.performedBy} />
        </div>
      )}
    </div>
  );
};

export default TrackPlay;
