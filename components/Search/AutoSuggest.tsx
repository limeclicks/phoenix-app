import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col } from 'react-bootstrap'
import { DebounceInput } from 'react-debounce-input';
import { RootState } from '../../store';
import FilterList from './FilterList';

const AutoSuggest = () => {
  const { suggesstion, loading } = useSelector((state: RootState) => state.search);

  return (
    <div className='auto-suggest-drop-down'>
      <DebounceInput
        minLength={2}
        debounceTimeout={300}
        onChange={(event) => console.log(event)}
        className='suggestion-input'
        placeholder='Enter a keyword, YouTube link, or Spotify song link…'
      />
      <div className='suggestions'>
        <Row>
          <Col sm={1} xs={3} className='filter-title' >Vocals</Col>
          <Col className='filter-suggestion' >

          </Col>
        </Row>
        <Row>
          <Col sm={1} xs={3} className='filter-title' >Keywords</Col>
          <Col className='filter-suggestion' >
            <h6 className='headding-badge-pill' > <span className="badge badge-pill badge-primary" > Love </span></h6>
            <h6 className='headding-badge-pill' >  <span className="badge badge-pill badge-primary" > Romance </span></h6>
            <h6 className='headding-badge-pill' > <span className="badge badge-pill badge-primary" > Masso </span></h6>
          </Col>
        </Row>
      </div>
      <br />
    </div>
  )

}

export default AutoSuggest