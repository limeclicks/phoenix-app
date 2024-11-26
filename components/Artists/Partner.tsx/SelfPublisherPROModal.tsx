import React from "react";
import { Button, Checkbox, Form, Input, Modal, Select } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import ConditionallyRender from "../../General/ConditionallyRender";
import { useDispatch } from "react-redux";
import proOptions from "../../../utils/pro.json";
import { updateSelfPublisherModal } from "../../../store/authSlice";
import { updateArtistProfile } from "../../../store/services/auth";

const SelfPublisherPROModal = () => {
  const { user, selfPublisherModal, loading } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm();
  const proField = Form.useWatch("publisherPRO", collaboratorForm);
  const hasOtherName = Form.useWatch("hasDifferentName", collaboratorForm);


  const updatePROInfo = (values: any) => {
    //@ts-ignore
    dispatch(updateArtistProfile({ user: values })).then(() => {
      collaboratorForm.resetFields();
      dispatch(updateSelfPublisherModal(false));
    })
  };

  const closeCollaboratorModal = () => {
    dispatch(updateSelfPublisherModal(false));
    collaboratorForm.resetFields();
  };

  return (
    <Modal
      title="Add PRO/IPI INFO"
      open={selfPublisherModal}
      confirmLoading={false}
      onCancel={closeCollaboratorModal}
      footer={false}
    >
      <Form
        className="profile-form-vertical"
        name="add-collaborator-form"
        form={collaboratorForm}
        layout="vertical"
        onFinish={updatePROInfo}
        style={{ maxHeight: 550 }}
      >
        <Form.Item
          name="publisherPRO"
          label="PRO"
          help="Note: If you are not registered with PRO. Please select NS from the dropdown (no society)"
          rules={[
            {
              required: true,
              message: "PRO is required"
            }
          ]}
          initialValue={"NS (no society)"}
          hasFeedback
        >
          <Select options={proOptions} />
        </Form.Item>
        <ConditionallyRender condition={proField === "Other"}>
          <Form.Item
            name="publisherPROOther"
            rules={[
              {
                required: true,
                message: "PRO is required"
              }
            ]}
            label={`PRO`}
            hasFeedback
          >
            <Input placeholder={`Enter your PRO name`} />
          </Form.Item>
        </ConditionallyRender>
        <ConditionallyRender condition={proField !== "NS (no society)"}>
          <Form.Item
            name="publisherIPI"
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
        <Form.Item
          name="hasDifferentName"
          valuePropName="checked"
          className="mt-3"
        >
          <Checkbox
            checked={hasOtherName}
            onChange={(e) =>
              collaboratorForm.setFieldValue(
                "hasDifferentName",
                e.target.checked
              )
            }
          >
            My PRO knows me by a different registered name, please list full
            middle last name as registered with your PRO
          </Checkbox>
        </Form.Item>
        {hasOtherName && (
          <Form.Item
            name="publisherDifferentName"
            rules={[
              {
                required: true,
                message: "Name is required"
              }
            ]}
            label={`Full Name`}
            hasFeedback
          >
            <Input
              placeholder={`Full name registered with your PRO. Ex: First Middle Last`}
            />
          </Form.Item>
        )}
        <Button type='primary' loading={loading} htmlType="submit" style={{ width: '100%' }} >
          Save
        </Button>
      </Form>
    </Modal>
  );
};

export default SelfPublisherPROModal;
