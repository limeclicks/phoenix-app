import dynamic from "next/dynamic";
import { Button, Divider, Row, Col, Skeleton, Spin, Tooltip, message } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { times } from "lodash";
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import PartnerStyles from '../../../styles/Parner.module.scss';
import { useRouter } from 'next/router';
import { setShowAddTrackModal } from '../../../store/artistSlice';
import AlertBox from '../../General/AlertBox';
import AddTrackModal from './AddTrackModal';
import { setLoadStatus } from "../../../store/tracksSlice";
import { fetchAlbumTrack } from "../../../store/services/track";
import { hideStatus, setIsArtist } from "../../../store/playerSlice";

const Track = dynamic(() => import("../../../components/SearchTracks/Track"), {
  ssr: false,
});

const Tracks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, tracks } = useSelector((state: RootState) => state.tracks);
  const { collaborator } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const albumId = router?.query?.id;
  const intervalRef = useRef<number | null>(null);

  // Local state to track refreshing status
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (albumId) {
      dispatch(setIsArtist(true));
      dispatch(hideStatus(true));
      dispatch(setLoadStatus(true));
      dispatch(fetchAlbumTrack(albumId));
    }
  }, [albumId, dispatch]);

  // Function to fetch tracks with refreshing status handling
  const fetchTracks = async () => {
    try {
      setIsRefreshing(true);
      await dispatch(fetchAlbumTrack(albumId)).unwrap(); // Assuming you are using Redux Toolkit's createAsyncThunk
    } catch (error) {
      console.error("Failed to fetch tracks:", error);
      message.error("Failed to refresh tracks. Please try again.");
    } finally {
      setIsRefreshing(false);
    }
  };

  // Effect to set up interval for refreshing tracks
  useEffect(() => {
    const hasUnprocessedTracks = tracks.some(track => !track.processed);

    if (hasUnprocessedTracks) {
      if (!intervalRef.current) {
        // Set up the interval
        intervalRef.current = window.setInterval(() => {
          fetchTracks();
        }, 60000); // 1 minute
      }
    } else {
      // Clear the interval if no unprocessed tracks
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup on unmount or before next effect
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [tracks, albumId, dispatch]);

  const openTrackModal = () => {
    dispatch(setShowAddTrackModal(true));
  };

  return (
    <div className={PartnerStyles.partner}>
      <div className='mt-4 mb-5'>
        <AlertBox>
          <p>
            Please make sure you edit your track metadata carefully, make sure it looks the way you&apos;d like it to be seen in the player. Once you upload music and assign writers to the tracks, please remember to check the blue <strong>&ldquo;Submit for classification&rdquo;</strong> button on each track and the music will become available to our team for review. If you forget this part, your music will not be available to us..
          </p>
          <br />
          <p>
            Original material only please! We do not accept cover songs or songs containing samples. Unless it&apos;s public domain, you and your collaborators must own all the copyrights to the music you&apos;re submitting.
          </p>
        </AlertBox>
      </div>
      <div className='mb-5'>
        <div className={PartnerStyles.header}>
          <h1>Tracks</h1>
          <div>
            {/* <Button
              style={{ marginRight: '10px' }}
              disabled={collaborator ? !collaborator?.invite?.canModify : false}
              onClick={() => router.push(`/artists/tracks/${albumId}/bulk`)}
              type='primary'
            >
              Bulk Track Upload
            </Button> */}
            <Button
              disabled={collaborator ? !collaborator?.invite?.canModify : false}
              onClick={openTrackModal}
              type='primary'
            >
              Add Track
            </Button>
          </div>
        </div>
        <Divider />
        <div>
          {!loading && tracks.length !== 0 && (
            <Row>
              <Col lg={16} md={6} sm={4}>
                <div
                  style={{ color: "#6e7377", paddingLeft: "25px" }}
                  className="sortingHeading"
                >
                  <div className="sortingArtistName">Track</div>
                </div>
              </Col>
              <Col lg={4} md={6} sm={8}>
                <div
                  className="sortingHeadDuration"
                  style={{
                    marginBottom: "5px",
                    color: "#6e7377",
                  }}
                >
                  <div className="sortingDuration">Duration</div>
                </div>
              </Col>
            </Row>
          )}
          {/* Refreshing Indicator */}
          {isRefreshing && (
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <Tooltip title="Refreshing tracks...">
                <Spin tip="Refreshing tracks..." size="small" />
              </Tooltip>
            </div>
          )}
          <div>
            {tracks && tracks.map((track) => (
              <React.Fragment key={`track${track.id}`}>
                <Track music={track} />
              </React.Fragment>
            ))}
            {loading && tracks && tracks.length === 0 && (
              <div className="loading-tracks">
                {times(10).map((itr) => (
                  <Skeleton
                    avatar
                    paragraph={{ rows: 0 }}
                    active
                    key={`TSkeleton-${itr}`}
                  />
                ))}
              </div>
            )}
            {!loading && tracks.length === 0 && <h2>No Tracks Found</h2>}
          </div>
        </div>
      </div>

      <AddTrackModal albumId={albumId} />
    </div>
  );
};

export default Tracks;
