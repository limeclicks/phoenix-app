import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Modal, Form, Input } from 'antd';
import { AppDispatch, RootState } from '../../store';
import { setLoadingStatus, setCopyPopup } from '../../store/playListSlice';
import { copyOver } from '../../store/services/playlist';
import { FaCopy } from 'react-icons/fa';

const DuplicatePlaylist = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, current, copyPopup } = useSelector((state: RootState) => state.playList);
  const [form] = Form.useForm();
  
  const handleDuplicate = () => {
    form.setFieldsValue({
      title: `Copy of ${current.title}`
    });
    dispatch(setCopyPopup(true));
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      dispatch(copyOver({ id: current._id, title: values.title }));
      dispatch(setCopyPopup(false));
    });
  };

  const handleCancel = () => {
    dispatch(setCopyPopup(false));
  };

  return (
    <>
      <Button
        className='btn btn-primary btn-theme-color'
        size='large'
        style={{ borderRadius: '20px', padding: '20px' }}
        onClick={handleDuplicate}
      >
        <FaCopy /> Duplicate
      </Button>
      <Modal
        title="Duplicate Playlist"
        open={copyPopup}
        onOk={handleOk}
        onCancel={handleCancel}
        okButtonProps={{ loading }}
        okText="Duplicate!"
        footer={[
          <Button key="submit" type="primary" loading={loading} onClick={handleOk}>
            Duplicate!
          </Button>
        ]}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please input the title!' }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default DuplicatePlaylist;
