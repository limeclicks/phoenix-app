import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, Space, Table, Spin } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { setShowAddTrackModal, setUpdateId } from '../../../store/artistSlice';
import { deleteTrackAsync } from '../../../store/services/artist';
import { InboxOutlined } from '@ant-design/icons';
import { message, Upload, Progress } from 'antd';

const { Dragger } = Upload;

interface DataType {
  title: string;
  track: string;
  writers: string;
  _id: string;
}

const BulkUploadTable: React.FC = () => {
  const { trackList } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [data, setData] = useState<DataType[]>([]);
  const [fileList, setFileList] = useState<any[]>([]);
  const [uploading, setUploading] = useState<boolean>(false);

  useEffect(() => {
    setData(trackList);
  }, [trackList]);

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id));
    dispatch(setShowAddTrackModal(true));
  };

  const handleFileUpload = (info) => {
    const { status } = info.file;
    if (status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (status === 'done') {
      message.success(`${info.file.name} file uploaded successfully.`);
      setFileList([...fileList, { ...info.file, title: info.file.name }]);
    } else if (status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  };

  const confirm = (id: string) => {
    dispatch(deleteTrackAsync(id));
  };

  const cancel = () => {};

  const customRequest = ({ file, onSuccess }) => {
    setFileList([...fileList, { ...file, percent: 0, uploading: true }]);
    setUploading(true);
    setTimeout(() => {
      setFileList(
        fileList.map((item) =>
          item.uid === file.uid ? { ...file, percent: 100, uploading: false } : item
        )
      );
      onSuccess('ok');
      setUploading(false);
    }, 1000);
  };

  const columns: ColumnsType<DataType> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Track',
      dataIndex: 'track',
      key: 'track',
      render: (track) => (
        <Space size="middle">
          <audio controls>
            <source src={track} type="audio/mpeg" />
          </audio>
        </Space>
      ),
    },
    {
      title: 'Writers',
      dataIndex: 'writers',
      key: 'writers',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button onClick={() => handleUpdate(record._id)} icon={<EditOutlined />} />
          <Popconfirm
            title="Delete this track"
            description="Are you sure to delete this track?"
            onConfirm={() => confirm(record._id)}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Dragger
        name="file"
        multiple
        action="https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188"
        onChange={handleFileUpload}
        customRequest={customRequest}
        showUploadList={false}
      >
        {uploading ? (
          <Spin />
        ) : (
          <>
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">Click or drag audio files to this area to upload</p>
            <p className="ant-upload-hint">
              Support for bulk upload. Strictly prohibited from uploading company data or other banned files.
            </p>
          </>
        )}
      </Dragger>
      <Table columns={columns} dataSource={fileList} />
    </>
  );
};

export default BulkUploadTable;
