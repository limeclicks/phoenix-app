import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const Security = () => {
  return (
    <Form
      className="security-form"
      noValidate
      //   validated={validated}
      //   ref={form}
      //   onSubmit={handleSubmit}
    >
      <div className="modal-container">
        <div className="form-group">
          <Form.Label>Current Password</Form.Label>
          <Form.Control
            required
            name="current_password"
            type="password"
            placeholder="Enter Current Password..."
          />
          <Form.Control.Feedback type="invalid">
            Current password is required!
          </Form.Control.Feedback>
        </div>
        <div className="form-group">
          <Form.Label>New Password</Form.Label>
          <Form.Control
            required
            name="new_password"
            type="password"
            placeholder="Enter New Password..."
          />
          <Form.Control.Feedback type="invalid">
            New password is required!
          </Form.Control.Feedback>
        </div>
        <div className="form-group">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            required
            name="confirm_password"
            type="password"
            placeholder="Enter Password Again..."
          />
          <Form.Control.Feedback type="invalid">
            Confirm password is required!
          </Form.Control.Feedback>
        </div>
      </div>
      <div className="col-md-12 pt-3 text-center">
        <Button
          variant="link"
          type="submit"
          className="btnMainLarge submit"
          style={{ textDecoration: "none" }}
        >
          Update Password
          {/* {isLoading ? (
            <div>
              Updating...
            </div>
          ) : (
            "Update Password"
          )} */}
        </Button>
      </div>
    </Form>
  );
};

export default Security;
