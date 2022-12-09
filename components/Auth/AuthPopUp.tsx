import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import Modal from "react-bootstrap/Modal"
import Button from "react-bootstrap/Button";
import { AppDispatch, RootState } from '../../store';
import { setStatus } from '../../store/authSlice';
import SignUp from './SignUp'

interface IAuthProps {
  type: string;
}

const AuthPopUp = ({ type }: IAuthProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const { status } = useSelector((state: RootState) => state.auth)

  const showPopUp = (type: string) => {
    dispatch(setStatus(type))
  }

  return (
    <>
      <Button variant="primary" onClick={(e) => showPopUp(type)}>
        Sign Up
      </Button>

      <Modal
        size="lg"
        show={(status !== '')}
        // onHide={() => setShow(false)}
        dialogClassName="my-modal"
        aria-labelledby="example-custom-modal-styling-title"
      >
        <SignUp />
      </Modal>
    </>
  )
}

export default AuthPopUp