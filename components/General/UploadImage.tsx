import { InboxOutlined, PlusOutlined } from "@ant-design/icons";
import { Modal, UploadFile, Upload, Input, Space, Button } from "antd";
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

interface UploadImageProps {
  multiple?: boolean;
  handleUpload: (
    file: RcFile,
    onError: (error: Error) => void,
    onSuccess: (response: any, file: RcFile) => void,
    onProgress?: (event: { percent: number }) => void
  ) => void;
  form: any;
  name: string;
  minWidth?: number;
  minHeight?: number;
  initialValue?: UploadFile[];
  dropbox?: boolean;
  description?: string;
  uploaderType?: "image" | "audio";
  onRemove?: (file: UploadFile) => boolean | Promise<boolean>;
  /** If true, enforce that images be square; defaults to false */
  requireSquare?: boolean;
}

const UploadImage: React.FC<UploadImageProps> = ({
  multiple = false,
  handleUpload,
  form,
  name,
  minWidth = 350,
  minHeight = 350,
  initialValue = [],
  dropbox = false,
  description = "",
  uploaderType = "image",
  onRemove = () => true,
  requireSquare = false,
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [fileList, setFileList] = useState<UploadFile[]>(initialValue);

  useEffect(() => {
    if (initialValue.length > 0 && fileList.length === 0) {
      setFileList(initialValue);
    }
  }, [initialValue, fileList.length]);

  const handleCancel = () => setPreviewOpen(false);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile);
    }
    setPreviewImage(file.url || (file.preview as string));
    setPreviewTitle(file.name || file.url!.split("/").pop()!);
    setPreviewOpen(true);
  };

  const handleChange: UploadProps["onChange"] = ({ fileList: newList }) => {
    setFileList(newList);
  };

  const beforeUpload = (file: RcFile): Promise<RcFile> => {
    // Clear any existing errors:
    form.setFields([{ name, errors: [] }]);

    // 1) Must be an image
    if (!file.type.startsWith("image/")) {
      form.setFields([{ name, errors: ["Only image files are allowed"] }]);
      return Promise.reject();
    }

    // 2) Up to 10 MB
    const isLt10M = file.size / 1024 / 1024 < 10;
    if (!isLt10M) {
      form.setFields([{ name, errors: ["Image must be smaller than 10 MB"] }]);
      return Promise.reject();
    }

    // 3) Read dimensions
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => {
        const img = new Image();
        img.src = reader.result as string;

        img.onload = () => {
          const { width, height } = img;

          // Only enforce squareness if required
          if (requireSquare && width !== height) {
            form.setFields([{ name, errors: ["Image must be square"] }]);
            return reject();
          }

          if (width < minWidth || height < minHeight) {
            form.setFields([{
              name,
              errors: [`Image must be at least ${minWidth}px × ${minHeight}px`],
            }]);
            return reject();
          }

          // ✅ all checks passed
          resolve(file);
        };

        img.onerror = () => {
          form.setFields([{ name, errors: ["Unable to read image dimensions"] }]);
          reject();
        };
      };

      reader.onerror = () => {
        form.setFields([{ name, errors: ["Unable to read file"] }]);
        reject();
      };
    });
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

  // Audio‐only variant
  if (uploaderType === "audio") {
    return (
      <Space direction="vertical" style={{ width: "100%" }}>
        <Input
          placeholder="Upload Audio File"
          value={fileList[0]?.name || ""}
          readOnly
          addonAfter={
            <Upload
              beforeUpload={audioBeforeUpload}
              onChange={handleChange}
              maxCount={1}
              accept="audio/wav,audio/*"
              customRequest={({ file, onError, onSuccess, onProgress }) =>
                // @ts-ignore
                handleUpload(file as RcFile, onError, onSuccess, onProgress)
              }
            >
              <Button type="text">Select Music</Button>
            </Upload >
          }
        />
      </Space >
    );
  }

  // Image variant
  return (
    <ConditionallyRender
      condition={!dropbox}
      fallback={
        <Dragger
          accept="image/*"
          fileList={fileList}
          beforeUpload={beforeUpload}
          onPreview={handlePreview}
          onChange={handleChange}
          onRemove={onRemove}
          maxCount={multiple ? 10 : 1}
          customRequest={({ file, onError, onSuccess, onProgress }) =>
            // @ts-ignore
            handleUpload(file as RcFile, onError, onSuccess, onProgress)
          }
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">
            Click or drag image to this area to upload
          </p>
          <p className="ant-upload-hint">{description}</p>
        </Dragger>
      }
    >
      <Upload
        accept="image/*"
        listType="picture-card"
        fileList={fileList}
        beforeUpload={beforeUpload}
        onPreview={handlePreview}
        onChange={handleChange}
        onRemove={onRemove}
        maxCount={multiple ? 10 : 1}
        customRequest={({ file, onError, onSuccess, onProgress }) =>
          // @ts-ignore
          handleUpload(file as RcFile, onError, onSuccess, onProgress)
        }
      >
        {(!multiple && fileList.length === 1) ? null : uploadButton}
      </Upload >

      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={handleCancel}
      >
        <img alt="preview" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </ConditionallyRender >
  );
};

export default UploadImage;
