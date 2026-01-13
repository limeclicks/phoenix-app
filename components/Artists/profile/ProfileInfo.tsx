import { Button, Col, Form, Input, Row, Select, UploadFile } from "antd";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import proOptions from "../../../utils/pro.json";
import UploadImage from "../../General/UploadImage";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import {
  existingProfile,
  updateProfile,
  uploadAdditionalImages,
  uploadBannerImage,
  uploadProfileImage,
} from "../../../store/services/profile";
import { useDispatch } from "react-redux";
import { fetchMappings } from "../../../store/services/mappings";
import { unique } from "next/dist/build/utils";
import { uniqueId } from "lodash";
import { ProfileTabs, setActiveTab } from "../../../store/artistSlice";
import { getCountries, regex } from "../../../utils/helpers";
import { useRouter } from "next/router";
import { create } from "../../../store/services/profile";
import { Profile } from "../../../store/profileSlice";
import { updateArtistProfile } from "../../../store/services/auth";
import { setNotification } from "../../../store/notificationSlice";
import { updateArtist } from "../../../store/authSlice";

const { TextArea } = Input;

const ProfileInfo = ({ activeTab }) => {
  const { query } = useRouter();
  const profile_id = query.id;

  const router = useRouter();

  console.log("getting id in profile info", profile_id);
  const dispatch = useDispatch<AppDispatch>();
  const [form] = Form.useForm();
  const { user, loading, collaborator } = useSelector((state: RootState) => {
    return state.auth;
  });
  console.log("collaab::", collaborator, user);

  // getting profile response id

  const [defaultProfileImage, setDefaultProfileImage] = useState<
    Array<UploadFile>
  >([]);
  const [defaultBannerImage, setDefaultBannerImage] = useState<
    Array<UploadFile>
  >([]);
  const [defaultAdditionalImages, setDefaultAdditionalImages] = useState<
    Array<UploadFile>
  >([]);
  const mappings = useSelector((state: RootState) => state.mappings?.mappings);
  const { setFieldValue } = form;

  useEffect(() => {
    //@ts-ignore
    dispatch(fetchMappings());
  }, []);

  const countries = useMemo(() => getCountries(), []);

  // const getProfile = dispatch(existingProfile(profile_id));
  // console.log("get profile by id", getProfile);
  useEffect(() => {
    if (profile_id) {
      //@ts-ignore
      dispatch(existingProfile(profile_id));
    }
  }, [profile_id]);

  const current = useSelector((state: RootState) => {
    return state.profile.current?._id;
  });
  console.log("current id testing", current);

  const currentProfileData = useSelector((state: RootState) => {
    return state.profile.current;
  });

  console.log("current profile data", currentProfileData); //showing created data with id
  console.log("current profile created id", currentProfileData?._id); //showing created data with id

  useEffect(() => {
    if (profile_id) {
      form.setFieldsValue({
        profileImage: currentProfileData?.profileImage,
        bannerImage: currentProfileData?.bannerImage,
        bio: currentProfileData?.bio,
        keyFacts: currentProfileData?.keyFacts,
        soundsLike: currentProfileData?.soundsLike,
        genre: currentProfileData?.genre,
        artistName: currentProfileData?.artistName,

        tiktokLink: currentProfileData?.tiktokLink,
        facebookLink: currentProfileData?.facebookLink,
        instagramLink: currentProfileData?.instagramLink,
        twitterLink: currentProfileData?.twitterLink,
        webLink: currentProfileData?.websiteLink,
      });

      if (currentProfileData?.profileImage) {
        setDefaultProfileImage([
          {
            uid: uniqueId(),
            name: "profileImage",
            url: currentProfileData.profileImage,
          },
        ]);
      }

      if (currentProfileData?.bannerImage) {
        setDefaultBannerImage([
          {
            uid: uniqueId(),
            name: "bannerImage",
            url: currentProfileData.bannerImage,
          },
        ]);
      }

      if (
        currentProfileData?.additionalImages?.length &&
        currentProfileData.additionalImages?.length > 0
      ) {
        const images = currentProfileData.additionalImages!.map(
          (image, index) => {
            return {
              uid: uniqueId(),
              name: `additionalImage-${index}`,
              url: image,
            };
          }
        );
        setDefaultAdditionalImages(images);
      }
    }
  }, [currentProfileData, activeTab]);

  const genres = useMemo(
    () => mappings.filter((mapping) => mapping.type === "genres"),
    [mappings?.length]
  );

  const options = useMemo(() => {
    return genres.map((genre) => ({
      label: genre.key,
      value: genre.value,
    }));
  }, [genres.length]);

  // banner upload function
  const uploadBanner = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

    const result = await dispatch(
      uploadBannerImage({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    const imageUrl = result.payload;
    if (imageUrl) {
      form.setFieldValue("bannerImage", imageUrl); // ✅ this line is essential
    }

    await new Promise((r) => setTimeout(r, 500));
    onSuccess("200");
  };

  // profile upload function
  const uploadProfile = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

    const result = await dispatch(
      uploadProfileImage({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    const imageUrl = result.payload;
    if (imageUrl) {
      form.setFieldValue("profileImage", imageUrl); // ✅ this line is essential
    }

    await new Promise((r) => setTimeout(r, 500));
    onSuccess("200");
  };

  // Additional image upload function
  const uploadAdditional = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

    const result = await dispatch(
      uploadAdditionalImages({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    const imageUrl = result.payload;
    if (imageUrl) {
      const existing = form.getFieldValue("additionalImages") || [];
      form.setFieldValue("additionalImages", [...existing, imageUrl]);
    }

    await new Promise((r) => setTimeout(r, 500));
    onSuccess("200");
  };

  const handleOnFinish = async () => {
    try {
      const values = await form.validateFields();

      const payload = Object.fromEntries(
        Object.entries(values)
          .filter(([_, v]) => v !== "" && v != null)
      );

      if (!profile_id) {
        // create flow
        const result = await dispatch(create(payload)).unwrap();
      } else {
        // update flow
        const { artistName, ...updateData } = payload;
        await dispatch(
          updateProfile({ id: profile_id, data: updateData })
        ).unwrap();
      }
      if (user?.profileCount === 0) {
        // Need to update user profile count to one here.
        dispatch(
          updateArtist({
            ...user!,
            profileCount: (user?.profileCount ?? 0) + 1,
          })
        );
        dispatch(
          setNotification({
            message: "Successfully Profile Saved!",
            description: "Please add writer(s) information.",
            type: "success",
          })
        );
        router.push("/artists/music");
      } else {
        dispatch(
          setNotification({
            message: "Successfully Profile Saved!",
            description: "Successfully profile data is saved.",
            type: "success",
          })
        );
        router.push("/artists/profiles");
      }
    } catch (err: any) {
      if (err.message === 'Request failed with status code 409') {
        form.setFields([
          { name: 'artistName', errors: ['Artist Name already taken!'] }
        ]);
        dispatch(
          setNotification({
            message: "Artist Name already taken!",
            description: "Please use different artist name, this artist name already exists.",
            type: "error",
          })
        );
      } else {
        dispatch(
          setNotification({
            message: "Please contact support!",
            description: "Currently we can not save artist data, kindly contact support( artists@audiosocket.com ).",
            type: "error",
          })
        );
      }
      console.error("validation or API error", err);
    }
  };

  const removeAvatar = () => {
    setDefaultProfileImage([]);
    setFieldValue("profileImage", "");
    return true;
  };

  const removeBanner = () => {
    setDefaultBannerImage([]);
    setFieldValue("bannerImage", "");
    return true;
  };

  return (
    <div>
      <Form
        form={form}
        name="artist-profile"
        layout="vertical"
        style={{ width: "100%" }}
        className="profile-form-vertical"
        disabled={collaborator ? !collaborator?.invite?.canModify : false}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Artist name is required",
                },
              ]}
              name="artistName"
              label="Artist Name"
              hasFeedback
            >
              <Input
                placeholder="Artist Name"
              // disabled
              />
            </Form.Item>
          </Col>
          {/* <Col xs={24} sm={12}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Email is required",
                },
                {
                  type: "email",
                  message: "The input is not a valid email!",
                },
              ]}
              hasFeedback
            >
              <Input placeholder="Email" />
            </Form.Item>
          </Col> */}
        </Row>
        <Row gutter={[12, 12]}>
          {/* <Col xs={24} sm={12}>
            <Form.Item
              name="country"
              label="Country"
              rules={[
                {
                  required: true,
                  message: "Country is required",
                },
              ]}
              initialValue={"United States"}
              hasFeedback
            >
              <Select showSearch options={countries} />
            </Form.Item>
          </Col> */}
          <Col xs={24} sm={12}>
            <Form.Item name="soundsLike" label="Sounds Like">
              <Input placeholder="Sounds Like" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item label="Genre" name="genre" className="">
              <Select
                mode="multiple"
                allowClear
                style={{ width: "100%" }}
                placeholder="Please select"
                onChange={() => { }}
                options={options}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Profile Image"
              name={"profileImage"}
              extra="Minimum required size: 3000px × 3000px, square format."
              className="mt-4"
              rules={[
                {
                  required: true,
                  message: "Profile image is required",
                },
              ]}
            >
              <UploadImage
                form={form}
                name={"profileImage"}
                handleUpload={uploadProfile}
                initialValue={defaultProfileImage}
                onRemove={removeAvatar}
                minWidth={3000}
                minHeight={3000}
                requireSquare={true}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Banner Image"
              name={"bannerImage"}
              extra="Minimum required size: 1440px × 448px."
              className="mt-4"
              rules={[
                {
                  required: true,
                  message: "Banner image is required",
                },
              ]}
            >
              <UploadImage
                form={form}
                name={"bannerImage"}
                minWidth={1440}
                minHeight={448}
                handleUpload={uploadBanner}
                initialValue={defaultBannerImage}
                onRemove={removeBanner}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          {/* <Col xs={24} sm={12}>
            <Form.Item label="Genre" name="genre" className="pt-4">
              <Select
                mode="multiple"
                allowClear
                style={{ width: "100%" }}
                placeholder="Please select"
                onChange={() => {}}
                options={options}
              />
            </Form.Item>
          </Col> */}
          <Col xs={24} sm={12}>
            <Form.Item
              name="additionalImages"
              label="Additional Images"
              className="mt-4"
            >
              <UploadImage
                name={"additionalImages"}
                handleUpload={uploadAdditional}
                form={form}
                multiple
                initialValue={defaultAdditionalImages}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item name="bio" label="Bio">
              <TextArea rows={4} placeholder="Bio" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item name="keyFacts" label="Key Facts">
              <TextArea rows={4} placeholder="Key Facts" />
            </Form.Item>
          </Col>
        </Row>
        {user && user.customArtistID && (
          <Row gutter={[12, 12]}>
            <Col xs={24} sm={12}>
              <Form.Item name="customArtistID" label="Artist ID">
                <Input
                  placeholder="Artist ID"
                  value={user.customArtistID}
                  disabled={true}
                />
              </Form.Item>
            </Col>
          </Row>
        )}

        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="tiktokLink"
              rules={
                [
                  // {
                  //   pattern: regex.linkValidationRegex,
                  //   message: "Link is not valid",
                  // },
                  // {
                  //   pattern: regex.tiktok,
                  //   message: "Not a valid tiktok link",
                  // },
                ]
              }
              label={`Tiktok Link`}
              hasFeedback
            >
              <Input placeholder={`Tiktok Link`} />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="twitterLink"
              // rules={[
              //   {
              //     pattern: regex.linkValidationRegex,
              //     message: "Link is not valid",
              //   },
              //   {
              //     pattern: regex.twitter,
              //     message: "Not a valid twitter link",
              //   },
              // ]}
              label={`Twitter Link`}
              hasFeedback
            >
              <Input placeholder={`Twitter Link`} />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="facebookLink"
              rules={[
                {
                  pattern: regex.linkValidationRegex,
                  message: "Facebook Link is not valid",
                },
                {
                  pattern: regex.facebook,
                  message: "Not a valid facebook link",
                },
              ]}
              label={`Facebook Link`}
              hasFeedback
            >
              <Input placeholder={`Facebook Link`} />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="instagramLink"
              rules={[
                {
                  pattern: regex.linkValidationRegex,
                  message: "Instagram Link is not valid",
                },
                {
                  pattern: regex.instagram,
                  message: "Not a valid instagram link",
                },
              ]}
              label={`Instagram Link`}
              hasFeedback
            >
              <Input placeholder={`Instagram Link`} />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="websiteLink"
              rules={[
                {
                  pattern: regex.linkValidationRegex,
                  message: "Website Link is not valid",
                },
              ]}
              label={`Website Link`}
              hasFeedback
            >
              <Input placeholder={`Website Link`} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button
            loading={loading}
            disabled={
              loading || collaborator ? !collaborator?.invite?.canModify : false
            }
            type="primary"
            onClick={handleOnFinish}
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProfileInfo;
