import React, { useEffect, useState } from "react";
import Ably from "ably";
import { Col, Button, Modal, Row, notification } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { FiDownload } from "react-icons/fi";
import { ThreeCircles } from "react-loader-spinner";
import { AppDispatch, RootState } from "../../store";
import { zipDownload } from "../../store/services/download";
import { setDownloadPopup, setLoaderStatus } from "../../store/playListSlice";

const DownloadPlaylist = () => {
  const { current, loader } = useSelector((state: RootState) => {
    return state.playList;
  });
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const [api, contextHolder] = notification.useNotification();
  const [progress, setProgress] = useState('');

  useEffect(() => {
    if (user) {
      // Initialize the Ably client with promises
      const ably = new Ably.Realtime({ key: process.env.NEXT_PUBLIC_ABLY_KEY });
      const channelName = `user-${user._id}`;
      const channel = ably.channels.get(channelName);

      channel.subscribe("downloadProgress", (message) => {
        setProgress(message.data.message)
      });

      channel.subscribe("downloadComplete", (message) => {
        api.success({
          message: "Download Complete",
          description: `Your download is complete!`,
          placement: "topLeft",
        });
        const downloadLink = document.createElement('a');
        downloadLink.href = message.data.signedUrl;
        downloadLink.download = '';
        downloadLink.click();
        dispatch(setLoaderStatus(false)); 
      });
      return () => {
        channel.unsubscribe("downloadComplete");
      };

    }
  }, [user, dispatch, api]);

  const downloadTracks = async (type: string) => {
    if (user && user.canDownload && user.downloadPlaylist) {
      dispatch(setDownloadPopup(false));
      dispatch(setLoaderStatus(true));
      dispatch(zipDownload({
        type: type,
        playlistId: current._id
      }));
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
            <FiDownload style={{ marginTop: '-4px', marginRight: '4px', fontSize: '18px' }} />
            Download MP3
          </Button>
        </Col>
        <Col span={12}>
          <Button
            className="btn btnMainLarge"
            onClick={() => downloadTracks("wav")}
          >
            <FiDownload style={{ marginTop: '-4px', marginRight: '4px', fontSize: '18px' }} />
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
        <h5>{progress}</h5>
      </Modal>
    </>
  );
};

export default DownloadPlaylist;
