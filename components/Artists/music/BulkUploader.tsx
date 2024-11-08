import React, { useEffect, useState } from "react";
import {
  Button,
  Form,
  Input,
  Select,
  Upload,
  Checkbox,
  Col,
  Row,
  InputNumber,
  Card,
  message,
  Tooltip,
} from "antd";
import { InboxOutlined, CloseOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { saveTrackAsync } from "../../../store/services/artist";
import * as mm from "music-metadata-browser";
import { isEmpty, uniqueId } from "lodash";
import { UploadFile, RcFile } from "antd/lib/upload/interface";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import { uploader } from "../../../store/services/uploader";
import { useRouter } from "next/router"; // Import useRouter from Next.js

const { Dragger } = Upload;

interface Collaborator {
  _id: string;
  type: string; // e.g., 'writer', 'publisher'
  firstName?: string;
  lastName?: string;
  entityName?: string; // For publishers
}

interface UserCollaborator {
  collaborator: Collaborator;
}

interface User {
  publisherPRO: string;
  _id: string;
  firstName: string;
  lastName: string;
  collaborators: UserCollaborator[];
}

interface TrackData {
  file: File;
  title: string;
  bitrate: string | null;
  haveLyrics: boolean;
  lyrics: string;
  uid: string; // Added uid to match with fileList
  wavFile: string | null; // Added wavFile
}

interface BulkUploadProps {
  albumId: string;
  showUploader?: boolean;
}

// Define the Format interface with the necessary properties
interface Format {
  sampleRate?: number;
  bitsPerSample?: number;
  numberOfChannels?: number;
}

const BulkUpload: React.FC<BulkUploadProps> = ({
  albumId,
  showUploader = true,
}) => {
  const [tracksData, setTracksData] = useState<TrackData[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploadingInProgress, setUploadingInProgress] = useState<boolean>(false);
  const [percentageValidationError, setPercentageValidationError] = useState<{
    [key: string]: string;
  }>({});
  const [isDraft, setIsDraft] = useState<boolean>(false);
  const user = useSelector((state: RootState) => state.auth.user) as User;
  const loading = useSelector((state: RootState) => state.artist.loading);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const router = useRouter(); // Initialize router from Next.js

  const collaboratorOptions =
    user?.collaborators
      ?.filter((c: UserCollaborator) => c?.collaborator?.type !== "publisher")
      .map((c: UserCollaborator) => ({
        label: `${c?.collaborator.firstName} ${c?.collaborator.lastName}`,
        value: c?.collaborator._id,
      })) || [];

  const publisherOptions =
    user?.collaborators
      ?.filter((c: UserCollaborator) => {
        // Check if the collaborator is of type "publisher"
        const isPublisher = c?.collaborator?.type === "publisher";

        // Check if the collaborator should be excluded
        const shouldExclude =
          user?.publisherPRO === "USA - ASCAP" &&
          c?.collaborator?._id === user?._id;

        // Include only if it's a publisher and not excluded
        return isPublisher && !shouldExclude;
      })
      .map((c: UserCollaborator) => ({
        label: isEmpty(c?.collaborator.entityName)
          ? `${c?.collaborator.firstName} ${c?.collaborator.lastName}`
          : `${c?.collaborator.entityName}`,
        value: c?.collaborator._id,
      })) || [];
  const calculateBitrate = (format: Format): string | null => {
    const { sampleRate, bitsPerSample, numberOfChannels } = format;
    if (sampleRate && bitsPerSample && numberOfChannels) {
      const bitrate = (
        (sampleRate * bitsPerSample * numberOfChannels) /
        1000
      ).toFixed(2);
      return bitrate;
    }
    return null;
  };

  const handleFileChange = (info: { fileList: UploadFile[] }) => {
    setFileList(info.fileList);
  };

  const handleBeforeUpload = async (file: RcFile) => {
    const existingTrack = tracksData.find((track) => track.uid === file.uid);
    if (existingTrack) {
      return false; // Skip processing
    }

    try {
      const metadata = await mm.parseBlob(file);
      const fileNameWithoutExtension = file.name.replace(/\.[^/.]+$/, "");
      const title = (metadata.common.title || fileNameWithoutExtension).trim();
      const bitrate = calculateBitrate(metadata.format);
      const newTrack: TrackData = {
        file,
        title,
        bitrate,
        haveLyrics: false,
        lyrics: "",
        uid: file.uid,
        wavFile: null,
      };
      setTracksData((prevTracksData) => [...prevTracksData, newTrack]);
    } catch (error) {
      console.error("Error parsing metadata for file", file.name, error);
    }

    return true; // Allow upload
  };

  useEffect(() => {
    const uploading = fileList.some((file) => file.status === "uploading");
    setUploadingInProgress(uploading);
  }, [fileList]);

  const handleUploadTrack = async (options: any) => {
    const { file, onError, onSuccess } = options;

    const rcFile = file as RcFile;
    const uid = rcFile.uid;

    const fileName = `${Date.now()}${uniqueId()}.wav`;

    // Construct the S3 file key (path)
    const todayStr = new Date()
      .toDateString()
      .toLocaleLowerCase()
      .replace(/ /g, "_");
    const fileKey = fileName;

    if (!user || !user._id) {
      onError("User ID is missing.");
      return;
    }

    try {
      const trackUrl = await uploader(
        "tracks",
        {
          filename: fileKey,
          filetype: "audio/wav",
          // @ts-ignore
          src: rcFile,
          userId: user._id,
        },
        "artist",
        true
      );

      if (typeof trackUrl !== "string") {
        throw new Error("Upload failed: trackUrl is not a string");
      }

      // Update tracksData with the trackUrl and wavFile
      setTracksData((prevTracksData) => {
        const updatedTracksData = prevTracksData.map((trackData) => {
          if (trackData.uid === uid) {
            return {
              ...trackData,
              wavFile: trackUrl.split('s3.amazonaws.com/')[1],
            };
          }
          return trackData;
        });
        return updatedTracksData;
      });

      onSuccess("Upload successful");
    } catch (error) {
      onError((error as Error).toString());
    }
  };

  const handleSubmit = async (values: any) => {
    const allUploaded = tracksData.every(
      (track) => track.wavFile
    );
    debugger

    if (!allUploaded) {
      message.error("Please wait until all files are uploaded.");
      return;
    }

    setUploadingInProgress(true);
    try {
      const updatedTracksData = [...tracksData];
      // Validate that at least one writer is selected
      const selectedCollaborators = user?.collaborators.filter(
        (obj: UserCollaborator) =>
          values.collaborators.includes(obj.collaborator._id)
      );

      if (
        !selectedCollaborators.some(
          (collab: UserCollaborator) =>
            collab.collaborator.type.toLowerCase() === "writer"
        )
      ) {
        form.setFields([
          {
            name: ["collaborators"],
            errors: ["At least one writer is required"],
          },
        ]);
        setUploadingInProgress(false);
        return;
      }

      // Validate percentages
      const collaboratorTotal = calculateTotalPercentage(
        values.collaboratorPercentages
      );
      if (collaboratorTotal !== 100) {
        setPercentageValidationError((prevErrors) => ({
          ...prevErrors,
          ["collaboratorPercentages"]: "The total percentage should be 100%",
        }));
        setUploadingInProgress(false);
        return;
      }

      // Only validate publishers if any are selected
      if (values.publishers && values.publishers.length > 0) {
        const publisherTotal = calculateTotalPercentage(
          values.publisherPercentages
        );
        if (publisherTotal !== 100) {
          setPercentageValidationError((prevErrors) => ({
            ...prevErrors,
            ["publisherPercentages"]: "The total percentage should be 100%",
          }));
          setUploadingInProgress(false);
          return;
        }
      }

      // Collect all promises
      const promises = [];

      for (let index = 0; index < updatedTracksData.length; index++) {
        const trackData = updatedTracksData[index];
        const trackValues = values.tracks[index];

        // Files are already uploaded, no need to upload here
        if (!trackData.wavFile) {
          // This should not happen, but handle it just in case
          message.error("File upload incomplete for some tracks.");
          setUploadingInProgress(false);
          return;
        }

        // Prepare data for submission
        const collaborators = values.collaborators.map((id: string) => ({
          id,
          percentage: values.collaboratorPercentages[id],
        }));

        const publishers =
          values.publishers?.map((id: string) => ({
            id,
            percentage: values.publisherPercentages[id],
          })) || [];

        const body = {
          albumId: albumId,
          title: trackValues.title,
          draft: isDraft,
          wavFile: trackData.wavFile,
          collaborators,
          publishers,
          lyrics: trackValues.lyrics,
          ExplicitTrack: values.ExplicitTrack || false,
          PublicDomain: values.PublicDomain || false,
          haveLyrics: trackValues.haveLyrics || false,
        };

        // Submit each track by dispatching the action
        // @ts-ignore
        const promise = dispatch(saveTrackAsync(body));
        // @ts-ignore
        promises.push(promise);
      }

      // Wait for all promises to settle
      const results = await Promise.allSettled(promises);

      // Handle results
      const errors = results.filter((result) => result.status === "rejected");
      if (errors.length > 0) {
        // Handle errors
        message.error("Some tracks failed to save.");
        console.error("Error submitting tracks", errors);
      } else {
        message.success("All tracks saved successfully.");

        // Navigate back to the music page and reload data
        router.push(`/artists/tracks/${albumId}`);
      }

      setTracksData(updatedTracksData);
      form.resetFields();
      setUploadingInProgress(false);
    } catch (error) {
      console.error("Error submitting tracks", error);
      setUploadingInProgress(false);
    }
  };

  const calculateTotalPercentage = (percentages: {
    [key: string]: number;
  }): number => {
    return Object.values(percentages || {}).reduce(
      (total, value) => total + (value || 0),
      0
    );
  };

  const getCollaboratorName = (id: string): string => {
    const collaborator = collaboratorOptions.find((c) => c.value === id);
    return collaborator ? collaborator.label : "Unknown Collaborator";
  };

  const getPublisherName = (id: string): string => {
    const publisher = publisherOptions.find((p) => p.value === id);
    return publisher ? publisher.label : "Unknown Publisher";
  };

  const handleCollaboratorChange = (selectedItems: string[]) => {
    form.setFieldsValue({
      collaboratorPercentages: {},
    });
    setPercentageValidationError((prevErrors) => ({
      ...prevErrors,
      ["collaboratorPercentages"]: "",
    }));
  };

  const handlePublisherChange = (selectedItems: string[]) => {
    form.setFieldsValue({
      publisherPercentages: {},
    });
    setPercentageValidationError((prevErrors) => ({
      ...prevErrors,
      ["publisherPercentages"]: "",
    }));
  };

  const validateTotalPercentage = (field: string) => {
    const percentages = form.getFieldValue([field]) || {};
    const totalPercentage = calculateTotalPercentage(percentages);
    if (totalPercentage !== 100) {
      setPercentageValidationError((prevErrors) => ({
        ...prevErrors,
        [`${field}`]: "The total percentage should be 100%",
      }));
    } else {
      setPercentageValidationError((prevErrors) => ({
        ...prevErrors,
        [`${field}`]: "",
      }));
    }
  };

  const handleHaveLyricsChange = (e: CheckboxChangeEvent, index: number) => {
    form.setFieldsValue({
      tracks: {
        ...form.getFieldValue("tracks"),
        [index]: {
          ...form.getFieldValue("tracks")[index],
          haveLyrics: e.target.checked,
        },
      },
    });
  };

  // Modified function to handle removing a track
  const handleRemoveTrack = (indexToRemove: number) => {
    const uidToRemove = tracksData[indexToRemove].uid;

    const updatedTracksData = tracksData.filter(
      (_, index) => index !== indexToRemove
    );
    setTracksData(updatedTracksData);

    const updatedFileList = fileList.filter((file) => file.uid !== uidToRemove);
    setFileList(updatedFileList);

    // Remove the track's form fields
    const tracks = form.getFieldValue("tracks") || [];
    tracks.splice(indexToRemove, 1);
    form.setFieldsValue({ tracks });
  };

  return (
    <div>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="musicFiles"
          label="Select Music Files"
          rules={[{ required: true, message: "Please upload music files." }]}
        >
          <Dragger
            name="files"
            multiple
            accept=".wav"
            beforeUpload={handleBeforeUpload}
            onChange={handleFileChange}
            fileList={fileList}
            customRequest={handleUploadTrack}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag WAV files to this area to upload
            </p>
          </Dragger>
        </Form.Item>

        {/* Render track cards before global form fields */}
        <Row gutter={[16, 16]}>
          {tracksData.map((trackData, index) => (
            <Col key={trackData.uid} xs={24} sm={12} md={8} lg={6}>
              <Card
                title={`Track ${index + 1}: ${trackData.title}`}
                extra={
                  <Button
                    type="text"
                    icon={<CloseOutlined />}
                    onClick={() => handleRemoveTrack(index)}
                  />
                }
                style={{ marginBottom: 16 }}
              >
                <Form.Item
                  name={["tracks", index, "title"]}
                  label="Title"
                  initialValue={trackData.title}
                  rules={[{ required: true, message: "Title is required" }]}
                >
                  <Input placeholder="Title" />
                </Form.Item>

                {/* Does this track have lyrics? */}
                <Form.Item
                  name={["tracks", index, "haveLyrics"]}
                  label="Does this track have lyrics?"
                  valuePropName="checked"
                >
                  <Checkbox
                    onChange={(e) => handleHaveLyricsChange(e, index)}
                  />
                </Form.Item>

                {form.getFieldValue(["tracks", index, "haveLyrics"]) && (
                  <Form.Item
                    name={["tracks", index, "lyrics"]}
                    label="Lyrics"
                    rules={[
                      {
                        required: true,
                        message: "Please input the lyrics of the song",
                      },
                    ]}
                  >
                    <Input.TextArea rows={4} placeholder="Enter lyrics here" />
                  </Form.Item>
                )}
              </Card>
            </Col>
          ))}
        </Row>

        {/* Now render the global form fields in three cards */}
        <Row gutter={[16, 16]} style={{ display: "flex" }}>
          {/* First Card: Select Writers and Percentages */}
          <Col
            xs={24}
            sm={24}
            md={8}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <Card
              style={{ marginBottom: 16, flex: 1 }}
              title={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span>Select Writer&#39;s</span>
                  <Tooltip title="These writer(s) will be applied to all uploaded tracks.">
                    <InfoCircleOutlined style={{ marginLeft: 8, color: 'rgba(0, 0, 0, 0.45)' }} />
                  </Tooltip>
                </div>
              }
            >
              {/* Select Writers */}
              <Form.Item
                name="collaborators"
                label="Select Writers"
                rules={[
                  {
                    required: true,
                    message: "Please select at least one collaborator!",
                  },
                ]}
              >
                <Select
                  mode="multiple"
                  options={collaboratorOptions}
                  onChange={handleCollaboratorChange}
                />
              </Form.Item>

              {/* Collaborator Percentages */}
              {form.getFieldValue("collaborators")?.map((collabId: string) => (
                <Row key={collabId} gutter={24} align="middle">
                  <Col span={12}>
                    <label>{`Percentage for ${getCollaboratorName(
                      collabId
                    )}`}</label>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={["collaboratorPercentages", collabId]}
                      rules={[
                        {
                          required: true,
                          message: "Percentage is required",
                        },
                      ]}
                    >
                      <InputNumber
                        min={1}
                        max={100}
                        addonAfter="%"
                        style={{ width: "100%" }}
                        onChange={() =>
                          validateTotalPercentage("collaboratorPercentages")
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>
              ))}
              {percentageValidationError["collaboratorPercentages"] && (
                <span style={{ color: "red" }}>
                  {percentageValidationError["collaboratorPercentages"]}
                </span>
              )}
            </Card>
          </Col>

          {/* Second Card: Publishers and Percentages */}
          <Col
            xs={24}
            sm={24}
            md={8}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <Card
              style={{ marginBottom: 16, flex: 1 }}
              title={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span>Select Publisher&#39;s</span>
                  <Tooltip title="These publisher(s) will be applied to all uploaded tracks.">
                    <InfoCircleOutlined style={{ marginLeft: 8, color: 'rgba(0, 0, 0, 0.45)' }} />
                  </Tooltip>
                </div>
              }
            >
              {/* Select Publishers */}
              <Form.Item name="publishers" label="Select Publishers">
                <Select
                  mode="multiple"
                  options={publisherOptions}
                  onChange={handlePublisherChange}
                />
              </Form.Item>

              {/* Publisher Percentages */}
              {form.getFieldValue("publishers")?.map((pubId: string) => (
                <Row key={pubId} gutter={24} align="middle">
                  <Col span={12}>
                    <label>{`Percentage for ${getPublisherName(
                      pubId
                    )}`}</label>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={["publisherPercentages", pubId]}
                      rules={[
                        { required: true, message: "Percentage is required" },
                      ]}
                    >
                      <InputNumber
                        min={1}
                        max={100}
                        addonAfter="%"
                        style={{ width: "100%" }}
                        onChange={() =>
                          validateTotalPercentage("publisherPercentages")
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>
              ))}
              {percentageValidationError["publisherPercentages"] && (
                <span style={{ color: "red" }}>
                  {percentageValidationError["publisherPercentages"]}
                </span>
              )}
            </Card>
          </Col>

          {/* Third Card: Explicit Track, Public Domain, Submit Buttons */}
          <Col
            xs={24}
            sm={24}
            md={8}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <Card
              style={{ marginBottom: 16, flex: 1 }}
              title={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span>Save Track&#39;s</span>
                </div>
              }
            >
              {/* Explicit and Public Domain on the same line */}
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="ExplicitTrack" valuePropName="checked">
                    <Checkbox>Explicit</Checkbox>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="PublicDomain" valuePropName="checked">
                    <Checkbox>Public Domain</Checkbox>
                  </Form.Item>
                </Col>
              </Row>

              {/* Submit Buttons */}
              <Form.Item>
                <Row gutter={16} justify="space-between">
                  <Col span={12}>
                    <Button
                      disabled={loading || uploadingInProgress}
                      loading={uploadingInProgress}
                      onClick={() => {
                        setIsDraft(true);
                        form.submit();
                      }}
                      type="primary"
                      style={{
                        backgroundColor: "lightgrey",
                        borderColor: "lightgrey",
                        width: "100%",
                      }}
                    >
                      Save As Draft
                    </Button>
                  </Col>
                  <Col span={12}>
                    <Button
                      disabled={loading || uploadingInProgress}
                      loading={uploadingInProgress}
                      onClick={() => {
                        setIsDraft(false);
                        form.submit();
                      }}
                      type="primary"
                      style={{ width: "100%" }}
                    >
                      Submit For Classification
                    </Button>
                  </Col>
                </Row>
              </Form.Item>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default BulkUpload;
