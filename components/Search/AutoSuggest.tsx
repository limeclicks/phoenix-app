import React, { useEffect, useState } from 'react'
import { Audio } from 'react-loader-spinner';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col } from 'react-bootstrap'
import { Button } from 'antd'
import { DebounceInput } from 'react-debounce-input';
import { MdCancel } from 'react-icons/md'
import { AppDispatch, RootState } from '../../store';
import FilterList from './FilterList';
import { setLoadingStatus, emptySuggestions, updateQuery } from '../../store/searchSlice';
import { setLoadStatus } from '../../store/tracksSlice';
import { cloneDeep, findIndex, groupBy, isEmpty } from 'lodash';
import { fetchExtraMappings } from '../../store/services/mappings';
import { fetchTracks } from '../../store/services/track';

const AutoSuggest = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { suggestions, loading } = useSelector((state: RootState) => state.search);
  const tLoading = useSelector((state: RootState) => state.tracks.loading);
  const [freeSearch, setFreeSearch] = useState('')
  const [filters, setFilters] = useState([])
  let search = cloneDeep(useSelector((state: RootState) => state.search));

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
      setFreeSearch(search)
    } else {
      removeSuggestion()
    }
  }

  const triggerFreeSearch = () => {
    if (freeSearch !== '') {
      dispatch(setLoadStatus(true))
      debugger
      if (isUrl(freeSearch)) {
        const exists = findIndex(search.query, (q) => { return q.type === 'similar' })
        if(exists >= 0){
          search.query.splice(exists, 1)  
        }
        search.query.push({
          key: freeSearch,
          value: `url:${freeSearch}`,
          type: 'similar'
        })
      } else {
        search.query.push({
          key: freeSearch,
          value: freeSearch,
          type: 'free'
        })
      }
      dispatch(updateQuery(search))
      dispatch(fetchTracks(search))
      setFreeSearch('')
      removeSuggestion()
    }

  }

  const removeSuggestion = () => {
    dispatch(setLoadingStatus(false))
    dispatch(emptySuggestions(true))
    setFilters([])
  }

  const isUrl = (s) => {
    var regexp = /(http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/
    return regexp.test(s);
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
            value={freeSearch}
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
          <Button type='primary'
            className='txt-search-btn'
            onClick={(e) => triggerFreeSearch()}
            // @ts-ignore
            loading={loading || tLoading || false}
          >Search</Button>
          <Button
            type='primary'
            className='upload-track-btn'
            // @ts-ignore
            loading={loading || tLoading}
          >Upload Track</Button>
        </Col>
      </Row>
    </div>
  )

}

export default AutoSuggest