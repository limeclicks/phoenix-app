import React from "react";
import { useDispatch, useSelector } from 'react-redux'
import { cloneDeep, findIndex } from 'lodash'
import { RootState } from '../../store'
import { Slider } from "antd";
import { ITrack, setLoadStatus } from '../../store/tracksSlice';
import { updateQuery } from '../../store/searchSlice';
import { fetchTracks } from '../../store/services/track';


function fancyTimeFormat(duration) {
  const hrs = ~~(duration / 3600);
  const mins = ~~((duration % 3600) / 60);
  const secs = ~~duration % 60;

  let ret = "";

  if (hrs > 0) {
    ret += "" + hrs + ":" + (mins < 10 ? "0" : "");
  }

  ret += "" + mins + ":" + (secs < 10 ? "0" : "");
  ret += "" + secs;

  return ret;
}


const RangSlider = () => {
  const dispatch = useDispatch();
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const searchDurationWise = (values) => {
    console.log(values)
    dispatch(setLoadStatus(true))
    const exists = findIndex(search.query, (q) => { return q.type === 'duration' })
    if(exists >= 0){
      search.query.splice(exists, 1)  
    }
    search.query.push({
      key: `Duration: ${fancyTimeFormat(values[0])}-${fancyTimeFormat(values[1])}`,
      value: values,
      type: 'duration'
    })
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  const formatter = (value: number) => {
    return fancyTimeFormat(value)
  };
  // @ts-ignore
  return <Slider range min={0} max={1620} defaultValue={[0, 60]} tooltip={{ formatter }} onAfterChange={ (values) => searchDurationWise(values) } />
}

export default RangSlider