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
    <Row className='filter-duration-tempo' guttar={16} >
      <Col md={4} sm={12} xs={12} >
        <h6 className='durationHeading'>Duration</h6>
        <div className='durationCon'>
          <RangSlider />
        </div>
      </Col>
      <Col md={8} sm={12} xs={12} >
        {/* <h6 className='durationHeading2'>Tempo</h6> */}
        <FilterList type='tempo' list={list} key='tempo' />
      </Col>
    </Row>
  );
};

export default DurationTempo;
