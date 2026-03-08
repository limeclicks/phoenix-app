import React from "react";
import { Dropdown, Tooltip } from "antd";
import { ITrack } from "../../store/tracksSlice";
import AddToFavorites from "./AddToFavorites";
import TrackInfo from "./TrackInfo";
import SimilarSearch from "./SimilarSearch";
import AddToPlaylist from "../Playlists/AddToPlaylist";
import AddToCart from "../Cart/AddToCart";
import DownloadIcon from "../Download/DownloadIcon";
import ShareTrack from "./ShareTrack";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

interface ITrackProps {
  track: ITrack;
}

const PlayerTrackIcons = ({ track }: ITrackProps) => {
  const { isSFX } = useSelector((state: RootState) => state.search);

  return (
    <>
      <div className="controls-web">
        <div className="rowParticipant controls">
        {!isSFX && <SimilarSearch track={track} />}
        <DownloadIcon track={track} />
        <AddToPlaylist track={track} />
        <AddToFavorites id={track.id} />
        {!isSFX && <TrackInfo track={track} />}
        <AddToCart track={track} />
        <Dropdown
          menu={{
            items: [
              {
                key: 'share',
                label: <ShareTrack title={`Share ${track.title}`} id={track.id} />
              }
            ]
          }}
        >
          <Tooltip title="More">
            <a onClick={(e) => e.preventDefault()}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 22 22"
                style={{ position: "relative", top: "3px" }}
              >
                <g id="icon-elipsis" transform="translate(-422 -334)">
                  <path
                    id="Oval_12"
                    data-name="Oval 12"
                    d="M429,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,429,347.25Z"
                    transform="translate(-1 -1)"
                    fill="none"
                    stroke="#6e7377"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                  />
                  <path
                    id="Oval_13"
                    data-name="Oval 13"
                    d="M434,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,434,347.25Z"
                    transform="translate(-1 -1)"
                    fill="none"
                    stroke="#6e7377"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                  />
                  <path
                    id="Oval_14"
                    data-name="Oval 14"
                    d="M439,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,439,347.25Z"
                    transform="translate(-1 -1)"
                    fill="none"
                    stroke="#6e7377"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                  />
                  <path
                    id="Oval_15"
                    data-name="Oval 15"
                    d="M433,355.5A10.5,10.5,0,1,0,422.5,345,10.5,10.5,0,0,0,433,355.5Z"
                    fill="none"
                    stroke="#6e7377"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                  />
                </g>
              </svg>
            </a>
          </Tooltip>
        </Dropdown>
        </div>
      </div>

      <div className="controls-mob">      
        <div className="rowParticipant controls">
            {!isSFX && <TrackInfo track={track} />}
            <AddToCart track={track} />
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'share',
                    label: <ShareTrack title={`Share ${track.title}`} id={track.id} />
                  },
                  {
                    key: 'similar',
                    label: (
                      <>
                        {!isSFX && <SimilarSearch track={track} />}
                        <span className="span-text">Track</span>
                      </>
                    )
                  },
                  {
                    key: 'download',
                    label: (
                      <>
                        <DownloadIcon track={track} />
                        <span className="span-text">Download</span>
                      </>
                    )
                  },
                  {
                    key: 'playlist',
                    label: (
                      <>
                        <AddToPlaylist track={track} />
                        <span className="span-text">Add To Playlist</span>
                      </>
                    )
                  },
                  {
                    key: 'favorites',
                    label: (
                      <>
                        <AddToFavorites id={track.id} />
                        <span className="span-text">Add To Favorites</span>
                      </>
                    )
                  }
                ]
              }}
            >
            <Tooltip title="More">
                <a onClick={(e) => e.preventDefault()}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    style={{ position: "relative", top: "3px" }}
                >
                    <g id="icon-elipsis" transform="translate(-422 -334)">
                    <path
                        id="Oval_12"
                        data-name="Oval 12"
                        d="M429,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,429,347.25Z"
                        transform="translate(-1 -1)"
                        fill="none"
                        stroke="#6e7377"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                    />
                    <path
                        id="Oval_13"
                        data-name="Oval 13"
                        d="M434,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,434,347.25Z"
                        transform="translate(-1 -1)"
                        fill="none"
                        stroke="#6e7377"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                    />
                    <path
                        id="Oval_14"
                        data-name="Oval 14"
                        d="M439,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,439,347.25Z"
                        transform="translate(-1 -1)"
                        fill="none"
                        stroke="#6e7377"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                    />
                    <path
                        id="Oval_15"
                        data-name="Oval 15"
                        d="M433,355.5A10.5,10.5,0,1,0,422.5,345,10.5,10.5,0,0,0,433,355.5Z"
                        fill="none"
                        stroke="#6e7377"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                    />
                    </g>
                </svg>
                </a>
            </Tooltip>
            </Dropdown>
        </div>
      </div>
    </>
  );
};

export default PlayerTrackIcons;
