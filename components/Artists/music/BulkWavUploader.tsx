import React, { useState, useCallback, useRef } from "react";
import {
  Button,
  Upload,
  Progress,
  Table,
  message,
  Typography,
  Space,
  Tag,
  Card,
  Divider,
  Steps,
  Result,
  Alert,
} from "antd";
import {
  InboxOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  LoadingOutlined,
  FileOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import { RcFile } from "antd/lib/upload/interface";
import * as mm from "music-metadata-browser";
import axios from "axios";
import { getTracksSignedUrl, bulkCreateLabelTracks, submitLabelMetadataFile } from "../../../store/services/track";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { useRouter } from "next/router";

const { Dragger } = Upload;
const { Title, Text } = Typography;

interface FileItem {
  uid: string;
  name: string;
  size: number;
  sampleRate: number | null;
  status: "validating" | "uploading" | "success" | "error";
  progress: number;
  errorMessage?: string;
  file: File;
  uploadedUrl?: string;
}

interface ExcelFileItem {
  uid: string;
  name: string;
  size: number;
  file: File;
}

const MIN_SAMPLE_RATE = 44100;

const BulkWavUploader: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [fileList, setFileList] = useState<FileItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [excelFile, setExcelFile] = useState<ExcelFileItem | null>(null);
  const [submittingExcel, setSubmittingExcel] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const fileListRef = useRef<FileItem[]>([]);

  // Keep ref in sync with state
  fileListRef.current = fileList;

  const validateWavFile = async (file: File): Promise<{ valid: boolean; sampleRate: number | null; error?: string }> => {
    try {
      const metadata = await mm.parseBlob(file);
      const sampleRate = metadata.format.sampleRate || null;

      if (!sampleRate) {
        return { valid: false, sampleRate: null, error: "Could not read sample rate" };
      }

      if (sampleRate < MIN_SAMPLE_RATE) {
        return {
          valid: false,
          sampleRate,
          error: `Sample rate ${sampleRate}Hz is below minimum ${MIN_SAMPLE_RATE}Hz`,
        };
      }

      return { valid: true, sampleRate };
    } catch (error) {
      return { valid: false, sampleRate: null, error: "Failed to parse audio file" };
    }
  };

  const uploadFile = async (fileItem: FileItem): Promise<string> => {
    const today = new Date().toDateString().toLowerCase().replace(/ /g, "_");
    const filename = `tracks/bulk/${user?._id}/${today}/${Date.now()}_${fileItem.name}`;

    const response = await getTracksSignedUrl(filename);
    const presignedURL = response.data.presignedURL;

    await axios.put(presignedURL, fileItem.file, {
      headers: { "Content-Type": "audio/wav" },
      onUploadProgress: (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
        setFileList((prev) =>
          prev.map((f) =>
            f.uid === fileItem.uid ? { ...f, progress: percent } : f
          )
        );
      },
    });

    return presignedURL.split("?")[0];
  };

  const processAndUploadFile = async (file: RcFile) => {
    const newFile: FileItem = {
      uid: file.uid,
      name: file.name,
      size: file.size,
      sampleRate: null,
      status: "validating",
      progress: 0,
      file: file,
    };

    setFileList((prev) => [...prev, newFile]);

    const validation = await validateWavFile(file);

    if (!validation.valid) {
      setFileList((prev) =>
        prev.map((f) =>
          f.uid === file.uid
            ? {
                ...f,
                sampleRate: validation.sampleRate,
                status: "error" as const,
                errorMessage: validation.error,
              }
            : f
        )
      );
      message.error(`${file.name}: ${validation.error}`);
      return;
    }

    setFileList((prev) =>
      prev.map((f) =>
        f.uid === file.uid
          ? {
              ...f,
              sampleRate: validation.sampleRate,
              status: "uploading" as const,
              progress: 0,
            }
          : f
      )
    );

    try {
      const uploadedUrl = await uploadFile({ ...newFile, sampleRate: validation.sampleRate, status: "uploading" });
      setFileList((prev) =>
        prev.map((f) =>
          f.uid === file.uid
            ? { ...f, status: "success" as const, progress: 100, uploadedUrl }
            : f
        )
      );
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Upload failed";
      setFileList((prev) =>
        prev.map((f) =>
          f.uid === file.uid
            ? { ...f, status: "error" as const, errorMessage: errorMsg }
            : f
        )
      );
      message.error(`${file.name}: Upload failed`);
    }
  };

  const handleBeforeUpload = useCallback((file: RcFile): boolean => {
    if (!file.name.toLowerCase().endsWith(".wav") && file.type !== "audio/wav") {
      message.error(`${file.name} is not a WAV file`);
      return false;
    }

    const isDuplicate = fileListRef.current.some((f) => f.name === file.name && f.size === file.size);
    if (isDuplicate) {
      message.warning(`${file.name} is already in the list`);
      return false;
    }

    processAndUploadFile(file);
    return false;
  }, [user]);

  const handleRemoveFile = useCallback((uid: string) => {
    setFileList((prev) => prev.filter((f) => f.uid !== uid));
  }, []);

  const handleClearAll = () => {
    setFileList((prev) => prev.filter((f) => f.status === "uploading"));
  };

  const handleClearCompleted = () => {
    setFileList((prev) => prev.filter((f) => f.status !== "success"));
  };

  const handleClearErrors = () => {
    setFileList((prev) => prev.filter((f) => f.status !== "error"));
  };

  const getFileNameWithoutExtension = (filename: string): string => {
    return filename.replace(/\.[^/.]+$/, "");
  };

  const handleSubmitTracks = async () => {
    const uploadedFiles = fileList.filter((f) => f.status === "success" && f.uploadedUrl);

    if (uploadedFiles.length === 0) {
      message.warning("No uploaded files to submit");
      return;
    }

    setSubmitting(true);

    try {
      const tracks = uploadedFiles.map((f) => ({
        title: getFileNameWithoutExtension(f.name),
        wavFile: f.uploadedUrl!.replace("https://s3.amazonaws.com/", ""),
      }));

      const response = await bulkCreateLabelTracks(tracks);

      if (response.data instanceof Blob) {
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "bulk_label_tracks_report.xlsx";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        message.success("Tracks submitted successfully! Report downloaded.");
        // Clear files and move to step 2
        setFileList([]);
        setCurrentStep(1);
      } else {
        message.success("Tracks submitted successfully!");
        setFileList([]);
        setCurrentStep(1);
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Failed to submit tracks";
      message.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Excel/Metadata file handlers
  const handleExcelBeforeUpload = useCallback((file: RcFile): boolean => {
    const isExcel = file.name.toLowerCase().endsWith(".xlsx") ||
                    file.name.toLowerCase().endsWith(".xls") ||
                    file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
                    file.type === "application/vnd.ms-excel";

    if (!isExcel) {
      message.error("Please upload an Excel file (.xlsx or .xls)");
      return false;
    }

    setExcelFile({
      uid: file.uid,
      name: file.name,
      size: file.size,
      file: file,
    });

    return false;
  }, []);

  const handleRemoveExcel = () => {
    setExcelFile(null);
  };

  const handleSubmitExcel = async () => {
    if (!excelFile) {
      message.warning("Please select a metadata file first");
      return;
    }

    setSubmittingExcel(true);

    try {
      const response = await submitLabelMetadataFile(excelFile.file);

      // Check content type to determine if it's JSON or CSV
      const contentType = response.headers['content-type'];

      if (contentType && contentType.includes('text/csv')) {
        // Error response - download CSV
        const blob = new Blob([response.data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'metadata_errors.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        message.error("Some tracks had errors. Please check the downloaded CSV file.");
      } else {
        // Success response - parse JSON from blob
        const text = await response.data.text();
        const result = JSON.parse(text);

        if (result.success) {
          message.success(`Successfully updated ${result.updated} tracks!`);
          setExcelFile(null);
          setCurrentStep(2); // Move to completion step
        } else {
          message.error("Failed to update tracks");
        }
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Failed to submit metadata file";
      message.error(errorMsg);
    } finally {
      setSubmittingExcel(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getStatusTag = (item: FileItem) => {
    switch (item.status) {
      case "validating":
        return <Tag icon={<LoadingOutlined spin />} color="processing">Validating</Tag>;
      case "uploading":
        return <Tag icon={<LoadingOutlined spin />} color="processing">Uploading</Tag>;
      case "success":
        return <Tag icon={<CheckCircleOutlined />} color="success">Uploaded</Tag>;
      case "error":
        return <Tag icon={<CloseCircleOutlined />} color="error">Error</Tag>;
      default:
        return null;
    }
  };

  const columns = [
    {
      title: "File Name",
      dataIndex: "name",
      key: "name",
      ellipsis: true,
      render: (name: string) => (
        <Space>
          <FileOutlined />
          <Text ellipsis style={{ maxWidth: 200 }}>{name}</Text>
        </Space>
      ),
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
      width: 100,
      render: (size: number) => formatFileSize(size),
    },
    {
      title: "Sample Rate",
      dataIndex: "sampleRate",
      key: "sampleRate",
      width: 120,
      render: (sampleRate: number | null, record: FileItem) => {
        if (record.status === "validating") return <LoadingOutlined spin />;
        if (!sampleRate) return <Text type="secondary">-</Text>;
        const color = sampleRate >= MIN_SAMPLE_RATE ? "green" : "red";
        return <Text style={{ color }}>{sampleRate} Hz</Text>;
      },
    },
    {
      title: "Status",
      key: "status",
      width: 120,
      render: (_: any, record: FileItem) => getStatusTag(record),
    },
    {
      title: "Progress",
      key: "progress",
      width: 150,
      render: (_: any, record: FileItem) => {
        if (record.status === "uploading" || record.status === "success") {
          return <Progress percent={record.progress} size="small" />;
        }
        if (record.status === "error") {
          return (
            <Text type="danger" ellipsis style={{ maxWidth: 120 }}>
              {record.errorMessage}
            </Text>
          );
        }
        return null;
      },
    },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_: any, record: FileItem) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleRemoveFile(record.uid)}
          disabled={record.status === "uploading" || record.status === "validating"}
        />
      ),
    },
  ];

  const uploadedCount = fileList.filter((f) => f.status === "success").length;
  const errorCount = fileList.filter((f) => f.status === "error").length;
  const uploadingCount = fileList.filter((f) => f.status === "uploading" || f.status === "validating").length;

  const handleStartOver = () => {
    setCurrentStep(0);
    setFileList([]);
    setExcelFile(null);
  };

  // Step 1: WAV Upload
  const renderStep1 = () => (
    <>
      <Text type="secondary">
        Upload multiple WAV files at once. Files must have a sample rate of at least {MIN_SAMPLE_RATE} Hz.
        Files will start uploading automatically after validation.
      </Text>

      <Divider />

      <Dragger
        name="files"
        multiple
        accept=".wav,audio/wav"
        beforeUpload={handleBeforeUpload}
        showUploadList={false}
        style={{ marginBottom: 24 }}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag WAV files to this area</p>
        <p className="ant-upload-hint">
          Support for single or bulk upload. Only WAV files with sample rate {">="} {MIN_SAMPLE_RATE} Hz are accepted.
          <br />
          <strong>Files will upload automatically after validation.</strong>
        </p>
      </Dragger>

      {fileList.length > 0 && (
        <>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <Space size="large" wrap>
              <Text strong>Total: {fileList.length} files</Text>
              <Text type="warning">In Progress: {uploadingCount}</Text>
              <Text style={{ color: "#52c41a" }}>Uploaded: {uploadedCount}</Text>
              <Text type="danger">Errors: {errorCount}</Text>
            </Space>

            <Space wrap>
              <Button onClick={handleClearErrors} disabled={errorCount === 0}>
                Clear Errors
              </Button>
              <Button onClick={handleClearCompleted} disabled={uploadedCount === 0}>
                Clear Completed
              </Button>
              <Button onClick={handleClearAll} disabled={uploadingCount === fileList.length}>
                Clear All
              </Button>
            </Space>
          </div>

          <Table
            columns={columns}
            dataSource={fileList}
            rowKey="uid"
            pagination={fileList.length > 10 ? { pageSize: 10 } : false}
            scroll={{ y: 400 }}
            size="small"
          />
        </>
      )}

      <Divider />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Space>
          <Button shape="round" onClick={() => router.push("/artists/music")}>
            Back to Music
          </Button>
          <Button shape="round" onClick={() => setCurrentStep(1)}>
            Skip to Metadata Upload
          </Button>
        </Space>
        <Button
          type="primary"
          shape="round"
          onClick={handleSubmitTracks}
          loading={submitting}
          disabled={uploadedCount === 0 || submitting || uploadingCount > 0}
        >
          {uploadingCount > 0 ? `Uploading... (${uploadingCount})` : `Submit Tracks (${uploadedCount})`}
        </Button>
      </div>
    </>
  );

  // Step 2: Excel Upload
  const renderStep2 = () => (
    <>
      <Alert
        message="Important: Update Track Metadata"
        description={
          <div style={{ fontSize: 13 }}>
            <span>Fill in all required fields. <strong>One writer required</strong> per track. Ensure correct <strong>AlbumId</strong>.</span>
            <br />
            <span style={{ color: '#666' }}>
              <strong>Date formats:</strong> YYYY-MM-DD (recommended), DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY, YYYY/MM/DD, DD MMM YYYY, DD-MMM-YYYY, MMM DD YYYY, or Excel date cell.
            </span>
          </div>
        }
        type="info"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Text type="secondary">
        Upload the completed metadata file. Make sure you have filled in all required fields in the downloaded template.
      </Text>

      <Divider />

      <Dragger
        name="excelFile"
        multiple={false}
        accept=".xlsx,.xls"
        beforeUpload={handleExcelBeforeUpload}
        showUploadList={false}
        disabled={submittingExcel}
        style={{ marginBottom: 24 }}
      >
        <p className="ant-upload-drag-icon">
          <FileExcelOutlined style={{ color: "#52c41a" }} />
        </p>
        <p className="ant-upload-text">Click or drag metadata file to this area</p>
        <p className="ant-upload-hint">
          Upload the completed metadata file (.xlsx or .xls)
        </p>
      </Dragger>

      {excelFile && (
        <Card size="small" style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Space>
              <FileExcelOutlined style={{ fontSize: 24, color: "#52c41a" }} />
              <div>
                <Text strong>{excelFile.name}</Text>
                <br />
                <Text type="secondary">{formatFileSize(excelFile.size)}</Text>
              </div>
            </Space>
            <Space>
              <Tag icon={<CheckCircleOutlined />} color="success">Ready</Tag>
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={handleRemoveExcel}
                disabled={submittingExcel}
              />
            </Space>
          </div>
        </Card>
      )}

      <Divider />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Button shape="round" onClick={() => setCurrentStep(0)}>
          Back to Track Upload
        </Button>
        <Button
          type="primary"
          shape="round"
          onClick={handleSubmitExcel}
          loading={submittingExcel}
          disabled={!excelFile || submittingExcel}
        >
          Submit Metadata
        </Button>
      </div>
    </>
  );

  // Step 3: Completion
  const renderStep3 = () => (
    <Result
      status="success"
      title="Bulk Upload Complete!"
      subTitle="Your tracks have been submitted successfully. They will be processed and added to your catalog."
      extra={[
        <Button type="primary" shape="round" key="music" onClick={() => router.push("/artists/music")}>
          Go to Music
        </Button>,
        <Button shape="round" key="again" onClick={handleStartOver}>
          Upload More Tracks
        </Button>,
      ]}
    />
  );

  const steps = [
    { title: "Upload Tracks (WAV)" },
    { title: "Upload Metadata" },
    { title: "Complete" },
  ];

  return (
    <div>
      <Card>
        <Title level={4}>Bulk Label Track Uploader</Title>

        <Steps
          current={currentStep}
          items={steps}
          style={{ marginBottom: 24 }}
        />

        {currentStep === 0 && renderStep1()}
        {currentStep === 1 && renderStep2()}
        {currentStep === 2 && renderStep3()}
      </Card>
    </div>
  );
};

export default BulkWavUploader;
