import React from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import PayIframe from '../../components/Artists/profile/PayIframe';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Col, Row } from 'antd';

const Payment = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <ArtistLayout step={2} page='payment'>
      {(user && user.vendorId) ? <PayIframe /> : <Row
        justify="center"
        align="middle"
        style={{ height: '100%', minHeight: 200 }}
      >
        <Col>
          <h1>Thanks for setting up your account!</h1>
          <br />
          <p>Your account is currently under review. Once approved, you will receive an invite to set up your payment information.<br />After that, you can return to this page anytime to make updates.</p>
          <p>Please note that the review process can take up to 45 days.</p>
          <p>In the meantime, feel free to start adding your contact details, filling out your profile, and of course, submitting music. <br />We are excited to showcase your work soon!</p>
        </Col>
      </Row>}
    </ArtistLayout>
  )
};

export default Payment;