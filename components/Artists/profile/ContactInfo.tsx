import { Button, Col, Form, Input, Row, Select } from "antd";
import React, { useEffect, useMemo, useState } from 'react';
import { getCitiesByState, getCountries, getStateByCountryCode, regex } from '../../../utils/helpers';
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const ContactInfo = () => {
  const [selectedCountryCode,setSelectedCountryCode] = useState('');
  const [selectedStateCode, setSelectedStateCode] = useState('');

  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const countryWatcher = Form.useWatch('country', form);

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
    }
  }, [user]);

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
  const cities = useMemo(() => {
    if (!(selectedStateCode && selectedStateCode)) {
      return [];
    }

    return getCitiesByState(selectedCountryCode, selectedStateCode);
  }, [selectedStateCode, selectedCountryCode ]);

  const handleCountrySelect = (country) => {
    const found = countries.find(c => c.value === country);
    form.setFieldValue('state', '');
    form.setFieldValue('city', '');
    form.setFieldValue('postal', '');
    setSelectedCountryCode(found?.code as string);
  }

  const handleStateSelect = (state) => {
    const found = states.find(c => c.value === state);
    form.setFieldValue('city', '');
    form.setFieldValue('postal', '');
    setSelectedStateCode(found?.code as string);
  }

  const handleCitySelect = (v) => {
    form.setFieldValue('postal', '');
  }

  return (
    <Form
      form={form}
      name="artist-contact-form"
      layout="vertical"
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
              <Select onSelect={(v) => handleCountrySelect(v)}  options={countries} />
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
              <Select onSelect={v => handleStateSelect(v)} options={states} />
            </Form.Item>
          </Col>
        </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="city"
            label="City"
          >
            <Select options={cities} onSelect={(v) => handleCitySelect(v)}/>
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
          <Button type="primary" onClick={handleOnFinish}>
            Save
          </Button>
        </Form.Item>
    </Form>
  )
};

export default ContactInfo;
