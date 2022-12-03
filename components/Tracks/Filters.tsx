import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { HiChevronDown, HiChevronUp } from 'react-icons/hi'
import { capitalize, cloneDeep, groupBy, pull } from 'lodash'
import { InfinitySpin } from 'react-loader-spinner'
import Form from 'react-bootstrap/Form';
import { RootState } from '../../store'
import { IMapping } from '../../store/mappingSlice'
import { Button, ButtonGroup, Dropdown } from 'react-bootstrap'
import { fetchMappings } from '../../store/services/mappings'
import { updateQuery } from '../../store/searchSlice'
import { fetchTracks } from '../../store/services/track'
import DurationTempo from './DurationTempo'
import Settings from "./Settings"
import CurrentSearch from '../Search/CurrentSearch'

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
        return <Dropdown className={`subs-dropdown ${search.query && search.query[type] && search.query[type].includes(item.value) ? 'filter-item-active' : ''}`} as={ButtonGroup} autoClose="outside" >
          <Button onClick={(e) => searchTracks(item.value)} size='sm' className={`filter-btn filter-item`}>
            {`${item.key} (${item.count})`}
          </Button>
          {(item.meta.length > 0) &&
            <>
              <Dropdown.Toggle split variant="success" id="dropdown-autoclose-outside" />
              <Dropdown.Menu>
                {item.meta.map((sub) => {
                  return <Dropdown.Item onClick={(e) => searchSubTracks(sub.value, item.value, type)}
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

const Filters = () => {
  const dispatch = useDispatch();
  const { mappings } = useSelector((state: RootState) => state.search);
  const { loading } = useSelector((state: RootState) => state.tracks);
  const filters = [
    "vocals",
    "genres",
    "moods",
    "themes",
    "duration/Tempo",
    "instruments",
    "settings",
  ];
  const [active, setActive] = useState("");

  useEffect(() => {
    if (mappings.length === 0) {
      // @ts-ignore
      dispatch(fetchMappings({}));
    }
  }, []);

  const options = () => {
    const maps = groupBy(mappings, (map) => map.type);
    switch (active) {
      case "vocals": return <FilterList type={active} list={maps['vocals']} />;
      case "genres": return <FilterList type={active} list={maps['genres']} />;
      case "moods": return <FilterList type={active} list={maps['moods']} />;
      case "themes": return <FilterList type={active} list={maps['themes']} />;
      case "duration/Tempo": return <DurationTempo />;
      case "instruments": return <FilterList type={active} list={maps['instruments']} />;
      case "settings": return <Settings />;
    }
  };

  const handleActive = (filter: string) => {
    active === filter ? setActive("") : setActive(filter);
    console.log("Check State: ", active);
  };

  return (
    <>
      <div className='filterBar brandWall'>
        {filters.map((filter) => {
          return (
            <Button
              onClick={(e) => handleActive(filter)}
              className={`filter-btn ${active === filter ? "filter-active-btn" : ""
                }`}
              key={filter}>
              {filter} {active === filter ? <HiChevronUp /> : <HiChevronDown />}{" "}
            </Button>
          );
        })}
        <span className='to-be-vocal-or-not' >
          Vocals
          <Form.Check
            type="switch"
            id="vocal-switch"
            className="form-switch-md"
          />
        </span>
        {mappings.length === 0 ? (
          <div className='filter-items text-center'>
            <InfinitySpin width='200' color='#C1D72E' />
          </div>
        ) : (
          options()
        )}
      </div>
      <br />
      <CurrentSearch />
    </>
  );
};

export default Filters;
