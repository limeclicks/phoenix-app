import dynamic from "next/dynamic";
import { Button, Divider, Row, Col, Skeleton } from 'antd';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import PartnerStyles from '../../../styles/Parner.module.scss';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/router';
import { setShowAddTrackModal } from '../../../store/artistSlice';
import AlertBox from '../../General/AlertBox';
import AddTrackModal from './AddTrackModal';
const Track = dynamic(() => import("../../../components/SearchTracks/Track"), {
  ssr: false,
});


const Tracks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    loading,
    tracks,
    totalRecords,
  } = useSelector((state: RootState) => state.tracks);
  const router = useRouter();
  const albumId = router?.query?.id;

  useEffect(() => {
    if (albumId) {
      
    }
  }, [albumId]);

  const openTrackModal = () => {
    dispatch(setShowAddTrackModal(true));
  }

  return (
    <div className={PartnerStyles.partner}>
      <div className='mt-4 mb-5'>
        <AlertBox>
          <p>Please make sure you edit your track metadata carefully, make sure it looks the way you&apos;d like it to be seen in the player. Once you upload music and assign writers to the tracks, please remember to check the blue <strong>&ldquo;Submit To Classification&rdquo;</strong> button on each track and the music will become available to our team for review. If you forget this part, your music will not be available to us..</p>
          <br />
          <p>Original material only please! We do not accept cover songs or songs containing samples. Unless it&apos;s public domain, you and your collaborators must own all the copyrights to the music you&apos;re submitting.</p>
        </AlertBox>
      </div>
      <div className='mb-5'>
        <div className={PartnerStyles.header}>
          <h1>Tracks</h1>
          <div>
            <Button onClick={() => router.push(`/artists/tracks/${albumId}/upload`)} type='primary' className='me-4'>
              Bulk Upload
            </Button>
            <Button onClick={openTrackModal} type='primary'>
              Add Track
            </Button>
          </div>
        </div>
        <Divider />
        <div>
          <>
          {!loading && tracks.length !== 0 && (
            <>
              <Row>
                <Col lg={8} md={6} sm={4}>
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
            </>
          )}
          <div>
            {tracks.map((track) => (
              <React.Fragment key={`track${track.id}`}>
                <Track music={track} />
                </React.Fragment>
            ))}
            {loading && tracks.length === 0 && (
              <div className="loading-tracks">
                {times(10).map((itr) => {
                  return (
                    <Skeleton
                      avatar
                      paragraph={{ rows: 0 }}
                      active
                      key={`TSkeleton-${itr}`}
                    />
                  );
                })}
              </div>
            )}
            {!loading && tracks.length === 0 && <h2>No Tracks Found</h2>}
          </div>
          {totalRecords > 0 && (
            <Row>
              <Col md={4} className="d-flex pageColumn justify-content-end">
                <PerPage />
              </Col>
              <Col md={6} className="paginateColumn">
                <ReactPaginate
                  nextLabel="next"
                  previousLabel="prev"
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  breakClassName={"break-me"}
                  pageCount={Math.ceil(totalRecords / search.limit)}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  activeClassName={"active"}
                />
              </Col>
            </Row>
          )}
        </div>
      </div>
          </>
        </div>
      </div>

      <AddTrackModal albumId={router?.query?.id}/>
    </div>
  )
};

export default Tracks;
