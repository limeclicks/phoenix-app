import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useSelector, useDispatch } from 'react-redux'
import { Alert, Row, Col, Button, Form, Input } from 'antd'
import login from "../../styles/Login.module.scss"
import { AppDispatch, RootState } from '../../store'
import { reset } from '../../store/services/auth';
import { setLoadingStatus, setRedirect } from '../../store/authSlice'


const RestPassword = () => {
  const { loading, error, redirect } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const type = router.query.type;

  useEffect(() => {
    if (redirect) {
      dispatch(setRedirect(false))
      if (type === 'artist') {
        router.push('/artists', undefined, { shallow: true })  
      } else if(type === 'collaborator') {
        router.push('/collaborator/artists', undefined, { shallow: true });
      }
       else {
        router.push('/', undefined, { shallow: true })
      }
    }
  }, [redirect])


  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true))
    //@ts-ignore
    dispatch(reset({
      token: router.query.token,
      password: values.password,
      type
    }))
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div className={login.useEmail}>
      <div className={login.wrapper}>
        <Form
          name="signup"
          layout="inline"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >

          <Row gutter={12} className='mb-3' >
            <Col xs={24} sm={24} md={{ span: 12, offset: 6 }} >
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

          <Row gutter={12} className='mb-3' >
            <Col xs={24} sm={24} md={{ span: 12, offset: 6 }} >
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
                <Input.Password placeholder="Confirm password" />
              </Form.Item>
            </Col>
          </Row>
          {error !== '' &&
            <Row gutter={12} >
              <Col xs={24} sm={24} md={{ span: 12, offset: 6 }}>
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
            <Col xs={24} sm={24} md={{ span: 12, offset: 6 }} >
              <Form.Item>
                {/* @ts-ignore */}
                <Button type="primary" htmlType="submit" className='pop-up-submit' loading={loading} >
                  {type && (type === 'artist' || type === 'collaborator') ? 'Create Password' : 'Reset Password'}
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
    </div>
  )
}

export default RestPassword