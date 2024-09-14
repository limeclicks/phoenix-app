import React, { useState, useEffect } from "react";
import RangSlider from "./RangSlider";
import FilterList from "../Search/FilterList";
import { IMapping } from "../../store/searchSlice";
import { Row, Col } from "react-bootstrap";
import { sortBy } from "lodash";
import BPMSlider from "./BPMSlider";

interface Ipropos {
  list: Array<IMapping>;
}

const DurationTempo = ({ list }: Ipropos) => {
  const [orderedList, setOrderedList] = useState<Array<IMapping>>([]);

  useEffect(() => {
    if (list.length > 0) {
      setOrderedList(
        sortBy(list, function (item) {
          const sorter = {
            "0-40": 1,
            "40-60": 2,
            "60-80": 3,
            "80-110": 4,
            "110-140": 5,
            "140-160": 6,
            "160+": 7,
          };
          return sorter[item.value];
        })
      );
    }
  }, []);

  return (
    <>
      <Row className="filter-duration-tempo" guttar={16}>
        <Col md={24} sm={24} xs={24} className="p-0">
          {/* <h6 className='durationHeading2'>Tempo</h6> */}
          <FilterList type="tempo" list={orderedList} key="tempo" />
        </Col>
      </Row>

      <Row className="filter-duration-tempo" guttar={16}>
        <Col md={24} sm={24} xs={24} className="p-4">
          <h6 className="durationHeading">Duration</h6>
          <div className="durationCon">
            <RangSlider />
          </div>
        </Col>
      </Row>

      <Row className="filter-duration-tempo" guttar={16}>
        <Col md={24} sm={24} xs={24}>
          <h6 className="durationHeading">BPM</h6>
          <div className="durationCon">
            <BPMSlider />
          </div>
        </Col>
      </Row>

    </>
  );
};

export default DurationTempo;
