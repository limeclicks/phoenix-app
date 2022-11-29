import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { cloneDeep, remove } from "lodash";
import { InfinitySpin } from "react-loader-spinner";
import { RootState } from "../../store";
import { ICount } from "../../store/tracksSlice";
import { Button } from "react-bootstrap";
import { updateQuery } from "../../store/searchSlice";
import DurationTempo from "./DurationTempo";
import { fetchTracks } from "../../store/services/track";

interface ICountProps {
  type: string;
  list: Array<ICount>;
}

const FilterList = ({ type, list }: ICountProps) => {
  const dispatch = useDispatch();
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const searchTracks = (searchItem: string) => {
    search.query[type] = search.query[type] || [];
    if (search.query[type].includes(searchItem)) {
      search.query[type] = remove(search.query[type], searchItem);
      debugger;
    } else {
      search.query[type].push(searchItem);
    }
    dispatch(updateQuery(search));
    dispatch(fetchTracks(search));
  };

  return (
    <div className='filter-items'>
      {list.map((item: ICount) => {
        return (
          <Button
            onClick={(e) => searchTracks(item["_id"])}
            size='sm'
            className={`filter-btn filter-item ${
              search.query[type] && search.query[type].includes(item["_id"])
                ? "filter-item-active"
                : ""
            }`}>
            {`${item["_id"]} (${item["count"]})`}
          </Button>
        );
      })}
    </div>
  );
};

const Filters = () => {
  const {
    loading,
    genresCount,
    vocalsCount,
    themesCount,
    moodsCount,
    instrumentsCount,
  } = useSelector((state: RootState) => state.tracks);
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
  const options = () => {
    switch (active) {
      case "vocals":
        return <FilterList type={active} list={vocalsCount} />;
      case "genres":
        return <FilterList type={active} list={genresCount} />;
      case "moods":
        return <FilterList type={active} list={moodsCount} />;
      case "themes":
        return <FilterList type={active} list={themesCount} />;
      case "duration/Tempo":
        return (
          <div>
            <DurationTempo />
          </div>
        );
      case "instruments":
        return <FilterList type={active} list={instrumentsCount} />;
      case "settings":
        return <div>Settings</div>;
    }
  };

  const handleActive = (filter: string) => {
    active === filter ? setActive("") : setActive(filter);
    console.log("Check State: ", active);
  };

  return (
    <div className='filterBar brandWall'>
      {filters.map((filter) => {
        return (
          <Button
            onClick={(e) => handleActive(filter)}
            className={`filter-btn ${
              active === filter ? "filter-active-btn" : ""
            }`}
            key={filter}>
            {filter} {active === filter ? <HiChevronUp /> : <HiChevronDown />}{" "}
          </Button>
        );
      })}
      {active !== "" && loading ? (
        <div className='filter-items text-center'>
          <InfinitySpin width='200' color='#C1D72E' />
        </div>
      ) : (
        options()
      )}
    </div>
  );
};

export default Filters;
