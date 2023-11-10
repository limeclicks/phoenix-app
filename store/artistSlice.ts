import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { uploadAdditionalImages, uploadBannerImage, uploadProfileImage } from "./services/artist";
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
  activeTab: ProfileTabs
}

const initialState: IArtist = { 
  banner: '',
  avatar: '',
  activeTab: ProfileTabs.Profile,
  additionalImages: []
}
const artistSlice = createSlice({
  name: 'artistSlice',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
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
  },
});

export const { setActiveTab } = artistSlice.actions;

export default artistSlice.reducer;
