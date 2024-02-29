import { useRef, useState } from 'react';
import { Upload, message, Table, Progress, Button } from 'antd';
import { InboxOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import * as mm from 'music-metadata-browser'
import AddTrackModal from './AddTrackModal';
import { setShowAddTrackModal, setUpdateId } from '../../../store/artistSlice';
import { useDispatch, useSelector } from 'react-redux';
import { bulkTrackUploader, uploader } from '../../../store/services/uploader';
import { useRouter } from 'next/router';
import { RootState } from '../../../store';
import { saveTrackAsync } from '../../../store/services/artist';

const { Dragger } = Upload;

const BulkUpload = () => {
  const { trackList } = useSelector((state: RootState) => state.artist);
  const [fileList, setFileList] = useState<any[]>([]);
  const albumId = useRouter()?.query?.id;

  const uploader = useRef(null);

  const dispatch = useDispatch();
  const createTrack = async (
    title: string,
    track: string,
  ) => {
    // @ts-ignore
    dispatch(saveTrackAsync({
      title: title,
      wavFile: track,
      albumId: albumId,
    }))
  }

  const handleChange = async ({fileList}) => {
    const files = await Promise.all(fileList.map(async (file) => {
      const metadata = await mm.parseBlob(file.originFileObj);
      const title = metadata.common.title;

      return {
        ...file,
        uid: file.uid,
        name: file.name,
        status: file.status,
        progress: file.percent,
        file: file,
        title
      };
    }));
    setFileList(files);
  }

  const handleUpload = async ({ file, onProgress, onSuccess }) => {
      const uploaded = await bulkTrackUploader('track', file, 'artist', true, onProgress);
      onSuccess('200');
      message.success(`${file.name} file uploaded successfully.`);
      
      // Extract title from the uploaded WAV file
      const metadata = await mm.parseBlob(file);
      const title = metadata.common.title;

      // Create track
      createTrack(title as string, uploaded as string);
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Progress',
      dataIndex: 'progress',
      key: 'progress',
      render: (text, record) => (
        <Progress percent={record.progress} status={record?.status} />
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => (
        <span>
          <Button disabled={record.status === 'uploading'} type="primary" icon={<EditOutlined />} onClick={() => {
            const index = fileList.findIndex((r) => r.uid === record.uid);
            console.log("trackList[index]?.id:::", trackList[index]?.id);
            dispatch(setUpdateId(trackList[index]?.id));
            handleEdit(record)
            }}>
            Edit
          </Button>
          <Button disabled={record.status === 'uploading'} type="ghost" icon={<DeleteOutlined />} onClick={() => handleDelete(record)}>
            Delete
          </Button>
        </span>
      ),
    },
  ];

  const handleEdit = (record) => {
    dispatch(setShowAddTrackModal(true));
  };

  const handleDelete = (record) => {
    // Handle delete action here
  };

  return (
    <div className='mt-4'>
      <h1>Bulk Upload</h1>
      <Dragger 
        multiple
        fileList={fileList}
        onChange={handleChange}
        showUploadList={false}
        customRequest={({ file, onError, onSuccess, onProgress }) =>
          handleUpload({file, onSuccess, onProgress})
        }
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag file to this area to upload</p>
        <p className="ant-upload-hint">
          Some description
        </p>
      </Dragger>
      <div className='mt-4'>
        <Table dataSource={fileList} columns={columns} />
      </div>
      <AddTrackModal albumId={albumId} showUploader={false} />
    </div>
  );
};

export default BulkUpload;
