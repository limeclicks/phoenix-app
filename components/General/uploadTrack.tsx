import React, { useState } from 'react';
import { Upload, Button, Input, Space, Spin, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import ConditionallyRender from './ConditionallyRender';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

interface FileInputProps {
  onFileUploaded?: (file: File) => void;
}

const uploadTrack: React.FC<FileInputProps> = ({ handleUpload, initialValue }) => {
  const [file, setFile] = useState<File | null>(null);
  const { trackUploading } = useSelector((state: RootState) => state.artist); 

  // const handleUpload = async (newFile: File) => {
  //   try {
  //     // Simulating file upload process using setTimeout
  //     setUploading(true);
  //     setTimeout(() => {
  //       setUploading(false);
  //       setFile(newFile);
  //       message.success('File uploaded successfully!');
  //       if (onFileUploaded) {
  //         onFileUploaded(newFile);
  //       }
  //     }, 2000);
  //   } catch (error) {
  //     setUploading(false);
  //     message.error('File upload failed.');
  //   }
  // };


  const uploadProps = {
    beforeUpload: (newFile: File) => {
      setFile(null); // Clear existing file
      return false; // Prevent default upload behavior
    },
    accept: 'audio/*', // Restrict to audio files
    showUploadList: false,
    customRequest: ({ file, onError, onSuccess, onProgress }) => handleUpload(file, onError, onSuccess, onProgress) 
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input
        placeholder="Upload Audio File"
        value={file?.name || ''}
        readOnly
        style={{ width: '100%' }}
        addonAfter={
          <Upload 
            {...uploadProps}
          >
            <Button style={{ paddingLeft: 0, paddingRight: 0 }} type="text">
              <ConditionallyRender condition={!trackUploading} fallback={
                <Spin />
              }>
                Select Music
                </ConditionallyRender>
            </Button>
          </Upload>
        }
      />
    </Space>
  );
};

export default uploadTrack;
