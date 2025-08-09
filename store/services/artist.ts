import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios, { localStoreSave } from "./baseAxios";
import { uploader } from "./uploader";
import { updateArtistProfile } from "./auth";
import { fireResetForm } from "../artistSlice";

export const updateAgreementStatus = createAsyncThunk(
  'artist/updateAgreementStatus',
  async (artist: { status: string, onSuccess: () => {} }, thunkAPI) => {
    const { onSuccess } = artist;
    const response = await baseAxios.patch('/users/artist/agreement', {
      status: artist.status
    });
    if (response) {
      onSuccess()
    }
    return response.data;
  }
)

export const addCollaborator = createAsyncThunk(
  'auth/addCollaborator',
  async (input: any, thunkAPI) => {
    try {
      const response = await baseAxios.post('/register/collaborator', input?.body);
      thunkAPI.dispatch(fireResetForm());
      if (input.updateStep) {
        thunkAPI.dispatch(updateArtistProfile({
          user: { artistStep: 3 }
        }))
      }
      thunkAPI.dispatch(getPublishers());
      thunkAPI.dispatch(getCollaborators());
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
)

export const getCollaborators = createAsyncThunk(
  'artist/getCollaborators',
  async (user, thunkAPI) => {
    const response = await baseAxios.get('/users/collaborators');

    return response.data;
  }
)

export const addPublisher = createAsyncThunk(
  'auth/addPublisher',
  async (input: any, thunkAPI) => {
    try {
      const response = await baseAxios.post('/users/add/publisher', input?.body);
      thunkAPI.dispatch(fireResetForm());
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
)

export const getPublishers = createAsyncThunk(
  'artist/getPublishers',
  async (user, thunkAPI) => {
    const response = await baseAxios.get('/users/publishers');
    return response.data;
  }
)

export const updateCollaborator = createAsyncThunk(
  'user/updateCollaborator',
  async (input: any, thunkAPI) => {
    const response = await baseAxios.patch(`/users/${input.id}`, input.body)
    thunkAPI.dispatch(fireResetForm());
    thunkAPI.dispatch(getPublishers());
    thunkAPI.dispatch(getCollaborators());
    return response.data
  }
)

export const deleteCollaborator = createAsyncThunk(
  'user/deleteCollaborator',
  async (id: any, thunkAPI) => {
    const response = await baseAxios.delete(`/users/${id}`)
    thunkAPI.dispatch(getPublishers());
    thunkAPI.dispatch(getCollaborators());
    return response.data
  }
)

export const uploadBannerImage = createAsyncThunk(
  'artist/uploadBannerImage',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('bannerImage', file, 'artist')
    return upload
  }
)

export const uploadProfileImage = createAsyncThunk(
  'artist/uploadProfileImage',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('profileImage', file, 'artist')
    return upload
  }
)

export const uploadAdditionalImages = createAsyncThunk(
  'artist/uploadAdditionalImages',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('additionalImages', file, 'artist')
    return upload
  }
)

export const sendfollowUpEmail = createAsyncThunk(
  'artist/sendFollowUpEmail',
  async (email: string, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.get(`/email/forgot-password/${email}`)
    return response.data
  }
)

export const uploadArtworkImage = createAsyncThunk(
  'artist/uploadArtworkImage',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('albums', file, 'artist')
    return upload
  }
)

export const uploadTrackAsync = createAsyncThunk(
  'artist/uploadTrack',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('tracks', file, 'artist', true)
    return upload
  }
)

export const saveTrackAsync = createAsyncThunk(
  'artist/saveTrack',
  async (body: any, thunkAPI) => {
    const data = {
      title: body.title,
      wavFile: body.wavFile,
      albumId: body.albumId,
      collaborators: body.collaborators,
      publishers: body.publishers,
      lyrics: body.lyrics,
      explicit: body.ExplicitTrack,
      publicDomain: body.PublicDomain,
      draft: body.draft,
    }
    // @ts-ignore
    const response = await baseAxios.post(`/users/tracks`, data);
    if (body.onSuccess) {
      body.onSuccess(response.data);
    }
    const payload = {
      ...response.data
    }
    if (response.data?.wavFile) {
      payload.track = response.data.wavFile;
    }
    return payload;
  }
)

