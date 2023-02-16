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

  const showPopUp = (type: string) => {
    dispatch(setStatus(type))
  }

  return (
    <>
      <span onClick={(e) => showPopUp(props.type)}>
        {props.children}
      </span>

      <Modal
        size="lg"
        show={(status !== '')}
        onHide={() => dispatch(setStatus('')) }
        dialogClassName="my-modal"
        aria-labelledby="example-custom-modal-styling-title"
        backdrop='static'
      >
        {/* @ts-ignore */}
        { status === 'up' && <SignUp changeForm={showPopUp} /> }
        {/* @ts-ignore */}
        { status === 'in' && <SignIn changeForm={showPopUp} /> }
        {/* @ts-ignore */}
        { status === 'forget' && <Forget changeForm={showPopUp} /> }
      </Modal>
    </>
  )
}

export default AuthPopUp