import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { addCollaborator, sendfollowUpEmail, updateCollaborator, uploadAdditionalImages, uploadBannerImage, uploadProfileImage } from "./services/artist";
import { updateArtistProfile } from "./services/auth";

export enum ProfileTabs {
  Profile = '1',
  Social = '2',
  Contact = '3',
  Payment = '4',
}
interface IArtist {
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
  resetFormTrigger: 1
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
    fireResetForm: (state) => {
      state.resetFormTrigger += 1;
      state.updateId = '';
      state.publisherUpdateId = ''
    }
  },
  extraReducers(builder) {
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
  },
});

export const { setActiveTab, setShowCollaboratorModal, setShowPublisherModal, setUpdateId, setPublisherUpdateId, setShowAddMusicModal, fireResetForm } = artistSlice.actions;

export default artistSlice.reducer;
