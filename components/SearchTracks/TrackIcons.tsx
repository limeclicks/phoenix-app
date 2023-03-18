import React from "react";
import { Dropdown, Tooltip, Row, Col } from "react-bootstrap";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import { ITrack } from "../../store/tracksSlice";
import AddToFavorites from "./AddToFavorites";
import TrackInfo from "./TrackInfo";
import SimilarSearch from "./SimilarSearch";
import AddToPlaylist from "../Playlists/AddToPlaylist";
import AddToCart from "../Cart/AddToCart";
import DownloadIcon from "../Download/DownloadIcon";

interface ITrackProps {
  track: ITrack;
}

const TrackIcons = ({ track }: ITrackProps) => {
  return (
    <>
      <div className="rowParticipant controls">
        <SimilarSearch track={track} />
        <DownloadIcon track={track} />
        <AddToPlaylist track={track} />
        <AddToFavorites id={track.id} />
        <TrackInfo track={track} />
        <AddToCart track={track} />
        <Dropdown>
          <OverlayTrigger overlay={<Tooltip>More</Tooltip>}>
            <Dropdown.Toggle
              variant=""
              id="dropdown-autoclose-true dropdown-button-drop-up"
            >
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
            </Dropdown.Toggle>
          </OverlayTrigger>
          <Dropdown.Menu>
            <Dropdown.Item>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16.927"
                height="17.134"
                viewBox="0 0 16.927 17.134"
              >
                <g
                  id="Interface-Essential_Share_share-2"
                  data-name="Interface-Essential / Share / share-2"
                  transform="translate(-518 -3841.793)"
                >
                  <g
                    id="Group_395"
                    data-name="Group 395"
                    transform="translate(518.5 3842.5)"
                  >
                    <g id="share-2">
                      <path
                        id="Shape_1972"
                        data-name="Shape 1972"
                        d="M528.887,3851.192v9a.693.693,0,0,1-.693.693h-9a.693.693,0,0,1-.692-.693v-9a.693.693,0,0,1,.692-.692h2.77"
                        transform="translate(-518.5 -3844.96)"
                        fill="none"
                        stroke="#fff"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                      />
                      <path
                        id="Shape_1973"
                        data-name="Shape 1973"
                        d="M537.5,3842.5l2.77,2.77-2.77,2.77"
                        transform="translate(-524.343 -3842.5)"
                        fill="none"
                        stroke="#fff"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                      />
                      <path
                        id="Shape_1974"
                        data-name="Shape 1974"
                        d="M536.887,3846.5h-6.578a3.808,3.808,0,0,0-3.809,3.809v1.039"
                        transform="translate(-520.96 -3843.73)"
                        fill="none"
                        stroke="#fff"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                      />
                    </g>
                  </g>
                </g>
              </svg>
              <span>Share</span>
            </Dropdown.Item>

            {/* <Dropdown.Item>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15.432"
                height="16.579"
                viewBox="0 0 15.432 16.579"
              >
                <g
                  id="Music-Audio_Modern-Music_modern-music-dj"
                  data-name="Music-Audio / Modern-Music / modern-music-dj"
                  transform="translate(-343.015 -1624.558)"
                >
                  <g
                    id="Social-Medias-Rewards-Rating_Social-Profile_social-profile-avatar"
                    data-name="Social-Medias-Rewards-Rating / Social-Profile / social-profile-avatar"
                    transform="translate(170.108 1540.602)"
                  >
                    <g id="Group" transform="translate(173.415 84.471)">
                      <g id="social-profile-avatar">
                        <path
                          id="Shape"
                          d="M182.888,100.035v-2.03h.677a2.03,2.03,0,0,0,2.03-2.03v-2.03h1.9a.338.338,0,0,0,.32-.441c-1.269-3.927-2.186-8.143-6.375-8.909a6.759,6.759,0,0,0-8,5.856,6.583,6.583,0,0,0,2.678,5.935v3.646"
                          transform="translate(-173.415 -84.471)"
                          fill="none"
                          stroke="#fff"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1"
                        />
                      </g>
                    </g>
                    <path
                      id="Shape_186"
                      data-name="Shape 186"
                      d="M189.571,568.73V574.8"
                      transform="translate(-9.341 -479.918)"
                      fill="none"
                      stroke="#fff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                    <path
                      id="Shape_187"
                      data-name="Shape 187"
                      d="M192.636,571.73h-6.066"
                      transform="translate(-9.373 -479.885)"
                      fill="none"
                      stroke="#fff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                  </g>
                </g>
              </svg>
              <span>Unfollow Artist</span>
            </Dropdown.Item>

            <Dropdown.Item>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15.432"
                height="16.579"
                viewBox="0 0 15.432 16.579"
              >
                <g
                  id="Music-Audio_Modern-Music_modern-music-dj"
                  data-name="Music-Audio / Modern-Music / modern-music-dj"
                  transform="translate(-343.015 -1624.558)"
                >
                  <g
                    id="Social-Medias-Rewards-Rating_Social-Profile_social-profile-avatar"
                    data-name="Social-Medias-Rewards-Rating / Social-Profile / social-profile-avatar"
                    transform="translate(170.108 1540.602)"
                  >
                    <g id="Group" transform="translate(173.415 84.471)">
                      <g id="social-profile-avatar">
                        <path
                          id="Shape"
                          d="M182.888,100.035v-2.03h.677a2.03,2.03,0,0,0,2.03-2.03v-2.03h1.9a.338.338,0,0,0,.32-.441c-1.269-3.927-2.186-8.143-6.375-8.909a6.759,6.759,0,0,0-8,5.856,6.583,6.583,0,0,0,2.678,5.935v3.646"
                          transform="translate(-173.415 -84.471)"
                          fill="none"
                          stroke="#fff"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1"
                        />
                      </g>
                    </g>
                    <path
                      id="Shape_186"
                      data-name="Shape 186"
                      d="M189.571,568.73V574.8"
                      transform="translate(-9.341 -479.918)"
                      fill="none"
                      stroke="#fff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                    <path
                      id="Shape_187"
                      data-name="Shape 187"
                      d="M192.636,571.73h-6.066"
                      transform="translate(-9.373 -479.885)"
                      fill="none"
                      stroke="#fff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                  </g>
                </g>
              </svg>
              <span>Follow Artist</span>
            </Dropdown.Item> */}

          </Dropdown.Menu>
        </Dropdown>
      </div>
    </>
  );
};

export default TrackIcons;
