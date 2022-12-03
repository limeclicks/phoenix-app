import React from "react";
import { Form } from "react-bootstrap";

const Settings = () => {
  return (
    <div className='filter-items'>
      <span className='to-be-vocal-or-not' >
        Exclude Explicit
        <Form.Check
          type="switch"
          id="vocal-switch"
          className="form-switch-md"
        />
      </span>
      <span className='to-be-vocal-or-not' >
        YouTube ContentID Cleared
        <Form.Check
          type="switch"
          id="vocal-switch"
          className="form-switch-md"
        />
      </span>
      <span className='to-be-vocal-or-not' >
        Vocals
        <Form.Check
          type="switch"
          id="vocal-switch"
          className="form-switch-md"
        />
      </span>
    </div>
  );
};

export default Settings;
