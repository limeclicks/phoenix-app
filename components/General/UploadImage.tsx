import { InboxOutlined, PlusOutlined } from "@ant-design/icons";
import { Modal, UploadFile, Upload, Input, Space, Spin, Button } from "antd";
import type { UploadProps } from "antd";
import { RcFile } from "antd/es/upload/interface";
import React, { useEffect, useState } from "react";
import ConditionallyRender from "./ConditionallyRender";

const { Dragger } = Upload;

const getBase64 = (file: RcFile): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

const UploadImage = ({
  multiple = false,
  handleUpload,
  form,
  name,
  minWidth = "353px",
  minHeight = "353px",
  initialValue,
  dropbox = false,
  description = '',
  uploaderType = 'image',
  onRemove = () => { },
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handleCancel = () => setPreviewOpen(false);

  useEffect(() => {
    if (initialValue?.length > 0 && fileList.length === 0) {
      setFileList(initialValue)
    }
  }, [initialValue]);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
    setPreviewTitle(
      file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1)
    );
  };

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const beforeUpload = (file: RcFile) => {
    form.setFields([{ name, errors: [] }]);
    const isImage = file.type.includes("image/");
    if (!isImage) {
      form.setFields([{ name, errors: ["Invalid File!"] }]);
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      form.setFields([{ name, errors: ["Image must be smaller than 2Mb"] }]);
    }

    // check for dimensions
    var reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const image = new Image();
      //@ts-ignore
      image.src = e.target.result;

      image.onload = function () {
        //@ts-ignore
        const height = this.height;
        //@ts-ignore
        const width = this.width;

        if (width >= minWidth && height >= minHeight) {
          form.setFields([
            {
              name,
              errors: ["Image size should be greater than 353px x 353px"],
            },
          ]);
        }
      };
    };

    return isImage && isLt2M;
  };

  const audioBeforeUpload = (file: RcFile) => {
    form.setFields([{ name, errors: [] }]);
    const isWav = file.type === "audio/wav" || file.name.toLowerCase().endsWith(".wav");

    if (!isWav) {
      form.setFields([{ name, errors: ["Invalid file type! Only WAV files are allowed."] }]);
      return Upload.LIST_IGNORE;
    }

    return true;
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  if (uploaderType === "audio") {
    return (
      <Space className="single-audio-file" direction="vertical" style={{ width: '100%' }} >
        <Input
          placeholder="Upload Audio File"
          value={fileList?.[0]?.name || ''}
          readOnly
          style={{ width: '100%' }}
          addonAfter={
            <Upload
              beforeUpload={audioBeforeUpload}
              onChange={handleChange}
              maxCount={1}
              accept="audio/wav, audio/wave, audio/x-wav, audio/vnd.wave"
              customRequest={({ file, onError, onSuccess, onProgress }) =>
                handleUpload(file, onError, onSuccess, onProgress)
              }
            >
              <Button style={{ paddingLeft: 0, paddingRight: 0 }} type="text">
                Select Music
              </Button>
            </Upload>
          }
        />
      </Space>
    )
  }

  return (
    <ConditionallyRender condition={!dropbox} fallback={
      <Dragger
        fileList={fileList}
        beforeUpload={beforeUpload}
        onPreview={handlePreview}
        onChange={handleChange}
        onRemove={onRemove}
        maxCount={!multiple ? 1 : 10}
        customRequest={({ file, onError, onSuccess, onProgress }) =>
          handleUpload(file, onError, onSuccess, onProgress)
        }
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag file to this area to upload</p>
        <p className="ant-upload-hint">
          {description}
        </p>
      </Dragger>
    }>
      <Upload
        listType="picture-card"
        fileList={fileList}
        beforeUpload={beforeUpload}
        onPreview={handlePreview}
        onChange={handleChange}
        maxCount={!multiple ? 1 : 10}
        customRequest={({ file, onError, onSuccess, onProgress }) =>
          handleUpload(file, onError, onSuccess, onProgress)
        }
        onRemove={onRemove}
      >
        {!multiple && fileList.length === 1 ? null : uploadButton}
      </Upload>
      <Modal open={previewOpen} title={previewTitle} footer={null} onCancel={handleCancel}>
        <img alt="example" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </ConditionallyRender>
  );
};

UploadImage.defaultProps = {
  minWidth: "353px",
  minHeight: "353px",
  multiple: false,
};

export default UploadImage;
