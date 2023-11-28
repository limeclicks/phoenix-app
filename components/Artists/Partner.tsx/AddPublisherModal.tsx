import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Form, Input, Modal, Select} from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { addCollaborator, updateCollaborator } from '../../../store/services/artist';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal, setUpdateId } from '../../../store/artistSlice';
import proOptions from "../../../utils/pro.json";
import { validateEmailUniqueness } from '../../../store/services/auth';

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
    if(publisherUpdateId) {
      const publisher: any = user?.publishers.find((c: any) => publisherUpdateId === c?.publisherId);
      const proIsOther = proOptions.filter(p => p.value === publisher.pro);
      setCurrentPublisher(publisher);
      collaboratorForm.setFieldsValue({
        pro: proIsOther.length > 0 ? publisher.pro : 'Other',
        pro_name: proIsOther.length > 0 ? proIsOther[0].value : '',
        firstName: publisher.firstName,
        lastName: publisher.lastName,
        cpi: publisher.cpi,
        email: publisher.email
      })
    }
  }, [publisherUpdateId]);

  const onAddCollaborator = () => {
    collaboratorForm.validateFields().then(values => {
      const body =  {...values, role: 'publisher', artistId: user?._id}
      if(values.pro === 'Other') {
        body.pro = values.pro_name;
      }

      if(!!publisherUpdateId) {
        const input = {
          id: publisherUpdateId,
          body: body
        }
        // @ts-ignore
        dispatch(updateCollaborator(input))
      } else {
        const input = {
          updateStep: user?.collaborators?.length && user?.collaborators?.length > 0,
          body: body
        }
        // @ts-ignore
        dispatch(addCollaborator(input));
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
        title={publisherUpdateId ? "Update Publisher" :  "Add Publisher"}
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
            name="firstName"
            rules={[
              {
                required: true ,
                message: "First name is required",
              },
            ]}
            label={`First Name`}
            hasFeedback
          >
            <Input placeholder={`First Name`} />
          </Form.Item>
          <Form.Item
            name="lastName"
            rules={[
              {
                required: true ,
                message: "Last name is required",
              },
            ]}
            label={`Last Name`}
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
                {
                  validator: (_, value) => {
                    if (publisherUpdateId) {
                      if (value === currentPublisher?.email) {
                        return Promise.resolve();
                      }
                    }

                    return validateEmailUniqueness(_, value);
                  },
                  message: "This email is already associated to an account"
                }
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
                    required: true ,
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
                rules={[
                  {
                    required: proField !== 'NS (no society)',
                    message: "CAE/IPI is required",
                  },
                ]}
                label={`CAE/IPI`}
                hasFeedback
              >
                <Input placeholder={`CAE/IPI`} />
              </Form.Item>
            </ConditionallyRender>
        </Form>
      </Modal>
  )
};

export default AddPublisherModal;
