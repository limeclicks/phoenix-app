import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Form, Input, Modal, Select} from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { addCollaborator, updateCollaborator } from '../../../store/services/artist';
import ConditionallyRender from '../../General/ConditionallyRender';
import { useDispatch } from 'react-redux';
import { setShowCollaboratorModal } from '../../../store/artistSlice';
import proOptions from "../../../utils/pro.json";

const AddCollaboratorModal = () => {
  const [hasOtherName, setHasOtherName] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const { showCollaboratorModal, loading, updateId } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm()
  const proField = Form.useWatch('pro', collaboratorForm);

  useEffect(() => {
    if(updateId) {
      const collaborators: any = user?.collaborators.find((c: any) => updateId === c?.collaborator?._id);
      const collaborator = collaborators?.collaborator;
      const proIsOther = proOptions.filter(p => p.value === collaborator.pro);
      collaboratorForm.setFieldsValue({
        pro: proIsOther.length > 0 ? collaborator.pro : 'Other',
        pro_name: proIsOther.length > 0 ? proIsOther[0].value : '',
        firstName: collaborator.firstName,
        lastName: collaborator.lastName,
        canModify: collaborator.canModify,
        shouldAgree: collaborator.shouldAgree,
        otherName: collaborator.otherName,
        hasOtherName: collaborator.hasOtherName,
        cpi: collaborator.cpi,
        email: collaborator.email
      })
    }
  }, [updateId]);

  const onAddCollaborator = () => {
    collaboratorForm.validateFields().then(values => {
      const body = {...values, role: 'collaborator', artistId: user?._id }
      if(values.pro === 'Other') {
        body.pro = values.pro_name
      }

      if(!!updateId) {
        const input = {
          id: updateId,
          body: body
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
  }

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
        <Form name='add-collaborator-form' form={collaboratorForm} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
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
              name="hasOtherName"
              className='mt-3'
            >
              <Checkbox 
                checked={hasOtherName}
                onChange={() => setHasOtherName(!hasOtherName)}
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
            >
              <Checkbox 
                value={collaboratorForm.getFieldValue('shouldAgree')}
              >
                This person will be logging into this artist portal and/or they need to accept the Audiosocket license agreement
              </Checkbox>
            </Form.Item>
            <Form.Item
              name="canModify"
            >
              <Checkbox 
                value={collaboratorForm.getFieldValue('canModify')}
              >
                Allow this person to update artist information, edit/create tracks and add/remove collaborators.
              </Checkbox>
            </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddCollaboratorModal;
