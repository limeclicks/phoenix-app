import { Col, Modal, Row, Button } from "antd";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import {
  setLoadingStatus,
  setPopupStatus,
  setFileType,
  cleanStatus,
} from "../../store/downloadSlice";
import { displayNotification } from "../../store/notificationSlice";
import { createDownload } from "../../store/services/download";
import TrackPlay from "../SearchTracks/TrackPlay";

const DownloadPopup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { popup, track, loading, downloadable } = useSelector(
    (state: RootState) => state.download
  );
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!loading && downloadable !== "") {
      dispatch(setLoadingStatus(true));
      const link = document.createElement("a");
      link.href = downloadable;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      dispatch(cleanStatus());
    }
  }, [downloadable]);

  const handleCancel = () => {
    if (!loading) {
      dispatch(setPopupStatus(false));
    }
  };

  const downloadRequest = (fileType: string) => {
    dispatch(setLoadingStatus(true));
    dispatch(setFileType(fileType));
    dispatch(
      createDownload({
        track: track?.id,
        downloadType: "music",
      })
    );
  };

  return (
    <Modal
      className="download-modal-pop-up"
      title={`Download Track #${track?.id}`}
      open={popup}
      footer={false}
      onCancel={handleCancel}
      maskClosable={false}
    >
      <Row>
        <Col className="download-track-play" span={12}>
          <TrackPlay
            // @ts-ignore
            music={track}
          />
        </Col>
        <Col span={12} style={{ textAlign: "right" }}>
          {track?.mp3File && (
            <Button
              onClick={() => downloadRequest("mp3")}
              type="primary"
              className="mb-3"
              loading={loading}
            >
              Download MP3
            </Button>
          )}
          {track?.wavFile && !user?.appSumoSubStatus && (
            <Button
              onClick={() => downloadRequest("wav")}
              type="primary"
              loading={loading}
            >
              Download Wav
            </Button>
          )}
        </Col>
      </Row>
    </Modal>
  );
};

export default DownloadPopup;
