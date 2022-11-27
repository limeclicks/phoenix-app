import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { HiChevronDown, HiChevronUp } from 'react-icons/hi'
import { RootState } from '../../store'
import { Button, Col, Row } from 'react-bootstrap'

const Filters = () => {
  const { genresCount, vocalsCount, themesCount, moodsCount, instrumentsCount } = useSelector((state: RootState) => state.tracks)
  const [active, setActive] = useState('')

  return (
    <div className='filterBar brandWall'>
      <Button className='filter-btn' >Vocals <HiChevronDown /></Button>
      <div className='filter-items'>
        {genresCount.map((genre) => { return <Button size='sm' className='filter-btn filter-item'> {`${genre["_id"]} (${genre["count"]})`}</Button> })}
      </div>
    </div>
  )
}

export default Filters