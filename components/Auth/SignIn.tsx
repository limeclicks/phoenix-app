import React from 'react'
import Link from 'next/link'
import { Button, Row, Col, Modal, Form } from "react-bootstrap"
import login from "../../styles/Login.module.scss"

const SignIn = ({ changeForm }) => {
  return (
    <Modal.Body>
      <div className={login.loginWrapper}>
        <div className={login.loginHeading}>

          <div className={login.formwrapper}>
            <Modal.Header closeButton>
              <h1>Sign In</h1>
            </Modal.Header>
            <div className={login.useEmail}>
              <h2>Use your email address</h2>
              <div className={login.wrapper}>
                <Form
                // noValidate validated={validated} ref={form} onSubmit={handleSubmit}
                >
                  <Form.Group className={login.fieldControl} controlId="formBasicEmail">
                    <Form.Control required name="email" type="email" placeholder="Email" />
                    <Form.Control.Feedback type="invalid">
                      A valid email address is required!
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className={login.fieldControl} controlId="formBasicPassword">
                    <Form.Control required name="password" type="password" placeholder="Password" />
                    <Form.Control.Feedback type="invalid">
                      Password is required!
                    </Form.Control.Feedback>
                    <div className={login.forgotPassword}>
                      <Link legacyBehavior href={"/forgot_password"}><a>Forgot password?</a></Link>

                    </div>
                  </Form.Group>
                  <Button type="submit" className={login.submit + ' ' + login.loginBtn}>
                    Sign In
                  </Button>
                </Form>
              </div>
              <p>Don’t have an account yet?<a onClick={(e) => changeForm('up')} >Sign up</a></p>
            </div>

            <div className={login.existingAccount}>
              <div className={login.or}>
                <span>OR</span>
              </div>
              <h2>Use an existing account</h2>
              <div className={login.socialBtn}>
                <a href="javascript:void(0)" className={login.google + ' ' + login.loginBtn}
                // onClick={handleGmailLogin}
                >
                  <div>
                    <div className={login.icon}></div>
                    <span>Continue with Google</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
  )
}

export default SignIn