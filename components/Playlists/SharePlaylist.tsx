import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { useRouter } from "next/router";
import { Button, Modal, Input } from "antd";
import { FaShare } from "react-icons/fa";
import ShareButtons from "../General/ShareButtons";

const SharePlaylist = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { current } = useSelector((state: RootState) => {
    return state.playList;
  });
  const router = useRouter();
  const { Search } = Input;

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    navigator.clipboard.writeText(`${window.location.origin}${router.asPath}`);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button className="btn btnMainLarge" onClick={showModal}>
        <FaShare /> Share
      </Button>
      <Modal
        title="Share"
        open={isModalOpen}
        centered
        onCancel={handleCancel}
        footer={null}
      >
        {current && (
          <>
            <Search
              value={`${window.location.origin}${router.asPath}`}
              enterButton="Copy"
              size="large"
              onSearch={handleOk}
            />
            <br />
            <br />
            <h5 style={{ textAlign: "center" }}>Share Via </h5>
            <div style={{ textAlign: "center" }}>
              <ShareButtons
                title={current.title}
                url={`${window.location.origin}${router.asPath}`}
              />
            </div>
          </>
        )}
      </Modal>
    </>
  );
};

export default SharePlaylist;
