import { isEmpty } from "lodash";
import { setLoadingStatus } from "../authSlice";
import baseAxios, { localStoreSave, localStoreGet } from "./baseAxios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const signUp = createAsyncThunk(
  "auth/signUp",
  async (user: any, thunkAPI) => {
    const path = !isEmpty(user?.appSumoCode)
      ? "/appsumo/register"
      : "/register";
    const response = await baseAxios.post(path, user);
    if (response.data.token) {
      localStoreSave("audioSocketToken", response.data.token);
      baseAxios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;
    }
    return response.data;
  }
);

export const registerArtist = createAsyncThunk(
  "auth/registerArtist",
  async (input: any, { dispatch, rejectWithValue }) => {
    dispatch(setLoadingStatus(true));
    const { artist, onSuccess, onError } = input;
    try {
      const response = await baseAxios.post("/register/artist", artist);
      onSuccess(artist);
      dispatch(setLoadingStatus(false));
      return response.data;
    } catch (err) {
      dispatch(setLoadingStatus(false));
      onError(err);
      return rejectWithValue(err);
    }
  }
);

export const signIn = createAsyncThunk(
  "auth/signIn",
  async (auth: any, thunkAPI) => {
    const response = await baseAxios.post("/login", auth);

    if (response.data.token) {
      localStoreSave("audioSocketToken", response.data.token);
      baseAxios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;
    }

    if (response.data?.user.role === "collaborator") {
      auth.onSuccess("/collaborator/artists");
    }

    if (response.data?.user.role === "artist") {
      auth.onSuccess("/artists");
    }

    return response.data;
  }
);

export const fetchProfile = createAsyncThunk(
  "user/profile",
  async (auth, thunkAPI) => {
    let response = { data: null };
    try {
      response = await baseAxios.get("/users/profile");
      console.log("profile fetch response:::::::::", response);
    } catch (error) {}
    return response.data;
  }
);

export const updateProfile = createAsyncThunk(
  "user/updateProfile",
  async (user: any, thunkAPI) => {
    const response = await baseAxios.patch("/users/profile", user);
    return response.data;
  }
);

export const updateArtistProfile = createAsyncThunk(
  "artist/updateProfile",
  async (input: any, thunkAPI) => {
    const response = await baseAxios.patch("/users/artist/profile", input.user);
    if (input.onSuccess) {
      input.onSuccess();
    }
    return response.data;
  }
);

export const fetchFavorites = createAsyncThunk(
  "user/favorites",
  async (auth, thunkAPI) => {
    const response = await baseAxios.get("/v1/tracks/user/favorites");
    return response.data;
  }
);

export const forget = createAsyncThunk(
  "user/forget",
  async (user: any, thunkAPI) => {
    const response = await baseAxios.get(
      `/email/forgot-password/${user.email}`
    );
    return response.data;
  }
);

export const reset = createAsyncThunk(
  "user/reset",
  async (body: any, thunkAPI) => {
    console.log("password reset body::::", body);
    const response = await baseAxios.post("/reset_password", body);
    console.log("response:::::", response);
    if (body?.type === "artist" || body?.type === "collaborator") {
      localStoreSave("audioSocketToken", response.data.token);
      baseAxios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;
    }
    return { ...response.data, type: body?.type };
  }
);

export const updatePassword = createAsyncThunk(
  "user/updatePassword",
  async (user: any, thunkAPI) => {
    const response = await baseAxios.patch("/password", user);
    return response.data;
  }
);

export const validateEmail = async (
  email: string,
  checkArtist: boolean = false
): Promise<boolean> => {
  try {
    await baseAxios.post("/check_email", {
      email,
      artistRequest: checkArtist,
    });

    return true;
  } catch (error) {
    return false;
  }
};

export const validateEmailUniqueness = (checkArtist: boolean = false) => {
  return async (_rule: any, email: string): Promise<void> => {
    const valid = await validateEmail(email, checkArtist);

    if (!valid) {
      return Promise.reject("This email is already associated to an account");
    }

    return Promise.resolve();
  };
};
