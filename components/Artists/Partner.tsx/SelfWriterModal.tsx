import React, { useEffect, useMemo, useState } from "react";
import { Button, Checkbox, Form, Input, Modal, Select } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import ConditionallyRender from "../../General/ConditionallyRender";
import { useDispatch } from "react-redux";
import {
  setShowCollaboratorModal,
  setUpdateId
} from "../../../store/artistSlice";
import proOptions from "../../../utils/pro.json";

const SelfWriterModal = () => {
  const { user, selfWriteModal, loading } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm();
  const proField = Form.useWatch("pro", collaboratorForm);
  const typeField = Form.useWatch("type", collaboratorForm);
  const hasOtherName = Form.useWatch("hasDifferentName", collaboratorForm);


  const onAddCollaborator = () => {

  };

  const closeCollaboratorModal = () => {
    dispatch(setShowCollaboratorModal(false));
    collaboratorForm.resetFields();
    dispatch(setUpdateId(""));
  };

  const types = [
    { label: "Writer", value: "writer" },
    { label: "Label", value: "label" },
    { label: "Other", value: "other" }
  ];

  return (
    <Modal
      title="Add Collaborator"
      open={selfWriteModal}
      onOk={onAddCollaborator}
      confirmLoading={false}
      onCancel={closeCollaboratorModal}
      footer={
        <div style={{ width: "100%", paddingTop: 10 }}>
          <Button
            onClick={closeCollaboratorModal}
            type="text"
            style={{ width: "45%" }}
          >
            Cancel
          </Button>
        </div>
      }
    >
      <Form
        className="profile-form-vertical"
        name="add-collaborator-form"
        form={collaboratorForm}
        layout="vertical"
        style={{ maxHeight: 550, overflow: "scroll" }}
      >
        <Form.Item
          name="pro"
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
            name="pro_name"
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
            name="cpi"
            rules={[
              {
                required: true,
                message: "CAE/IPI is required"
              }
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
              message: "Type is required"
            }
          ]}
          initialValue={"writer"}
          hasFeedback
        >
          <Select options={types} />
        </Form.Item>
        <ConditionallyRender condition={typeField === "other"}>
          <Form.Item
            name="otherType"
            rules={[
              {
                required: true,
                message: "Type is required"
              }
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
            name="otherName"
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
      </Form>
    </Modal>
  );
};

export default SelfWriterModal;
