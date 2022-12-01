import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { compact, flatten } from 'lodash'
import { RootState } from '../../store'
import { IMapping } from '../../store/searchSlice'

const CurrentSearch = () => {
  const { query, mappings } = useSelector((state: RootState) => state.search)
  const filterTypes = ['vocals', 'genres', 'moods', 'themes', 'instruments']
  const filterSubTypes = ['subGenres', 'subThemes', 'subInstruments']
  const [filters, setFilters] = useState([])

  useEffect(() => {
    const filterMaps = filterTypes.map((filterType) => {
      if (query[filterType]) {
        return filterFindMain(filterType)
      }
    })
    setFilters(flatten(compact(filterMaps)))
  }, [query])

  const filterFindMain = (filterType: string) => {
    const filterMaps = query[filterType].map((searchItem: string) => {
      const mapping = mappings.find((item) => { return searchItem === item.value })
      return mapping
    })
    return filterMaps
  }

  return (
    <>
      {
        (filters.length > 0) && <div className='brandWall'>
          {filters.map((filterItem: IMapping) => { return <h6 className='headding-badge-pill' ><span className="badge badge-pill badge-primary">{filterItem.key}</span></h6> })}
        </div>
      }

    </>

  )

}

export default CurrentSearch