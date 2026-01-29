// AddCollaboratorModal.jsx
import React, { useEffect, useState } from "react";
import { Button, Checkbox, Form, Input, Modal, Select } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import {
  addCollaborator,
  updateCollaborator,
} from "../../../store/services/artist";
import ConditionallyRender from "../../General/ConditionallyRender";
import {
  setShowCollaboratorModal,
  setShowPublisherModal,
  setUpdateId,
} from "../../../store/artistSlice";
import proOptions from "../../../utils/pro.json";

const AddCollaboratorModal = () => {
  const [currentCollaborator, setCurrentCollaborator] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const {
    showCollaboratorModal,
    showPublisherModal,
    loading,
    updateId,
    resetFormTrigger,
  } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();

  const [collaboratorForm] = Form.useForm();
  const proField = Form.useWatch("pro", collaboratorForm);
  const typeField = Form.useWatch("type", collaboratorForm);
  const hasOtherName = Form.useWatch("hasDifferentName", collaboratorForm);
  const shouldAgree = Form.useWatch("shouldAgree", collaboratorForm);
  const canModify = Form.useWatch("canModify", collaboratorForm);

  // Determine if we're adding a publisher based on showPublisherModal
  const isPublisher = showPublisherModal;

  useEffect(() => {
    collaboratorForm.resetFields();
  }, [resetFormTrigger]);

  useEffect(() => {
    if (updateId) {
      const collaborators: any = user?.collaborators?.find(
        (c: any) => updateId === c?.collaborator?._id
      );
      const collaborator = collaborators?.collaborator;
      const invite = collaborators?.invite;
      const proIsOther = proOptions.filter((p) => p.value === invite.pro);
      setCurrentCollaborator(collaborator);
      collaboratorForm.setFieldsValue({
        pro: proIsOther.length > 0 ? invite.pro : "Other",
        pro_name: proIsOther.length > 0 ? proIsOther[0].value : "",
        firstName: collaborator.firstName,
        lastName: collaborator.lastName,
        canModify: invite.canModify,
        shouldAgree: invite.shouldAgree,
        otherName: collaborator.otherName,
        hasOtherName: collaborator.hasDifferentName,
        cpi: invite.cpi,
        otherType: collaborator.otherType,
        type: collaborator?.type,
        email: collaborator.email,
      });
    }
  }, [updateId]);

  const onAddCollaborator = () => {
    collaboratorForm.validateFields().then((values) => {
      const body = {
        ...values,
        type: isPublisher ? "publisher" : values.type,
        artistId: user?._id,
        hasDifferentName: hasOtherName,
        shouldAgree,
        canModify,
      };

      if (values.pro === "Other") {
        body.pro = values.pro_name;
      }

      if (!isPublisher && values.type !== "other") {
        body.otherType = "";
      }

      if (!!updateId) {
        const input = {
          id: updateId,
          body: body,
        };
        // @ts-ignore
        dispatch(updateCollaborator(input));
      } else {
        let updateStep = false;
        if (body.type === "writer") {
          updateStep = true;
        }
        // @ts-ignore
        dispatch(addCollaborator({ updateStep: updateStep, body: body }));
      }
    });
  };

  const closeCollaboratorModal = () => {
    if (showPublisherModal) {
      dispatch(setShowPublisherModal(false));
    }
    if (showCollaboratorModal) {
      dispatch(setShowCollaboratorModal(false));
    }
    collaboratorForm.resetFields();
    dispatch(setUpdateId(""));
  };

  const types = [
    { label: "Writer", value: "writer" },
    { label: "Label", value: "label" },
    { label: "Other", value: "other" },
  ];

  return (
    <Modal
      title={isPublisher ? "Add Publisher" : "Add Collaborator"}
      open={showCollaboratorModal || showPublisherModal}
      onOk={onAddCollaborator}
      confirmLoading={loading}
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
          <Button
            disabled={loading}
            loading={loading}
            onClick={onAddCollaborator}
            type="primary"
            style={{ width: "45%" }}
          >
            {!!updateId ? "Update Invitation" : "Send Invitation"}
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
        {isPublisher && (
          <Form.Item
            name="entityName"
            label="Entity Name"
            rules={[
              {
                required: true,
                message: "Entity Name is required",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Entity Name" />
          </Form.Item>
        )}
        <Form.Item
          name="firstName"
          label={isPublisher ? "Publisher Contact First Name" : "First Name"}
          rules={[
            {
              required: showCollaboratorModal,
              message: "First name is required",
            },
          ]}
          hasFeedback
        >
          <Input
            placeholder={
              isPublisher ? "Publisher Contact First Name" : "First Name"
            }
          />
        </Form.Item>
        <Form.Item
          name="lastName"
          label={isPublisher ? "Publisher Contact Last Name" : "Last Name"}
          rules={[
            {
              required: showCollaboratorModal,
              message: "Last name is required",
            },
          ]}
          hasFeedback
        >
          <Input
            placeholder={
              isPublisher ? "Publisher Contact Last Name" : "Last Name"
            }
          />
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
              message: "E-mail is not valid",
            },
          ]}
          hasFeedback
        >
          <Input
            placeholder="Email"
            onChange={(e) =>
              collaboratorForm.setFieldsValue({
                email: e.target.value.toLowerCase(),
              })
            }
          />
        </Form.Item>
        <Form.Item
          name="pro"
          label="PRO"
          help="Note: If you are not registered with PRO, please select NS from the dropdown (no society)"
          rules={[
            {
              required: true,
              message: "PRO is required",
            },
          ]}
          initialValue={"NS (no society)"}
          hasFeedback
        >
          {/* <div style={{ marginBottom: "10px" }}> */}
          <Select options={proOptions} style={{ marginBottom: "10px" }} />
          {/* </div> */}
        </Form.Item>
        <ConditionallyRender condition={proField === "Other"}>
          <Form.Item
            name="pro_name"
            // name="pro_name"
            rules={[
              {
                required: true,
                message: "PRO is required",
              },
            ]}
            label="PRO"
            hasFeedback
          >
            <Input placeholder="Enter your PRO name" />
          </Form.Item>
        </ConditionallyRender>
        <ConditionallyRender condition={proField !== "NS (no society)"}>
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
                  return Promise.reject(
                    new Error("CAE/IPI must be between 9 and 11 digits")
                  );
                },
              },
            ]}
          >
            <Input placeholder="CAE/IPI" />
          </Form.Item>
        </ConditionallyRender>
        {!isPublisher && (
          <Form.Item
            name="type"
            label="Type"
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
        )}
        {!isPublisher && (
          <ConditionallyRender condition={typeField === "other"}>
            <Form.Item
              name="otherType"
              rules={[
                {
                  required: true,
                  message: "Type is required",
                },
              ]}
              label="Other"
              hasFeedback
            >
              <Input placeholder="Enter Type" />
            </Form.Item>
          </ConditionallyRender>
        )}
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
                message: "Name is required",
              },
            ]}
            label="Full Name"
            hasFeedback
          >
            <Input placeholder="Full name registered with your PRO. Ex: First Middle Last" />
          </Form.Item>
        )}
        <Form.Item name="shouldAgree" valuePropName="checked">
          <Checkbox
            value={shouldAgree}
            onChange={(e) =>
              collaboratorForm.setFieldValue("shouldAgree", e.target.checked)
            }
          >
            This person will be logging into this artist portal and/or they need
            to accept the Audiosocket license agreement
          </Checkbox>
        </Form.Item>
        <Form.Item name="canModify" valuePropName="checked">
          <Checkbox
            value={canModify}
            onChange={(e) =>
              collaboratorForm.setFieldValue("canModify", e.target.checked)
            }
          >
            Allow this person to update artist information, edit/create tracks
            and add/remove collaborators.
          </Checkbox>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddCollaboratorModal;
