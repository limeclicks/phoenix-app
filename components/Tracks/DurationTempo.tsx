import React from "react";
import RangSlider from "./RangSlider";
import FilterList from "../Search/FilterList";
import { IMapping } from "../../store/searchSlice";
import { Row, Col } from "react-bootstrap";

interface Ipropos {
  list: Array<IMapping>
}

const DurationTempo = ({ list }: Ipropos) => {

  return (
    <>
      <Row className='filter-duration-tempo' guttar={16} >
        <Col md={24} sm={24} xs={24} >
          {/* <h6 className='durationHeading2'>Tempo</h6> */}
          <FilterList type='tempo' list={list} key='tempo' />
        </Col>
      </Row>

      <Row className='filter-duration-tempo' guttar={16} >
        <Col md={24} sm={24} xs={24} >
          <h6 className='durationHeading'>Duration</h6>
          <div className='durationCon'>
            <RangSlider />
          </div>
        </Col>
      </Row>
    </>

  );
};

export default DurationTempo;
