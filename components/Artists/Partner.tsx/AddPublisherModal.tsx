import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Form, Input, Modal, Select } from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { addPublisher, updateCollaborator } from '../../../store/services/artist';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal, setLoading } from '../../../store/artistSlice';
import proOptions from "../../../utils/pro.json";
import { setNotification } from '../../../store/notificationSlice';

const AddPublisherModal = () => {
  const [currentPublisher, setCurrentPublisher] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { showPublisherModal, loading, publisherUpdateId, resetFormTrigger } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm()
  const proField = Form.useWatch('pro', collaboratorForm);

  useEffect(() => {
    collaboratorForm.resetFields();
  }, [resetFormTrigger]);

  useEffect(() => {
    if (publisherUpdateId) {
      const publisher: any = user?.publishers.find((c: any) => publisherUpdateId === c?.publisherId);
      const proIsOther = proOptions.filter(p => p.value === publisher.pro);
      setCurrentPublisher(publisher);
      collaboratorForm.setFieldsValue({
        pro: proIsOther.length > 0 ? publisher.pro : 'Other',
        pro_name: proIsOther.length > 0 ? proIsOther[0].value : '',
        firstName: publisher.firstName,
        lastName: publisher.lastName,
        cpi: publisher.cpi,
        email: publisher.email,
        entityName: publisher.entityName
      })
    }
  }, [publisherUpdateId]);

  const onAddCollaborator = () => {
    collaboratorForm.validateFields().then(values => {
      const body = { ...values, role: 'publisher', artistId: user?._id }
      if (values.pro === 'Other') {
        body.pro = values.pro_name;
      }

      if (!!publisherUpdateId) {
        const input = {
          id: publisherUpdateId,
          body: body
        }
        // @ts-ignore
        dispatch(updateCollaborator(input))
      }
      else {
        const input = {
          updateStep: false,
          body: body
        }
        dispatch(setLoading(true));
        // @ts-ignore
        dispatch(addPublisher(input)).then(() => {
          dispatch(setShowPublisherModal(false));
          dispatch(setLoading(false));
          dispatch(
            setNotification({
              message: 'Publisher Added!',
              description: `Successfully added the publiosher.`,
              type: "success",
            })
          );
        });
      }
    })
  }

  const closeCollaboratorModal = () => {
    dispatch(setShowPublisherModal(false));
    collaboratorForm.resetFields();
    dispatch(setPublisherUpdateId(''));
  }

  return (
    <Modal
      title={publisherUpdateId ? "Update Publisher" : "Add Publisher"}
      open={showPublisherModal}
      onOk={onAddCollaborator}
      confirmLoading={false}
      onCancel={closeCollaboratorModal}
      footer={
        <div style={{ width: '100%', paddingTop: 10 }}>
          <Button onClick={closeCollaboratorModal} type='text' style={{ width: '45%' }}>
            Cancel
          </Button>
          <Button disabled={loading} loading={loading} onClick={onAddCollaborator} type='primary' style={{ width: '45%' }}>
            {publisherUpdateId ? 'Update' : 'Create'}
          </Button>
        </div>
      }
    >
      <Form className="profile-form-vertical" name='add-publisher-form' form={collaboratorForm} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
        <Form.Item
          name="entityName"
          rules={[
            {
              required: true,
              message: "Entity Name is required",
            },
          ]}
          label={`Entity Name`}
          hasFeedback
        >
          <Input placeholder={`Entity Name`} />
        </Form.Item>
        <Form.Item
          name="firstName"
          label={`Publisher Contact First Name`}
          hasFeedback
        >
          <Input placeholder={`Publisher Contact First Name`} />
        </Form.Item>
        <Form.Item
          name="lastName"
          label={`Publisher Contact Last Name`}
          hasFeedback
        >
          <Input placeholder={`Last Name`} />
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
          initialValue={"NS (no society)"}
          hasFeedback
        >
          <Select options={proOptions} />
        </Form.Item>
        <ConditionallyRender condition={proField === 'Other'}>
          <Form.Item
            name="pro_name"
            rules={[
              {
                required: true,
                message: "PRO is required",
              },
            ]}
            label={`PRO`}
            hasFeedback
          >
            <Input placeholder={`Enter your PRO name`} />
          </Form.Item>
        </ConditionallyRender>
        <ConditionallyRender condition={proField !== 'NS (no society)'}>
          <Form.Item
            name="cpi"
            label="CAE/IPI"
            hasFeedback
            rules={[
              {
                required: true,
                message: "CAE/IPI is required",
              },
              {
                pattern: /^\d+$/,
                message: "Only numbers are allowed",
              },
              {
                validator(_, value) {
                  if (!value || (value.length >= 9 && value.length <= 11)) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("CAE/IPI must be between 9 and 11 digits"));
                },
              },
            ]}
          >
            <Input placeholder="CAE/IPI" />
          </Form.Item>
        </ConditionallyRender>
      </Form>
    </Modal>
  )
};

export default AddPublisherModal;
