import React, { useState } from "react";
import Image from "next/image";
import { Alert, Button, Upload, Modal } from "antd";
import { RcFile, UploadProps } from "antd/es/upload";
import { cloneDeep, findIndex } from "lodash";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadStatus } from "../../store/tracksSlice";
import { updateQuery } from "../../store/searchSlice";
import { fetchTracks } from "../../store/services/track";
import { uploadUserSearch } from "../../store/services/uploader";
import { setStatus } from "../../store/authSlice";
import UploadIcon from "../../images/redesign/upload.svg";

const UploadTrack = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.tracks);
  const { user } = useSelector((state: RootState) => state.auth);
  let search = cloneDeep(useSelector((state: RootState) => state.search));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const beforeUpload = (file: RcFile) => {
    const isAudio = ["audio/mpeg"].includes(file.type); //, "audio/x-wav"
    const isLt15M = file.size / 1024 / 1024 < 15;
    return isAudio && isLt15M;
  };

  const uploadSearchTrack = async (file, onError, onSuccess, onProgress) => {
    dispatch(setLoadStatus(true));
    if (beforeUpload(file)) {
      const filename = Date.now();
      const upload = await uploadUserSearch(
        `file_search_upload/${user?._id}/${filename}`,
        file
      );
      search.query = [
        {
          key: `File: ${filename}`,
          value: `file:${upload}`,
          type: "similar",
        },
      ];
      search.sort = null;
      setIsModalOpen(false);
      dispatch(updateQuery(search));
      dispatch(fetchTracks(search));
      onSuccess("200");
    } else {
      dispatch(setLoadStatus(false));
      setUploadError(
        "You can only upload mp3 and wav and size should be less or equal to 15MB."
      );
      onError(200);
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
    setUploadError("");
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {user ? (
        <>
          <Button
            type="primary"
            className="upload-track-search upload-track-width"
            loading={loading}
            onClick={showModal}
            style={{ background: "#d5e354" }}
          >
            Upload Track
            <Image src={UploadIcon} width={32} alt="upload" />
          </Button>
          <Modal
            title="Load A Track To Find Similar Songs"
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={null}
          >
            <p className="modalBodytext" style={{ marginBottom: "14px" }}>
              Upload MP3, maximum file size allowed 15MB.
            </p>
            <div className="text-center">
              <Upload
                accept=".mp3"
                className="upload-track-search"
                customRequest={({ file, onError, onSuccess, onProgress }) =>
                  uploadSearchTrack(file, onError, onSuccess, onProgress)
                }
              >
                <Button
                  type="primary"
                  className="upload-track-btn"
                  loading={loading}
                  style={{ background: "#d5e354" }}
                >
                  Upload Track
                </Button>
              </Upload>
              {uploadError !== "" && (
                <Alert
                  // className="mt-4"
                  style={{ marginTop: "1.5rem" }}
                  message={uploadError}
                  type="error"
                  showIcon
                />
              )}
            </div>
          </Modal>
        </>
      ) : (
        <Button
          type="primary"
          className="upload-track-search"
          loading={loading}
          onClick={() => dispatch(setStatus("in"))}
          style={{ background: "#d5e354" }}
        >
          Upload Track
          <Image src={UploadIcon} width={32} alt="upload" />
        </Button>
      )}
    </>
  );
};

export default UploadTrack;
