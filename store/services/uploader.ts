import baseAxios from './baseAxios'

export interface iFile {
  filename: string;
  filetype: string;
  src: string;
  userId: string;
}

export const uploader = async (type: string, file: iFile) => {
  const today = new Date().toDateString().toLocaleLowerCase().replace(/ /g, "_")
  const response = await baseAxios.post(`/signer`, {
    filename: `playlists/${type}/${file.userId}/${today}/${file.filename}`,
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