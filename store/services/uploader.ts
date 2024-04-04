import axios from 'axios';
import baseAxios from './baseAxios'

export interface iFile {
  filename: string;
  filetype: string;
  src: string;
  userId: string;
}

export const uploader = async (type: string, file: iFile, nameKey='playlists', isTrack=false, onProgress=() => {}) => {
  const today = new Date().toDateString().toLocaleLowerCase().replace(/ /g, "_");
  const url = isTrack ? `users/tracks/signed_url` : `/signer`
  const response = await baseAxios.post(url, {
    filename: `${nameKey}/${type}/${file.userId}/${today}/${file.filename}`,
    filetype: file.filetype
  })

  const requestOptions = {
    method: 'PUT',
    headers: { 'Content-Type': file.filetype },
    body: file.src
  };
  const uploadRes = await fetch(response.data.presignedURL, requestOptions)
  return uploadRes.url.split('?')[0]
}

export const uploadUserSearch = async (filePath: string, file: any) => {
   const response = await baseAxios.post(`/signer`, {
    filename: filePath,
    filetype: file.filetype
  })
  const requestOptions = {
    method: 'PUT',
    headers: { 'Content-Type': file.filetype },
    body: file
  };
  const uploadRes = await fetch(response.data.presignedURL, requestOptions)
  return uploadRes.url.split('?')[0]
}

export const bulkTrackUploader = async (type: string, file: any, onProgress=(e) => {}) => {
  const today = new Date().toDateString().toLocaleLowerCase().replace(/ /g, "_");
  const response = await baseAxios.post('users/tracks/signed_url', {
    filename: `tracks/${type}/${file.uid}/${today}/${file.name}`,
    filetype: file.type
  })

  const requestOptions = {
    method: 'put',
    headers: { 'Content-Type': file.type },
    data: file,
    onUploadProgress: (progressEvent) => {
      const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      console.log(`Upload progress: ${percentCompleted}%`);
      onProgress(progressEvent); 
    }
  };

  const uploadRes = await axios(response.data.presignedURL, requestOptions);

  return uploadRes?.config.url?.split('?')[0]
}