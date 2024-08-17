import { Col, Modal, Row, Button, notification } from "antd";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setDownloadPopup } from "../../store/playListSlice";
import DownloadPlaylist from "./DownloadPlaylist";
import AuthRequired from "../Auth/AuthRequired";
import DownloadLowMP3 from "./DownloadLowMP3";

const DownloadPopup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [api, contextHolder] = notification.useNotification();
  const { loading, current, downloadPopup } = useSelector(
    (state: RootState) => state.playList
  );
  const { user } = useSelector(
    (state: RootState) => state.auth
  );
  const handleOpen = () => {
    if (!loading) {
      dispatch(setDownloadPopup(true));
    }
  };

  const handleCancel = () => {
    if (!loading) {
      dispatch(setDownloadPopup(false));
    }
  };

  return (
    <>
      { user && user.downloadPlaylist ?
            <AuthRequired action={handleOpen}>
            {contextHolder}
            <Button className="btn btnMainLarge">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14.987"
                height="14.189"
                viewBox="0 0 14.987 14.189"
              >
                <g id="icon-download" transform="translate(0.5 13.689) rotate(-90)">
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
              Download
            </Button>
          </AuthRequired>
      : <DownloadLowMP3 /> }


      <Modal
        className="download-modal-pop-up"
        title={`Download Playlist ${current.title}`}
        open={downloadPopup}
        centered
        footer={false}
        onCancel={handleCancel}
        maskClosable={false}
      >
        <Row>
          <Col span={24} style={{ textAlign: "right" }}>
            <DownloadPlaylist />
          </Col>
        </Row>
      </Modal>
    </>
  );
};

export default DownloadPopup;
