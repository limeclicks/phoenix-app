import { cloneDeep, find } from 'lodash';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Select from "react-select"

import { AppDispatch, RootState } from '../../store';
import { updateQuery } from '../../store/searchSlice';
import { fetchTracks } from '../../store/services/track';

const SortBy = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.tracks)
  let search = cloneDeep(useSelector((state: RootState) => state.search))

  const options = [
    {
      label: 'By Date Added',
      value: {
        createdAt: -1
      },
    },

    {
      label: 'Featured',
      value: {
        featured: -1,
        createdAt: -1
      },
    },
    {
      label: 'By Relevance',
      value: null,
    },
    {
      label: 'Duration Short to Long',
      value: {
        duration: 1
      },
    },
    {
      label: 'Duration Long to Short',
      value: {
        duration: -1
      },
    },
    {
      label: 'Artist A-Z',
      value: {
        artist: 1
      },
    },
    {
      label: 'Artist Z-A',
      value: {
        artist: -1
      },
    },
    {
      label: 'Title A-Z',
      value: {
        title: 1
      },
    },
    {
      label: 'Title Z-A',
      value: {
        title: -1
      },
    },
  ]

  const sortTracks = (sortItem: any) => {
    search.sort = sortItem.value
    dispatch(updateQuery(search))
    dispatch(fetchTracks(search))
  };

  return (
    <div className='d-flex align-items-center justify-content-center'>
      <label style={{ marginRight: '5px' }} >Sort By:</label>
      <Select
        className='react-select-container'
        classNamePrefix='react-select'
        //@ts-ignore
        placeholder={find(options, (option) => { return  JSON.stringify(option.value) ==  JSON.stringify(search.sort)  })?.label || 'Featured'}
        //@ts-ignore
        options={options}
        onChange={(e) => sortTracks(e)}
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

export default SortBy