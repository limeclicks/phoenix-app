import React, { useState } from "react";
import baseAxios from "../../store/services/baseAxios";
import { Col, Button, Modal, Row, notification } from "antd";
import { useDispatch, useSelector } from "react-redux";
import JSZip from "jszip";
import { FiDownload } from "react-icons/fi";
import { saveAs } from "file-saver";
import { ThreeCircles } from "react-loader-spinner";
import { AppDispatch, RootState } from "../../store";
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

  const downloadTracks = async (type: string) => {
    let urls;
    if (user && user.canDownload) {
      dispatch(setDownloadPopup(false));
      dispatch(setLoaderStatus(true));
      let filename = current.title;
      if (type === "wav") {
        const resp = await baseAxios.get(
          `/playlists/download/wav/${current._id}`
        );
        urls = resp.data.paths;
      } else {
        urls = current.trackItems.map((track) => {
          return `${process.env.cloudFront}/${track.opusFile}`;
        });
      }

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
          if (type === "wav") {
            return track.id === parseInt(splitPartsUrl[4]);
          } else {
            return track.id === parseInt(splitPartsUrl[3]);
          }
        });
        const dotSplitUrl = url.split(".");
        const extention = dotSplitUrl[dotSplitUrl.length - 1];
        const name = ` Audiosocket_${track.id}_${track.artist}_${
          track.title
        }.${extention.replace("%22", "")}`;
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
            <FiDownload  style={{ marginTop: '-4px', marginRight: '4px', fontSize: '18px' }} />
            Download MP3
          </Button>
        </Col>
        <Col span={12}>
          <Button
            className="btn btnMainLarge"
            onClick={() => downloadTracks("wav")}
          >
            <FiDownload  style={{ marginTop: '-4px', marginRight: '4px', fontSize: '18px' }} />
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
