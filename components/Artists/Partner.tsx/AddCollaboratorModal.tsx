import React, { useEffect, useMemo, useState } from 'react';
import { Button, Checkbox, Form, Input, Modal, Select} from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { addCollaborator, updateCollaborator } from '../../../store/services/artist';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setShowCollaboratorModal, setUpdateId } from '../../../store/artistSlice';
import proOptions from "../../../utils/pro.json";
import { validateEmailUniqueness } from '../../../store/services/auth';

const AddCollaboratorModal = () => {
  const [currentCollaborator, setCurrentCollaborator] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { showCollaboratorModal, loading, updateId, resetFormTrigger } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm()
  const proField = Form.useWatch('pro', collaboratorForm);
  const typeField = Form.useWatch('type', collaboratorForm);
  const hasOtherName = Form.useWatch('hasDifferentName', collaboratorForm);
  const shouldAgree = Form.useWatch('shouldAgree', collaboratorForm);
  const canModify = Form.useWatch('canModify', collaboratorForm);

    useEffect(() => {
      collaboratorForm.resetFields();
    }, [resetFormTrigger]);

  useEffect(() => {
    if(updateId) {
      const collaborators: any = user?.collaborators?.find((c: any) => updateId === c?.collaborator?._id);
      const collaborator = collaborators?.collaborator;
      const invite = collaborators?.invite;
      const proIsOther = proOptions.filter(p => p.value === invite.pro);
      setCurrentCollaborator(collaborator);
      collaboratorForm.setFieldsValue({
        pro: proIsOther.length > 0 ? invite.pro : 'Other',
        pro_name: proIsOther.length > 0 ? proIsOther[0].value : '',
        firstName: collaborator.firstName,
        lastName: collaborator.lastName,
        canModify: invite.canModify,
        shouldAgree: invite.shouldAgree,
        otherName: collaborator.otherName,
        hasOtherName: collaborator.hasDifferentName,
        cpi: invite.cpi,
        otherType: collaborator.otherType,
        type: collaborator?.type,
        email: collaborator.email
      })
    }
  }, [updateId]);

  const onAddCollaborator = () => {
    collaboratorForm.validateFields().then(values => {
      const body = {...values, role: 'collaborator', artistId: user?._id, hasDifferentName: hasOtherName, shouldAgree, canModify }
      if(values.pro === 'Other') {
        body.pro = values.pro_name
      }

      if(values.type !== "other") {
        body.otherType = '';
      }

      if(!!updateId) {
        const input = {
          id: updateId,
          body: body,
        }

        // @ts-ignore
        dispatch(updateCollaborator(input))
      } else {
        const input = {
          updateStep: user?.publishers?.length && user?.publishers?.length > 0,
          body: body
        }
        // @ts-ignore
        dispatch(addCollaborator(input));
      }
    })
  }

  const closeCollaboratorModal = () => {
    dispatch(setShowCollaboratorModal(false));
    collaboratorForm.resetFields();
    dispatch(setUpdateId(''));
  }

  const types = [
    { label: "Writer", value: "writer" },
    { label: "Label", value: "label" },
    { label: "Other", value: "other" }
  ];

  return (
    <Modal
        title="Add Collaborator"
        open={showCollaboratorModal}
        onOk={onAddCollaborator}
        confirmLoading={false}
        onCancel={closeCollaboratorModal}
        footer={
          <div style={{ width: '100%', paddingTop: 10 }}>
            <Button onClick={closeCollaboratorModal} type='text' style={{ width: '45%' }}>
              Cancel
            </Button>
            <Button disabled={loading} loading={loading} onClick={onAddCollaborator} type='primary' style={{ width: '45%' }}>
              {!!updateId ? 'Update Invitation' : 'Send Invitation'}
            </Button>
          </div>
        }
      >
        <Form className="profile-form-vertical" name='add-collaborator-form' form={collaboratorForm} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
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
                    required: true ,
                    message: "CAE/IPI is required",
                  },
                ]}
                label={`CAE/IPI`}
                hasFeedback
              >
                <Input placeholder={`CAE/IPI`} />
              </Form.Item>
            </ConditionallyRender>
            <Form.Item
              name="type"
              label="Type"
              // help="Note: If you are not registered with PRO. Please select NS from the dropdown (no society)"
              rules={[
                {
                  required: true,
                  message: "Type is required",
                },
              ]} 
              initialValue={"writer"}
              hasFeedback
            >
              <Select options={types} />
            </Form.Item>
            <ConditionallyRender condition={typeField === 'other'}>
              <Form.Item
                name="otherType"
                rules={[
                  {
                    required: true ,
                    message: "Type is required",
                  },
                ]}
                label={`Other`}
                hasFeedback
              >
                <Input placeholder={`Enter Type`} />
              </Form.Item>
            </ConditionallyRender>
            <Form.Item
              name="hasDifferentName"
              valuePropName="checked"
              className='mt-3'
            >
              <Checkbox
                checked={hasOtherName}
                onChange={(e) => collaboratorForm.setFieldValue('hasDifferentName', e.target.checked)}
              >
                My PRO knows me by a different registered name, please list full middle last name as registered with your PRO
              </Checkbox>
            </Form.Item>
            {
              hasOtherName
              && (
                <Form.Item
                  name="otherName"
                  rules={[
                    {
                      required: true ,
                      message: "Name is required",
                    },
                  ]}
                  label={`Full Name`}
                  hasFeedback
                >
                  <Input placeholder={`Full name registered with your PRO. Ex: First Middle Last`} />
                </Form.Item>
              )
            }
            <Form.Item
              name="shouldAgree"
              valuePropName="checked"
            >
              <Checkbox 
                value={shouldAgree}
                onChange={(e) => collaboratorForm.setFieldValue('shouldAgree', e.target.checked)}
              >
                This person will be logging into this artist portal and/or they need to accept the Audiosocket license agreement
              </Checkbox>
            </Form.Item>
            <Form.Item
              name="canModify"
              valuePropName="checked"
            >
              <Checkbox 
                value={canModify}
                onChange={(e) => collaboratorForm.setFieldValue('canModify', e.target.checked)}
              >
                Allow this person to update artist information, edit/create tracks and add/remove collaborators.
              </Checkbox>
            </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddCollaboratorModal;
