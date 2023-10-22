import baseAxios from "./baseAxios";
import { createAsyncThunk } from "@reduxjs/toolkit";

import { groupBy, cloneDeep, compact, uniq, find } from "lodash";
import { ISearch } from "../searchSlice";

export const fetchTracks = createAsyncThunk(
  'tracks/fetchTracks',
  async (search: ISearch, thunkAPI) => {
    let query = "";
    let reconstructQuery = {};

    if (search.query.length > 0) {
      let queryObj = cloneDeep(search.query);
      let parentMissingOnjs = compact(
        queryObj.map((queryParentItem) => {
          if (queryParentItem.parent) {
            return {
              key: queryParentItem.parent,
              value: queryParentItem.parent,
              type: queryParentItem.parentType,
            };
          }
        })
      );
      // @ts-ignore
      queryObj = queryObj.concat(parentMissingOnjs);
      const maps = groupBy(queryObj, (map) => map.type);
      for (const filterKey of Object.keys(maps)) {
        // @ts-ignore
        reconstructQuery[filterKey] = uniq(
          maps[filterKey].map((filterValue) => {
            return filterValue.value;
          })
        );
      }
    }
    reconstructQuery['collections'] = evaluateVanityUrl();
    query = `&query=${JSON.stringify(reconstructQuery)}`;

    // Adding isSFX to the query string
    let isSFX = window.location.pathname === "/sfx" ? "true" : "false";
    query = query + `&isSFX=${isSFX}`;

    let response = await baseAxios.get(
      `/v1/tracks/?page=${search.page}&limit=${
        search.limit
      }&sort=${JSON.stringify(search.sort)}${query}`
    );
    if (response.data.order.length > 0) {
      const reOrderTracks = response.data.order.map((id) => {
        return find(response.data.tracks, (track) => {
          return track.id === parseInt(id);
        });
      });
      response.data.tracks = compact(reOrderTracks);
    }

    return response.data;
  }
);

const evaluateVanityUrl = () => {
  if (window.location.hostname.includes('watermelon')) {
    return ['watermelon'];
  }
  if (window.location.hostname.includes('monster')) {
    return ['audiosocket','monster'];
  }
  return ['audiosocket'];
}


export const fetchTrack = createAsyncThunk(
  'tracks/fetchTrack',
  async (id: any, thunkAPI) => {
    const response = await baseAxios.get(`/v1/tracks/${id}`)
    return response.data
  }
)