import { Card } from "antd";
import React from "react";
import ContactForm from "./ContactForm";

const CustomQoute = () => {
  return (
    <div style={{ padding: "30px 20px" }}>
      <h3 style={{ fontWeight: 400, marginBottom: 30 }}>
        Request Custom Quote
      </h3>
      <ContactForm />
    </div>
  );
};

export default CustomQoute;
