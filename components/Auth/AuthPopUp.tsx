import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Modal, Button } from "antd";
import { AppDispatch, RootState } from "../../store";
import { setStatus } from "../../store/authSlice";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import Forget from "./Forget";

const AuthPopUp = (props: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { status } = useSelector((state: RootState) => state.auth);
  const { store } = useSelector((state: RootState) => state.stores);
  const { isPortal } = useSelector((state: RootState) => state.stores);

  const showPopUp = (type: string) => {
    dispatch(setStatus(type));
  };

  return (
    <>
      {!isPortal && (
        <div style={{ display: "inline-flex", alignItems: "center" }}>
          <Button
            type="text"
            className="nav-link"
            onClick={() => dispatch(setStatus("in"))}
          >
            Sign in
          </Button>
          {store && store.internal ? null : (
            <Button
              type="primary"
              className="headerAccount btnMainSmall sign-up-btn"
              style={{ marginLeft: "10px" }}
              onClick={() => dispatch(setStatus("up"))}
            >
              Sign up
            </Button>
          )}
        </div>
      )}

      <Modal
        width={800}
        open={status !== ""}
        onCancel={() => dispatch(setStatus(""))}
        className="my-modal"
        footer={null}
        closable={true}
        maskClosable={false}
        zIndex={1060}
      >
        {/* @ts-ignore */}
        {status === "up" && (
          <SignUp
            changeForm={showPopUp}
            onClose={() => dispatch(setStatus(""))}
          />
        )}
        {/* @ts-ignore */}
        {status === "in" && (
          <SignIn
            changeForm={showPopUp}
            onClose={() => dispatch(setStatus(""))}
          />
        )}
        {/* @ts-ignore */}
        {status === "forget" && (
          <Forget
            changeForm={showPopUp}
            onClose={() => dispatch(setStatus(""))}
          />
        )}
      </Modal>
    </>
  );
};

export default AuthPopUp;
