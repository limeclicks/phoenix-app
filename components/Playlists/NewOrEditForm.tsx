// @ts-nocheck
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ImgCrop from "antd-img-crop";
import { Col, Row, Select, Button, Form, Input, Upload, Switch } from "antd";
import type { RcFile, UploadFile, UploadProps } from "antd/es/upload/interface";
import { find, pickBy, identity } from "lodash";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/playListSlice";
import {
  updateThumbnail,
  updateBanner,
  create,
  update,
} from "../../store/services/playlist";
import { fetchPlaylistMappings } from "../../store/services/mappings";

const NewOrEditForm = ({ edit = false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { thumbnail, banner, current, loading, items, playlists } = useSelector(
    (state: RootState) => {
      return state.playList;
    }
  );
  const [form] = Form.useForm();
  // const mappings = useSelector((state: RootState) => { return state.mappings.playlists })
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const [fileThumbList, setThumbFileList] = useState<UploadFile[]>([]);
  const [fileBannerList, setBannerFileList] = useState<UploadFile[]>([]);

  // useEffect(() => {
  //   if (user && user.role === 'curator' && mappings.length === 0) {
  //     dispatch(fetchPlaylistMappings())
  //   }
  // }, [user])

  const onThumbChange: UploadProps["onChange"] = async ({
    fileList: newFileList,
  }) => {
    setThumbFileList(newFileList);
  };

  const onThumbPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as RcFile);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  const beforeUpload = (file: RcFile) => {
    form.setFields([{ name: "banner", errors: [] }]);
    const isImage = file.type.includes("image/");
    if (!isImage) {
      form.setFields([{ name: "banner", errors: ["Invalid File!"] }]);
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      form.setFields([
        { name: "banner", errors: ["Image must be smaller than 2Mb"] },
      ]);
    }
    return isImage && isLt2M;
  };

  // @ts-ignore
  const uploadThumb = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");
    // @ts-ignore
    dispatch(
      updateThumbnail({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );
    await new Promise((r) => setTimeout(r, 2000));
    onSuccess("200");
  };

  const onBannerChange: UploadProps["onChange"] = ({
    fileList: newFileList,
  }) => {
    setBannerFileList(newFileList);
  };

  const onBannerPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as RcFile);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  // @ts-ignore
  const uploadBanner = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");
    // @ts-ignore
    dispatch(
      updateBanner({
        filename: fileName,
        filetype: file.type,
        src: file,
        userId: user?._id,
      })
    );
    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  const onNewFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    let updateItems = edit ? current.trackItems : items;
    let payload = {
      title: values.title,
      trackItems: updateItems.map((track, index) => {
        return { item: track.id, order: index + 1 };
      }),
      mood: values.mood,
      genre: values.genre,
      theme: values.theme,
      curated: values.curated,
      featured: values.featured,
      showOnHomePage: values.showOnHomePage,
      type: "music",
    };
    if (banner) {
      payload["banner"] = banner;
    }
    if (thumbnail) {
      payload["thumbnail"] = thumbnail;
    }
    // @ts-ignore
    if (edit) {
      payload["id"] = current._id;
      dispatch(update(payload));
    } else {
      form.resetFields();
      dispatch(create(payload));
    }
  };

  const onNewFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Form
      form={form}
      name="newPlaylist"
      layout="vertical"
      onFinish={onNewFinish}
      onFinishFailed={onNewFinishFailed}
      autoComplete="off"
      initialValues={
        edit
          ? {
              title: current?.title,
              mood: current?.mood,
              genre: current?.genre,
              theme: current?.theme,
              curated: current?.curated,
              featured: current?.featured,
              showOnHomePage: current?.showOnHomePage,
            }
          : {}
      }
    >
      <Row>
        <Col span={24}>
          <Form.Item
            name="title"
            label="Playlist Name"
            // className="m-0"
            rules={[{ required: true, message: "Please enter playlist name!" }]}
            hasFeedback
          >
            <Input placeholder="Enter playlist name" />
          </Form.Item>
        </Col>
      </Row>

      <Row>
        <Col span={12}>
          <Form.Item
            name="thumbnail"
            label="Thumbnail"
            // className="m-0 mt-2 "
            hasFeedback
          >
            <div style={{ position: "relative", zIndex: 1100 }}>
              <ImgCrop rotationSlider>
                <Upload
                  listType="picture-card"
                  customRequest={({ file, onError, onSuccess, onProgress }) =>
                    uploadThumb(file, onError, onSuccess, onProgress)
                  }
                  fileList={fileThumbList}
                  onChange={onThumbChange}
                  onPreview={onThumbPreview}
                >
                  {fileThumbList.length < 1 && "+ Upload"}
                </Upload>
              </ImgCrop>
            </div>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="banner"
            label="Banner"
            className="upload-feature banner-upload"
            hasFeedback
          >
            <Upload
              accept="image/*"
              customRequest={({ file, onError, onSuccess, onProgress }) =>
                uploadBanner(file, onError, onSuccess, onProgress)
              }
              listType="picture-card"
              fileList={fileBannerList}
              beforeUpload={beforeUpload}
              onChange={onBannerChange}
              onPreview={onBannerPreview}
            >
              {fileBannerList.length < 1 && "+ Upload"}
            </Upload>
          </Form.Item>
        </Col>
      </Row>
      {/* && mappings.length !== 0 */}
      {user && user.role === "curator" && (
        <>
          <Row>
            <Col span={8}>
              <Form.Item
                name="mood"
                label="Mood"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="genre"
                label="Genre"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="theme"
                label="Theme"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={8}>
              <Form.Item
                name="curated"
                label="Curated?"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="featured"
                label="Featured?"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="showOnHomePage"
                label="HomePage?"
                style={{ marginTop: "0px", marginBottom: "10px" }}
                hasFeedback
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
          </Row>
        </>
      )}

      <Form.Item style={{ margin: "0px" }}>
        {/* @ts-ignore */}
        <Button
          type="primary"
          htmlType="submit"
          className="pop-up-submit"
          size="middle"
          loading={loading}
        >
          Save
        </Button>
      </Form.Item>
    </Form>
  );
};

