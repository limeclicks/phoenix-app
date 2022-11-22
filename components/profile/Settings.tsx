import React from "react";
import Form from "react-bootstrap/Form";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Button from "react-bootstrap/Button";
import Tooltip from "react-bootstrap/Tooltip";
import user from "../../styles/User.module.scss";
import { NoOptionsMessage } from "react-select/dist/declarations/src/components/Menu";

const Settings = () => {
  return (
    <div>
      <Form //  onSubmit={handleSubmit} className={user.boxSetting + " profileEdit as-form-control"} ref={form} noValidate validated={validated}
      >
        <Form.Group>
          <div className='toogleSwitch'>
            <input
              type='checkbox'
              id='youtubeWhitelisting'
              name='youtube_white_listing'
              //   checked={youtubeWhitelistingState} onClick={() => toggleYoutubeWhitelisting()}
            />
            <Form.Label for='youtubeWhitelisting'>&nbsp;</Form.Label>
            <span className='switchText'>YouTube whitelisting Enabled</span>
            <OverlayTrigger
              overlay={
                <Tooltip>
                  If you’re monetizing your YouTube channel, please add your
                  YouTube URL to the Profile Info, enable this whitelisting
                  toggle and click Update Settings.
                </Tooltip>
              }>
              <a className={user.info}></a>
            </OverlayTrigger>
          </div>
        </Form.Group>
        <Form.Group>
          <div className='toogleSwitch'>
            <input
              type='checkbox'
              id='audiosocketEmail'
              name='audiosocket_marketing_email'
              //   checked={marketingEmailsState} onClick={() => togglemarketingEmail()}
            />
            <Form.Label for='audiosocketEmail'>&nbsp;</Form.Label>
            <span className='switchText'>
              Receive marketing emails from Audiosocket
            </span>
          </div>
        </Form.Group>
        <div className='col-md-12 pt-3 text-center'>
          <Button
            variant='link'
            className='btn btnMainLarge'
            type='submit'
            style={{ textDecoration: "none" }}>
            Update Settings
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Settings;
