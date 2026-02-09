import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  UploadFile,
  Radio,
  Checkbox,
  Col,
  Row,
  Space,
  InputNumber,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setUpdateId, setShowAddTrackModal } from "../../../store/artistSlice";
import { AppDispatch, RootState } from "../../../store";
import {
  saveTrackAsync,
  uploadTrackAsync,
} from "../../../store/services/artist";
import { filter, includes, isEmpty, some, uniqueId } from "lodash";
import ConditionallyRender from "../../General/ConditionallyRender";
import UploadImage from "../../General/UploadImage";
import * as mm from "music-metadata-browser";
import { fetchAlbumTrack } from "../../../store/services/track";
import { setLoadStatus } from "../../../store/tracksSlice";
// import { getProfile } from "../../../store/services/profile";

const AddTrackModal = ({ albumId, showUploader = true }) => {
  const [defaultTrack, setDefaultTrack] = useState<Array<UploadFile>>();
  const [uploadingInProgress, setUploadingInProgress] = useState(false);
  const [publishers, setPublishers] = useState([]);
  const [collaborators, setCollaborators] = useState([]);
  // const [selectedProfiles, setSelectedProfiles] = useState([]);
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddTrackModal, loading, track, trackList } =
    useSelector((state: RootState) => state.artist);
  const [percentageValidationError, setPercentageValidationError] = useState({
    collaborator: "",
    publisher: "",
  });

  // const dispatch = useDispatch();
  const dispatch = useDispatch<AppDispatch>();
  const [form] = Form.useForm();
  const { setFieldValue } = form;
  const haveLyrics = Form.useWatch("haveLyrics", form);
  const explicitTrack = Form.useWatch("ExplicitTrack", form);
  const publicDomain = Form.useWatch("PublicDomain", form);

  useEffect(() => {
    if (cover) {
      setFieldValue("cover", cover);
    }
  }, [cover]);

  const handleSubmit = (draft: boolean) => {
    form.validateFields().then((values) => {
      const selectedCollaborators = filter(user?.collaborators, (obj: any) =>
        includes(values.collaborators, obj.collaborator._id)
      );
      if (!some(selectedCollaborators, { collaborator: { type: "writer" } })) {
        form.setFields([
          {
            name: "collaborators",
            errors: ["At least one writer is required"],
          },
        ]);
        return;
      }
      if (calculateTotal("collaboratorPercentage_") > 100) {
        validateTotalPercentage("collaboratorPercentage_");
        return;
      }
      if (calculateTotal("publisherPercentage_") > 100) {
        validateTotalPercentage("publisherPercentage_");
        return;
      }
      const collaborators = values.collaborators.map((id) => ({
        id,
        percentage: values[`collaboratorPercentage_${id}`],
      }));
      const rawPublishers =
        values && values.publishers ? values.publishers : [];
      const publishers = rawPublishers.map((id) => ({
        id,
        percentage: values[`publisherPercentage_${id}`],
      }));

      const body = {
        albumId: albumId,
        title: values.title,
        draft: draft,
        wavFile: track.split("amazonaws.com/")[1],
        track: track,
        collaborators,
        publishers,
        lyrics: values.lyrics,
        ExplicitTrack: !!values.ExplicitTrack,
        PublicDomain: !!values?.PublicDomain,
        haveLyrics: !!+values?.haveLyrics,
      };
      console.log("body:::::", body);

      // @ts-ignore
      dispatch(saveTrackAsync(body))
        .then((response) => {
          dispatch(setLoadStatus(true));
          // @ts-ignore
          dispatch(fetchAlbumTrack(albumId));
        })
        .catch((error) => {});
      form.resetFields();
    });
  };

  const handleExpicitTrack = (e) => {
    setFieldValue("ExplicitTrack", e.target.checked);
  };

  const handlePublicDomain = (e) => {
    setFieldValue("PublicDomain", e.target.checked);
  };

  const closeMusicModal = () => {
    form.resetFields();
    dispatch(setShowAddTrackModal(false));
    dispatch(setUpdateId(""));
  };

  // @ts-ignore
  const handleUploadTrack = async (file, onError, onSuccess, onProgress) => {
    setUploadingInProgress(true);
    const fileName = `${Date.now()}${uniqueId()}.wav`;
    dispatch(
      // @ts-ignore
      uploadTrackAsync({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    )
      .then((response) => {
        setUploadingInProgress(false);
        onSuccess("200");
      })
      .catch((error) => {
        setUploadingInProgress(false);
        onError(error.toString());
      });
  };

  const collaboratorOptions = useMemo(
    () =>
      user?.collaborators
        ?.filter((c: any) => c?.collaborator?.type !== "publisher")
        .filter((c: any) => !(c?.invite?.shouldAgree === true && (c?.invite?.status === "pending" || c?.invite?.status === "sent")))
        .map((c: any) => ({
          label: c?.collaborator.firstName + " " + c?.collaborator.lastName,
          value: c?.collaborator._id,
        })),
    [user?.collaborators]
  );

  // const profile = useSelector((state: RootState) => state.profile);

  // useEffect(() => {
  //   dispatch(getProfile());
  // }, [dispatch]);

  // // Handler for profile change
  // const handleProfileChange = (value) => {
  //   setSelectedProfiles(value); // Store the selected profile ids
  //   console.log("Selected profiles: ", value); // You can use this value to do something else
  // };

  // // Function to map profiles into Select options
  // const generateProfileOptions = (profiles: any[]) => {
  //   return profiles?.map((profileItem) => ({
  //     label: profileItem.artistName, // Label as artist name
  //     value: profileItem._id, // Value as profile ID
  //   }));
  // };

  const publisherOptions = useMemo(
    () =>
      user?.collaborators
        ?.filter((c: any) => {
          if (c?.collaborator?.type !== "publisher") return false;
          if (
            user?.publisherPRO === "USA - ASCAP" &&
            c?.collaborator?._id === user?._id
          ) {
            return false;
          }
          if (c?.invite?.shouldAgree === true && (c?.invite?.status === "pending" || c?.invite?.status === "sent")) return false;
          return true;
        })
        .map((c: any) => ({
          label: isEmpty(c?.collaborator.entityName)
            ? `${c?.collaborator.firstName} ${c?.collaborator.lastName}`
            : `${c?.collaborator.entityName}`,
          value: c?.collaborator._id,
        })),
    [user?.collaborators, user?.publisherPRO]
  );

  const calculateTotal = (prefix) => {
    const type =
      prefix === "collaboratorPercentage_" ? "collaborators" : "publishers";
    const ids = form.getFieldValue(type);
    if (!isEmpty(ids)) {
      return ids.reduce((total, id) => {
        const value = form.getFieldValue(`${prefix}${id}`) || 0;
        return total + value;
      }, 0);
    }
  };

  const validateTotalPercentage = async (prefix) => {
    console.log("validation is working::::", prefix);
    const totalPercentage = calculateTotal(prefix);
    if (totalPercentage !== 100) {
      if (prefix === "collaboratorPercentage_") {
        setPercentageValidationError({
          ...percentageValidationError,
          collaborator: "The total percentage should be 100%",
        });
      } else {
        setPercentageValidationError({
          ...percentageValidationError,
          publisher: "The total percentage should be 100%",
        });
      }
      return;
    }

    setPercentageValidationError({
      ...percentageValidationError,
      collaborator: "",
      publisher: "",
    });
    return Promise.resolve();
  };

  // Publishers and Collaborators IDs for demonstration
  const publisherIds = publisherOptions?.map((option) => option.value);
  const collaboratorIds = collaboratorOptions?.map((option) => option.value);

  useEffect(() => {
    // Trigger validation when form values change
    form.validateFields(publisherIds?.map((id) => `publisherPercentage_${id}`));
    form.validateFields(
      collaboratorIds?.map((id) => `collaboratorPercentage_${id}`)
    );
  }, [form]); // Depend on form to limit effect trigger on mount only

  const handleCollaboratorChange = (selectedItems) => {
    setCollaborators(selectedItems);
  };

  const handlePublisherChange = (selectedItems) => {
    setPublishers(selectedItems);
  };

  return (
    <Modal
      title={
        updateId
          ? `Updating tracks for ${user?.firstName} ${user?.lastName}`
          : `New tracks for ${user?.firstName} ${user?.lastName}`
      }
      open={showAddTrackModal}
      confirmLoading={false}
      onCancel={closeMusicModal}
      footer={
        <div style={{ width: "100%", paddingTop: 10 }}>
          <Row>
            <Col span={12} style={{ textAlign: "left" }}>
              <Button
                disabled={loading || uploadingInProgress}
                loading={loading || uploadingInProgress}
                onClick={() => handleSubmit(true)}
                type="primary"
                style={{
                  backgroundColor: "lightgrey",
                }}
              >
                Save As Draft
              </Button>
            </Col>
            <Col span={12}>
              <Button
                disabled={loading || uploadingInProgress}
                loading={loading || uploadingInProgress}
                onClick={() => handleSubmit(false)}
                type="primary"
              >
                Submit For Classification
              </Button>
            </Col>
          </Row>
        </div>
      }
    >
      <Form
        className="profile-form-vertical"
        name="add-collaborator-form"
        form={form}
        layout="vertical"
        style={{ maxHeight: 550, overflow: "scroll" }}
      >
        <ConditionallyRender condition={showUploader}>
          <Form.Item
            name="musicFile"
            rules={[
              {
                required: false,
                message: "Music Track is required",
              },
            ]}
            label={`Select Music`}
            hasFeedback
          >
            <UploadImage
              name={"musicFile"}
              form={form}
              handleUpload={handleUploadTrack}
              initialValue={defaultTrack}
              uploaderType="audio"
            />
          </Form.Item>
        </ConditionallyRender>
        <Form.Item
          name="title"
          rules={[
            {
              required: true,
              message: "Title is required",
            },
          ]}
          label={`Title`}
          hasFeedback
        >
          <Input placeholder={`Title`} />
        </Form.Item>
        {/* Collaborators Selection */}
        <Form.Item
          name="collaborators"
          label="Select Writer's "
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

        {/* Profile Selection */}
        {/* <Form.Item
          name="Profiles"
          label="Select Profile's "
          rules={[
            {
              required: true,
              message: "Please select at least one profile!",
            },
          ]}
        >
          <Select
            mode="multiple"
            options={generateProfileOptions(profile.profiles)} // Generate the options dynamically
            onChange={handleProfileChange} // If you want to handle the profile change
          />
        </Form.Item> */}

        {/* Dynamically Generated Collaborator Percentage Inputs */}
        {collaborators.map((id) => (
          <Row key={id} gutter={24} align={"middle"} className="mx-0 mb-4">
            <Col span={12} style={{ maxHeight: 32 }}>
              <label>
                {`Percentage for ${
                  collaboratorOptions?.find((c) => c.value === id)?.label
                }`}
              </label>
            </Col>
            <Col span={12} style={{ maxHeight: 32 }}>
              <Form.Item
                name={`collaboratorPercentage_${id}`}
                rules={[{ required: true, message: "Percentage is required" }]}
                hasFeedback={false}
              >
                <InputNumber
                  onChange={() =>
                    validateTotalPercentage("collaboratorPercentage_")
                  }
                  min={1}
                  max={100}
                  addonAfter="%"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <ConditionallyRender
              condition={!!percentageValidationError.collaborator}
            >
              <span style={{ color: "red" }}>
                {percentageValidationError.collaborator}
              </span>
            </ConditionallyRender>
          </Row>
        ))}
        {user?.agreementType?.toLowerCase() === "exclusive" ? (
          <></>
        ) : (
          <Form.Item name="publishers" label="Select Publishers">
            <Select
              mode="multiple"
              options={publisherOptions}
              onChange={handlePublisherChange}
            />
          </Form.Item>
        )}
        {/* Dynamically Generated Publisher Percentage Inputs */}
        {publishers.map((id) => (
          <Row key={id} gutter={24} align={"middle"} className="mx-0 mb-4">
            <Col span={12} style={{ maxHeight: 32 }}>
              <label>
                {`Percentage for ${
                  publisherOptions?.find((p) => p.value === id)?.label
                }`}
              </label>
            </Col>
            <Col span={12} style={{ maxHeight: 32 }}>
              <Form.Item
                name={`publisherPercentage_${id}`}
                rules={[{ required: true, message: "Percentage is required" }]}
              >
                <InputNumber
                  onChange={() =>
                    validateTotalPercentage("publisherPercentage_")
                  }
                  min={1}
                  max={100}
                  addonAfter="%"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <ConditionallyRender
              condition={!!percentageValidationError.publisher}
            >
              <span style={{ color: "red" }}>
                {percentageValidationError.publisher}
              </span>
            </ConditionallyRender>
          </Row>
        ))}
        <Form.Item name="haveLyrics">
          <Row gutter={12}>
            <Col span={16}>Does this track have lyrics?</Col>
            <Col span={8}>
              <Radio.Group optionType="button" defaultValue={0}>
                <Radio.Button value={1}>Yes</Radio.Button>
                <Radio.Button value={0}>No</Radio.Button>
              </Radio.Group>
            </Col>
          </Row>
        </Form.Item>
        {/* Conditional rendering based on the selection */}
        <Form.Item
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.haveLyrics !== currentValues.haveLyrics
          }
        >
          {({ getFieldValue }) => {
            console.log("getFieldValue", getFieldValue("haveLyrics") === "1");
            return getFieldValue("haveLyrics") === "1" ? (
              <Form.Item
                name="lyrics"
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
            ) : null;
          }}
        </Form.Item>
        <Row>
          <Col span={8}>
            <Form.Item name="ExplicitTrack">
              <Checkbox
                onChange={handleExpicitTrack}
                value={explicitTrack}
                checked={explicitTrack}
              >
                Explicit Track
              </Checkbox>
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="PublicDomain">
              <Checkbox
                onChange={handlePublicDomain}
                value={publicDomain}
                checked={publicDomain}
              >
                Public Domain
              </Checkbox>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default AddTrackModal;
