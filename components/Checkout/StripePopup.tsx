import React from "react";
import { Modal } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { setStripePopup } from "../../store/checkoutSlice";
import StripeForm from "./StripeForm";

const StripePopup = () => {
  const { stripePopup } = useSelector((state: RootState) => state.checkout);
  const dispatch = useDispatch<AppDispatch>();

  const handleCancel = () => {
    dispatch(setStripePopup(false));
  };

  return (
    <>
      <Modal
        title={"Checkout"}
        open={stripePopup}
        footer={false}
        width={500}
        onCancel={() => handleCancel()}
        keyboard={false}
        maskClosable={false}
      >
        <StripeForm />
      </Modal>
    </>
  );
};

export default StripePopup;
