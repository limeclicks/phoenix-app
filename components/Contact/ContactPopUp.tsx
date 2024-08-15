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
import Image from "next/image";
import customQuote from "../../images/redesign/custom-qoute.jpg"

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
      width={700}
      className="contact-us-form"
    >
      <Row className="custom-qoute-model">
        <Col md={5}>
          <div>
            <Image
            className="left-banner"
            src={customQuote}
            alt="customQuote"
              />
          </div>
        </Col>
        <Col md={7}>
          <CustomQoute />
        </Col>
      </Row>
    </Modal>
  );
};

export default ContactPopUp;
