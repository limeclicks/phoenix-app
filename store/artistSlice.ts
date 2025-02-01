import { PayloadAction, createSlice, isAnyOf } from "@reduxjs/toolkit";
import { addCollaborator, addMusicAlbum, sendfollowUpEmail, updateCollaborator,
   updateMusicAlbum, uploadAdditionalImages, uploadArtworkImage, uploadBannerImage, 
   uploadProfileImage, uploadTrackAsync, saveTrackAsync, deleteTrackAsync, getTaxProForm, fetchTipaltiIframeUrl } from "./services/artist";
import { updateArtistProfile } from "./services/auth";

export enum ProfileTabs {
  Profile = '1',
  Social = '2',
  Contact = '3',
  Payment = '4',
  Tax = '5',
  Security = '6'
}
interface IArtist {
  cover: string;
  banner: string;
  avatar: string;
  additionalImages: Array<string>,
  activeTab: ProfileTabs,
  showCollaboratorModal: boolean;
  showPublisherModal: boolean;
  loading: boolean;
  updateId: string,
  publisherUpdateId: string;
  showAddMusicModal: boolean;
  sendingFollowUp: boolean;
  resetFormTrigger: number;
  showAddTrackModal: boolean;
  showEditTrackModal: boolean;
  showBulkTrackModal: boolean;
  track: string;
  trackUploading: boolean;
  // TODO: Define the type for trackList
  trackList: Array<{
    id: string;
  }>;
  tipaltiIframeUrl: string;
}

const initialState: IArtist = {
  banner: '',
  avatar: '',
  activeTab: ProfileTabs.Profile,
  additionalImages: [],
  showCollaboratorModal: false,
  showPublisherModal: false,
  loading: false,
  updateId: '',
  publisherUpdateId: '',
  showAddMusicModal: false,
  sendingFollowUp: false,
  resetFormTrigger: 1,
  cover: '',
  showAddTrackModal: false,
  showEditTrackModal: false,
  showBulkTrackModal: false,
  track: '',
  trackUploading: false,
  trackList: [],
  tipaltiIframeUrl: '',
}
const artistSlice = createSlice({
  name: 'artistSlice',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setShowCollaboratorModal: (state, action) => {
      state.showCollaboratorModal = action.payload;
    },
    setShowPublisherModal: (state, action) => {
      state.showPublisherModal = action.payload;
    },
    setUpdateId: (state, action) => {
      state.updateId = action.payload;
    },
    setPublisherUpdateId: (state, action) => {
      state.publisherUpdateId = action.payload;
    },
    setShowAddMusicModal: (state, action) => {
      state.showAddMusicModal = action.payload;
    },
    setShowAddTrackModal: (state, action) => {
      state.showAddTrackModal = action.payload;
    },
    setShowEditTrackModal: (state, action) => {
      state.showEditTrackModal = action.payload;
    },
    setShowBulkTrackModal: (state, action) => {
      state.showBulkTrackModal = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    fireResetForm: (state) => {
      state.resetFormTrigger += 1;
      state.updateId = '';
      state.publisherUpdateId = ''
    }
  },
  extraReducers(builder) {
    builder.addCase(
      uploadArtworkImage.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.cover = action.payload;
      }
    );
    builder.addCase(
      uploadBannerImage.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.banner = action.payload;
      }
    );
    builder.addCase(
      uploadProfileImage.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.avatar = action.payload;
      }
    );
    builder.addCase(
      uploadAdditionalImages.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.additionalImages.push(action.payload);
      }
    );
    builder.addCase(
      updateArtistProfile.fulfilled,
      (state) => {
        if (state.activeTab === ProfileTabs.Profile) {
          state.activeTab = ProfileTabs.Social
        } else if(state.activeTab === ProfileTabs.Social) {
          state.activeTab = ProfileTabs.Contact
        } else if(state.activeTab === ProfileTabs.Contact) {
          state.activeTab = ProfileTabs.Payment
        }
      }
    );
    builder.addCase(
      updateCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.showCollaboratorModal = false;
        state.showPublisherModal = false;
      }
    );
    builder.addCase(
      updateCollaborator.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      updateCollaborator.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      addCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.showCollaboratorModal = false;
        state.showPublisherModal = false;
        state.updateId = '';
        state.publisherUpdateId = '';
      }
    );
    builder.addCase(
      addCollaborator.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getTaxProForm.pending,
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getTaxProForm.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      addCollaborator.rejected,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addCase(
      sendfollowUpEmail.pending,
      (state, action: PayloadAction<any>) => {
        state.sendingFollowUp = true;
      }
    );
    builder.addCase(
      sendfollowUpEmail.rejected,
      (state, action: PayloadAction<any>) => {
        state.sendingFollowUp = false;
      }
    );
    builder.addCase(
      sendfollowUpEmail.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.sendingFollowUp = false;
      }
    );
    builder.addCase(
      uploadTrackAsync.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.track = action.payload;
        state.trackUploading = false;
      }
    );
    builder.addCase( 
      deleteTrackAsync.fulfilled,
      (state, action: PayloadAction<any>) => {
        const afterDelete = state.trackList?.filter((track: any) => track?._id != action.payload)
        state.trackList = afterDelete;
        state.showAddTrackModal = false;
      }
    );
    builder.addCase(fetchTipaltiIframeUrl.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchTipaltiIframeUrl.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.tipaltiIframeUrl = action.payload.iframeUrl || action.payload;
    });
    builder.addCase(fetchTipaltiIframeUrl.rejected, (state) => {
      state.loading = false;
    });
    builder.addMatcher(
      isAnyOf(
        addMusicAlbum.fulfilled, 
        updateMusicAlbum.fulfilled
        ), 
        (state, action) => {
      state.loading = false;
      state.showAddMusicModal = false;
      state.updateId = '';
    })
    builder.addMatcher(
      isAnyOf(addMusicAlbum.pending, updateMusicAlbum.pending),
      (state, action: PayloadAction<any>) => {
        state.loading = true;
      }
    );
    builder.addMatcher(
      isAnyOf(
        addMusicAlbum.rejected,
        updateMusicAlbum.rejected,
      ),
      (state, action: PayloadAction<any>) => {
        state.loading = false;
      }
    );
    builder.addMatcher(
      isAnyOf(
        uploadTrackAsync.pending,
        uploadTrackAsync.rejected,
      ),
      (state, action: PayloadAction<any>) => {
        state.trackUploading = false;
      }
    );
  },
});

export const { setShowAddTrackModal, setShowEditTrackModal, setShowBulkTrackModal, setActiveTab, setShowCollaboratorModal, setShowPublisherModal, setUpdateId, setPublisherUpdateId, setShowAddMusicModal, fireResetForm, setLoading } = artistSlice.actions;

export default artistSlice.reducer;
