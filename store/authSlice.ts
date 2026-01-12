import { createSlice, current } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  signIn,
  signUp,
  forget,
  reset,
  fetchProfile,
  updateProfile,
  fetchFavorites,
  updatePassword,
  registerArtist,
  updateArtistProfile,
} from "./services/auth";
import { ITrack } from "./tracksSlice";
import {
  addCollaborator,
  getAllAlbum,
  getCollaborators,
  getPublishers,
  updateAgreementStatus,
  updateCollaborator,
  getArtistsList,
  becomeArtist,
  updateArtistInvite,
  switchArtist,
  addPublisher,
} from "./services/artist";

interface IStore {
  _id: string;
  name: string;
  vanityUrl: string;
  active: boolean;
  primary?: boolean;
}

interface IArtist extends IUser {
  tracks: Array<string>;
  artistname: string;
  genre: Array<string>;
  isExclusiveArtist: boolean;
  otherLicensing: boolean;
  soundsLike: string;
}

export interface IMusicAlbum {
  _id: string;
  name: string;
  releaseDate: string;
  cover: string;
  profileId: string;
}

export interface ICollaborator extends IUser {
  invite?: {
    canModify: boolean;
  };
}

interface IUser {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: string;
  organization: string;
  country: string;
  city: string;
  address: string;
  postal: string;
  youtubeUrl: string;
  favoritesMusic: Array<number>;
  followArtists: Array<string>;
  active: boolean;
  canDownload: boolean;
  canLicense: boolean;
  canSFX: boolean;
  store: IStore;
  license: string;
  stripePriceId: string;
  stripeSubscriptionStatus: string;
  stripeValidity: string;
  youtubeWhiteListing: boolean;
  marketingEmail: boolean;
  youtubeClearedContent: boolean;
  planId: string;
  cancelSubDate?: string;
  artistStep?: number;
  agreementStatus?: string;
  avatar?: string;
  banner?: string;
  additionalImages?: Array<string>;
  cpi?: string;
  pro?: string;
  agreement?: string;
  bio?: string;
  keyFacts?: string;
  soundsLike?: string;
  genre?: Array<string>;
  tiktokLink?: string;
  facebookLink?: string;
  instagramLink?: string;
  webLink?: string;
  twitterLink?: string;
  status?: string;
  state?: string;
  paymentDetails: {
    isUSCitizen?: string;
    payee?: string;
    paypalEmail?: string;
    bankName?: string;
    routing?: string;
    accountNumber?: string;
    paymentMethod?: string;
    bankAddress?: string;
    iban?: string;
    swift?: string;
    wisetag?: string;
  };
  collaborators?: [];
  publishers: [];
  musicAlbums: IMusicAlbum[];
  artistName?: string;
  loginAsCollaborator?: boolean;
  isExclusiveArtist?: boolean;
  writerPRO?: string;
  publisherPRO?: string;
  downloadPlaylist?: boolean;
  agreementType?: string;
  customArtistID?: string;
  writerIPI?: string;
  publisherIPI?: string;
  appSumoSubStatus?: boolean;
  appSumoSubTier?: number;
  vendorId?: string;
  profileCount?: number;
  planType?: string;
  isLabel?: boolean;
}

interface IAuth {
  token: string;
  status: string;
  loading: boolean;
  error: string;
  favorites: Array<ITrack>;
  user?: IUser;
  artist?: IArtist;
  faliure: boolean;
  redirect: boolean;
  subsCancelPopup: boolean;
  currentStep: number;
  profileRedirect: number;
  collaborator?: ICollaborator;
  artistList?: Array<any>;
  selfWriteModal: boolean;
  selfPublisherModal: boolean;
}

