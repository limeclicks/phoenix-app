import React from "react";
import { Col, Row } from "react-bootstrap";
import { BsPeopleFill } from "react-icons/bs";
import CustomQoute from "./CustomQoute";
import ContactStyles from "../../styles/Contact.module.scss";
import { Modal } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { setContactPopup } from "../../store/checkoutSlice";
import { useDispatch } from "react-redux";

const ContactPopUp = () => {
  const dispatch = useDispatch();
  const { contactPopup } = useSelector((state: RootState) => state.checkout);

  const handleCancel = () => {
    dispatch(setContactPopup(false));
  };
  return (
    <Modal
      open={contactPopup}
      footer={false}
      onCancel={() => handleCancel()}
      keyboard={false}
      maskClosable={false}
    >
      <Row>
        <Col md={24}>
          <CustomQoute />
        </Col>
      </Row>
    </Modal>
  );
};

export default ContactPopUp;
