import React, { useEffect, useState } from 'react'
import { Audio } from 'react-loader-spinner';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col } from 'react-bootstrap'
import { Button } from 'antd'
import { DebounceInput } from 'react-debounce-input';
import { MdCancel } from 'react-icons/md'
import { AppDispatch, RootState } from '../../store';
import FilterList from './FilterList';
import { setLoadingStatus, emptySuggestions } from '../../store/searchSlice';
import { groupBy, isEmpty } from 'lodash';
import { fetchExtraMappings } from '../../store/services/mappings';

const AutoSuggest = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { suggestions, loading } = useSelector((state: RootState) => state.search);
  const tLoading = useSelector((state: RootState) => state.tracks.loading);
  const [filters, setFilters] = useState([])

  useEffect(() => {
    if (!isEmpty(suggestions)) {
      const maps = groupBy(suggestions, (map) => map.type)
      // @ts-ignore
      setFilters(Object.entries(maps))
    }
  }, [suggestions])

  const triggerSearch = (search: string) => {
    if (search !== '') {
      dispatch(setLoadingStatus(true))
      dispatch(fetchExtraMappings(search))
    } else {
      removeSuggestion()
    }
  }

  const removeSuggestion = () => {
    dispatch(setLoadingStatus(false))
    dispatch(emptySuggestions(true))
    setFilters([])
  }

  return (
    <div className='auto-suggest-drop-down'>
      <Row style={{ border: 'none' }} >
        <Col md={10} sm={9} xs={12} className='p-0' >

          <DebounceInput
            minLength={2}
            debounceTimeout={300}
            onChange={(event) => triggerSearch(event.target.value)}
            className='suggestion-input'
            placeholder='Enter a keyword, YouTube link, or Spotify song link…'
          />
          <div className='suggestion-loader'>
            <Audio
              height="30"
              width="30"
              color="#C1D72E"
              ariaLabel="audio-loading"
              wrapperStyle={{}}
              wrapperClass="wrapper-class"
              // @ts-ignore
              visible={false}
            />
            {(!loading && suggestions.length > 0) && <MdCancel onClick={removeSuggestion} size={32} />}
          </div>
          {(suggestions.length > 0) && <div className='suggestions'>
            {filters.map((filter) => {
              return (
                <Row key={`autoSuggest-${filter[0]}`} >
                  <Col md={1} sm={2} xs={3} className='filter-title' >{filter[0]}</Col>
                  <Col className='filter-suggestion' >
                    <FilterList type={filter[0]} list={filter[1]} key={filter[0]} />
                  </Col>
                </Row>
              );
            })}
          </div>}
        </Col>
        <Col md={2} sm={3} xs={12} className='p-0' >
          <Button type='primary' className='txt-search-btn' loading={loading || tLoading} >Search</Button>    
          <Button type='primary' className='upload-track-btn' loading={loading || tLoading} >Upload Track</Button>
        </Col>
      </Row>
    </div>
  )

}

export default AutoSuggest