const initialState = {
  token: "",
  status: "",
  error: "",
  loading: false,
  favorites: [],
  faliure: false,
  redirect: false,
  subsCancelPopup: false,
  currentStep: 0,
  profileRedirect: 0,
  selfWriteModal: false,
  selfPublisherModal: false,
} as IAuth;

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<string>) {
      state.status = action.payload;
      state.error = "";
    },
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setRedirect(state, action: PayloadAction<boolean>) {
      state.redirect = action.payload;
    },
    setSubsCancelPopupStatus(state, action: PayloadAction<boolean>) {
      state.subsCancelPopup = action.payload;
    },
    setCurrentStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
    logout(state, action: PayloadAction<boolean>) {
      delete state.user;
      delete state.collaborator;
      delete state.artistList;
      state.token = "";
      state.faliure = true;
    },
    updateArtist(state, action) {
      state.user = action.payload;
    },
    updateArtistStep(state, action) {
      state.user!.artistStep = action.payload;
    },
    updateSelfWriteModal(state, action) {
      state.selfWriteModal = action.payload;
    },
    updateSelfPublisherModal(state, action) {
      state.selfPublisherModal = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(signUp.fulfilled, (state, action: PayloadAction<any>) => {
      if (action.payload.message) {
        state.error = action.payload.message;
      } else {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = "";
        state.status = "";
      }
      state.loading = false;
    });

    builder.addCase(signUp.rejected, (state, action: PayloadAction<any>) => {
      state.error = "Email already taken!";
      state.loading = false;
    });

    builder.addCase(
      registerArtist.fulfilled,
      (state, action: PayloadAction<any>) => {
        if (action.payload.message) {
          state.error = action.payload.message;
        }
        state.loading = false;
      }
    );

    builder.addCase(signIn.fulfilled, (state, action: PayloadAction<any>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = "";
      state.status = "";
      state.loading = false;
    });

    builder.addCase(signIn.rejected, (state, action: PayloadAction<any>) => {
      state.error = "Invalid Email/Password.";
      state.loading = false;
    });

    builder.addCase(forget.fulfilled, (state, action: PayloadAction<any>) => {
      state.error = "";
      state.status = "";
      state.loading = false;
    });

    builder.addCase(forget.rejected, (state, action: PayloadAction<any>) => {
      state.error = "Not able to find email.";
      state.loading = false;
    });

    builder.addCase(reset.fulfilled, (state, action: PayloadAction<any>) => {
      const { type } = action.payload;
      if (type === "artist") {
        state.token = action.payload.token;
        state.user = action.payload.user;
      }
      state.error = "";
      state.redirect = true;
      state.loading = false;
    });

    builder.addCase(reset.rejected, (state, action: PayloadAction<any>) => {
      state.error = "Invalid password reset token.";
      state.loading = false;
    });

    builder.addCase(
      fetchProfile.fulfilled,
      (state, action: PayloadAction<any>) => {
        if (action.payload) {
          if (action.payload?.user) {
            state.user = action.payload.user;
            state.faliure = false;
            if (action.payload?.collaborator) {
              state.collaborator = action.payload.collaborator;
            }
          } else {
            state.user = action.payload;
          }
        } else {
          state.faliure = true;
        }
        state.loading = false;
      }
    );

    builder.addCase(
      updateProfile.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.user = action.payload;
        }
      }
    );
    builder.addCase(
      updateArtistProfile.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.user = action.payload;
        }
      }
    );

    builder.addCase(
      fetchFavorites.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.favorites = action.payload;
        state.loading = false;
      }
    );

    builder.addCase(
      updatePassword.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );

    builder.addCase(
      updatePassword.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      updateAgreementStatus.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user!.artistStep = Number(state?.user?.artistStep) + 1;
      }
    );
    builder.addCase(
      updateAgreementStatus.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      updateAgreementStatus.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      updateCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      addCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        // if (action.payload) {
        //   return updateCollaboratorState(state, action.payload);
        // }
      }
    );
    builder.addCase(
      getCollaborators.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.user!.collaborators = action.payload;
        }
      }
    );
    builder.addCase(
      getPublishers.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.user!.publishers = action.payload;
        }
      }
    );
    builder.addCase(
      getAllAlbum.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload && state.user) {
          state.user!.musicAlbums = action.payload;
        }
      }
    );
    builder.addCase(
      becomeArtist.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.token = action.payload.token;
          state.user = action.payload.user;
          state.collaborator = action.payload.collaborator;
          state.error = "";
          state.status = "";
          state.loading = false;
        }
      }
    );
    builder.addCase(
      getArtistsList.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          state.artistList = action.payload.artist;
        }
      }
    );
    builder.addCase(
      updateArtistInvite.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          const artistList = state.artistList;
          const updatedList = artistList?.map((list) => {
            if (list.invite._id === action.payload._id) {
              list.invite = action.payload;
            }
            return list;
          });

          state.artistList = updatedList;
        }
      }
    );
    builder.addCase(
      updateArtistInvite.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      updateArtistInvite.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      addPublisher.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.user = action.payload;
      }
    );
    builder.addCase(
      switchArtist.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      switchArtist.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      switchArtist.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = "";
        state.status = "";
        state.loading = false;
      }
    );
  },
});

const updateCollaboratorState = (state, payload) => {
  if (payload.role === "publisher") {
    let publishers = state.user.publishers ? state.user.publishers : [];
    const publisher = {
      _id: payload._id,
      firstName: payload.firstName,
      lastName: payload.lastName,
    };

    publishers.unshift(publisher);

    state.user = {
      ...state.user,
      publishers: publishers,
    };
  } else if (payload.role === "collaborator") {
    let collaborators = state.user.collaborators
      ? state.user.collaborators
      : [];

    const collaborator = {
      _id: payload._id,
      firstName: payload.firstName,
      lastName: payload.lastName,
      canModify: payload.canModify,
      pro: payload.pro,
      cpi: payload.cpi,
    };
    const invite = {
      status: "pending",
    };

    collaborators.unshift({
      collaborator,
      invite,
    });

    state.user = {
      ...state.user,
      collaborators: collaborators,
    };
  }
};

export const {
  setStatus,
  setLoadingStatus,
  logout,
  setRedirect,
  setSubsCancelPopupStatus,
  setCurrentStep,
  updateArtistStep,
  updateSelfWriteModal,
  updateSelfPublisherModal,
  updateArtist,
} = authSlice.actions;
export default authSlice.reducer;
