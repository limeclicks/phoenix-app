import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form'
import { cloneDeep, pull } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store'
import { updateQuery } from '../../store/searchSlice'
import { fetchTracks } from '../../store/services/track'

interface IToggleFilter {
  label: string;
  filter: string;
}

const ToggleFilter = ({ label, filter }: IToggleFilter) => {
  const dispatch = useDispatch()
  let search = cloneDeep(useSelector((state: RootState) => state.search))
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    setChecked(search.query['switches'] && search.query['switches'].includes(filter))
  }, [search])


  const onSwitch = (e: Event) => {
    search.query['switches'] = search.query['switches'] || []
    // @ts-ignore
    if (e.target.checked) {
      search.query['switches'].push(filter)
    } else {
      search.query['switches'] = pull(search.query['switches'], filter)
    }
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))

  }

  return (
    <>
      {label}
      <Form.Check
        type="switch"
        id="vocal-switch"
        className="form-switch-md"
        // @ts-ignore
        onChange={(e) => onSwitch(e)}
        checked={checked}
      />
    </>
  )
}

export default ToggleFilter