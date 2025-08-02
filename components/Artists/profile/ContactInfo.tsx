import React, { useEffect, useMemo, useState } from 'react';
import { Form, Input, Select, Button, Row, Col } from 'antd';
import { getCountries } from '../../../utils/helpers';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import type { AppDispatch, RootState } from '../../../store';
import { toast } from 'react-toastify';
import { updateProfile } from '../../../store/services/auth';

const { Option } = Select;

const ContactInfo: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { user, loading } = useSelector((s: RootState) => s.auth);
  const [form] = Form.useForm();
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('US');

  const countries = useMemo(() => getCountries(), []);

  useEffect(() => {
    if (!user) return;
    const rawPhone = user.phone?.replace(/^\+\d+/, '') || '';
    form.setFieldsValue({
      firstName: user.firstName,
      lastName: user.lastName,
      address: user.address,
      email: user.email,
      country: user.country,
      city: user.city,
      state: user.state,
      postal: user.postal,
      phone: rawPhone,
    });
    const found = countries.find(c => c.value === user.country);
    if (found?.code) setSelectedCountryCode(found.code as string);
  }, [user, countries, form]);

  const handleCountrySelect = (val: string) => {
    const found = countries.find(c => c.value === val);
    form.setFieldsValue({
      state: undefined,
      city: undefined,
      postal: undefined,
      phone: undefined,
    });
    if (found?.code) setSelectedCountryCode(found.code as string);
  };

  const onFinish = (values: any) => {
    dispatch(updateProfile(values))
      .unwrap()
      .then(() => {
        if (user?.profileCount === 0) {
          toast.success('Profile updated successfully');
          router.push('/artists/profile');
        } else {
          toast.success('Profile updated successfully');
          router.push('/artists/profiles');
        }
      })
      .catch(err => {
        toast.error('Profile update failed');
        console.error(err);
      });
  };

  return (
    <Form
      form={form}
      name="artist-contact-form"
      layout="vertical"
      className="profile-form-vertical"
      onFinish={onFinish}
    >
      {/* First + Last */}
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[{ required: true, message: 'First Name is required' }]}
            hasFeedback
          >
            <Input placeholder="First Name" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[{ required: true, message: 'Last Name is required' }]}
            hasFeedback
          >
            <Input placeholder="Last Name" />
          </Form.Item>
        </Col>
      </Row>

      {/* Address & Email */}
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: 'Address is required' }]}
            hasFeedback
          >
            <Input placeholder="Address" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Please enter a valid email' },
            ]}
            hasFeedback
          >
            <Input placeholder="Email" />
          </Form.Item>
        </Col>
      </Row>

      {/* Country & City */}
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="country"
            label="Country"
            rules={[{ required: true, message: 'Country is required' }]}
            hasFeedback
          >
            <Select
              showSearch
              placeholder="Select country"
              onSelect={handleCountrySelect}
            >
              {countries.map(c => (
                <Option key={c.value} value={c.value}>
                  {c.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item name="city" label="City">
            <Input placeholder="City" />
          </Form.Item>
        </Col>
      </Row>

      {/* State (now free‐form) & Postal */}
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="state"
            label="State"
            rules={[{ required: true, message: 'State is required' }]}
            hasFeedback
          >
            <Input placeholder="State" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="postal"
            label="Postal Code"
            rules={[{ required: true, message: 'Postal code is required' }]}
            hasFeedback
          >
            <Input placeholder="Postal Code" />
          </Form.Item>
        </Col>
      </Row>

      {/* Phone (digits only) */}
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: 'Phone number is required' }]}
            getValueFromEvent={e => e.target.value.replace(/\D/g, '')}
            hasFeedback
          >
            <Input placeholder="Enter digits only" />
          </Form.Item>
        </Col>
      </Row>

      {/* Save */}
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Save
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ContactInfo;
