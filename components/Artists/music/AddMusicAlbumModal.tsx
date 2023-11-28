import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, Modal, UploadFile} from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setShowAddMusicModal, setUpdateId } from '../../../store/artistSlice';
import { RootState } from '../../../store';
import UploadImage from '../../General/UploadImage';
import { addMusicAlbum, updateMusicAlbum, uploadArtworkImage } from '../../../store/services/artist';
import { uniqueId } from 'lodash';
import dayjs from 'dayjs';

const AddMusicAlbumModal = () => {
  const [defaultArtwork, setDefaultArtwork] = useState<Array<UploadFile>>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddMusicModal, loading, resetFormTrigger } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { setFieldValue } = form;

  useEffect(() => {
    form.resetFields();
  }, [resetFormTrigger]);

  useEffect(() => {
    if(updateId) {
      const musicAlbums = user?.musicAlbums || [];
      if (musicAlbums.length <= 0) return;

      const currentAlbum = musicAlbums.find((c: any) => c._id === updateId);

      form.setFieldsValue({
        name: currentAlbum?.name,
        releaseDate: dayjs(currentAlbum?.releaseDate),
        cover: currentAlbum?.cover
      });

      if (currentAlbum?.cover) {
        setDefaultArtwork([{
          uid: uniqueId(),
          name: `cover`,
          url: currentAlbum.cover,
        }]);
      }
    }
  }, [updateId])

  useEffect(() => {
    if(cover) {
      setFieldValue('cover', cover);
    }
  }, [cover]);

  const onAddMusicAlbum = () => {
    form.validateFields().then(values => {
      const body = {
        ...values,
        releaseDate: new Date(values.releaseDate).toISOString() 
      }
      if (updateId) {
        body._id = updateId;
        // @ts-ignore
        dispatch(updateMusicAlbum(body))
        return;
      }
      // @ts-ignore
      dispatch(addMusicAlbum(body))
    })
  }

  const closeMusicModal = () => {
    form.resetFields();
    dispatch(setShowAddMusicModal(false));
    dispatch(setUpdateId(''));
  }

  // @ts-ignore
  const uploadArtwork = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll("[^A-Za-z0-9]", "")
      .replace(/ /g, "_");

      dispatch(
        // @ts-ignore
        uploadArtworkImage({
          filename: fileName,
          filetype: file.type,
          src: file,
          userId: user?._id,
        })
    );

    await new Promise((r) => setTimeout(r, 2500));
    onSuccess("200");
  };

  return (
    <Modal
        title={updateId ? `Updating album for ${user?.firstName} ${user?.lastName}` : `New album for ${user?.firstName} ${user?.lastName}`}
        open={showAddMusicModal}
        onOk={onAddMusicAlbum}
        confirmLoading={false}
        onCancel={closeMusicModal}
        footer={
          <div style={{ width: '100%', paddingTop: 10 }}>
            <Button onClick={closeMusicModal} type='text' style={{ width: '45%' }}>
              Cancel
            </Button>
            <Button disabled={loading} loading={loading} onClick={onAddMusicAlbum} type='primary' style={{ width: '45%' }}>
              { updateId ? 'Update Album' : 'Create Album' }
            </Button>
          </div>
        }
      >
        <Form className="profile-form-vertical" name='add-collaborator-form' form={form} layout='vertical' style={{ maxHeight: 550, overflow: "scroll" }}>
          <Form.Item
            name="name"
            rules={[
              {
                required: true ,
                message: "Album name is required",
              },
            ]}
            label={`Album Name`}
            hasFeedback
          >
            <Input placeholder={`Album Name`} />
          </Form.Item>
          <Form.Item
            name="releaseDate"
            rules={[
              {
                required: true ,
                message: "Release Date is required",
              },
            ]}
            label={`Release Date`}
            hasFeedback
          >
            <DatePicker size='large' picker="date" style={{ width: '100%'}}/>
          </Form.Item>
          <Form.Item
            label="Artwork"
            name="cover"
            help="You can add the album artwork later Minimum required size for artwork is 350px x 350px and required shape is square."
            hasFeedback
          >
            <UploadImage
              form={form}
              name={"cover"}
              handleUpload={uploadArtwork}
              initialValue={defaultArtwork}
              description={''}
            />
          </Form.Item>
        </Form>
      </Modal>
  )
};

export default AddMusicAlbumModal;