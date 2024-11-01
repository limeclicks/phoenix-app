import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Radio,
  Checkbox,
  Col,
  Row,
  InputNumber
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setUpdateId } from "../../../store/artistSlice";
import { RootState } from "../../../store";
import { updateTrackAsync } from "../../../store/services/track";
import { each, filter, includes, isEmpty, some } from "lodash";
import ConditionallyRender from "../../General/ConditionallyRender";
import { fetchAlbumTrack } from "../../../store/services/track";
import { setLoadStatus } from "../../../store/tracksSlice";

const EditTrackModal = ({ track }) => {
  const router = useRouter();
  const albumId = router?.query?.id;
  const [editModal, setEditModal] = useState(false);
  const [publishers, setPublishers] = useState([]);
  const [collaborators, setCollaborators] = useState([]);
  const { loading } = useSelector((state: RootState) => state.artist); 
  const { user } = useSelector((state: RootState) => state.auth);
  const [percentageValidationError, setPercentageValidationError] = useState({
    collaborator: "",
    publisher: ""
  });

  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { setFieldValue } = form;
  const haveLyrics = Form.useWatch("haveLyrics", form);
  const explicitTrack = Form.useWatch("ExplicitTrack", form);
  const publicDomain = Form.useWatch("PublicDomain", form);

  useEffect(() => {
    if (editModal) {
      // Initialize form fields with existing track data
      setFieldValue("title", track.title);

      // Set collaborators and their percentages
      const collaboratorIds = track.collaborators.map((collaborator) => collaborator.id);
      setCollaborators(collaboratorIds);
      setFieldValue("collaborators", collaboratorIds);
      each(track.collaborators, (collaborator) => {
        setFieldValue(
          `collaboratorPercentage_${collaborator.id}`,
          collaborator.percentage
        );
      });

      // Set publishers and their percentages
      const publisherIds = track.publishers.map((publisher) => publisher.id);
      setPublishers(publisherIds);
      setFieldValue("publishers", publisherIds);
      each(track.publishers, (publisher) => {
        setFieldValue(
          `publisherPercentage_${publisher.id}`,
          publisher.percentage
        );
      });

      // Set lyrics and related fields
      if (!isEmpty(track.lyrics)) {
        setFieldValue("haveLyrics", "1");
        setFieldValue("lyrics", track.lyrics);
      } else {
        setFieldValue("haveLyrics", "0");
      }

      // Set explicit and public domain flags
      setFieldValue("ExplicitTrack", track.explicit);
      setFieldValue("PublicDomain", track.publicDomain);
    }
  }, [editModal]);

  const handleSubmit = (draft) => {
    form.validateFields().then((values) => {
      const selectedCollaborators = filter(user?.collaborators, (obj: any) =>
        includes(values.collaborators, obj.collaborator._id)
      );
      if (!some(selectedCollaborators, { collaborator: { type: "writer" } })) {
        form.setFields([
          {
            name: "collaborators",
            errors: ["At least one writer is required"]
          }
        ]);
        return;
      }
      if (calculateTotal("collaboratorPercentage_") !== 100) {
        validateTotalPercentage("collaboratorPercentage_");
        return;
      }
      if (calculateTotal("publisherPercentage_") !== 100) {
        validateTotalPercentage("publisherPercentage_");
        return;
      }
      const collaborators = values.collaborators.map((id) => ({
        id,
        percentage: values[`collaboratorPercentage_${id}`]
      }));
      const rawPublishers = values.publishers || [];
      const publishers = rawPublishers.map((id) => ({
        id,
        percentage: values[`publisherPercentage_${id}`]
      }));
      const body = {
        title: values.title,
        draft: draft,
        collaborators,
        publishers,
        lyrics: values.lyrics,
        explicit: !!values.ExplicitTrack,
        publicDomain: !!values.PublicDomain,
      };

      dispatch(
        // @ts-ignore
        updateTrackAsync({
          id: track.id,
          payload: body
        })
      )
        .then(() => {
          dispatch(setLoadStatus(true));
          // @ts-ignore
          dispatch(fetchAlbumTrack(albumId));
          setEditModal(false);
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
    setEditModal(false);
    dispatch(setUpdateId(""));
  };

  const collaboratorOptions = useMemo(
    () =>
      user?.collaborators
        ?.filter((c: any) => c?.collaborator?.type !== "publisher")
        .map((c: any) => ({
          label: `${c?.collaborator.firstName} ${c?.collaborator.lastName}`,
          value: c?.collaborator._id
        })),
    [user?.collaborators]
  );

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
          return true;
        })
        .map((c: any) => ({
          label: `${c?.collaborator.firstName} ${c?.collaborator.lastName}`,
          value: c?.collaborator._id
        })),
    [user?.collaborators, user?.publisherPRO]
  );

  const calculateTotal = (prefix) => {
    const type = prefix === "collaboratorPercentage_" ? "collaborators" : "publishers";
    const ids = form.getFieldValue(type);
    if (!isEmpty(ids)) {
      return ids.reduce((total, id) => {
        const value = form.getFieldValue(`${prefix}${id}`) || 0;
        return total + value;
      }, 0);
    }
    return 0;
  };

  const validateTotalPercentage = (prefix) => {
    const totalPercentage = calculateTotal(prefix);
    if (totalPercentage !== 100) {
      if (prefix === "collaboratorPercentage_") {
        setPercentageValidationError({
          ...percentageValidationError,
          collaborator: "The total percentage should be 100%"
        });
      } else {
        setPercentageValidationError({
          ...percentageValidationError,
          publisher: "The total percentage should be 100%"
        });
      }
    } else {
      setPercentageValidationError({
        collaborator: "",
        publisher: ""
      });
    }
  };

  const handleCollaboratorChange = (selectedItems) => {
    setCollaborators(selectedItems);
    // Reset percentages when collaborators change
    selectedItems.forEach((id) => {
      if (!form.getFieldValue(`collaboratorPercentage_${id}`)) {
        setFieldValue(`collaboratorPercentage_${id}`, 0);
      }
    });
    validateTotalPercentage("collaboratorPercentage_");
  };

  const handlePublisherChange = (selectedItems) => {
    setPublishers(selectedItems);
    // Reset percentages when publishers change
    selectedItems.forEach((id) => {
      if (!form.getFieldValue(`publisherPercentage_${id}`)) {
        setFieldValue(`publisherPercentage_${id}`, 0);
      }
    });
    validateTotalPercentage("publisherPercentage_");
  };

  return (
    <>
      <Button onClick={() => setEditModal(true)}>Edit</Button>
      <Modal
        title={`Editing track for ${user?.firstName} ${user?.lastName}`}
        open={editModal}
        confirmLoading={false}
        onCancel={closeMusicModal}
        footer={
          <div style={{ width: "100%", paddingTop: 10 }}>
            <Row>
              <Col span={12} style={{ textAlign: "left" }}>
                <Button
                  disabled={loading}
                  loading={loading}
                  onClick={() => handleSubmit(true)}
                  type="primary"
                  style={{
                    backgroundColor: "lightgrey"
                  }}
                >
                  Save As Draft
                </Button>
              </Col>
              <Col span={12}>
                <Button
                  disabled={loading}
                  loading={loading}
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
          name="edit-track-form"
          form={form}
          layout="vertical"
          style={{ maxHeight: 550, overflowY: "auto" }}
        >
          <Form.Item
            name="title"
            rules={[
              {
                required: true,
                message: "Title is required"
              }
            ]}
            label="Title"
            hasFeedback
          >
            <Input placeholder="Title" />
          </Form.Item>

          {/* Collaborators Selection */}
          <Form.Item
            name="collaborators"
            label="Select Writers"
            rules={[
              {
                required: true,
                message: "Please select at least one collaborator!"
              }
            ]}
          >
            <Select
              mode="multiple"
              options={collaboratorOptions}
              onChange={handleCollaboratorChange}
            />
          </Form.Item>

          {/* Dynamically Generated Collaborator Percentage Inputs */}
          {collaborators.map((id) => (
            <Row key={id} gutter={24} align="middle" className="mx-0 mb-4">
              <Col span={12}>
                <label>
                  {`Percentage for ${
                    collaboratorOptions?.find((c) => c.value === id)?.label
                  }`}
                </label>
              </Col>
              <Col span={12}>
                <Form.Item
                  name={`collaboratorPercentage_${id}`}
                  rules={[{ required: true, message: "Percentage is required" }]}
                  hasFeedback={false}
                >
                  <InputNumber
                    onChange={() =>
                      validateTotalPercentage("collaboratorPercentage_")
                    }
                    min={0}
                    max={100}
                    addonAfter="%"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
            </Row>
          ))}
          {percentageValidationError.collaborator && (
            <span style={{ color: "red" }}>
              {percentageValidationError.collaborator}
            </span>
          )}

          {/* Publishers Selection */}
          {user?.agreementType?.toLowerCase() !== "exclusive" && (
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
            <Row key={id} gutter={24} align="middle" className="mx-0 mb-4">
              <Col span={12}>
                <label>
                  {`Percentage for ${
                    publisherOptions?.find((p) => p.value === id)?.label
                  }`}
                </label>
              </Col>
              <Col span={12}>
                <Form.Item
                  name={`publisherPercentage_${id}`}
                  rules={[{ required: true, message: "Percentage is required" }]}
                >
                  <InputNumber
                    onChange={() =>
                      validateTotalPercentage("publisherPercentage_")
                    }
                    min={0}
                    max={100}
                    addonAfter="%"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </Col>
            </Row>
          ))}
          {percentageValidationError.publisher && (
            <span style={{ color: "red" }}>
              {percentageValidationError.publisher}
            </span>
          )}

          {/* Lyrics Section */}
          <Form.Item name="haveLyrics">
            <Row gutter={12}>
              <Col span={16}>Does this track have lyrics?</Col>
              <Col span={8}>
                <Radio.Group optionType="button">
                  <Radio.Button value="1">Yes</Radio.Button>
                  <Radio.Button value="0">No</Radio.Button>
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
              return getFieldValue("haveLyrics") === "1" ? (
                <Form.Item
                  name="lyrics"
                  label="Lyrics"
                  rules={[
                    {
                      required: true,
                      message: "Please input the lyrics of the song"
                    }
                  ]}
                >
                  <Input.TextArea rows={4} placeholder="Enter lyrics here" />
                </Form.Item>
              ) : null;
            }}
          </Form.Item>

          {/* Explicit and Public Domain Checkboxes */}
          <Row>
            <Col span={8}>
              <Form.Item name="ExplicitTrack" valuePropName="checked">
                <Checkbox onChange={handleExpicitTrack}>Explicit Track</Checkbox>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="PublicDomain" valuePropName="checked">
                <Checkbox onChange={handlePublicDomain}>Public Domain</Checkbox>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
};

export default EditTrackModal;
