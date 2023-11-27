import React, { useState } from 'react';
import { Upload, Button, Input, Space, Spin, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import ConditionallyRender from '../../General/ConditionallyRender';

interface FileInputProps {
  onFileUploaded?: (file: File) => void;
}

const FileInput: React.FC<FileInputProps> = ({ onFileUploaded }) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  const handleUpload = async (newFile: File) => {
    try {
      // Simulating file upload process using setTimeout
      setUploading(true);
      setTimeout(() => {
        setUploading(false);
        setFile(newFile);
        message.success('File uploaded successfully!');
        if (onFileUploaded) {
          onFileUploaded(newFile);
        }
      }, 2000);
    } catch (error) {
      setUploading(false);
      message.error('File upload failed.');
    }
  };

  const uploadProps = {
    beforeUpload: (newFile: File) => {
      setFile(null); // Clear existing file
      handleUpload(newFile);
      return false; // Prevent default upload behavior
    },
    accept: 'audio/*', // Restrict to audio files
    showUploadList: false,
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input
        placeholder="Upload Audio File"
        value={file?.name || ''}
        onClick={() => document.querySelector('.ant-upload input')?.click()}
        readOnly
        style={{ width: '100%' }}
        addonAfter={
          <Upload {...uploadProps}>
            <Button style={{ paddingLeft: 0, paddingRight: 0 }} type="text">
              <ConditionallyRender condition={!uploading} fallback={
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

export default FileInput;
