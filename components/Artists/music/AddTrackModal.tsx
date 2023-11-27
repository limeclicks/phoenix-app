import React, { useEffect, useMemo, useState } from 'react';
import { Button, Form, Input, Modal, Select, UploadFile, Radio, Checkbox, Col, Row, Space, InputNumber} from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setUpdateId, setShowAddTrackModal } from '../../../store/artistSlice';
import { RootState } from '../../../store';
import UploadImage from '../../General/UploadImage';
import { addMusicAlbum, updateMusicAlbum, uploadArtworkImage } from '../../../store/services/artist';
import { uniqueId } from 'lodash';
import dayjs from 'dayjs';
import ConditionallyRender from '../../General/ConditionallyRender';
import FileInput from './trackUploader';


const AddTrackModal = () => {
  const [defaultArtwork, setDefaultArtwork] = useState<Array<UploadFile>>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddTrackModal, loading } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { setFieldValue, getFieldsValue, getFieldValue } = form;
  const collaboratorValues = Form.useWatch('collaborator', form); 
  const publisherValues = Form.useWatch('publisher', form);

  
  useEffect(() => {
    if(updateId) {
      const musicAlbums = user?.musicAlbums || [];
      if (musicAlbums.length <= 0) return;

      const currentAlbum = musicAlbums.find((c: any) => c._id === updateId);

      form.setFieldsValue({
        name: currentAlbum?.name,
        releaseDate: dayjs(currentAlbum?.releaseDate),
        cover: currentAlbum?.cover
      });

      if (currentAlbum?.cover) {
        setDefaultArtwork([{
          uid: uniqueId(),
          name: `cover`,
          url: currentAlbum.cover,
        }]);
      }
    }
  }, [updateId])

  useEffect(() => {
    if(cover) {
      setFieldValue('cover', cover);
    }
  }, [cover]);

 
  const onAddMusicAlbum = () => {
    form.validateFields().then(values => {
      const body = {
        ...values,
        releaseDate: new Date(values.releaseDate).toISOString() 
      }
      if (updateId) {
        body._id = updateId;
        // @ts-ignore
        dispatch(updateMusicAlbum(body))
        return;
      }
      // @ts-ignore
      dispatch(addMusicAlbum(body))
    })
  }

  const closeMusicModal = () => {
    form.resetFields();
    dispatch(setShowAddTrackModal(false));
    dispatch(setUpdateId(''));
  }

  // @ts-ignore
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

  const collaboratorOptions = useMemo(() =>  user?.collaborators?.map((c: any) => ({
    label: c?.collaborator.firstName + " " + c?.collaborator.lastName,
    value: c?.collaborator._id
  })), [user?.collaborators])

  console.log("values:::::", getFieldsValue());

  const publisherOptions = useMemo(() =>  user?.publishers?.map((c: any) => ({
    label: c.firstName + " " + c.lastName,
    value: c._id
  })), [user?.publishers])

  const selectedPublisher = useMemo(() =>  publisherOptions?.filter((c: any) => publisherValues?.includes(c.value)), [publisherValues])
  const selectedCollaborator = useMemo(() =>  collaboratorOptions?.filter((c: any) => collaboratorValues?.includes(c.value)), [collaboratorValues])

  console.log("value::",  collaboratorValues)

  return (
    <Modal
        title={updateId ? `Updating tracks for ${user?.firstName} ${user?.lastName}` : `New tracks for ${user?.firstName} ${user?.lastName}`}
        open={showAddTrackModal}
        onOk={onAddMusicAlbum}
        confirmLoading={false}
        onCancel={closeMusicModal}
        footer={
          <div style={{ width: '100%', paddingTop: 10 }}>
            <Button onClick={closeMusicModal} type='text' style={{ width: '45%' }}>
              Cancel
            </Button>
            <Button disabled={loading} loading={loading} onClick={onAddMusicAlbum} type='primary' style={{ width: '45%' }}>
              { updateId ? 'Update Track' : 'Add new Track' }
            </Button>
          </div>
        }
      >
        <Form className="profile-form-vertical" name='add-collaborator-form' form={form} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
          <Form.Item
           name="musicFile"
           rules={[
             {
               required: true ,
               message: "Music Track is required",
             },
           ]}
           label={`Select Music`}
           hasFeedback>
            <FileInput/>
          </Form.Item>
          <Form.Item
            name="title"
            rules={[
              {
                required: true ,
                message: "Title is required",
              },
            ]}
            label={`Title`}
            hasFeedback
          >
            <Input placeholder={`Title`} />
          </Form.Item>
          <Form.Item 
            name="collaborator" 
            label="Select writer/collaborator" 
            help="Writers/Collaborators who accepted their invites can only be selected."
            hasFeedback
          >
            <Select mode='multiple' options={collaboratorOptions} />
          </Form.Item>
            <ConditionallyRender condition={collaboratorValues?.length}>
              <div className='pt-4 pe-4 ps-4'>
                {
                  selectedCollaborator?.map((item: any) => (
                    <Row gutter={12} key={item.value}>
                      <Col span={16}>
                        <label>{item.label}</label>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          name={item.label}
                          rules={[
                            {
                              required: true ,
                              message: `${item.label}'s percentage is required`,
                            },
                          ]}   
                          className='percentage-form-item'
                          hasFeedback
                        >
                          <InputNumber placeholder={`Percentage`} addonAfter={"%"} />
                        </Form.Item>
                      </Col>
                    </Row>
                  ))
                }
              </div>
            </ConditionallyRender>
          <Form.Item 
            name="publisher" 
            label="Select publisher" 
            help="Note: If you do not have a Publisher, please select “No Publisher”"
            hasFeedback
          >
            <Select mode='multiple' options={publisherOptions} />
          </Form.Item>
          <ConditionallyRender condition={publisherValues?.length}>
            <div className='pt-4 pe-4 ps-4'>
              {
                selectedPublisher?.map((item: any) => (
                  <Row gutter={12} key={item.value}>
                    <Col span={16}>
                      <label>{item.label}</label>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name={item.label}
                        rules={[
                          {
                            required: true ,
                            message: `${item.label}'s percentage is required`,
                          },
                        ]}                      
                        className='percentage-form-item'
                        hasFeedback
                      >
                        <InputNumber placeholder={`Percentage`} addonAfter={"%"} />
                      </Form.Item>
                    </Col>
                  </Row>
                ))
              }
            </div>
          </ConditionallyRender>
          <Form.Item className='pt-3'>
            <Row gutter={12}>
              <Col span={16}>
                Does this track have lyrics?
              </Col>
              <Col span={8}>
                <Radio.Group name="radiogroup" defaultValue={1}>
                  <Radio.Button value={1}>Yes</Radio.Button>
                  <Radio.Button value={2}>No</Radio.Button>
                </Radio.Group>
              </Col>
            </Row>
          </Form.Item>
          <Form.Item>
          <Checkbox >Explicit Track</Checkbox>
          <Checkbox >Public Domain</Checkbox>
          </Form.Item>
          <Form.Item
            label="Track"
            name="track"
            help="Select file (WAV or AIFF)*"
            hasFeedback
          >
            <UploadImage
              form={form}
              name={"cover"}
              handleUpload={uploadArtwork}
              initialValue={defaultArtwork}
              description={''}
            />
          </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddTrackModal;