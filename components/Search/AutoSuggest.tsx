import React, { useEffect, useState } from 'react'
import { Audio } from 'react-loader-spinner';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col } from 'react-bootstrap'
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
          visible={loading}
        />
        {(!loading && suggestions.length > 0) && <MdCancel onClick={removeSuggestion} size={32} />}
      </div>
      {(suggestions.length > 0) && <div className='suggestions'>
        {filters.map((filter) => {
          return (
            <Row key={`autoSuggest-${filter[0]}`} >
              <Col sm={1} xs={3} className='filter-title' >{filter[0]}</Col>
              <Col className='filter-suggestion' >
                <FilterList type={filter[0]} list={filter[1]} key={filter[0]} />
              </Col>
            </Row>
          );
        })}
      </div>}
      <br />
    </div>
  )

}

export default AutoSuggest