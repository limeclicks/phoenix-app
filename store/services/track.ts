import baseAxios from "./baseAxios";
import { createAsyncThunk } from "@reduxjs/toolkit";

import { groupBy, cloneDeep, compact, uniq, find } from "lodash";
import { ISearch } from "../searchSlice";
import { SaveTrackPayload, updateTrackPayload } from "../tracksSlice";
import { uploader } from "./uploader";

interface TrackQuery {
  similar?: string[];
  collections?: string[];
  [key: string]: any;
}

export const fetchTracks = createAsyncThunk(
  "tracks/fetchTracks",
  async (search: ISearch, thunkAPI) => {
    let query = "";
    let reconstructQuery: TrackQuery = {};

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
    reconstructQuery["collections"] = evaluateVanityUrl();
    query = `&query=${JSON.stringify(reconstructQuery)}`;

    // Adding isSFX to the query string
    let isSFX = window.location.pathname === "/sfx" ? "true" : "false";
    query = query + `&isSFX=${isSFX}`;

    // detect if we have a "similar" search
    const hasSimilar =
      Array.isArray(reconstructQuery.similar) &&
      reconstructQuery.similar.length > 0;

    // choose limit: 250 for similar, otherwise your normal search.limit
    const limit = hasSimilar ? 250 : search.limit;

    let response = await baseAxios.get(
      `/v1/tracks/?page=${search.page}&limit=${limit}&sort=${JSON.stringify(search.sort)}${query}`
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

export const evaluateVanityUrl = () => {
  if (
    window.location.hostname.includes("watermelon") ||
    window.location.hostname.includes("intunes") ||
    window.location.hostname.includes("stingray")
  ) {
    return ["watermelon"];
  }
  if (window.location.hostname.includes("monster")) {
    return ["audiosocket", "monster"];
  }
  if (window.location.hostname.includes("dln")) {
    return ["dln"];
  }
  if (window.location.hostname.includes("background") || window.location.hostname.includes("bgm")) {
    return ["background"];
  }
  if (window.location.hostname.includes("asxmusic")) {
    return ["unitedmasters"];
  }
  if (window.location.hostname.includes("songtradr")) {
    return ["songtradr"];
  }
  if (window.location.hostname.includes("synchits")) {
    return ["synchits"];
  }
  return ["audiosocket"];
};

export const fetchTrack = createAsyncThunk(
  "tracks/fetchTrack",
  async (id: any, thunkAPI) => {
    const response = await baseAxios.get(`/v1/tracks/${id}`);
    return response.data;
  }
);

export const uploadTrackAsync = createAsyncThunk(
  "artist/uploadTrack",
  async (file: any, thunkAPI) => {
    const upload = await uploader("albumArtwork", file, "artist");
    return upload;
  }
);

export const getTracksSignedUrl = async (filename: string) => {
  return baseAxios.post(`/users/tracks/signed_url`, { filename: filename });
};

export interface LabelTrackItem {
  title: string;
  wavFile: string;
}

export const bulkCreateLabelTracks = async (tracks: LabelTrackItem[]) => {
  return baseAxios.post(`/users/label/bulk/tracks/upload`, { tracks }, {
    responseType: 'blob',
  });
};

export const submitLabelMetadataFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  return baseAxios.post(`/users/label/bulk/tracks/update`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    responseType: 'blob', // To handle both JSON and CSV responses
  });
};

export const saveTrackAsync = createAsyncThunk(
  "tracks/saveTrackAsync",
  async (track: SaveTrackPayload, thunkAPI) => {
    const response = await baseAxios.post(`/users/tracks/`, track);
    return response.data;
  }
);

export const updateTrackAsync = createAsyncThunk(
  "tracks/updateTrackAsync",
  async (track: updateTrackPayload, thunkAPI) => {
    const response = await baseAxios.put(
      `/users/tracks/${track.id}`,
      track.payload
    );
    return response.data;
  }
);

export const removeTrackAsync = createAsyncThunk(
  "tracks/removeTrackAsync",
  async (id: number, thunkAPI) => {
    const response = await baseAxios.delete(`/users/tracks/${id}`);
    return response.data;
  }
);

export const fetchAlbumTrack = createAsyncThunk(
  "tracks/fetchAlbumTrack",
  async (id: any, thunkAPI) => {
    const response = await baseAxios.get(`/users/albums/tracks/${id}`);
    return response.data;
  }
);
