import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Image from 'next/image';
import { capitalize, cloneDeep, findIndex, isEmpty } from "lodash";
import CloseIcon from "../../images/redesign/close-icon.svg";
import { RootState } from "../../store";
import { IMapping, ISearch } from "../../store/searchSlice";
import { updateQuery } from "../../store/searchSlice";
import { fetchTracks } from "../../store/services/track";

const CurrentSearch = () => {
  let search = cloneDeep(useSelector((state: RootState) => state.search));
  const { query } = useSelector((state: RootState) => state.search);
  const dispatch = useDispatch();

  useEffect(() => {}, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  const removeFilter = (searchItem: IMapping) => {
    const index = findIndex(search.query, (filterItem) => {
      return (
        filterItem.type === searchItem.type &&
        filterItem.value === searchItem.value
      );
    });
    if (index >= 0) {
      search.query.splice(index, 1);
    }

    if (isEmpty(search.query)) {
      search.sort = {
        featured: -1,
        createdAt: -1
      };
    }

    dispatch(updateQuery(search));
    // @ts-ignore
    dispatch(fetchTracks(search));
  };

  const clearAll = () => {
    search.query = [];
    search.sort = {
      featured: -1,
      createdAt: -1
    };
    // @ts-ignore
    dispatch(updateQuery(search));
    // @ts-ignore
    dispatch(fetchTracks(search));
  };

  return (
    <>
      {search.query.length > 0 && (
        <div className="brandWall radius-top" style={{ position: "relative" }}>
          {search.query.map((filterItem: IMapping) => {
            return (
              <>
                <h6 className="heading-badge-pill">
                  <span
                    className="badge badge-pill badge-primary"
                    onClick={(e) => removeFilter(filterItem)}
                    key={`current-filter-${filterItem.value}`}
                  >
                    {filterItem.parent
                      ? `${capitalize(filterItem.parent)} : ${filterItem.key}`
                      : filterItem.key}
                    <span className="pill-badge-close">
                      <Image
                        src={CloseIcon}
                        width={20}
                        alt="close"
                      />
                    </span>
                  </span>
                </h6>
              </>
            );
          })}
          <div className="clear-all-filters">
            <h5 className="heading-badge-pill" onClick={(e) => clearAll()}>
              <span className="badge badge-pill clear-all-pill">Clear All</span>
            </h5>
          </div>
        </div>
      )}
    </>
  );
};

export default CurrentSearch;
