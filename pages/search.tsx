import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { Row, Col } from "react-bootstrap";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import dynamic from "next/dynamic";
import { RootState, AppDispatch } from "../store";
import { fetchTracks } from "../store/services/track";
import { updatePage, updateQuery, setSFXStatus } from "../store/searchSlice";
import { setLoadStatus } from "../store/tracksSlice";
import ReactPaginate from "react-paginate";
import { cloneDeep, times } from "lodash";
import Filters from "../components/SearchTracks/Filters";
import SearchTrack from "../components/SearchTracks/SearchTrack";
import SortBy from "../components/Search/SortBy";
import PerPage from "../components/Search/PerPage";
import MusicJourney from "../components/SearchTracks/MusicJourney";
import { Skeleton } from "antd";

const AltVersionTrack = dynamic(
  () => import("../components/SearchTracks/AltVersionTrack"),
  {
    ssr: false,
  }
);
const Track = dynamic(() => import("../components/SearchTracks/Track"), {
  ssr: false,
});

const Search: NextPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    loading,
    tracks,
    totalRecords,
    totalPages,
    currentPage,
    limit,
    tracksRecords,
  } = useSelector((state: RootState) => state.tracks);
  const router = useRouter();
  let search = cloneDeep(useSelector((state: RootState) => state.search));
  const originalSearch = useSelector((state: RootState) => state.search);

  useEffect(() => {
    const tempQuery = router.asPath.split("?query=");
    if (tempQuery.length === 2) {
      const rawQuery = tempQuery[1].split("&sort=");
      search.query = JSON.parse(decodeURI(rawQuery[0]));
      search.sort = JSON.parse(decodeURI(rawQuery[1]));
      dispatch(updateQuery(search));
    }
    if (!loading) {
      dispatch(setLoadStatus(true));
      dispatch(fetchTracks(search));
    }
  }, []);

  useEffect(() => {
    dispatch(setSFXStatus(window.location.pathname === "/sfx"));
  }, [router.pathname]);

  useEffect(() => {
    router.push(
      `?query=${JSON.stringify(search.query)}&sort=${JSON.stringify(
        search.sort
      )}`,
      undefined,
      {
        shallow: true,
      }
    );
  }, [originalSearch]);

  const handlePageClick = (event: { selected: number }) => {
    search.page = event.selected + 1;
    dispatch(setLoadStatus(true));
    dispatch(updatePage(search));
    dispatch(fetchTracks(search));
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Head>
        <title>Our Music | Discover New Artists & Bands | Audiosocket</title>
        <meta name="description" content="Search our deep and diverse catalog of trending music from top indie artists and bands. Discover the perfect soundtrack for your content. " />
        <meta name="keywords" content="soundtracks for videos, music for videos, music licensing, music for content creators, music discovery, pop music, rock music, hip hop music, electronic music, trending indie artists" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="generalContent">
        <div className="fixed-container">
          {/* <MusicJourney /> */}
          
          <h1 className="searchedMusic">Search Music</h1>
          <br />
          <Filters />
          <br />
          {!loading && tracks.length !== 0 && (
            <>
              <Row className="mt-4" style={{ marginBottom: "25px" }}>
                <Col lg={9}>
                  <h2 className="totalTracking">Tracks <span className="grey-text">({tracksRecords})</span></h2>
                </Col>
                <Col className="featuringTrack" lg={3}>
                  <SortBy />
                </Col>
              </Row>
              <Row>
                <Col lg={8} md={6} sm={4}>
                  <div
                    style={{ color: "#6e7377", paddingLeft: "25px" }}
                    className="sortingHeading"
                  >
                    <div className="sortingArtistName">Title/Artist</div>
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
                <AltVersionTrack track={track} />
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
  );
};

export default Search;
