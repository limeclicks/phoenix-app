import { Modal } from "antd";
import { isEmpty } from "lodash";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";

const ExistingUserNotice = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cookies, setCookie, removeCookie] = useCookies();

  const handleOk = () => {
    setIsModalOpen(false);
    let expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 6);
    setCookie('reset-pwd-existing-user', true, { path: '/', expires: expiryDate });
  };

  useEffect(() => {
    if (isEmpty(cookies["reset-pwd-existing-user"])) {
      setIsModalOpen(true);
    }
  }, []);

  return (
    <Modal
      title="Notice For Existing User's"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleOk}
      cancelButtonProps={{ style: { display: "none" } }}
    >
      <p>Hello!</p>
      <p>
        If you have an existing account, but this is your first time visiting
        the updated website, you will need to reset your password. To do so,
        please follow these simple instructions:
        <ul style={{ listStyle: "auto", padding: "10px 20px 0px 20px" }}>
          <li>Click Sign-In in the upper right corner.</li>
          <li>Click “Forgot Password” directly below the Sign In fields.</li>
          <li>Check your email to reset your password.</li>
        </ul>
      </p>
      <p>
        Please note, your historical data may not all be available immediately
        as it is in the process of being migrated. This will be completed soon
        but if you have any urgent needs regarding historical licenses, please
        reach out.
      </p>
      <p>Our team is standing by to assist!</p>
    </Modal>
  );
};

export default ExistingUserNotice;