export default NewOrEditForm;

{
  /* <Row>
<Col span={24}>
  <Form.Item
    name='moods'
    label="Select Mood"
    style={{ marginTop: '0px', marginBottom: '10px' }}
    hasFeedback
  >
    <Select
      showSearch
      placeholder="Select a mood"
      optionFilterProp="children"
      className='w-100'
      allowClear
      getPopupContainer={trigger => trigger.parentElement}
      options={find(mappings, (playlist) => { return playlist.value === 'playlistMoods' }).meta.map((item) => { return { label: item.key, value: item.value } })}
      filterOption={(input, option) =>
        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
      }
    />

  </Form.Item>
</Col>
</Row>
<Row>
<Col span={24}>
  <Form.Item
    name='genres'
    label="Select Genres"
    style={{ marginTop: '0px', marginBottom: '10px' }}
    hasFeedback
  >
    <Select
      showSearch
      placeholder="Select a mood"
      optionFilterProp="children"
      className='w-100'
      allowClear
      getPopupContainer={trigger => trigger.parentElement}
      options={find(mappings, (playlist) => { return playlist.value === 'playlistGenres' }).meta.map((item) => { return { label: item.key, value: item.value } })}
      filterOption={(input, option) =>
        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
      }
    />

  </Form.Item>
</Col>
</Row>
<Row>
<Col span={24}>
  <Form.Item
    name='themes'
    label="Select Theme"
    style={{ marginTop: '0px', marginBottom: '10px' }}
    hasFeedback
  >
    <Select
      showSearch
      placeholder="Select a mood"
      optionFilterProp="children"
      className='w-100'
      allowClear
      getPopupContainer={trigger => trigger.parentElement}
      options={find(mappings, (playlist) => { return playlist.value === 'playlistThemes' }).meta.map((item) => { return { label: item.key, value: item.value } })}
      filterOption={(input, option) =>
        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
      }
    />
  </Form.Item>
</Col>
</Row> */
}
