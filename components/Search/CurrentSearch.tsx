import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { capitalize, compact, flatten, uniq } from 'lodash'
import { RootState } from '../../store'
import { IMapping } from '../../store/searchSlice'

const CurrentSearch = () => {
  const { query, mappings } = useSelector((state: RootState) => state.search)
  const filterTypes = ['vocals', 'genres', 'moods', 'themes', 'instruments']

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

  const filterFindSub = (filterItem: IMapping) => {
    const subFilters = query[`sub${capitalize(filterItem.type)}`]
    let subsItems;
    if (subFilters && subFilters.length > 0) {
      subsItems = filterItem.meta.map((meta) => {
        if (subFilters.includes(meta.value)) {
          return <h6 className='headding-badge-pill' ><span className="badge badge-pill badge-primary">{filterItem.key}-{meta.key}</span></h6>
        }
      })
    }
    return uniq(subsItems)
  }

  return (
    <>
      {
        (filters.length > 0) && <div className='brandWall'>
          {filters.map((filterItem: IMapping) => {
            const subElements = compact(filterFindSub(filterItem))
            return <>
              {subElements.length > 0 ? subElements : <h6 className='headding-badge-pill' ><span className="badge badge-pill badge-primary">{filterItem.key}</span></h6>}
            </>
          })}
        </div>
      }

    </>

  )

}

export default CurrentSearch