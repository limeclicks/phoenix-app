import React, { useEffect, useMemo, useState } from 'react';
import { Button, Form, Input, Modal, Select, UploadFile, Radio, Checkbox, Col, Row, Space, InputNumber} from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setUpdateId, setShowAddTrackModal } from '../../../store/artistSlice';
import { RootState } from '../../../store';
import {  saveTrackAsync, uploadTrackAsync } from '../../../store/services/artist';
import { uniqueId } from 'lodash';
import dayjs from 'dayjs';
import ConditionallyRender from '../../General/ConditionallyRender';
import UploadImage from '../../General/UploadImage';
import { writer } from 'repl';


const AddTrackModal = () => {
  const [defaultTrack, setDefaultTrack] = useState<Array<UploadFile>>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddTrackModal, loading , track, trackList} = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { setFieldValue, getFieldsValue, getFieldValue } = form;
  const collaboratorValues = Form.useWatch('collaborator', form); 
  const publisherValues = Form.useWatch('publisher', form);

  
  useEffect(() => {
    if(updateId) {
      console.log("trackList::", trackList)
      if (trackList.length <= 0) return;
      const currentTrack = trackList.find((c: any) => c._id === updateId);

      // form.setFieldsValue({
      //   title: currentTrack?.title,
      // });
    }
  }, [updateId])

  useEffect(() => {
    if(cover) {
      setFieldValue('cover', cover);
    }
  }, [cover]);

 
  const handleSubmit = () => {
    form.validateFields().then(values => {
      const writesArray = collaboratorOptions?.filter(item => values?.collaborator?.includes(item.value))?.map(item => item?.label)
      const body = {
         _id: new Date().toISOString(),
         title: values.title,
         writers: writesArray?.join(", "),
         track: track,
         ExplicitTrack: values.ExplicitTrack,
         PublicDomain: values?.PublicDomain,
         haveLyrics: values?.haveLyrics

      } 
      // @ts-ignore
      dispatch(saveTrackAsync(body))
      form.resetFields();
    })
  }

  const handleExpicitTrack = (e) => {
    setFieldValue("ExplicitTrack", e.target.checked)
  } 

  const handlePublicDomain = (e) => {
    setFieldValue("PublicDomain", e.target.checked)
  }
  const handleHaveLyrics = (e) => {
    setFieldValue("haveLyrics", e.target.checked)
  }
  
  const closeMusicModal = () => {
    form.resetFields();
    dispatch(setShowAddTrackModal(false));
    dispatch(setUpdateId(''));
  }

  // @ts-ignore
  const handleUploadTrack = async (file, onError, onSuccess, onProgress) => {
    console.log("handle UPload::::::", file);
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

      dispatch(
        // @ts-ignore
        uploadTrackAsync({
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


  const publisherOptions = useMemo(() =>  user?.publishers?.map((c: any) => ({
    label: c.firstName + " " + c.lastName,
    value: c._id
  })), [user?.publishers])

  const selectedPublisher = useMemo(() =>  publisherOptions?.filter((c: any) => publisherValues?.includes(c.value)), [publisherValues])
  const selectedCollaborator = useMemo(() =>  collaboratorOptions?.filter((c: any) => collaboratorValues?.includes(c.value)), [collaboratorValues])


  return (
    <Modal
        title={updateId ? `Updating tracks for ${user?.firstName} ${user?.lastName}` : `New tracks for ${user?.firstName} ${user?.lastName}`}
        open={showAddTrackModal}
        onOk={handleSubmit}
        confirmLoading={false}
        onCancel={closeMusicModal}
        footer={
          <div style={{ width: '100%', paddingTop: 10 }}>
            <Button onClick={closeMusicModal} type='text' style={{ width: '45%' }}>
              Save as Draft
            </Button>
            <Button disabled={loading} loading={loading} onClick={handleSubmit} type='primary' style={{ width: '45%' }}>
              { updateId ? 'Update Track' : 'Submit For Classification' }
            </Button>
          </div>
        }
      >
        <Form className="profile-form-vertical" name='add-collaborator-form' form={form} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
          <Form.Item
           name="musicFile"
           rules={[
             {
               required: false ,
               message: "Music Track is required",
             },
           ]}
           label={`Select Music`}
           hasFeedback>
            <UploadImage name={'musicFile'} form={form} handleUpload={handleUploadTrack} initialValue={defaultTrack} uploaderType='audio'/>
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
                          name={item && item?.label?.replace(/\s/g, '')}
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
                        name={item && item?.label?.replace(/\s/g, '') }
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
            name="haveLyrics" 
          >
            <Row gutter={12}>
              <Col span={16}>
                Does this track have lyrics?
              </Col>
              <Col span={8}>
                <Radio.Group name="radiogroup" defaultValue={true} onChange={handleHaveLyrics}>
                  <Radio.Button value={true}>Yes</Radio.Button>
                  <Radio.Button value={false}>No</Radio.Button>
                </Radio.Group>
              </Col>
            </Row>
          </Form.Item>
          <Row>
          <Form.Item 
            name="ExplicitTrack" 
          >
            <Col span={8}>
              <Form.Item>
                <Checkbox onChange={handleExpicitTrack}>Explicit Track</Checkbox>
              </Form.Item>
            </Col>
          </Form.Item>
            <Col span={8}>
            <Form.Item name="PublicDomain">
              <Checkbox onChange={handlePublicDomain}>Public Domain</Checkbox>
            </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
  )
};

export default AddTrackModal;