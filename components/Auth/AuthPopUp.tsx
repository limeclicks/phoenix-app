import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import Modal from "react-bootstrap/Modal"
import Button from "react-bootstrap/Button";
import { AppDispatch, RootState } from '../../store';
import { setStatus } from '../../store/authSlice';
import SignUp from './SignUp'
import SignIn from './SignIn'
import Forget from './Forget'

const AuthPopUp = (props: any) => {
  const dispatch = useDispatch<AppDispatch>()
  const { status } = useSelector((state: RootState) => state.auth)
  const { store } = useSelector((state: RootState) => state.stores);
  const { isPortal } = useSelector((state: RootState) => state.stores);
  
  const showPopUp = (type: string) => {
    dispatch(setStatus(type))
  }

  return (
    <>
      {!isPortal && (
        <div className="d-inline-flex align-items-center">
          <Button variant="default" className="nav-link" onClick={() => dispatch(setStatus('in'))} >
            Sign in
          </Button>
          {store && store.internal ? null : (
            <Button
              variant="primary"
              className="headerAccount btn btnMainSmall sign-up-btn"
              style={{ marginLeft: '10px' }}
              onClick={() => dispatch(setStatus('up'))}
            >
              Sign up
            </Button>
          )}
        </div>
      )}

      <Modal
        size="lg"
        show={(status !== '')}
        onHide={() => dispatch(setStatus(''))}
        dialogClassName="my-modal"
        aria-labelledby="example-custom-modal-styling-title"
        backdrop='static'
      >
        {/* @ts-ignore */}
        {status === 'up' && <SignUp changeForm={showPopUp} />}
        {/* @ts-ignore */}
        {status === 'in' && <SignIn changeForm={showPopUp} />}
        {/* @ts-ignore */}
        {status === 'forget' && <Forget changeForm={showPopUp} />}
      </Modal>
    </>
  )
}

export default AuthPopUp