export const updateTrackAsync = createAsyncThunk(
  'artist/updateTrack',
  async (body: any, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.patch(`/users/tracks/${body.id}`, body);
    thunkAPI.dispatch(fireResetForm());
    return response.data;
  }
)

export const deleteTrackAsync = createAsyncThunk(
  'artist/DeleteTrack',
  async (trackId: string, thunkAPI) => {
    return trackId;
  }
)

export const addMusicAlbum = createAsyncThunk(
  'artist/AddMusicAlbum',
  async (body: any, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.post(`/users/album`, body);
    thunkAPI.dispatch(fireResetForm());
    thunkAPI.dispatch(getAllAlbum());
    return response.data;
  }
)

export const updateMusicAlbum = createAsyncThunk(
  'artist/UpdateMusicAlbum',
  async (body: any, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.patch(`/users/album/${body._id}`, body);
    thunkAPI.dispatch(fireResetForm());
    thunkAPI.dispatch(getAllAlbum());
    return response.data;
  }
)

export const getAllAlbum = createAsyncThunk(
  'artist/GetMusicAlbum',
  async (_, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.get(`/users/albums/`);
    return response.data;
  }
)

export const deleteAlbum = createAsyncThunk(
  'artist/DeleteMusicAlbum',
  async (albumId: string, thunkAPI) => {
    // @ts-ignore
    const response = await baseAxios.delete(`/users/album/${albumId}`);
    thunkAPI.dispatch(getAllAlbum());
    return response.data;
  }
)

export const getArtistsList = createAsyncThunk(
  'artist/getArtistsList',
  async (_, thunkAPI) => {
    const response = await baseAxios.get(`/users/list_artists`)
    return response.data
  }
)
export const becomeArtist = createAsyncThunk(
  'artist/becomeArtist',
  async (input: any, thunkAPI) => {
    const response = await baseAxios.get(`/users/become_artist/${input.artistId}`);
    if (response.data.token) {
      localStoreSave('audioSocketToken', response.data.token)
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    if (input.onSuccess) {
      input.onSuccess();
    }
    return response.data
  }
);

export const updateArtistInvite = createAsyncThunk(
  'artist/updateArtistInvite',
  async (input: any, thunkAPI) => {
    const response = await baseAxios.patch(`/users/invite/${input._id}`, input);
    if (input.onSuccess) {
      input.onSuccess(input.agreementStatus);
    }
    return response.data;
  }
)

export const switchArtist = createAsyncThunk(
  'artist/switchArtist',
  async (input: any, thunkAPI) => {
    const response = await baseAxios.get(`/users/switch_collaborator_back`);
    if (response.data.token) {
      localStoreSave('audioSocketToken', response.data.token)
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }

    if (response.data?.user.role === 'collaborator') {
      input.onSuccess('/collaborator/artists');
    }
    return response;
  }
)

export const getTaxProForm = createAsyncThunk(
  'artist/getTaxProForm',
  async (type, thunkAPI) => {
    const response = await baseAxios.get(`/users/tax/pro/form/${type}`)
    return response.data
  }
)

export const fetchTipaltiIframeUrl = createAsyncThunk(
  'artist/fetchTipaltiIframeUrl',
  async (_, thunkAPI) => {
    try {
      const response = await baseAxios.get('/tipalti/fetch/iframe-url');
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const fetchSignedAgreement = async () => {
  const response = await baseAxios.get('/users/artist/agreement/path');
  return response.data;
}

export const sendArtistInvite = async (invitationId: string) => {
  const response = await baseAxios.get(
    `/users/collaborator/send/agreement?invitationId=${encodeURIComponent(invitationId)}`
  );
  return response.data;
};