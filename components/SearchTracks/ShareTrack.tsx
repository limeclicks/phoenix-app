import React, { useState } from "react";
import { useRouter } from "next/router";
import { Modal, Input } from "antd";
import { FaShare } from "react-icons/fa";
import ShareButtons from "../General/ShareButtons";

const ShareTrack = ({ title, id }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const { Search } = Input;

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    navigator.clipboard.writeText(`${window.location.origin}/search?query=[{"key":"${id}","value":"${id}","type":"free"}]&sort={"featured":-1,"createdAt":-1}`);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <a onClick={showModal}>
        <FaShare /> Share
      </a>
      <Modal
        title="Share"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <>
          <Search
            value={`${window.location.origin}/search?query=[{"key":"${id}","value":"${id}","type":"free"}]&sort={"featured":-1,"createdAt":-1}`}
            enterButton="Copy"
            size="large"
            onSearch={handleOk}
          />
          <br />
          <br />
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
