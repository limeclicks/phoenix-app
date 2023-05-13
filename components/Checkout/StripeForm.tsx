import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { Button, Form } from "antd";

const StripeForm: React.FC = () => {
  const [error, setError] = useState<string | null | undefined>(null);
  const [success, setSuccess] = useState<string | null | undefined>(null);
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement)!,
    })!;

    if (error) {
      setError(error.message);
      setSuccess(null);
    } else {
      setSuccess(`Payment successful: ${paymentMethod?.id}`);
      setError(null);
    }
  };

  return (
    <Form onFinish={handleSubmit}>
      <CardElement />
      <Button htmlType="submit" size="large" style={{ margin: "20px auto" }}>
        Pay
      </Button>
      {error && <div>{error}</div>}
      {success && <div>{success}</div>}
    </Form>
  );
};

export default StripeForm;
