import React, { useEffect, useState } from 'react';
import { Button, Checkbox, DatePicker, Form, Input, Modal, Select} from 'antd';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setShowAddMusicModal } from '../../../store/artistSlice';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import DropUploader from '../../General/DropUploader';

const AddMusicAlbumModal = (updateId) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { showAddMusicModal, loading } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const onAddMusicAlbum = () => {
    form.validateFields().then(values => {
      console.log("values::::::", values);
    })
  }

  const closeMusicModal = () => {
    form.resetFields();
    dispatch(setShowAddMusicModal(false));
  }

  return (
    <Modal
        title={`New album for ${user?.firstName} ${user?.lastName}`}
        open={showAddMusicModal}
        onOk={onAddMusicAlbum}
        confirmLoading={false}
        onCancel={closeMusicModal}
        footer={
          <div style={{ width: '100%', paddingTop: 10 }}>
            <Button onClick={closeMusicModal} type='text' style={{ width: '45%' }}>
              Cancel
            </Button>
            <Button disabled={loading} loading={loading} onClick={onAddMusicAlbum} type='primary' style={{ width: '45%' }}>
              Create Album
            </Button>
          </div>
        }
      >
        <Form name='add-collaborator-form' form={form} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
          <Form.Item
            name="albumName"
            rules={[
              {
                required: true ,
                message: "Album name is required",
              },
            ]}
            label={`Album Name`}
            hasFeedback
          >
            <Input placeholder={`Album Name`} />
          </Form.Item>
          <Form.Item
            name="releaseDate"
            rules={[
              {
                required: true ,
                message: "Release Date is required",
              },
            ]}
            label={`Release Date`}
            hasFeedback
          >
            <DatePicker size='large' picker="date" style={{ width: '100%'}}/>
          </Form.Item>
          <Form.Item
            label="artwork"
            name="artwork"
            hasFeedback
          >
            <DropUploader 
              multiple={false} 
              handleUpload={() => console.log('')} 
              description={'You can add the album artwork later Minimum required size for artwork is 350px x 350px and required shape is square'}
            />
          </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddMusicAlbumModal;