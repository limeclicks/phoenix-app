import { Button, Col, Form, Input, Row, Select, UploadFile } from "antd";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import proOptions from "../../../utils/pro.json";
import UploadImage from "../../General/UploadImage";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import {
  uploadAdditionalImages,
  uploadBannerImage,
  uploadProfileImage,
} from "../../../store/services/profile";
import { useDispatch } from "react-redux";
import { fetchMappings } from "../../../store/services/mappings";
import { unique } from "next/dist/build/utils";
import { uniqueId } from "lodash";
import { ProfileTabs, setActiveTab } from "../../../store/artistSlice";
import { getCountries } from "../../../utils/helpers";
import { useRouter } from "next/router";
import { create } from "../../../store/services/profile";
import { Profile } from "../../../store/profileSlice";
import { updateArtistProfile } from "../../../store/services/auth";

const { TextArea } = Input;

const ProfileInfo = ({ activeTab }) => {
  const { query } = useRouter();
  const id = query.id;

  console.log("getting id in profile info", id);
  const dispatch = useDispatch<AppDispatch>();
  const [form] = Form.useForm();
  const { user, loading, collaborator } = useSelector((state: RootState) => {
    return state.auth;
  });
  console.log("collaab::", collaborator, user);

  // getting profile response id
  const current = useSelector((state: RootState) => {
    return state.profile?.profiles[0]?._id;
  });
  console.log("current id testing", current);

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
  // console.log("bannerImage", bannerImage);
  // console.log("profileImage", profileImage);
  // console.log("additionalImages", additionalImages);

  // useEffect(() => {
  //   if (user) {
  //     form.setFieldsValue({
  //       name: user.firstName + " " + user.lastName,
  //       email: user.email,
  //       country: user.country,
  //       pro: user.pro,
  //       cpi: user.cpi,
  //       avatar: user.avatar,
  //       banner: user.banner,
  //       bio: user?.bio,
  //       keyFacts: user?.keyFacts,
  //       soundsLike: user?.soundsLike,
  //       genre: user?.genre,
  //       customArtistID: user?.customArtistID,
  //       artistName: user.artistName,
  //     });

  //     if (user.avatar) {
  //       setDefaultProfileImage([
  //         {
  //           uid: uniqueId(),
  //           name: "avatar",
  //           url: user.avatar,
  //         },
  //       ]);
  //     }

  //     if (user.banner) {
  //       setDefaultBannerImage([
  //         {
  //           uid: uniqueId(),
  //           name: "avatar",
  //           url: user.banner,
  //         },
  //       ]);
  //     }

  //     if (user.additionalImages?.length && user.additionalImages?.length > 0) {
  //       const images = user.additionalImages!.map((image, index) => {
  //         return {
  //           uid: uniqueId(),
  //           name: `additionalImage-${index}`,
  //           url: image,
  //         };
  //       });
  //       setDefaultAdditionalImages(images);
  //     }
  //   }
  // }, [user, activeTab]);

  // useEffect(() => {
  //   if (avatar) {
  //     setFieldValue("avatar", avatar);
  //   }
  //   if (banner) {
  //     setFieldValue("banner", banner);
  //   }
  //   if (additionalImages && additionalImages?.length > 0) {
  //     setFieldValue("additionalImages", additionalImages);
  //   }
  // }, [avatar, banner, additionalImages]);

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

  // @ts-ignore
  // const uploadBanner = async (file, onError, onSuccess, onProgress) => {
  //   const fileName = file.name
  //     .toLocaleLowerCase()
  //     .replaceAll("[^A-Za-z0-9]", "")
  //     .replace(/ /g, "_");

  //   dispatch(
  //     // @ts-ignore
  //     uploadBannerImage({
  //       filename: fileName,
  //       filetype: file.type,
  //       src: file,
  //       userId: user?._id,
  //     })
  //   );

  //   await new Promise((r) => setTimeout(r, 2500));
  //   onSuccess("200");
  // };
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

  // @ts-ignore
  // const uploadProfile = async (file, onError, onSuccess, onProgress) => {
  //   const fileName = file.name
  //     .toLocaleLowerCase()
  //     .replaceAll("[^A-Za-z0-9]", "")
  //     .replace(/ /g, "_");

  //   dispatch(
  //     // @ts-ignore
  //     uploadProfileImage({
  //       filename: fileName,
  //       filetype: file.type,
  //       src: file,
  //       userId: user?._id,
  //     })
  //   );

  //   await new Promise((r) => setTimeout(r, 2500));
  //   onSuccess("200");
  // };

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

  // @ts-ignore
  // const uploadAdditional = async (file, onError, onSuccess, onProgress) => {
  //   const fileName = file.name
  //     .toLocaleLowerCase()
  //     .replaceAll("[^A-Za-z0-9]", "")
  //     .replace(/ /g, "_");

  //   dispatch(
  //     // @ts-ignore
  //     uploadAdditionalImages({
  //       filename: fileName,
  //       filetype: file.type,
  //       src: file,
  //       userId: user?._id,
  //     })
  //   );

  //   await new Promise((r) => setTimeout(r, 2500));
  //   onSuccess("200");
  // };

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

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      // const input = {
      //   user: values,
      // };
      //@ts-ignore

      console.log("testing all values", values);
      if (!id) {
        dispatch(create(values));
        dispatch(setActiveTab(ProfileTabs.Social)); // 👈 go to Social Info tab
      }
      // else {

      // dispatch(updateArtistProfile);
      // }
    });
  };

  const removeAvatar = () => {
    setDefaultProfileImage([]);
    setFieldValue("profileImage", "");
  };

  const removeBanner = () => {
    setDefaultBannerImage([]);
    setFieldValue("bannerImage", "");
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
          <Col xs={24} sm={12}>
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
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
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
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item name="soundsLike" label="Sounds Like">
              <Input placeholder="Sounds Like" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Profile Image"
              name={"profileImage"}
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
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Banner Image"
              name={"bannerImage"}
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
                minWidth="1440px"
                minHeight="448px"
                handleUpload={uploadBanner}
                initialValue={defaultBannerImage}
                onRemove={removeBanner}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}>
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
          </Col>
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
