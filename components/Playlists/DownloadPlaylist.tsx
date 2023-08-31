import React, { useState } from "react";
import { Col, Button, Modal, Row, notification } from "antd";
import { useDispatch, useSelector } from "react-redux";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { ThreeCircles } from "react-loader-spinner";
import { AppDispatch, RootState } from "../../store";
import AuthRequired from "../Auth/AuthRequired";
import { bulkDownload } from "../../store/services/download";
import { setDownloadPopup, setLoaderStatus } from "../../store/playListSlice";
import { setNotification } from "../../store/notificationSlice";
import { find } from "lodash";

const DownloadPlaylist = () => {
  const { current, loader } = useSelector((state: RootState) => {
    return state.playList;
  });
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const [api, contextHolder] = notification.useNotification();

  const downloadTracks = (type: string) => {
    if (user && user.canDownload) {
      dispatch(setDownloadPopup(false));
      dispatch(setLoaderStatus(true));
      let filename = current.title;
      const urls = current.trackItems.map((track) => {
        return `${process.env.cloudFront}/${track.opusFile}`;
      });

      const payload = current.trackItems.map((track) => {
        return {
          track: track.id,
          downloadType: "music"
        };
      });
      dispatch(bulkDownload(payload));

      const zip = new JSZip();
      const folder = zip.folder(current.title);

      urls.forEach((url) => {
        const blobPromise = fetch(url).then(function (response) {
          console.log({ response });
          if (response.status === 200 || response.status === 0) {
            return Promise.resolve(response.blob());
          } else {
            return Promise.reject(new Error(response.statusText));
          }
        });
        const splitPartsUrl = url.split("/");
        const track = find(current.trackItems, (track) => {
          return track.id === parseInt(splitPartsUrl[3]);
        });
        const dotSplitUrl = url.split(".");
        const extention = dotSplitUrl[dotSplitUrl.length - 1];
        const name = ` Audiosocket_${track.id}_${track.artist}_${track.title}.${extention}`;
        // @ts-ignore
        folder.file(name, blobPromise);
      });

      zip
        .generateAsync({ type: "blob" })
        .then((blob) => {
          dispatch(setLoaderStatus(false));
          dispatch(
            setNotification({
              message: "Download Ready!",
              description: "Your download has started.",
              type: "success"
            })
          );
          saveAs(blob, filename);
        })
        .catch((e) => {
          dispatch(setLoaderStatus(false));
          dispatch(
            setNotification({
              message: "Download Error!",
              description:
                "Please contact support, there is issue with your download.",
              type: "error"
            })
          );
        });
    } else {
      api["error"]({
        message: "Oops!",
        description:
          "It doesn't look like you have permission to download tracks. To download, you need to have an active subscription or a professional account. If you have one and still cannot download, please contact storefront@audiosocket.com. Thank you!"
      });
    }
  };

  return (
    <>
      {contextHolder}
      <Row gutter={24}>
        <Col span={12}>
          <Button
            className="btn btnMainLarge"
            onClick={() => downloadTracks("mp3")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14.987"
              height="14.189"
              viewBox="0 0 14.987 14.189"
            >
              <g
                id="icon-download"
                transform="translate(0.5 13.689) rotate(-90)"
              >
                <path
                  id="Shape_111"
                  data-name="Shape 111"
                  d="M7.455,2.737V.608A.592.592,0,0,0,6.881,0H.573A.592.592,0,0,0,0,.608V13.379a.592.592,0,0,0,.573.608H6.881a.592.592,0,0,0,.573-.608V11.251"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_112"
                  data-name="Shape 112"
                  d="M0,0H10.9"
                  transform="translate(2.294 6.994)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_113"
                  data-name="Shape 113"
                  d="M2.867,0,0,3.041,2.867,6.081"
                  transform="translate(2.294 3.953)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
              </g>
            </svg>
            Download MP3
          </Button>
        </Col>
        <Col span={12}>
          <Button
            className="btn btnMainLarge"
            onClick={() => downloadTracks("wav")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14.987"
              height="14.189"
              viewBox="0 0 14.987 14.189"
            >
              <g
                id="icon-download"
                transform="translate(0.5 13.689) rotate(-90)"
              >
                <path
                  id="Shape_111"
                  data-name="Shape 111"
                  d="M7.455,2.737V.608A.592.592,0,0,0,6.881,0H.573A.592.592,0,0,0,0,.608V13.379a.592.592,0,0,0,.573.608H6.881a.592.592,0,0,0,.573-.608V11.251"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_112"
                  data-name="Shape 112"
                  d="M0,0H10.9"
                  transform="translate(2.294 6.994)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_113"
                  data-name="Shape 113"
                  d="M2.867,0,0,3.041,2.867,6.081"
                  transform="translate(2.294 3.953)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
              </g>
            </svg>
            Download Wav
          </Button>
        </Col>
      </Row>

      <Modal title="Downloading In Process" open={loader} footer={false}>
        <div style={{ marginLeft: "35%" }}>
          <ThreeCircles
            height="100"
            width="100"
            color="#C1D72E"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            ariaLabel="three-circles-rotating"
            outerCircleColor=""
            innerCircleColor=""
            middleCircleColor=""
          />
        </div>
      </Modal>
    </>
  );
};

export default DownloadPlaylist;
