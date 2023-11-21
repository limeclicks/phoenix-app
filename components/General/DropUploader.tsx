import React from 'react';
import { InboxOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { message, Upload } from 'antd';

const { Dragger } = Upload;
interface DropUploaderProps {
  multiple: boolean;
  handleUpload: (file, onError, onSuccess, onProgress) => void;
  description: string;
}
const DropUploader: React.FC<DropUploaderProps> = ({ multiple, handleUpload, description }) => {

  const props: UploadProps = {
    name: 'file',
    multiple,
    customRequest: ({ file, onError, onSuccess, onProgress }) => handleUpload(file, onError, onSuccess, onProgress)
  };

  return (
    <Dragger {...props}>
      <p className="ant-upload-drag-icon">
        <InboxOutlined />
      </p>
      <p className="ant-upload-text">Click or drag file to this area to upload</p>
      <p className="ant-upload-hint">
        {description}
      </p>
    </Dragger>
  );
}

export default DropUploader;
