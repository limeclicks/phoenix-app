import { Alert } from "antd";
import React from "react";
import ContactForm from "./ContactForm";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

const CustomQoute = () => {
  const { done } = useSelector((state: RootState) => state.notification);

  return (
    <div style={{ padding: "60px 20px 30px 0px" }}>
      <h3 style={{ fontWeight: 600, marginBottom: 0, fontSize: 18 }}>
        Music License Request Form
      </h3>
      {done ? (
        <Alert
          message="Successfully Request Sent!"
          description="Thank you for your inquiry, Our team will review it and get in touch to gather more information or provide a quote."
          type="success"
        />
      ) : (
        <ContactForm />
      )}
    </div>
  );
};

export default CustomQoute;
