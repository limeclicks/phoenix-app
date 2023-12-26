import React, { useState } from "react";
import { useRouter } from "next/router";
import { Modal, Input, Button } from "antd";
import { FaShare } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { CopyToClipboard } from "react-copy-to-clipboard";
import ShareButtons from "../General/ShareButtons";
import { setNotification } from "../../store/notificationSlice";

const ShareTrack = ({ title, id }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const { Search } = Input;

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/tracks/${title
        .replace(/[^a-zA-Z0-9 ]/g, "")
        .replace(/ /g, "_")
        .toLowerCase()}/${id}`
    );
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <a onClick={showModal}>
        <FaShare className="share-icon"/> <span>Share</span>
      </a>
      <Modal
        title="Share"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <>
          <Input
            value={`${window.location.origin}/tracks/${title
              .replace(/[^a-zA-Z0-9 ]/g, "")
              .replace(/ /g, "_")
              .toLowerCase()}/${id}`}
            size="large"
          />
          <br />
          <CopyToClipboard
            text={`${window.location.origin}/tracks/${title
              .replace(/[^a-zA-Z0-9 ]/g, "")
              .replace(/ /g, "_")
              .toLowerCase()}/${id}`}
              onCopy={ () => {
                dispatch(
                  setNotification({
                    message: "Copied",
                    description: `Link copied for ${title}.`,
                    type: "success",
                  })
                );
              } }
          >
            <div style={{ textAlign: "center", marginTop: '15px' }}>
              <Button
                size="large"
                type="primary"
                style={{ width: '100%', borderRadius: '25px' }}
              >
                Copy
              </Button>
            </div>
          </CopyToClipboard>
          {/* <h5 style={{ textAlign: "center" }}>Share Via</h5> */}
          {/* <div style={{ textAlign: "center" }}>
            <ShareButtons
              title={title}
              url={`${window.location.origin}/search?query=[{"key":"${id}","value":"${id}","type":"free"}]&sort={"featured":-1,"createdAt":-1}`}
            />
          </div> */}
        </>
      </Modal>
    </>
  );
};

export default ShareTrack;
