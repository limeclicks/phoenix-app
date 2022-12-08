import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { capitalize, cloneDeep, compact, intersectionWith, flatten, pull, uniq } from 'lodash'
import { IoMdCloseCircle } from 'react-icons/io'
import { RootState } from '../../store'
import { IMapping, ISearch } from '../../store/searchSlice'
import { updateQuery } from '../../store/searchSlice'
import { fetchTracks } from '../../store/services/track'

const CurrentSearch = () => {
  let search = cloneDeep(useSelector((state: RootState) => state.search))
  const { query } = useSelector((state: RootState) => state.search)
  const { mappings } = useSelector((state: RootState) => state.mappings)
  const filterTypes = ['vocals', 'genres', 'moods', 'themes', 'instruments', 'tempo']
  const dispatch = useDispatch()

  const [filters, setFilters] = useState([])

useEffect(() => {
    const filterMaps = filterTypes.map((filterType) => {
      if (query && query[filterType]) {
        return filterFindMain(filterType)
      }
    })
    // @ts-ignore
    setFilters(flatten(compact(filterMaps)))
  }, [query]) // eslint-disable-line react-hooks/exhaustive-deps

  const filterFindMain = (filterType: string) => {
    const filterMaps = query[filterType].map((searchItem: string) => {
      const mapping = mappings.find((item) => { return searchItem === item.value })
      return mapping
    })
    return filterMaps
  }

  const filterFindSub = (filterItem: IMapping) => {
    const subFilters = query[`sub${capitalize(filterItem.type)}`]
    let subsItems
    if (subFilters && subFilters.length > 0) {
      subsItems = filterItem.meta.map((meta) => {
        if (subFilters.includes(meta.value)) {
          return <h6 className='headding-badge-pill' key={`current-filter-{filterItem.key}-{meta.key}`} >
            <span className="badge badge-pill badge-primary" onClick={(e) => removeSubFilter(filterItem, meta.value)} >
            {filterItem.key}-{meta.key}
            <span className='pill-badge-close' >
              <IoMdCloseCircle size={20} color='#313438' />
            </span>
          </span></h6>
        }
      })
    }
    return uniq(subsItems)
  }

  const removeFilter = (filterItem: IMapping) => {
    const type = filterItem.type
    const searchItem = filterItem.value
    if (search.query[type].includes(searchItem)) {
      search.query[type] = pull(search.query[type], searchItem)
    }
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  const removeSubFilter = (filterItem: IMapping, subFilterItem: string) => {
    const subFilterType = `sub${capitalize(filterItem.type)}`
    const subFilters = query[subFilterType]
    const metaValues = filterItem.meta.map( meta => meta.value )
    if (subFilters.includes(subFilterItem)) {
      search.query[subFilterType] = pull(search.query[subFilterType], subFilterItem)
    }
    const isActive = intersectionWith(metaValues, search.query[subFilterType])
    if(isActive.length === 0){
      search.query[filterItem.type] = pull(search.query[filterItem.type], filterItem.value)
    }
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))        
  }

  const clearAll = () => {
    search.query = {}
    setFilters([])
    // @ts-ignore
    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  return (
    <>
      {
        (filters.length > 0) && <div className='brandWall' style={{ position: 'relative' }}>
          {filters.map((filterItem: IMapping) => {
            const subElements = compact(filterFindSub(filterItem))
            return <>
              {subElements.length > 0 ? subElements : <h6 className='headding-badge-pill' >
                <span className="badge badge-pill badge-primary" onClick={(e) => removeFilter(filterItem)} key={`current-filter-${filterItem.value}`} >
                  {filterItem.key}
                  <span className='pill-badge-close' >
                    <IoMdCloseCircle size={20} color='#313438' />
                  </span>
                </span>
              </h6>}
            </>
          })}
          <div className='clear-all-filters'>
            <h5 className='headding-badge-pill' onClick={(e) => clearAll()} ><span className="badge badge-pill clear-all-pill">Clear All</span></h5>
          </div>
        </div>
      }

    </>

  )

}

export default CurrentSearch