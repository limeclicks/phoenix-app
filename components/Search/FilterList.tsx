import { capitalize, cloneDeep, pull } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store'
import { Button, ButtonGroup, Dropdown } from 'react-bootstrap'
import { IMapping } from '../../store/mappingSlice'
import { updateQuery } from '../../store/searchSlice'
import { fetchTracks } from '../../store/services/track'

interface ICountProps {
  type: string;
  list: Array<IMapping>;
}

const FilterList = ({ type, list }: ICountProps) => {
  const dispatch = useDispatch();
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const searchTracks = (searchItem: string) => {
    search.query[type] = search.query[type] || [];
    if (search.query[type].includes(searchItem)) {
      search.query[type] = pull(search.query[type], searchItem);
    } else {
      search.query[type].push(searchItem);
    }
    dispatch(updateQuery(search));
    // @ts-ignore
    dispatch(fetchTracks(search));
  };

  const searchSubTracks = (searchItem: string, parentItem: string, parentType: string) => {
    const subType = `sub${capitalize(parentType)}`
    search.query[parentType] = search.query[parentType] || []
    search.query[subType] = search.query[subType] || []

    if (!search.query[parentType].includes(parentItem)) {
      search.query[parentType].push(parentItem);
    }
    if (search.query[subType].includes(searchItem)) {
      search.query[subType] = pull(search.query[subType], searchItem)
    } else {
      search.query[subType].push(searchItem);
    }

    dispatch(updateQuery(search))
    // @ts-ignore
    dispatch(fetchTracks(search))
  }

  return (
    <div className='filter-items'>
      {list.map((item: IMapping) => {
        return <Dropdown className={`subs-dropdown ${search.query && search.query[type] && search.query[type].includes(item.value) ? 'filter-item-active' : ''}`} as={ButtonGroup} autoClose="outside" key={item.value} >
          <Button onClick={(e) => searchTracks(item.value)} size='sm' className={`filter-btn filter-item`}>
            {`${item.key} (${item.count})`}
          </Button>
          {(item.meta.length > 0) &&
            <>
              <Dropdown.Toggle split variant="default" id="dropdown-autoclose-outside" />
              <Dropdown.Menu>
                {item.meta.map((sub) => {
                  return <Dropdown.Item onClick={(e) => searchSubTracks(sub.value, item.value, type)} key={`${sub.key}-${sub.key}`}
                    className={(search.query && search.query[`sub${capitalize(type)}`] && search.query[`sub${capitalize(type)}`].includes(sub.value)) ? 'sub-item-active' : ''} >
                    {sub.key} ({sub.count || 0})
                  </Dropdown.Item>
                })}
              </Dropdown.Menu>
            </>
          }
        </Dropdown>
      })}
    </div>
  );
};

export default FilterList