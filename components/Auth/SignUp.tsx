import React, { useState, useRef } from 'react'
import { Modal } from "react-bootstrap"
import { Row, Col, Button, Form, Input, Select } from 'antd'
import signup from "../../styles/Signup.module.scss";
import Link from "next/link"

const Option = Select.Option

const SignUp = ({ changeForm }) => {
  const form = useRef();

  const contentTypeOptions = [
    { label: 'Ads', value: 'Ads' },
    { label: 'Branded Content', value: 'Branded Content' },
    { label: 'Films', value: 'Films' },
    { label: 'Editorials / News', value: 'Editorials / News' },
    { label: 'TV Programs Or Promos', value: 'TV Programs Or Promos' },
    { label: 'Radio Shows / Podcast', value: 'Radio Shows / Podcast' },
    { label: 'Wedding / Live Event Slideshow Or Video', value: 'Wedding / Live Event Slideshow Or Video' },
    { label: 'Student / Personal Video', value: 'Student / Personal Video' },
    { label: 'Vlog', value: 'Vlog' },
  ];

  const onFinish = (values: any) => {
    console.log('Success:', values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <Modal.Body>
      <div className={signup.signupWrapper}>
        <div className={signup.signupHeading}>
          <div className={signup.useEmail}>
            <div className={signup.formwrapper}>
              <div className={signup.useEmail}>
                <Modal.Header closeButton>
                  <h2 style={{ borderBottom: "none" }}>
                    Create Account
                  </h2>
                </Modal.Header>
                <div className={signup.wrapper}>
                  <Form
                    name="signup"
                    layout="inline"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                  >
                    <Row gutter={12} className='mb-3'>
                      <Col span={12} >
                        <Form.Item
                          name="firstName"
                          rules={[{ required: true, message: 'Please enter first name!' }]}
                        >
                          <Input placeholder="First Name" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="lastName"
                          rules={[{ required: true, message: 'Please enter last name!' }]}
                        >
                          <Input placeholder="Last Name" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={12} className='mb-3' >
                      <Col span={24} >
                        <Form.Item
                          name='email'
                          rules={[
                            {
                              type: 'email',
                              message: 'The input is not valid E-mail!',
                            },
                            {
                              required: true,
                              message: 'Please enter E-mail!',
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={12} className='mb-3' >
                      <Col span={12} >
                        <Form.Item
                          name="password"
                          rules={[
                            {
                              required: true,
                              message: 'Please input your password!',
                            },
                          ]}
                          hasFeedback
                        >
                          <Input.Password />
                        </Form.Item>
                      </Col>
                      <Col span={12} >
                        <Form.Item
                          name="confirm"
                          dependencies={['password']}
                          hasFeedback
                          rules={[
                            {
                              required: true,
                              message: 'Please confirm your password!',
                            },
                            ({ getFieldValue }) => ({
                              validator(_, value) {
                                if (!value || getFieldValue('password') === value) {
                                  return Promise.resolve();
                                }
                                return Promise.reject(new Error('password do not match!'));
                              },
                            }),
                          ]}
                        >
                          <Input.Password />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item name="gender" rules={[{ required: true, message: "Please enter type of content you create?" }]}>
                      <Select
                        placeholder="What type of content do you create?"
                        allowClear
                      >
                        {contentTypeOptions.map((option) => {
                          return (
                            <Option value={option.value}>{option.label}</Option>
                          )
                        })}
                      </Select>
                    </Form.Item>

                    <Row gutter={12} >
                      <Col span={24}>
                        <Form.Item>
                          <Button type="primary" htmlType="submit" className='pop-up-submit' >
                            Submit
                          </Button>
                        </Form.Item>
                      </Col>

                    </Row>
                  </Form>

                </div>
              </div>
              <div className={signup.existingAccount}>
                {/* <div className={signup.or}>
                  <span>OR</span>
                </div>
                <div className={signup.socialBtn}>
                  <a
                    href="javascript:void(0)" className={signup.google + ' ' + signup.signupBtn}
                  >
                    <div>
                      <div className={signup.icon}></div>
                      <span>Continue with Google</span>
                    </div>
                  </a>
                </div> */}
                <div>
                  <p>Already have an account?<a onClick={(e) => changeForm('in')} >Sign in</a></p>
                </div>
              </div>
              <div className={signup.privacy}>
                By creating an account you agree to Audiosocket’s <Link href={"/termsConditions"}>Terms of Use</Link> and <Link href={"/privacyPolicy"}>Privacy Policy.</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
  )
}

export default SignUp