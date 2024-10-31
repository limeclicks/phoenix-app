import { useRef, useState } from "react";
import { Upload, message, Table, Progress, Button, Modal } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import * as mm from "music-metadata-browser";
import { setShowBulkTrackModal, setUpdateId } from "../../../store/artistSlice";
import { useDispatch, useSelector } from "react-redux";
import { bulkTrackUploader } from "../../../store/services/uploader";
import { useRouter } from "next/router";
import { RootState } from "../../../store";
import { saveTrackAsync } from "../../../store/services/track";
import { setLoadStatus } from "../../../store/tracksSlice";
import { isEmpty } from "lodash";
const { Dragger } = Upload;

const BulkUpload = () => {
  const { showBulkTrackModal } = useSelector(
    (state: RootState) => state.artist
  );
  const [fileList, setFileList] = useState<any[]>([]);
  const albumId = useRouter()?.query?.id as string;

  const dispatch = useDispatch();

  const columns = [
    {
      title: "File Name",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Progress",
      key: "progress",
      render: (_, record) => {
        return <Progress percent={record.percent} />;
      }
    }
  ];

  const createTrack = async (title: string, track: string) => {
    dispatch(
      // @ts-ignore
      saveTrackAsync({
        title: title,
        wavFile: track.split("amazonaws.com/")[1],
        albumId: albumId,
        draft: true
      })
    )
      .then((response) => {
        dispatch(setLoadStatus(true));
        // @ts-ignore
        dispatch(fetchAlbumTrack(albumId));
      })
      .catch((error) => { });
  };

  const handleChange = async ({ fileList }) => {
    const files = await Promise.all(
      fileList.map(async (file) => {
        const metadata = await mm.parseBlob(file.originFileObj);
        let title = metadata.common.title;

        if (isEmpty(title)) {
          title = file.name.replace('.wav', '')
        }

        return {
          ...file,
          uid: file.uid,
          name: file.name,
          status: file.status,
          progress: file.percent,
          file: file,
          title
        };
      })
    );
    setFileList(files);
  };

  const handleUpload = async ({ file, onSuccess }) => {
    const onProgress = (progressEvent) => {
      const percentCompleted = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      setFileList((currentFileList) =>
        currentFileList.map((f) => {
          if (f.uid === file.uid) {
            return { ...f, percent: percentCompleted };
          }
          return f;
        })
      );
    };
    const uploaded = await bulkTrackUploader("music", file, onProgress);
    onSuccess("200");
    message.success(`${file.name} file uploaded successfully.`);

    // Extract title from the uploaded WAV file
    const metadata = await mm.parseBlob(file);
    let title = metadata.common.title;
    if (isEmpty(title)) {
      title = file.name.replace('.wav', '');
    }
    // Create track
    createTrack(title as string, uploaded as string);
  };

  return (
    <>
      {/* <Button
        onClick={() => dispatch(setShowBulkTrackModal(true))}
        type="primary"
        className="me-4"
      >
        Bulk Upload
      </Button> */}
      <Modal
        open={showBulkTrackModal}
        title="Upload Tracks"
        footer={null}
        onCancel={() => dispatch(setShowBulkTrackModal(false))}
      >
        <div className="mt-4">
          <Dragger
            multiple
            fileList={fileList}
            onChange={handleChange}
            showUploadList={false}
            customRequest={({ file, onError, onSuccess, onProgress }) =>
              handleUpload({ file, onSuccess })
            }
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint">Some description</p>
          </Dragger>
        </div>
        <br />
        <Table
          columns={columns}
          dataSource={fileList}
          rowKey="uid"
          pagination={false} // Disable pagination if you want all files to be visible at once
        />
      </Modal>
    </>
  );
};

export default BulkUpload;
