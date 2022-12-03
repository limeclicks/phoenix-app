import React from "react";
import { Form } from "react-bootstrap";

const Settings = () => {
  return (
    <div className='settingHead'>
      <div className='settingFilterWrapper'>
        <Form>
          <div className='toogleSwitch settings-toggle'>
            <input type='checkbox' id='excludeExplicit' />
            <Form.Label htmlFor='excludeExplicit'>&nbsp;</Form.Label>
            <span className='switchText'>Exclude Explicit</span>
          </div>
          <div className='toogleSwitch settings-toggle'>
            <input type='checkbox' id='youtubeContent' />
            <Form.Label htmlFor='youtubeContent'>&nbsp;</Form.Label>
            <span className='switchText'>YouTube ContentID Cleared</span>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Settings;
