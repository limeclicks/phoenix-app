import { Button, Col, Form, Input, Row, Select } from "antd";
import React, { useEffect, useMemo, useState } from 'react';
import { getCountries, getStateByCountryCode, regex } from '../../../utils/helpers';
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const ContactInfo = ({activeTab}) => {
  const [selectedCountryCode,setSelectedCountryCode] = useState('');

  const { user, loading, collaborator } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  useEffect(() => {
    if(user) {
      form.setFieldsValue({
        name: user.firstName + ' ' + user.lastName,
        email: user.email,
        address: user.address,
        country: user.country,
        state: user.state,
        postal: user.postal,
        phone: user.phone,
        city: user.city,
      });
      if (user.country) {
        const found = countries.find(c => c.value === user.country);
        setSelectedCountryCode(found?.code as string);
      }
    }
  }, [user, activeTab]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const input = {
        user: values
      }
      //@ts-ignore
      dispatch(updateArtistProfile(input));
    });
  };

  const countries = useMemo(() => getCountries(), []);
  const states = useMemo(() => getStateByCountryCode(selectedCountryCode), [selectedCountryCode]);

  const handleCountrySelect = (country) => {
    const found = countries.find(c => c.value === country);
    form.setFieldValue('state', '');
    form.setFieldValue('city', '');
    form.setFieldValue('postal', '');
    form.setFieldValue('phone', '')
    setSelectedCountryCode(found?.code as string);
  }

  const handleStateSelect = (state) => {
    form.setFieldValue('city', '');
    form.setFieldValue('postal', '');
  }

  return (
    <Form
      form={form}
      name="artist-contact-form"
      layout="vertical"
      className="profile-form-vertical"
      disabled={collaborator ? !collaborator?.invite?.canModify : false}
    >
      <Row gutter={12}>
        <Col span={12}>
        <Form.Item
          name="name"
          rules={[
            {
              required: true,
              message: "Name is required",
            },
          ]}
          label={`Name`}
          hasFeedback
        >
          <Input placeholder={`Name`} />
        </Form.Item>
        </Col>
        <Col span={12}>
        <Form.Item
          name="address"
          rules={[
            {
              required: true ,
              message: "Address is required",
            },
          ]}
          label={`Address`}
          hasFeedback
        >
          <Input placeholder={`Address`} />
        </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
          <Col span={12}>
            <Form.Item 
              name="country" 
              label="Country" 
              rules={[
                {
                  required: true,
                  message: "Country is required",
                },
              ]}
              hasFeedback
              >
              <Select showSearch onSelect={(v) => handleCountrySelect(v)}  options={countries} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="state"
              label="State"
              rules={[
                {
                  required: true,
                  message: "State is required",
                },
              ]} 
              hasFeedback
            >
              <Select showSearch  onSelect={v => handleStateSelect(v)} options={states} />
            </Form.Item>
          </Col>
        </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="city"
            label="City"
          >
            <Input placeholder={`City`} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="postal"
            rules={[
              {
                required: true,
                message: "Postal code is required",
              },
            ]} 
            label={`Postal code`}
            hasFeedback
          >
            <Input placeholder={`Postal code is required`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="phone"
            rules={[
              {
                required: true,
                message: "Phone number is required",
              },
            ]} 
            label={`Phone`}
            hasFeedback
          >
            <Input placeholder={`phone number`} />
          </Form.Item>
        </Col>
        <Col span={12}>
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
                  message: "E-mail is not valid"
                },
              ]}
              hasFeedback
            >
              <Input placeholder="Email" />
            </Form.Item>
        </Col>
      </Row>
      <Form.Item>
          <Button type="primary" onClick={handleOnFinish} disabled={loading || collaborator ? !collaborator?.invite?.canModify : false}>
            Save
          </Button>
        </Form.Item>
    </Form>
  )
};

export default ContactInfo;
