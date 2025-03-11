import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, Modal, UploadFile, Switch, Popover } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setShowAddMusicModal, setUpdateId } from '../../../store/artistSlice';
import { RootState } from '../../../store';
import UploadImage from '../../General/UploadImage';
import { addMusicAlbum, updateMusicAlbum, uploadArtworkImage } from '../../../store/services/artist';
import { uniqueId } from 'lodash';
import dayjs from 'dayjs';
import { FaInfoCircle } from 'react-icons/fa';

const AddMusicAlbumModal = () => {
  const [defaultArtwork, setDefaultArtwork] = useState<Array<UploadFile>>();
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const { user } = useSelector((state: RootState) => state.auth);
  const { cover, updateId, showAddMusicModal, loading, resetFormTrigger } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { setFieldValue } = form;

  // Clear active popover when modal is hidden.
  useEffect(() => {
    if (!showAddMusicModal) {
      setActivePopover(null);
    }
  }, [showAddMusicModal]);

  useEffect(() => {
    form.resetFields();
  }, [resetFormTrigger]);

  useEffect(() => {
    if (updateId) {
      const musicAlbums = user?.musicAlbums || [];
      if (musicAlbums.length <= 0) return;
      const currentAlbum = musicAlbums.find((c: any) => c._id === updateId);
      form.setFieldsValue({
        name: currentAlbum?.name,
        releaseDate: dayjs(currentAlbum?.releaseDate),
        cover: currentAlbum?.cover,
      });
      if (currentAlbum?.cover) {
        setDefaultArtwork([
          {
            uid: uniqueId(),
            name: 'cover',
            url: currentAlbum.cover,
          },
        ]);
      }
    }
  }, [updateId, form, user]);

  useEffect(() => {
    if (cover) {
      setFieldValue('cover', cover);
    }
  }, [cover, setFieldValue]);

  const onAddMusicAlbum = () => {
    form.validateFields().then((values) => {
      const body = {
        ...values,
        releaseDate: new Date(values.releaseDate).toISOString(),
      };
      if (updateId) {
        body._id = updateId;
        // @ts-ignore
        dispatch(updateMusicAlbum(body));
        return;
      }
      // @ts-ignore
      dispatch(addMusicAlbum(body));
    });
  };

  const closeMusicModal = () => {
    form.resetFields();
    setActivePopover(null); // Clear popovers when closing the modal.
    dispatch(setShowAddMusicModal(false));
    dispatch(setUpdateId(''));
  };

  // @ts-ignore
  const uploadArtwork = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name
      .toLocaleLowerCase()
      .replaceAll('[^A-Za-z0-9]', '')
      .replace(/ /g, '_');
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
    onSuccess('200');
  };

  // Helper to render each question with popover and switch on separate lines.
  const renderQuestion = (
    fieldName: string,
    popoverTitle: string,
    popoverContent: string,
    questionText: string
  ) => (
    <Form.Item labelCol={{ span: 24 }} wrapperCol={{ span: 24 }}>
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <Popover
              title={popoverTitle}
              content={popoverContent}
              trigger="click"
              visible={activePopover === fieldName}
              destroyTooltipOnHide
              overlayInnerStyle={{ width: '320px' }}
              onVisibleChange={(visible) => {
                if (visible) {
                  setActivePopover(fieldName);
                } else if (activePopover === fieldName) {
                  setActivePopover(null);
                }
              }}
            >
              <FaInfoCircle style={{ fontSize: 20, cursor: 'pointer', marginRight: 8 }} />
            </Popover>
          </div>
          <span>{questionText}</span>
        </div>
        <div style={{ textAlign: 'right', marginTop: 8, marginRight: '15px' }}>
          <Form.Item
            name={fieldName}
            noStyle
            rules={[{ required: true, message: 'This field is required' }]}
            valuePropName="checked"
            getValueFromEvent={(checked) => (checked ? 'yes' : 'no')}
          >
            <Switch checkedChildren="Yes" unCheckedChildren="No" />
          </Form.Item>
        </div>
      </div>
    </Form.Item>
  );

  return (
    <Modal
      title={
        updateId
          ? `Updating album for ${user?.firstName} ${user?.lastName}`
          : `New album for ${user?.firstName} ${user?.lastName}`
      }
      open={showAddMusicModal}
      onOk={onAddMusicAlbum}
      confirmLoading={false}
      onCancel={closeMusicModal}
      maskClosable={false}
      footer={
        <div style={{ width: '100%', paddingTop: 10 }}>
          <Button onClick={closeMusicModal} type="text" style={{ width: '45%' }}>
            Cancel
          </Button>
          <Button
            disabled={loading}
            loading={loading}
            onClick={onAddMusicAlbum}
            type="primary"
            style={{ width: '45%' }}
          >
            {updateId ? 'Update Album' : 'Create Album'}
          </Button>
        </div>
      }
    >
      <Form
        className="profile-form-vertical"
        name="add-collaborator-form"
        form={form}
        layout="vertical"
        style={{ maxHeight: 550, overflow: 'scroll' }}
      >
        <Form.Item
          name="name"
          rules={[{ required: true, message: 'Album name is required' }]}
          label="Album Name"
          hasFeedback
        >
          <Input placeholder="Album Name" />
        </Form.Item>

        <Form.Item
          name="releaseDate"
          rules={[{ required: true, message: 'Release Date is required' }]}
          label="Release Date"
          hasFeedback
        >
          <DatePicker size="large" picker="date" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="Artwork"
          name="cover"
          help="You can add the album artwork later. Minimum required size for artwork is 350px x 350px and required shape is square."
          hasFeedback
        >
          <UploadImage
            form={form}
            name="cover"
            handleUpload={uploadArtwork}
            initialValue={defaultArtwork}
            description=""
          />
        </Form.Item>
        <br />
        {/* Render the three questions */}
        {renderQuestion(
          'usedAI',
          'AI Usage Info',
          'This pertains to the use of generative AI tools and systems of any kind that may have been used to create the song, including for the assistance and/or generation of melodies, harmonies, and even lyrics. Audiosocket will only consider music where You are the right-holder of the entire copyright, owner and original composer of this Composition.',
          'Did you use AI to create or be inspired by for this track?'
        )}

        {renderQuestion(
          'isCover',
          'Cover Song Info',
          'A cover of a copyrighted (non-Public Domain) song may require specific permissions.',
          'Is this track a Cover of a Copyrighted Song (non-Public Domain)?'
        )}

        {renderQuestion(
          'usedSamples',
          'Uncleared Samples Info',
          'This pertains to the use of uncleared Samples from 3rd party Sample libraries and other composers/producers not listed as co-owners of this Song, including the use of Samples, Interpolations, and even Copyrighted and unauthorized spoken-word tracks. Audiosocket will only consider music where You are the right-holder of the entire copyright, owner and original composer of this Composition.',
          'Did you use uncleared Samples in this Song?'
        )}
      </Form>
    </Modal>
  );
};

export default AddMusicAlbumModal;
