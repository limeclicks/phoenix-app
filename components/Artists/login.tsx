import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Modal } from "react-bootstrap"
import { Alert, Row, Col, Button, Form, Input } from 'antd'
import login from "../../styles/Login.module.scss"
import { AppDispatch, RootState } from '../../store'
import { forget, signIn } from '../../store/services/auth';
import { setLoadingStatus } from '../../store/authSlice'
import { useRouter } from 'next/router'
import Image from "next/image";
import logo from "../../images/logo-black.svg";
import { setStatus } from '../../store/authSlice';
import { isEmpty } from 'lodash'
import Link from 'next/link'

interface IProps {
  changeForm(): (type: string) => void;
}

const LogIn = ({ changeForm }: IProps) => {
  const { user, loading, error, status } = useSelector((state: RootState) => state.auth);
  const { store } = useSelector((state: RootState) => state.stores);
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter();

  useEffect(() => {
    if (!isEmpty(user)) {
      const roles: string[] = ['artist', 'collaborator'];
      if (roles.includes(user.role)) {
        router.push('/artists/agreement');
      } else if (window.location.href.includes('portal')) {
        router.push('https://portal.audiosocket.com/artists/profiles');
      } else {
        router.push(`https://${process.env.ownStoreUrl}`);
      }
    }
  }, [user])

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true))
    //@ts-ignore
    dispatch(signIn({
      username: values.email,
      password: values.password,
      onSuccess: handleSuccess
    }))
  };

  const onForgetFinish = (values: any) => {
    dispatch(setLoadingStatus(true))
    dispatch(forget({
      email: values.email
    }))
  };

  const handleSuccess = (redirectTo = '') => {
    if (redirectTo) {
      router.push(redirectTo);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <>
      {status === 'forget' ?
        <Modal.Body>
          <div className={login.loginWrapper}>
            <div className={login.loginHeading}>
              <div className={login.formwrapper}>
                <Modal.Header style={{ marginBottom: "25px" }}>
                  <Image
                    src={logo}
                    alt="LOGO"
                    className="logo-icon"
                  />
                </Modal.Header>
                <div className={login.useEmail}>
                  <div className={login.wrapper}>
                    <Form
                      name="signup"
                      layout="inline"
                      onFinish={onForgetFinish}
                      onFinishFailed={onFinishFailed}
                      autoComplete="off"
                    >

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
                            hasFeedback
                          >
                            <Input placeholder="Email" />
                          </Form.Item>
                        </Col>
                      </Row>

                      {error !== '' &&
                        <Row gutter={12} >
                          <Col span={24}>
                            <Alert
                              message={error}
                              type="error"
                              style={{ width: '100%' }}
                              showIcon
                            />
                          </Col>
                        </Row>
                      }

                      <Row gutter={12} >
                        <Col span={24}>
                          <Form.Item>
                            {/* @ts-ignore */}
                            <Button type="primary" htmlType="submit" className='pop-up-submit' loading={loading} >
                              Send Reset Password Link
                            </Button>
                          </Form.Item>
                        </Col>

                      </Row>
                    </Form>
                  </div>
                  {/* @ts-ignore */}
                  <p>If you remeber the password?<a onClick={(e) => dispatch(setStatus('in'))} >Sign In</a></p>
                </div>

              </div>
            </div>
          </div>
        </Modal.Body>
        :
        <Modal.Body>
          <div className={login.loginWrapper}>
            <div className={login.loginHeading}>

              <div className={login.formwrapper}>
                <Modal.Header style={{ marginBottom: "25px" }} >
                </Modal.Header>
                <div className={login.useEmail}>
                  <div className={login.wrapper}>
                    <h3>Welcome to the Audiosocket Artist Portal!</h3>
                    <br />
                    <Form
                      name="signup"
                      layout="inline"
                      onFinish={onFinish}
                      onFinishFailed={onFinishFailed}
                      autoComplete="off"
                    >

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
                            hasFeedback
                          >
                            <Input placeholder="Email" />
                          </Form.Item>
                        </Col>
                      </Row>

                      <Row gutter={12} className='mb-3' >
                        <Col span={24} >
                          <Form.Item
                            name="password"
                            rules={[
                              {
                                required: true,
                                message: 'Please input your password!',
                              },
                              {
                                min: 8,
                                message: 'Must be minimum 8 characters.'
                              }
                            ]}
                            hasFeedback
                          >
                            <Input.Password placeholder="Password" />
                          </Form.Item>
                        </Col>
                      </Row>

                      {error !== '' &&
                        <Row gutter={12} >
                          <Col span={24}>
                            <Alert
                              message={error}
                              type="error"
                              style={{ width: '100%' }}
                              showIcon
                            />
                          </Col>
                        </Row>
                      }

                      <div className="Login_forgotPassword__Gbiuz" style={{ width: '100%', textAlign: 'right', paddingRight: '20px', textDecoration: 'underline' }} >
                        {/* @ts-ignore */}
                        <a onClick={(e) => dispatch(setStatus('forget'))} >Forgot password?</a>
                      </div>

                      <Row gutter={12} >
                        <Col span={24}>
                          <Form.Item>
                            {/* @ts-ignore */}
                            <Button type="primary" htmlType="submit" className='pop-up-submit' loading={loading} >
                              Sign In
                            </Button>
                          </Form.Item>
                        </Col>

                      </Row>
                    </Form>
                  </div>
                  <p>Don’t have an account yet?
                    <Link href='/artists/registration'>
                      Sign up
                    </Link>
                  </p>
                </div>
                <sup>If you&#39;re an existing Audiosocket artist, this is the perfect place to review your profile, update your account, add collaborators and, of course, submit new music. We&#39;re excited to check it out! If you have any questions, you can read some FAQs within. Please don&#39;t hesitate to reach out with any other questions, ideas, new music, WINS in your world, or just to say hey! We&#39;re available at <a href='mailto:artists@audiosocket.com'>artists@audiosocket.com</a></sup>
                <br />
                <sup>If you&#39;re a new artist and wish to submit music for our consideration, you can do so at <a href='mailto:artists@audiosocket.com'>artists.audiosocket.com</a> - we have an FAQ page, which may help answer your questions, <Link href='/faq'>here</Link>.</sup>
              </div>
            </div>
          </div>

        </Modal.Body>

      }
    </>


  )
}

export default LogIn;