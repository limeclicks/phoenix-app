import React, { useState } from "react";
import { useSelector } from "react-redux";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { InfinitySpin } from "react-loader-spinner";
import { RootState } from "../../store";
import DurationTempo from "./DurationTempo";
import { ICount } from "../../store/tracksSlice";
import { Button, Col, Row } from "react-bootstrap";

interface ICountProps {
  list: Array<ICount>;
}

const FilterList = ({ list }: ICountProps) => {
  return (
    <div className='filter-items'>
      {list.map((item: ICount) => {
        return (
          <Button size='sm' className='filter-btn filter-item'>
            {" "}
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
    "Vocals",
    "Genres",
    "Moods",
    "Themes",
    "Duration/Tempo",
    "Instruments",
    "Settings",
  ];
  const [active, setActive] = useState("");
  const options = () => {
    switch (active) {
      case "Vocals":
        return <FilterList list={vocalsCount} />;
      case "Genres":
        return <FilterList list={genresCount} />;
      case "Moods":
        return <FilterList list={moodsCount} />;
      case "Themes":
        return <FilterList list={themesCount} />;
      case "Duration/Tempo":
        return (
          <div>
            <DurationTempo />
          </div>
        );
      case "Instruments":
        return <FilterList list={instrumentsCount} />;
      case "Settings":
        return <div>Settings</div>;
    }
  };

  const handleActive = (filter: string) => {
    active === filter ? setActive("") : setActive(filter);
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
