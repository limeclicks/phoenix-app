import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { setStatus } from '../../store/authSlice'

interface AuthReProps {
  action: Function,
  children: JSX.Element[] | JSX.Element
}
const AuthRequired = (props: AuthReProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)

  const verifyAuth = () => {
    if (user) {
      props.action()
    } else {
      dispatch(setStatus('in'))
    }
  }
  
  return(
    <div style={{ display: 'inline-block' }} onClick={verifyAuth} >
      {props.children}
    </div>
  )
}

export default AuthRequired