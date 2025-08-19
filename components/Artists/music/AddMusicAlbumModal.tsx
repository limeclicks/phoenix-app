import React, { useEffect, useState } from "react";
import {
  Button,
  DatePicker,
  Form,
  Input,
  Modal,
  UploadFile,
  Radio,
  Popover,
  Select,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setShowAddMusicModal, setUpdateId } from "../../../store/artistSlice";
import { AppDispatch, RootState } from "../../../store";
import UploadImage from "../../General/UploadImage";
import {
  addMusicAlbum,
  updateMusicAlbum,
  uploadArtworkImage,
} from "../../../store/services/artist";
import { uniqueId } from "lodash";
import dayjs from "dayjs";
import { FaInfoCircle } from "react-icons/fa";
import { getProfile } from "../../../store/services/profile";

const AddMusicAlbumModal = () => {
  const [defaultArtwork, setDefaultArtwork] = useState<Array<UploadFile>>();
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const [selectedProfiles, setSelectedProfiles] = useState([]);
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddMusicModal, loading, resetFormTrigger } =
    useSelector((state: RootState) => state.artist);
  // const dispatch = useDispatch();
  const dispatch = useDispatch<AppDispatch>();
  const isEditing = !!updateId;

  const [form] = Form.useForm();

  // Clear active popover when modal is hidden.
  useEffect(() => {
    if (!showAddMusicModal) {
      setActivePopover(null);
    }
  }, [showAddMusicModal]);

  // Reset fields on external trigger
  useEffect(() => {
    form.resetFields();
  }, [resetFormTrigger, form]);

  // If updating an existing album, populate fields
  useEffect(() => {
    if (updateId) {
      const musicAlbums = user?.musicAlbums || [];
      if (musicAlbums.length <= 0) return;

      const currentAlbum = musicAlbums.find((c: any) => c._id === updateId);

      // Try common shapes: profileId, pin, or profile._id
      const currentProfileId = currentAlbum?.profileId

      form.setFieldsValue({
        name: currentAlbum?.name,
        releaseDate: currentAlbum?.releaseDate ? dayjs(currentAlbum.releaseDate) : undefined,
        cover: currentAlbum?.cover,
        profileId: currentProfileId, // <- preselect profile
      });

      if (currentAlbum?.cover) {
        setDefaultArtwork([
          {
            uid: uniqueId(),
            name: "cover",
            url: currentAlbum.cover,
          },
        ]);
      }
    }
  }, [updateId, form, user]);

  useEffect(() => {
    if (showAddMusicModal) {
      setRadioSelections({});
    }
  }, [showAddMusicModal, form]);

  // If a cover is uploaded
  useEffect(() => {
    if (cover) {
      form.setFieldValue("cover", cover);
    }
  }, [cover, form]);

  // Submit form
  const onAddMusicAlbum = () => {
    form.validateFields().then((values) => {
      const body = {
        ...values,
        releaseDate: new Date(values.releaseDate).toISOString(),
      };
      if (updateId) {
        body._id = updateId;
        // @ts-ignore
        dispatch(updateMusicAlbum(body));
        return;
      }
      // @ts-ignore
      dispatch(addMusicAlbum(body));
    });
  };

  // Close modal
  const closeMusicModal = () => {
    form.resetFields();
    setActivePopover(null);
    dispatch(setShowAddMusicModal(false));
    dispatch(setUpdateId(""));
  };

  // Upload artwork
  const uploadArtwork = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");
    dispatch(
      // @ts-ignore
      uploadArtworkImage({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );
    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  // Helper to render each question with popover & radio buttons
  // At the top of your component, initialize a state object for radio selections.
  const [radioSelections, setRadioSelections] = useState<{
    [key: string]: string;
  }>({});

  const profile = useSelector((state: RootState) => state.profile);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  // Handler for profile change
  const handleProfileChange = (value) => {
    setSelectedProfiles(value); // Store the selected profile ids
    console.log("Selected profiles: ", value); // You can use this value to do something else
  };

  // Function to map profiles into Select options
  const generateProfileOptions = (profiles: any[]) => {
    return profiles?.map((profileItem) => ({
      label: profileItem.artistName, // Label as artist name
      value: profileItem._id, // Value as profile ID
    }));
  };

  const renderQuestion = (
    fieldName: string,
    popoverTitle: string,
    popoverContent: string,
    questionText: string
  ) => (
    <Form.Item labelCol={{ span: 24 }} wrapperCol={{ span: 24 }}>
      <div style={{ width: "100%" }}>
        {/* Label + info icon */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div onClick={(e) => e.stopPropagation()}>
            <Popover
              title={popoverTitle}
              content={popoverContent}
              trigger="click"
              visible={activePopover === fieldName}
              destroyTooltipOnHide
              overlayInnerStyle={{ width: "320px" }}
              onVisibleChange={(visible) => {
                if (visible) {
                  setActivePopover(fieldName);
                } else if (activePopover === fieldName) {
                  setActivePopover(null);
                }
              }}
            >
              <FaInfoCircle
                style={{ fontSize: 20, cursor: "pointer", marginRight: 8 }}
              />
            </Popover>
          </div>
          <span>{questionText}</span>
        </div>

        {/* Radio Buttons */}
        <div style={{ textAlign: "right", marginTop: 8, marginRight: "15px" }}>
          <Form.Item
            name={fieldName}
            noStyle
            rules={[
              {
                required: true,
                message:
                  "Audiosocket does not consider music with these characteristics. We only accept songs where you hold full rights to the entire track.",
              },
              {
                validator: (_, value) => {
                  // If user didn't choose or chose 'no', pass
                  if (!value || value === "no") {
                    return Promise.resolve();
                  }
                  // If user explicitly chose 'yes', reject
                  return Promise.reject(
                    "Audiosocket does not consider music with these characteristics. We only accept songs where you hold full rights to the entire track."
                  );
                },
              },
            ]}
          >
            <Radio.Group
              value={radioSelections[fieldName]}
              onChange={(e) => {
                const value = e.target.value;
                setRadioSelections((prev) => ({ ...prev, [fieldName]: value }));
                // Sync with the form's value.
                form.setFieldValue(fieldName, value);
              }}
            >
              <Radio.Button
                value="yes"
                style={
                  radioSelections[fieldName] === "yes"
                    ? {
                      backgroundColor: "red",
                      color: "white",
                      borderColor: "red",
                    }
                    : {}
                }
              >
                Yes
              </Radio.Button>
              <Radio.Button
                value="no"
                style={
                  radioSelections[fieldName] === "no"
                    ? {
                      backgroundColor: "#c1d72d",
                      color: "black",
                      borderColor: "#c1d72d",
                    }
                    : {}
                }
              >
                No
              </Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
    </Form.Item>
  );

  return (
    <Modal
      title={
        updateId
          ? `Updating album for ${user?.firstName} ${user?.lastName}`
          : `New album for ${user?.firstName} ${user?.lastName}`
      }
      open={showAddMusicModal}
      onOk={onAddMusicAlbum}
      confirmLoading={false}
      onCancel={closeMusicModal}
      maskClosable={false}
      footer={
        <div style={{ width: "100%", paddingTop: 10 }}>
          <Button
            onClick={closeMusicModal}
            type="text"
            style={{ width: "45%" }}
          >
            Cancel
          </Button>
          <Button
            disabled={loading}
            loading={loading}
            onClick={onAddMusicAlbum}
            type="primary"
            style={{ width: "45%" }}
          >
            {updateId ? "Update Album" : "Create Album"}
          </Button>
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
        <Form.Item
          name="name"
          rules={[{ required: true, message: "Album name is required" }]}
          label="Album Name"
          hasFeedback
        >
          <Input placeholder="Album Name" />
        </Form.Item>

        {/* Profile Selection */}
        <Form.Item
          name="profileId"
          label="Select Artist"
          rules={[
            { required: true, message: "Please select artist!" },
          ]}
        >
          <Select
            disabled={isEditing}
            options={generateProfileOptions(profile.profiles)}
            onChange={handleProfileChange}
          />
        </Form.Item>

        <Form.Item
          name="releaseDate"
          rules={[{ required: true, message: "Release Date is required" }]}
          label="Release Date"
          hasFeedback
        >
          <DatePicker size="large" picker="date" style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          label="Artwork"
          name="cover"
          rules={[{ required: true, message: "Cover is required" }]}
          help="You can add the album artwork later. Minimum required size for artwork is 3000px x 3000px and required shape is square."
          hasFeedback
        >
          <UploadImage
            form={form}
            name="cover"
            handleUpload={uploadArtwork}
            initialValue={defaultArtwork}
            description=""
            minWidth={3000}
            minHeight={3000}
            requireSquare={true}
          />
        </Form.Item>

        <br />

        {/* Questions */}
        {renderQuestion(
          "usedAI",
          "AI Usage Info",
          "If you used or were inspired by AI in creating this track, please let us know. Audiosocket will only consider music where you are the right-holder of the entire copyright.",
          "Did you use AI to create or be inspired by for any tracks on this album?"
        )}
        {renderQuestion(
          "isCover",
          "Cover Song Info",
          "A cover of a copyrighted (non-Public Domain) song may require specific permissions.",
          "Are any tracks on this album a Cover of a Copyrighted Song (not Public Domain)?"
        )}
        {renderQuestion(
          "usedSamples",
          "Uncleared Samples Info",
          "If you used any uncleared samples, Audiosocket cannot accept your album. Please confirm below.",
          "Did you use uncleared Samples in any tracks on this album?"
        )}
      </Form>
    </Modal>
  );
};

export default AddMusicAlbumModal;
