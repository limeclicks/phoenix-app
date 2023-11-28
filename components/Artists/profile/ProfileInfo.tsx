import { Button, Col, Form, Input, Row, Select, UploadFile } from "antd";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import proOptions from "../../../utils/pro.json";
import UploadImage from "../../General/UploadImage";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import {
  uploadAdditionalImages,
  uploadBannerImage,
  uploadProfileImage,
} from "../../../store/services/artist";
import { useDispatch } from "react-redux";
import { fetchMappings } from "../../../store/services/mappings";
import { unique } from "next/dist/build/utils";
import { uniqueId } from "lodash";
import { updateArtistProfile, updateProfile } from "../../../store/services/auth";
import { ProfileTabs, setActiveTab } from "../../../store/artistSlice";
import { getCountries } from "../../../utils/helpers";

const { TextArea } = Input;

const ProfileInfo = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const { banner, avatar, additionalImages } = useSelector((state: RootState) => state.artist);
  const [defaultProfileImage, setDefaultProfileImage] = useState<Array<UploadFile>>([]);
  const [defaultBannerImage, setDefaultBannerImage] = useState<Array<UploadFile>>([]);
  const [defaultAdditionalImages, setDefaultAdditionalImages] = useState<Array<UploadFile>>([]);
  const mappings = useSelector((state: RootState) => state.mappings?.mappings);
  const { setFieldValue } = form;

  useEffect(() => {
    //@ts-ignore
    dispatch(fetchMappings());
  }, []);

  const countries = useMemo(() => getCountries(), []);

  useEffect(() => {
    if(user) {
      form.setFieldsValue({
        name: user.firstName + ' ' + user.lastName,
        email: user.email,
        country: user.country,
        pro: user.pro,
        cpi: user.cpi,
        avatar: user.avatar,
        banner: user.banner,
        bio: user?.bio,
        keyFacts: user?.keyFacts,
        soundsLike: user?.soundsLike,
        genre: user?.genre
      });

      if(user.avatar) {
        setDefaultProfileImage([{
          uid: uniqueId(),
          name: 'avatar',
          url: user.avatar,
        }]);
      }

      if(user.banner) {
        setDefaultBannerImage([{
          uid: uniqueId(),
          name: 'avatar',
          url: user.banner
        }]);
      }

      if(user.additionalImages?.length && user.additionalImages?.length > 0) {
        const images = user.additionalImages!.map((image, index) => {
          return {
            uid: uniqueId(),
            name: `additionalImage-${index}`,
            url: image,
          }
        })
        setDefaultAdditionalImages(images);
      }
    }
  }, [user])

  useEffect(() => {
    if(avatar) {
      setFieldValue('avatar', avatar);
    }
    if(banner) {
      setFieldValue('banner', banner);
    }
    if(additionalImages && additionalImages?.length > 0) {
      setFieldValue('additionalImages', additionalImages);
    }
  }, [avatar, banner, additionalImages]);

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
  const uploadBanner = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

      dispatch(
      // @ts-ignore
      uploadBannerImage({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  // @ts-ignore
  const uploadProfile = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

      dispatch(
      // @ts-ignore
      uploadProfileImage({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  // @ts-ignore
  const uploadAdditional = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

      dispatch(
      // @ts-ignore
      uploadAdditionalImages({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );

    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const input = {
        user: values
      }
      //@ts-ignore
      dispatch(updateArtistProfile(input));
    });
  };

  return (
    <div>
      <Form
        form={form}
        name="artist-profile"
        layout="vertical"
        style={{ width: '100%' }}
      >
        <Row gutter={12}>
          <Col span={12}>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Artist name is required",
                },
              ]}
              name="name"
              label="Artist Name"
              hasFeedback
            >
              <Input placeholder="Artist Name" disabled/>
            </Form.Item>
          </Col>
          <Col span={12}>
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
                  message: "The input is not valid E-mail!"
                },
              ]}
              hasFeedback
            >
              <Input placeholder="Email" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={12}>
          <Col span={12}>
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
              <Select showSearch  options={countries} />
            </Form.Item>
          </Col>
          {/* <Col span={12}>
            <Form.Item
              name="pro"
              label="PRO"
              help="Note: If you are not registered with PRO. Please select NS from the dropdown (no society)"
              rules={[
                {
                  required: true,
                  message: "PRO is required",
                },
              ]} 
              initialValue={"United States"}
              hasFeedback
            >
              <Select options={proOptions} />
            </Form.Item>
          </Col> */}
          <Col span={12}>
            <Form.Item
              name="soundsLike"
              label="Sounds Like"
            >
              <Input placeholder="Sounnds Like" />
            </Form.Item>
          </Col>
        </Row>
        {/* <Row gutter={12}> */}
          {/* <Col span={12}>
            <Form.Item
              name="cpi"
              className="pt-4"
              label="CAE/IPI"
              help="An CAE/IPI # is not the same as a member number, its the 9-11 digit number that appears on the statements from your PRO"
              rules={[
                {
                  required: true,
                  message: "CAE/IPI is required",
                },
              ]} 
              hasFeedback
            >
              <Input placeholder="CAE/IPI" />
            </Form.Item>
          </Col> */}
          {/* <Col span={12}>
            <Form.Item
              label="Genre"
              name="genre"
              className="pt-4"
            >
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
        {/* </Row> */}
        <Row gutter={12}>
          <Col span={6}>
            <Form.Item
              label="Profile Image"
              name={"avatar"}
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
                name={"avatar"}
                handleUpload={uploadProfile}
                initialValue={defaultProfileImage}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Banner Image"
              name={"banner"}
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
                name={"banner"}
                minWidth="1440px"
                minHeight="448px"
                handleUpload={uploadBanner}
                initialValue={defaultBannerImage}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Genre"
              name="genre"
              className="pt-4"
            >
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
        </Row>
        <Form.Item name='additionalImages' label="Additional Images" className='mt-4'>
          <UploadImage name={'additionalImages'} handleUpload={uploadAdditional} form={form} multiple initialValue={defaultAdditionalImages} />
        </Form.Item>

        <Row gutter={12}>
          <Col span={12}>
            <Form.Item name="bio" label="bio">
              <TextArea rows={4} placeholder="bio" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="keyFacts" label="Key Facts">
              <TextArea rows={4} placeholder="Key Facts"/>
            </Form.Item>
          </Col>
        </Row>
        <Form.Item>
          <Button loading={loading} disabled={loading} type="primary" onClick={handleOnFinish}>
            Save
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProfileInfo;
