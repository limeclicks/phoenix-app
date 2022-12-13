import React from "react";
import {Form,Row,Col,Input,Button} from "antd"


const ProfileForm = () => {
  return (
    <>
      <Form
        name="Profile Info"
        layout="inline"
        autoComplete="off"
      >
        <Row gutter={12}  className='mb-3'>
          <Col span={12}>
            <h4 className="profileInput">First Name</h4>
          <Form.Item
          name="firstName"
                          rules={[{ required: true, message: 'Please enter first name!' }]}
                        >
                          <Input className="inputProfile" placeholder="Enter your first name" />
          </Form.Item>
          </Col>
          <Col span={12}>
            <h4 className="profileInput">Last Name</h4>
            <Form.Item
            name="lastName"
          rules={[{ required: true, message: 'Please enter last name!' }]}>
              <Input className="inputProfile" placeholder="Enter your last name" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={12}  className='mb-3'>
          <Col span={24}>
        <h4 className="profileInput">Email</h4>
          <Form.Item
            name="Email"
            rules={[{    
              type: 'email',
              message: 'The input is not valid E-mail!',
            },{
              required: true, message: 'Please enter Your Email!' }]}
          >
            <Input className="inputProfile" placeholder="Enter your email" />


          </Form.Item>
          
          </Col>
        </Row>
        <Row gutter={12} className='mb-3'>
          <Col span={12}>
        <h4 className="profileInput">Phone Number</h4>
        
          <Form.Item
            name="phone Number"
            rules={[{ required: true, message: 'Please enter Your Phone number !' }]}
          >
            <Input className="inputProfile" placeholder="Enter phone" />


          </Form.Item>
          </Col>
          <Col span={12}>
          <h4 className="profileInput">Organization</h4>
          <Form.Item
            name="organization"
            rules={[{ required: true, message: 'Please enter Company name!' }]}
          >
            <Input className="inputProfile" placeholder="Enter company name" />


          </Form.Item>
          </Col>
        </Row>
        <Row gutter={12} className='mb-3'>
          <Col span={12}>
          <h4 className="profileInput">Country</h4>
          <Form.Item
            name="Country"
            rules={[{ required: true, message: 'Please enter Country Name!' }]}
          >
            <Input className="inputProfile" placeholder="Enter country" />


          </Form.Item>
          </Col>
          <Col span={12}>
          <h4 className="profileInput">City</h4>
          <Form.Item
            name="City"
            rules={[{ required: true, message: 'Please enter City Name' }]}
          >
            <Input className="inputProfile" placeholder="Enter city" />


          </Form.Item>
          </Col>
        </Row>
        <Row gutter={12} className='mb-3'>
          <Col span={12}>
        <h4 className="profileInput">Address</h4>
            
          <Form.Item
            name="Address"
            rules={[{ required: true, message: 'Please enter Your Address !' }]}
          >
            <Input className="inputProfile" placeholder="Enter here" />


          </Form.Item>
          </Col>
          <Col span={12}>
          <h4 className="profileInput">Postal code</h4>
          <Form.Item
            name="Postal Code"
            rules={[{ required: true, message: 'Please enter Postal Code' }]}
          >
            <Input className="inputProfile" placeholder="Enter code" />


          </Form.Item>
          </Col>
        </Row>
        <Row gutter={12} className='mb-3'>
          <Col span={24}>
          <h4 className="profileInput">Youtube URL</h4>
          <Form.Item
            name="Youtube"
            rules={[{ required: true, message: 'Enter your Youtube Url !' }]}
          >
            <Input className="inputProfile" placeholder="Enter here" />


          </Form.Item>
          </Col>
        </Row>
        <Row gutter={12} >
                      <Col span={24}>
                        <Form.Item>
                          <Button type="primary" htmlType="submit" className='pop-up-submit' >
                            Update Profile
                          </Button>
                        </Form.Item>
                      </Col>

                    </Row>
      </Form>
    </>
  );
};

export default ProfileForm;
