import React from "react";
import { useDispatch, useSelector } from 'react-redux'
import { cloneDeep, findIndex } from 'lodash'
import { RootState } from '../../store'
import { Slider } from "antd";
import { ITrack, setLoadStatus } from '../../store/tracksSlice';
import { updateQuery } from '../../store/searchSlice';
import { fetchTracks } from '../../store/services/track';



const BPMSlider = () => {
  const dispatch = useDispatch();
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const searchBPMWise = (values) => {
    console.log(values)
    dispatch(setLoadStatus(true))
    const exists = findIndex(search.query, (q) => { return q.type === 'bpm' })
    if(exists >= 0){
      search.query.splice(exists, 1)  
    }
    search.query.push({
      key: `bpm: ${values[0]}-${values[1]}`,
      value: values,
      type: 'bpm'
    })
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  const formatter = (value: number) => {
    return value
  };
  // @ts-ignore
  return <Slider range min={0} max={400} defaultValue={[0, 400]} tooltip={{ formatter }} onAfterChange={ (values) => searchBPMWise(values) } />
}

export default BPMSlider;