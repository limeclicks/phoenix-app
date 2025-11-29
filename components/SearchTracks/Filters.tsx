import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "antd";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { groupBy } from "lodash";
import { InfinitySpin } from "react-loader-spinner";
import ToggleFilter from "../Search/ToggleFilter";
import { RootState } from "../../store";
import FilterList from "../Search/FilterList";
import { fetchMappings } from "../../store/services/mappings";
import DurationTempo from "./DurationTempo";
import Settings from "./Settings";
import CurrentSearch from "../Search/CurrentSearch";
import AutoSuggest from "../Search/AutoSuggest";
import ToggleIcon from "../../images/redesign/toggle-icon.svg";

const Filters = () => {
  const dispatch = useDispatch();
  const { isSFX } = useSelector((state: RootState) => state.search);
  const { mappings } = useSelector((state: RootState) => state.mappings);
  const { loading } = useSelector((state: RootState) => state.tracks);

  const filters = !isSFX
    ? [
        "vocals",
        "genres",
        "moods",
        "themes",
        "duration/bpm/Tempo",
        "instruments",
        "settings",
      ]
    : ["soundEffects", "soundDesign", "duration/bpm/Tempo"];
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
      case "vocals":
        return <FilterList type={active} list={maps["vocals"]} key="vocals" />;
      case "genres":
        return <FilterList type={active} list={maps["genres"]} key="genres" />;
      case "moods":
        return <FilterList type={active} list={maps["moods"]} key="moods" />;
      case "themes":
        return <FilterList type={active} list={maps["themes"]} key="themes" />;
      case "soundEffects":
        return (
          <FilterList
            type={active}
            list={maps["soundEffects"]}
            key="soundEffects"
          />
        );
      case "soundDesign":
        return (
          <FilterList
            type={active}
            list={maps["soundDesign"]}
            key="soundDesign"
          />
        );
      case "duration/bpm/Tempo":
        return <DurationTempo list={maps["tempo"]} />;
      case "instruments":
        return (
          <FilterList
            type={active}
            list={maps["instruments"]}
            key="instruments"
          />
        );
      case "settings":
        return <Settings />;
    }
  };

  const handleActive = (filter: string) => {
    active === filter ? setActive("") : setActive(filter);
  };

  return (
    <>
      <AutoSuggest />
      <div className="filterBar brandWall music-filters-area">
        <span>
          <Image
            className="toggle-icon"
            src={ToggleIcon}
            width={35}
            alt="toggle"
          />
        </span>
        {/* {filters.map((filter) => {
          return (
            <Button
              onClick={(e) => handleActive(filter)}
              className={`filter-btn ${filter.replace(/\//g, "-")}-btn-txt ${
                active === filter ? "filter-active-btn" : ""
              }`}
              key={filter}
            >
              {filter === "duration/bpm/Tempo" ? "duration/BPM/Tempo" : filter}{" "}
              {active === filter ? <HiChevronUp /> : <HiChevronDown />}{" "}
            </Button>
          );
        })} */}

        <div className="filter-buttons-wrapper">
          {filters.map((filter) => {
            return (
              <Button
                type="text"
                onClick={() => handleActive(filter)}
                className={`filter-btn ${filter.replace(/\//g, "-")}-btn-txt ${
                  active === filter ? "filter-active-btn" : ""
                }`}
                key={filter}
              >
                {filter === "duration/bpm/Tempo"
                  ? "Duration/BPM/Tempo"
                  : filter}
                {active === filter ? <HiChevronUp /> : <HiChevronDown />}
              </Button>
            );
          })}
        </div>
        {!isSFX && (
          <span className="to-be-vocal-or-not">
            <ToggleFilter label="No Vocals" filter="instrumental" />
          </span>
        )}
        {/* {mappings.length === 0 ? (
          <div className="filter-items text-center">
            <InfinitySpin width="200" color="#C1D72E" />
          </div>
        ) : (
          options()
        )} */}

        {/* 
          IMPORTANT: Only render dropdown content when a filter is active!
          This is the key fix - wrap everything in {active && (...)}
        */}
        {active &&
          (mappings.length === 0 ? (
            <div className="filter-items text-center">
              <InfinitySpin width="200" color="#C1D72E" />
            </div>
          ) : (
            <div className="filter-items">{options()}</div>
          ))}
      </div>
      <CurrentSearch />
    </>
  );
};

export default Filters;
