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
          No payment method available.
        </Col>
      </Row>}
    </ArtistLayout>
  )
};

export default Payment;