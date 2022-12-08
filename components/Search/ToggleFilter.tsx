import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form'
import { cloneDeep, findIndex, pull } from 'lodash'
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
    const index = findToggleIndex()
    setChecked(index >= 0)

  }, [search])


  const onSwitch = (e: Event) => {
    const index = findToggleIndex()
    // @ts-ignore
    if (e.target.checked) {
      search.query.push({
        key: label,
        value: filter,
        type: 'switches'
      })
    } else {
      search.query.splice(index, 1)
    }
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  const findToggleIndex = () => {
    return findIndex(search.query, (filterItem) => { return (filterItem.type === 'switches') && (filterItem.value === filter) })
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