import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { notification } from 'antd'
import { emptyNotification } from '../../store/notificationSlice'
import { AppDispatch, RootState } from '../../store'

const Notification = () => {
	const dispatch = useDispatch<AppDispatch>()
	const [api, contextHolder] = notification.useNotification()
	const { message, description, type, duration, placement } = useSelector((state: RootState) => { return state.notification })

	useEffect(() => {
		if (message !== '') {
			// @ts-ignore
			api[type]({
				message,
				description,
				duration,
				placement,
				onClose: () => {
					dispatch(emptyNotification())
				}
			})
		}
	}, [message])

	return (
		<>
			{contextHolder}
		</>
	);
};

export default Notification;