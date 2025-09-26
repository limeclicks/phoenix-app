import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { forget, reset, updateArtistProfile, updatePassword } from "./services/auth";
import { create, update, remove, addTracksToPlaylist } from "./services/playlist";
import { createDownload, removeDownload } from "./services/download";
import { createLicense } from "./services/license";
import { createCustomQuote } from "./services/contact";
import { addCollaborator, saveTrackAsync, sendfollowUpEmail, updateCollaborator } from "./services/artist";

interface INotification {
  message: string;
  description: string;
  type: string;
  duration?: number;
  placement?: string;
  done?: boolean;
}

const initialState = {
  message: "",
  description: "",
  type: "",
  duration: 3,
  placement: "topLeft",
} as INotification;

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    displayNotification(state, action: PayloadAction<INotification>) {
      state = action.payload;
    },
    emptyNotification(state) {
      state.message = "";
      state.description = "";
      state.type = "";
    },
    setNotification(state, action: PayloadAction<INotification>) {
      state.message = action.payload.message;
      state.description = action.payload.description;
      state.type = action.payload.type;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(create.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = "Successfully created!";
      state.description = `Playlist saved!`;
      state.type = "success";
    });
    builder.addCase(update.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = "Successfully updated!";
      state.description = `Playlist saved!`;
      state.type = "success";
    });
    builder.addCase(remove.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = "Successfully removed!";
      state.description = `Playlist removed!`;
      state.type = "warning";
    });
    builder.addCase(addTracksToPlaylist.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = "Successfully added tracks!";
      state.description = `Tracks have been added to the playlist.`;
      state.type = "success";
    });
    builder.addCase(
      createDownload.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "Downloading Started!";
        state.description = `Successfully added to download list.`;
        state.type = "success";
      }
    );
    builder.addCase(
      removeDownload.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "Successfully removed!";
        state.description = `Download removed!`;
        state.type = "warning";
      }
    );
    builder.addCase(forget.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = "Email sent!";
      state.description = `Please check your email for reset email.`;
      state.type = "success";
    });
    builder.addCase(reset.fulfilled, (state, action: PayloadAction<any>) => {
      console.log("action.payload::notification:::", action.payload);
      state.message = action.payload?.type === 'artist' ? "New password created!" : "Password Reset!";
      state.description = `Please sign in with new password!`;
      state.type = "success";
    });

    builder.addCase(
      updatePassword.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "Password Updated!";
        state.description = `Successfully added to updated your password.`;
        state.type = "success";
      }
    );
    builder.addCase(
      updatePassword.rejected,
      (state, action: PayloadAction<any>) => {
        state.message = "Unable to update password!";
        state.description =
          "Not able to update your password, please make sure you are entering correct current password.";
        state.type = "error";
      }
    );

    builder.addCase(
      createLicense.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "License(s) successfully Queued!";
        state.description = `License(s) are successfully queued and will be avaliable in couple of minutes.`;
        state.type = "success";
      }
    );
    builder.addCase(
      createLicense.rejected,
      (state, action: PayloadAction<any>) => {
        state.message = "Unable to queue license(s)";
        state.description =
          "Not able to queue license(s), please contact support.";
        state.type = "error";
      }
    );
    builder.addCase(
      createCustomQuote.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "Request Sent Successfully";
        state.description = "Thank you for your inquiry, Our team will review it and get in touch to gather more information or provide a quote.";
        state.type = "success";
        state.done = true;
      }
    );
    builder.addCase(
      createCustomQuote.rejected,
      (state, action: PayloadAction<any>) => {
        state.message = "Request Failed";
        state.description = "This email is invalid or has already been used";
        state.type = "error";
      }
    );
    builder.addCase(
      updateArtistProfile.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.message = "Profile updated";
        state.description = "Profile updated successfully";
        state.type = "success";
      }
    );
    builder.addCase(
      updateCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        const role = action.payload.role;
        state.message = role === 'publisher' ? "Publisher updated" : "Invitation updated";
        state.description = role === 'publisher' ? "Publisher updated successfully" : "Invitation has been updated successfully";
        state.type = "success";
      }
    );
    builder.addCase(
      addCollaborator.fulfilled,
      (state, action: PayloadAction<any>) => {
        const role = action.payload.role;
        state.message = role === 'publisher' ? "Publisher added" : "Invitation sent";
        state.description = role === 'publisher' ? "Publisher added successfully" : "Invitation has sent to the collaborator";
        state.type = "success";
      }
    );
    builder.addCase(
      addCollaborator.rejected,
      (state, action: PayloadAction<any>) => {
        const errorPayload = action.payload;
        console.log('errorPayload', errorPayload);
        state.message = "Failed to add collaborator / Publisher";
        state.description = errorPayload?.message || "Failed to add collaborator / Publisher";
        state.type = "error";
      }
    );
    builder.addCase(
      saveTrackAsync.fulfilled,
      (state, action: PayloadAction<any>) => {
        const role = action.payload.role;
        state.message = "Track created!!";
        state.description = "Track created and saved as draft. Please fill other informations and submit for classification.";
        state.type = "success";
      }
    );
    builder.addCase(
      sendfollowUpEmail.fulfilled,
      (state, action: PayloadAction<any>) => {
        const role = action.payload.role;
        state.message = 'Email Sent';
        state.description = 'Follow up email sent to the collaborator';
        state.type = "success";
      }
    );
    builder.addCase(
      sendfollowUpEmail.rejected,
      (state, action: PayloadAction<any>) => {
        state.message = 'Email Sent Recently';
        state.description = 'Wait 1 hour before sending another reminder.';
        state.type = "error";
      }
    );
  },
});

export const { displayNotification, emptyNotification, setNotification } =
  notificationSlice.actions;
export default notificationSlice.reducer;
