import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Form, Input, Modal, Select} from 'antd';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setShowAddMusicModal } from '../../../store/artistSlice';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';

const AddMusicAlbumModal = (updateId) => {
  const { showAddMusicModal, loading } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const onAddMusicAlbum = () => {

  }

  const closeMusicModal = () => {
    dispatch(setShowAddMusicModal(false));
  }

  return (
    <Modal
        title="Add Collaborator"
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
              {!!updateId ? 'Update Invitation' : 'Send Invitation'}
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
            <Input placeholder={`Release Date`} />
          </Form.Item>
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
                  message: "E-mail is not valid"
                },
              ]}
              hasFeedback
            >
              <Input placeholder="Email" />
            </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddMusicAlbumModal;