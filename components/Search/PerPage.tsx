import { cloneDeep } from 'lodash';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Select from "react-select"
import { AppDispatch, RootState } from '../../store';
import { updateLimit } from '../../store/searchSlice';
import { fetchTracks } from '../../store/services/track';

const PerPage = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.tracks)
  let search = cloneDeep(useSelector((state: RootState) => state.search))

  const options = [
    {
      label: 50,
      value: 50
    },
    {
      label: 100,
      value: 100
    },
    {
      label: 250,
      value: 250
    }        
  ]

  const changePerPage = (item: any) => {
    search.limit = item.value
    dispatch(updateLimit(search))
    dispatch(fetchTracks(search))
    window.scrollTo(0, 0)
  };

  return (
    <div className='d-flex align-items-center justify-content-center per-page-count'>
      <label style={{ marginRight: '5px' }} >Per Page</label>
      <Select
        className='react-select-container'
        classNamePrefix='react-select'
        placeholder='50'
        //@ts-ignore
        options={options}
        onChange={(e) => changePerPage(e)}
        defaultValue={search.limit}
        isSearchable={false}
        //@ts-ignore
        isDisabled={loading}
        //@ts-ignore
        theme={(theme: { colors: any }) => ({
          ...theme,
          colors: {
            ...theme.colors,
            primary: "#c0d72d",
          },
          height: 50,
        })}
      />
    </div>
  )
}

export default PerPage