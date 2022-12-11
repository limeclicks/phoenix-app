import React, { useState, useRef } from 'react'
import { Modal, Form, Button, Row, Col } from "react-bootstrap"
import signup from "../../styles/Signup.module.scss";
import Select from "react-select";
import Link from "next/link"

const SignUp = ({ changeForm }) => {
  const form = useRef();
  const [validated, setValidated] = useState(false);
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
  const handleSubmit = (event) => {
    if (form.current.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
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
                  <Form noValidate validated={validated} ref={form} onSubmit={handleSubmit} >
                    <div className={signup.formWrapper}>
                      <Row>
                        <Col lg={6} md={12}>
                          <Form.Group className={signup.fieldControl} controlId="formBasicEmail">
                            <Form.Control required name="first_name" type="text" placeholder="First Name" />
                            <Form.Control.Feedback type="invalid">
                              First name is required!
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                        <Col lg={6} md={12}>
                          <Form.Group className={signup.fieldControl} controlId="formBasicEmail">
                            <Form.Control required name="last_name" type="text" placeholder="Last Name" />
                            <Form.Control.Feedback type="invalid">
                              Last name is required!
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={12} md={12}>
                          <Form.Group className={signup.fieldControl} controlId="formBasicEmail">
                            <Form.Control required name="email" type="email" placeholder="Email" />
                            <Form.Control.Feedback type="invalid">
                              A valid email address is required!
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={6} md={12}>
                          <Form.Group className={signup.fieldControl} controlId="formBasicPassword">
                            <Form.Control required name="password" type="password"
                            // className={passwordNotValid && "invalid"} placeholder="Password" onChange={handlePasswordLengthValidation} 
                            />
                            <Form.Control.Feedback type="invalid">
                              Password is required!
                            </Form.Control.Feedback>
                            {/* {passwordNotValid && */}
                            {/* <small className="input-error m-0">Password must contain atleast 6 characters!</small> */}
                            {/* } */}
                          </Form.Group>
                        </Col>
                        <Col lg={6} md={12}>
                          <Form.Group className={signup.fieldControl} controlId="formBasicPassword" >
                            <Form.Control required type='password'
                            // className={confirmPasswordError ? "confirm_password invalid" : "confirm_password"} name="confirm_password" type="password" placeholder="Confirm Password" onChange={handleConfirmPassword} 
                            />
                            <Form.Control.Feedback type="invalid">
                              Confirm Password is required!
                            </Form.Control.Feedback>
                            {/* {confirmPasswordError && */}
                            {/* <small className="input-error">Password doesn&apos;t match!</small> */}
                            {/* } */}
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={12} md={12}>
                          <Form.Group>
                            <Select
                              isSearchable={false}
                              placeholder="What type of content do you create?"
                              className='react-select-container width-100'
                              classNamePrefix="react-select"
                              options={contentTypeOptions}
                              // onChange={handleSelectContentType}
                              noOptionsMessage={() => { return "No content type found" }}
                              theme={theme => ({
                                ...theme,
                                colors: {
                                  ...theme.colors,
                                  primary: '#c0d72d',
                                },
                                height: 34,
                              })}
                            />
                            <Form.Control.Feedback type="invalid">
                              Type of content is required!
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                    <Button style={{
                      marginTop: "25px"
                    }} type="submit" id='sign-up-btn' className={signup.submit + ' ' + signup.signupBtn}>
                      Continue
                    </Button>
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