import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Col, Drawer, Row, Select, Button, Radio, RadioChangeEvent, Form, Input, Upload, Switch } from 'antd'
import ImgCrop from 'antd-img-crop'
import { FaTrashAlt } from 'react-icons/fa';
import type { RcFile, UploadFile, UploadProps } from 'antd/es/upload/interface'
import { cloneDeep, filter, find, findIndex } from 'lodash'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { AppDispatch, RootState } from '../../store'
import { setDrawerStatus, updateItems } from '../../store/playListSlice'
import { updateThumbnail, updateBanner, create, my } from '../../store/services/playlist'
import TrackPlay from '../Tracks/TrackPlay'
import TrackInfo from '../Tracks/TrackInfo'
import { localStoreGet } from '../../store/services/baseAxios'
import { fetchPlaylistMappings } from '../../store/services/mappings'


const PlayListDrawer = () => {
  const token = localStoreGet('audioSocketToken')
  const dispatch = useDispatch<AppDispatch>()
  const { drawer, items, thumbnail, banner, playlists } = useSelector((state: RootState) => { return state.playList })
  const mappings = useSelector((state: RootState) => { return state.mappings.playlists })
  const { user } = useSelector((state: RootState) => { return state.auth })
  const [filterPlaylists, setFilterPlaylists] = useState([]);

  useEffect(() => {
    dispatch(my())
  }, [])

  useEffect(() => {
    if (playlists.length > 0) {
      const tempFilterPlaylist = filter(cloneDeep(playlists), (playlist) => {
        if (playlist.type === 'music') {
          return playlist
        }
      })
      setFilterPlaylists(tempFilterPlaylist)
    }
  }, [playlists])

  useEffect(() => {
    if (user && user.role === 'curator' && playlists.length === 0) {
      dispatch(fetchPlaylistMappings())
    }
  }, [user])

  const options = [
    { label: 'Add to Existing', value: 'existing' },
    { label: 'Create New', value: 'new' },
  ];
  const [switcher, setSwitcher] = useState('existing')
  const [fileThumbList, setThumbFileList] = useState<UploadFile[]>([])
  const [fileBannerList, setBannerFileList] = useState<UploadFile[]>([])

  const onThumbChange: UploadProps['onChange'] = async ({ fileList: newFileList }) => {
    setThumbFileList(newFileList)
  }

  const onThumbPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as RcFile);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  }

  // @ts-ignore
  const uploadThumb = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name.toLocaleLowerCase().replaceAll("[^A-Za-z0-9]", "").replace(/ /g, "_")
    // @ts-ignore
    dispatch(updateThumbnail({
      filename: fileName,
      filetype: file.type,
      src: file,
      userId: user['_id']
    }))
    await new Promise(r => setTimeout(r, 500));
    onSuccess('200')
  }


  const onBannerChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setBannerFileList(newFileList);
  }

  const onBannerPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as RcFile);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  }

  // @ts-ignore
  const uploadBanner = async (file, onError, onSuccess, onProgress) => {
    const fileName = file.name.toLocaleLowerCase().replaceAll("[^A-Za-z0-9]", "").replace(/ /g, "_")
    // @ts-ignore
    dispatch(updateBanner({
      filename: fileName,
      filetype: file.type,
      src: file,
      userId: user['_id']
    }))
    await new Promise(r => setTimeout(r, 500));
    onSuccess('200')
  }

  const onClose = () => {
    dispatch(setDrawerStatus(false))
  }

  const NewOrExisting = ({ target: { value } }: RadioChangeEvent) => {
    setSwitcher(value)
  };

  const onExistingFinish = (values: any) => {
    console.log(`selected ${values}`);
  };

  const onExistingFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  const onNewFinish = (values: any) => {
    const payload = {
      title: values.title,
      banner: banner,
      thumbnail: thumbnail,
      trackItems: items.map((track, index) => { return { item: track.id, order: (index + 1) } }),
      moods: values.moods,
      genres: values.genres,
      themes: values.themes,
      curated: values.curated,
      featured: values.featured,
      showOnHomePage: values.showOnHomePage,
      type: 'music'
    }
    dispatch(create(payload))
  };

  const onNewFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  const removeItem = (removeTtemId: number) => {
    let clonedItems = cloneDeep(items)
    const removeIndex = findIndex(clonedItems, (item) => { return item.id === removeTtemId })
    clonedItems.splice(removeIndex, 1)
    dispatch(updateItems(clonedItems))
  }

  function handleOnDragEnd(result) {
    if (result.destination) {
      const tempItems = cloneDeep(items)
      const swapItem = tempItems.splice(result.source.index, 1)[0]
      tempItems.splice(result.destination.index, 0, swapItem)
      dispatch(updateItems(tempItems))
    }
  }


  return (
    <Drawer title="Add to Playlist"
      placement="right"
      onClose={onClose}
      // @ts-ignore 
      open={drawer}
      mask={false} >
      <div style={{ textAlign: 'center', marginBottom: '10px' }} >
        <Radio.Group
          options={options}
          value={switcher}
          onChange={NewOrExisting}
          optionType="button"
          buttonStyle="solid"
          size="large"
        />
      </div>

      {switcher === 'existing' ?
        <>
          <Form
            name="existingPlaylist"
            layout="vertical"
            onFinish={onExistingFinish}
            onFinishFailed={onExistingFinishFailed}
            autoComplete="off"
          >
            <Form.Item
              name='existing'
              label="Select playlist"
              style={{ marginTop: '0px', marginBottom: '10px' }}
              rules={[
                {
                  required: true,
                  message: 'Please select playlist!',
                },
              ]}
              hasFeedback
            >
              <Select
                showSearch
                placeholder="Select a playlist"
                optionFilterProp="children"
                className='w-100'
                filterOption={(input, option) =>
                  (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                }
                options={filterPlaylists.map((playlist) => { return { label: playlist.title, value: playlist._id } })}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: '0px' }} >
              {/* @ts-ignore */}
              <Button type="primary" htmlType="submit" className='pop-up-submit' size='middle' >
                Add {items.length} Track(s)
              </Button>
            </Form.Item>
          </Form>
        </>
        :

        <Form
          name="newPlaylist"
          layout="vertical"
          onFinish={onNewFinish}
          onFinishFailed={onNewFinishFailed}
          autoComplete="off"
        >
          <Row>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Playlist Name"
                className='m-0'
                rules={[{ required: true, message: 'Please enter playlist name!' }]}
                hasFeedback
              >
                <Input placeholder="Enter playlist name" />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                name="thumbnail"
                label="Thumbnail"
                className='m-0 mt-2'
                hasFeedback
              >
                <ImgCrop rotate>
                  <Upload
                    listType="picture-card"
                    customRequest={({ file, onError, onSuccess, onProgress }) => uploadThumb(file, onError, onSuccess, onProgress)}
                    fileList={fileThumbList}
                    onChange={onThumbChange}
                    onPreview={onThumbPreview}
                  >
                    {fileThumbList.length < 1 && '+ Upload'}
                  </Upload>
                </ImgCrop>
              </Form.Item>

            </Col>
            <Col span={12}>
              <Form.Item
                name="banner"
                label="Banner"
                className='m-0 mt-2'
                hasFeedback
              >
                <Upload
                  customRequest={({ file, onError, onSuccess, onProgress }) => uploadBanner(file, onError, onSuccess, onProgress)}
                  listType="picture-card"
                  fileList={fileBannerList}
                  onChange={onBannerChange}
                  onPreview={onBannerPreview}
                >
                  {fileBannerList.length < 1 && '+ Upload'}
                </Upload>
              </Form.Item>

            </Col>
          </Row>

          {user && user.role === 'curator' &&
            <>

              <Row>
                <Col span={24}>
                  <Form.Item
                    name='moods'
                    label="Select Mood"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Select
                      showSearch
                      placeholder="Select a mood"
                      optionFilterProp="children"
                      className='w-100'
                      allowClear
                      getPopupContainer={trigger => trigger.parentElement}
                      options={find(mappings, (playlist) => { return playlist.value === 'playlistMoods' }).meta.map((item) => { return { label: item.key, value: item.value } })}
                      filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                      }
                    />

                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24}>
                  <Form.Item
                    name='genres'
                    label="Select Genres"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Select
                      showSearch
                      placeholder="Select a mood"
                      optionFilterProp="children"
                      className='w-100'
                      allowClear
                      getPopupContainer={trigger => trigger.parentElement}
                      options={find(mappings, (playlist) => { return playlist.value === 'playlistGenres' }).meta.map((item) => { return { label: item.key, value: item.value } })}
                      filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                      }
                    />

                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24}>
                  <Form.Item
                    name='themes'
                    label="Select Theme"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Select
                      showSearch
                      placeholder="Select a mood"
                      optionFilterProp="children"
                      className='w-100'
                      allowClear
                      getPopupContainer={trigger => trigger.parentElement}
                      options={find(mappings, (playlist) => { return playlist.value === 'playlistThemes' }).meta.map((item) => { return { label: item.key, value: item.value } })}
                      filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                      }
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={8}>
                  <Form.Item
                    name="curated"
                    label="Curated?"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Switch />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="featured"
                    label="Featured?"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Switch />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    name="showOnHomePage"
                    label="HomePage?"
                    style={{ marginTop: '0px', marginBottom: '10px' }}
                    hasFeedback
                  >
                    <Switch />
                  </Form.Item>
                </Col>
              </Row>
            </>
          }

          <Form.Item style={{ margin: '0px' }} >
            {/* @ts-ignore */}
            <Button type="primary" htmlType="submit" className='pop-up-submit' size='middle' >
              Save
            </Button>
          </Form.Item>
        </Form>
      }
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="tracks">
          {(provided) => (
            <ul {...provided.droppableProps} ref={provided.innerRef} >
              {items.map((track, index) => (
                <Draggable key={track._id} draggableId={track._id} index={index}>
                  {(provided) => (
                    <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} >
                      <hr style={{ margin: '10px 0px' }} />
                      <Row className='minTrackRow' >
                        <Col span={18} >
                          <TrackPlay music={track} key={`playlist-${track.id}`} showCheckbox={false} />
                        </Col>
                        <Col span={3} >
                          <TrackInfo track={track} />
                        </Col>
                        <Col span={3} style={{ paddingTop: '4px' }} >
                          <FaTrashAlt color='darkred' size={22} onClick={() => removeItem(track.id)} style={{ cursor: 'pointer' }} />
                        </Col>
                      </Row>
                    </li>
                  )}
                </Draggable>
              ))}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </Drawer>
  )
}

export default PlayListDrawer