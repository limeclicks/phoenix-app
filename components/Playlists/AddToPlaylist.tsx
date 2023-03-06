import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import AuthRequired from "../Auth/AuthRequired";
import { AppDispatch, RootState } from "../../store";
import { updateItems, setDrawerStatus } from "../../store/playListSlice";
import { cloneDeep, findIndex } from "lodash";

const AddToPlaylist = ({ track }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state.playList);
  const exists = findIndex(items, (item) => track.id === item.id);

  const updatePlayList = () => {
    let clonedItems = cloneDeep(items);
    if (exists >= 0) {
      clonedItems.splice(exists, 1);
    } else {
      clonedItems.push(track);
    }
    dispatch(updateItems(clonedItems));
    dispatch(setDrawerStatus(true));
  };

  return (
    <AuthRequired action={updatePlayList}>
      <OverlayTrigger
        overlay={<Tooltip>{exists < 0 ? "Add" : "Remove"} to Playlist</Tooltip>}
      >
        <a>
          {exists < 0 ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="25"
              viewBox="0 0 29.249 29.25"
              style={{ position: "relative", top: "4px" }}
            >
              <g id="icon-add-to-playlist" transform="translate(0.5 0.5)">
                <g
                  id="Group_165"
                  data-name="Group 165"
                  transform="translate(0)"
                >
                  <g id="playlist-add">
                    <path
                      id="Shape_1147"
                      data-name="Shape 1147"
                      d="M217.112,1936.624v-12.282a1.228,1.228,0,0,0-1.228-1.229H196.232a1.227,1.227,0,0,0-1.228,1.229v19.652a1.228,1.228,0,0,0,1.228,1.228h12.282"
                      transform="translate(-195.004 -1923.114)"
                      fill="transparent"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_187"
                      data-name="Oval 187"
                      d="M206.846,1936.8a1.842,1.842,0,1,0-1.842-1.842A1.843,1.843,0,0,0,206.846,1936.8Z"
                      transform="translate(-192.722 -1920.831)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_188"
                      data-name="Oval 188"
                      d="M199.846,1937.8a1.843,1.843,0,1,0-1.842-1.842A1.843,1.843,0,0,0,199.846,1937.8Z"
                      transform="translate(-194.319 -1920.603)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Shape_1148"
                      data-name="Shape 1148"
                      d="M201,1937.484v-7.057a1.229,1.229,0,0,1,.891-1.18l6.141-1.755a1.228,1.228,0,0,1,1.566,1.182v7.583"
                      transform="translate(-193.635 -1922.126)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_189"
                      data-name="Oval 189"
                      d="M214.145,1948.4a6.141,6.141,0,1,0-6.141-6.141A6.142,6.142,0,0,0,214.145,1948.4Z"
                      transform="translate(-192.037 -1920.147)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Shape_1149"
                      data-name="Shape 1149"
                      d="M213,1939.114v4.913"
                      transform="translate(-190.896 -1919.462)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Shape_1150"
                      data-name="Shape 1150"
                      d="M211,1941.114h4.913"
                      transform="translate(-191.352 -1919.006)"
                      fill="none"
                      stroke="#6e7377"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                  </g>
                </g>
              </g>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 29.249 29.25"
            >
              <g id="icon-add-to-playlist" transform="translate(0.5 0.5)">
                <g
                  id="Group_165"
                  data-name="Group 165"
                  transform="translate(0)"
                >
                  <g id="playlist-add">
                    <path
                      id="Shape_1147"
                      data-name="Shape 1147"
                      d="M217.112,1936.624v-12.282a1.228,1.228,0,0,0-1.228-1.229H196.232a1.227,1.227,0,0,0-1.228,1.229v19.652a1.228,1.228,0,0,0,1.228,1.228h12.282"
                      transform="translate(-195.004 -1923.114)"
                      fill="transparent"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_187"
                      data-name="Oval 187"
                      d="M206.846,1936.8a1.842,1.842,0,1,0-1.842-1.842A1.843,1.843,0,0,0,206.846,1936.8Z"
                      transform="translate(-192.722 -1920.831)"
                      fill="none"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_188"
                      data-name="Oval 188"
                      d="M199.846,1937.8a1.843,1.843,0,1,0-1.842-1.842A1.843,1.843,0,0,0,199.846,1937.8Z"
                      transform="translate(-194.319 -1920.603)"
                      fill="none"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Shape_1148"
                      data-name="Shape 1148"
                      d="M201,1937.484v-7.057a1.229,1.229,0,0,1,.891-1.18l6.141-1.755a1.228,1.228,0,0,1,1.566,1.182v7.583"
                      transform="translate(-193.635 -1922.126)"
                      fill="none"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Oval_189"
                      data-name="Oval 189"
                      d="M214.145,1948.4a6.141,6.141,0,1,0-6.141-6.141A6.142,6.142,0,0,0,214.145,1948.4Z"
                      transform="translate(-192.037 -1920.147)"
                      fill="none"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      id="Shape_1150"
                      data-name="Shape 1150"
                      d="M211,1941.114h4.913"
                      transform="translate(-191.352 -1919.006)"
                      fill="none"
                      stroke="#C1D72E"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                  </g>
                </g>
              </g>
            </svg>
          )}
        </a>
      </OverlayTrigger>
    </AuthRequired>
  );
};

export default AddToPlaylist;
