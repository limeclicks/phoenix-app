import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Select from "react-select";

const ProfileForm = () => {
  return (
    <>
      <Form
        noValidate
        //   validated={validated}
        //   ref={form}
        //   onSubmit={handleSubmit}
        className='profileEdit as-form-control'>
        <div className='row'>
          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required'>First Name</Form.Label>
              <Form.Control
                required
                name='first_name'
                type='text'
                //   defaultValue={userInfo ? userInfo.first_name : ""}
                placeholder='Enter your first name'
              />
              <Form.Control.Feedback type='invalid'>
                Name is required!
              </Form.Control.Feedback>
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required'>Last Name</Form.Label>
              <Form.Control
                name='last_name'
                type='text'
                //   defaultValue={userInfo ? userInfo.last_name : ""}
                placeholder='Enter your last name'
              />
            </Form.Group>
          </div>

          <div className='col-lg-12'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Email Address
              </Form.Label>
              <Form.Control
                required
                name='email'
                type='email'
                //   defaultValue={userInfo ? userInfo.email : ""}
                placeholder='Enter email'
              />
              <Form.Control.Feedback type='invalid'>
                A valid email address is required!
              </Form.Control.Feedback>
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Phone Number
              </Form.Label>
              <Form.Control
                name='phone'
                type='number'
                placeholder='Enter phone'
                // defaultValue={userInfo ? (userInfo.consumer_profile ? userInfo.consumer_profile.phone : "") : ""}
              />
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Organization
              </Form.Label>
              <Form.Control
                name='organization'
                type='text'
                //   defaultValue={userInfo ? (userInfo.consumer_profile ? userInfo.consumer_profile.organization : "") : ""}
                placeholder='Enter company name'
              />
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Country
              </Form.Label>

              <Select
                placeholder='Select Country'
                className={
                  //     !countryError ?
                  "react-select-container"
                  // : "react-select-container invalid"
                }
                classNamePrefix='react-select'
                //   options={countries}
                //   value={
                // selectedCountry
                //   ? countries.filter((option) => option.value === selectedCountry)
                //   : { label: (userInfo && userInfo.consumer_profile ? userInfo.consumer_profile.country : "") , value: (userInfo && userInfo.consumer_profile ? userInfo.consumer_profile.country : "") }
                //   }
                //   onChange={handleSelectCountry}
                noOptionsMessage={() => {
                  return "No country found";
                }}
                theme={(theme) => ({
                  ...theme,
                  colors: {
                    ...theme.colors,
                    primary: "#c0d72d",
                  },
                  height: 34,
                })}
                name='country'
              />
              {/* {countryError && ( 
                <small className="input-error">Country is required!</small>
            )} */}
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                City
              </Form.Label>
              <Form.Control
                name='city'
                type='text'
                placeholder='Enter city'
                //   defaultValue={
                //     userInfo
                //       ? userInfo.consumer_profile
                //         ? userInfo.consumer_profile.city
                //         : ""
                //       : ""
                //   }
              />
            </Form.Group>
          </div>

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Address
              </Form.Label>
              <Form.Control
                name='address'
                type='text'
                placeholder='Enter here'
                //   defaultValue={
                //     userInfo
                //       ? userInfo.consumer_profile
                //         ? userInfo.consumer_profile.address
                //         : ""
                //       : ""
                //   }
              />
            </Form.Group>
          </div>

          {/* <div className="col-lg-6">
          <Form.Group className="">
          <Form.Label className="required">State</Form.Label>
          <Select
              placeholder="Select State"
              className={
                  !countryError
                  ? "react-select-container"
                  : "react-select-container invalid"
                }
                classNamePrefix="react-select"
                options={states}
                value={
                    selectedState
                    ? states.filter((option) => option.value === selectedState)
                    : { label: "Adrar", value: "Adrar" }
                }
                onChange={handleSelectState}
                noOptionsMessage={() => {
                    return selectedCountry ? "No state found" : "Choose a country";
                }}
                theme={(theme) => ({
                    ...theme,
                    colors: {
                        ...theme.colors,
                        primary: "#c0d72d",
                    },
                    height: 34,
                })}
                
                />
            {stateError && (
              <small className="input-error">State is required!</small>
            )}
          </Form.Group>
        </div> */}

          <div className='col-lg-6'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Postal code
              </Form.Label>
              <Form.Control
                name='postal_code'
                type='text'
                placeholder='Enter code'
                //   defaultValue={userInfo ? (userInfo.consumer_profile ? userInfo.consumer_profile.postal_code : "") : ""}
              />
            </Form.Group>
          </div>

          <div className='col-lg-12'>
            <Form.Group className=''>
              <Form.Label className='required' style={{ paddingTop: "8px" }}>
                Youtube URL
              </Form.Label>
              <Form.Control
                name='youtube_url'
                type='text'
                placeholder='Enter here'
                //   defaultValue={userInfo ? (userInfo.consumer_profile ? userInfo.consumer_profile.youtube_url : "") : ""}
              />
            </Form.Group>
          </div>

          <div className='col-md-12 pt-3 text-center'>
            <Button
              variant='link'
              className='btnMainLarge'
              type='submit'
              style={{ textDecoration: "none" }}>
              Update Profile
              {/* {isLoading ? ( 
                <div>
                Updating...
                </div>
                ) : ( 
                    "Update Profile"
                    {/* )} */}
            </Button>
          </div>
        </div>
      </Form>
    </>
  );
};

export default ProfileForm;
