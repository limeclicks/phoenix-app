// import type { NextPage } from "next";
// import Head from "next/head";
// import { useRouter } from "next/router";
// import { Row, Col } from "antd";
// import React, { useEffect, useCallback } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import dynamic from "next/dynamic";
// import { RootState, AppDispatch } from "../store";
// import { fetchTracks } from "../store/services/track";
// import { updatePage, updateQuery, setSFXStatus } from "../store/searchSlice";
// import { setLoadStatus } from "../store/tracksSlice";
// import ReactPaginate from "react-paginate";
// import { cloneDeep, times } from "lodash";
// import Filters from "../components/SearchTracks/Filters";
// import SearchTrack from "../components/SearchTracks/SearchTrack";
// import SortBy from "../components/Search/SortBy";
// import PerPage from "../components/Search/PerPage";
// import MusicJourney from "../components/SearchTracks/MusicJourney";
// import { Skeleton } from "antd";

// const AltVersionTrack = dynamic(
//   () => import("../components/SearchTracks/AltVersionTrack"),
//   { ssr: false }
// );
// const Track = dynamic(() => import("../components/SearchTracks/Track"), {
//   ssr: false,
// });

// const Search: NextPage = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const router = useRouter();

//   // Pull everything directly from Redux
//   const {
//     loading,
//     tracks,
//     totalRecords,
//     totalPages,
//     currentPage,
//     limit,
//     tracksRecords,
//   } = useSelector((state: RootState) => state.tracks);
//   const search = useSelector((state: RootState) => state.search);
//   const hasSimilarFilter = search.query.some((f) => f.type === "similar");
//   const { user } = useSelector((state: RootState) => state.auth);

//   // 1) On mount: parse URL query & load first page
//   useEffect(() => {
//     // Look for ?query=<encodedJSON>&sort=<encodedJSON>
//     const asPath = router.asPath;
//     const queryPart = asPath.split("?query=");
//     let newSearch = cloneDeep(search);
//     if (queryPart.length === 2) {
//       const [rawQueryEncoded, rest] = queryPart[1].split("&sort=");
//       try {
//         const newQuery = JSON.parse(decodeURIComponent(rawQueryEncoded));
//         const newSort = JSON.parse(decodeURIComponent(rest));
//         newSearch = { ...search, query: newQuery, sort: newSort };
//         dispatch(updateQuery(newSearch));
//       } catch {
//         // ignore parse errors
//       }
//     }

//     // Trigger initial fetch
//     if (!loading) {
//       dispatch(setLoadStatus(true));
//       dispatch(fetchTracks(newSearch));
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []); // empty array: only on initial mount

//   // 2) Whenever the path changes, set SFX status
//   useEffect(() => {
//     const isSFX = window.location.pathname === "/sfx";
//     dispatch(setSFXStatus(isSFX));
//   }, [router.pathname, dispatch]);

//   // 3) Whenever `search` in Redux changes (query or sort), reflect in URL
//   useEffect(() => {
//     // Only update URL if we're on the search page and router is ready
//     if (router.pathname !== "/search" || !router.isReady) return;

//     const timeoutId = setTimeout(() => {
//       const encodedQuery = encodeURIComponent(JSON.stringify(search.query));
//       const encodedSort = encodeURIComponent(JSON.stringify(search.sort));
//       const newQuery = `?query=${encodedQuery}&sort=${encodedSort}`;

//       // Only update if the URL would actually change
//       if (router.asPath !== `/search${newQuery}`) {
//         // Use router.replace to update URL without adding to history
//         router
//           .replace(`/search${newQuery}`, undefined, { shallow: true })
//           .catch(() => {
//             // Ignore router errors - they shouldn't happen with shallow replace
//           });
//       }
//     }, 300);

//     return () => clearTimeout(timeoutId);
//   }, [search.query, search.sort, router]);

//   // 4) If user becomes eligible for YouTube filter, add it—but only once
//   useEffect(() => {
//     if (user?.youtubeClearedContent) {
//       const alreadyHasFilter = search.query.some(
//         (f) => f.key === "YouTube ContentID Cleared"
//       );

//       if (!alreadyHasFilter) {
//         // Create a new array copy so we don't mutate Redux state directly
//         const newFilters = [
//           ...search.query,
//           {
//             key: "YouTube ContentID Cleared",
//             value: "youTubeCidCleared",
//             type: "switches",
//           },
//         ];
//         dispatch(
//           updateQuery({
//             ...search,
//             query: newFilters,
//           })
//         );
//         dispatch(fetchTracks({ ...search, query: newFilters }));
//       }
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [user?.youtubeClearedContent]); // only fire when that flag changes

//   // 5) Pagination handler
//   const handlePageClick = useCallback(
//     (event: { selected: number }) => {
//       const nextPage = event.selected + 1;
//       // Create a shallow copy, updating only `page`
//       const updatedSearch = {
//         ...search,
//         page: nextPage,
//       };
//       dispatch(setLoadStatus(true));
//       dispatch(updatePage(updatedSearch));
//       dispatch(fetchTracks(updatedSearch));
//       window.scrollTo(0, 0);
//     },
//     [dispatch, search]
//   );

//   return (
//     <>
//       <Head>
//         <title>Our Music | Discover New Artists & Bands | Audiosocket</title>
//         <meta
//           name="description"
//           content="Search our deep and diverse catalog of trending music from top indie artists and bands. Discover the perfect soundtrack for your content."
//         />
//         <meta
//           name="keywords"
//           content="soundtracks for videos, music for videos, music licensing, music for content creators, music discovery, pop music, rock music, hip hop music, electronic music, trending indie artists"
//         />
//         <meta name="viewport" content="initial-scale=1.0, width=device-width" />
//         <link rel="icon" href="/favicon.ico" />
//       </Head>

//       <div className="generalContent">
//         <div className="fixed-container">
//           {/* <MusicJourney /> */}

//           <h1 className="searchedMusic">Search Music</h1>
//           <br />
//           <Filters />
//           <br />

//           {!loading && tracks.length !== 0 && (
//             <>
//               <Row className="mt-4" style={{ marginBottom: "25px" }}>
//                 <Col lg={9} xs={24}>
//                   <h2 className="totalTracking">
//                     Tracks test
//                     <span className="grey-text">({tracksRecords})</span>
//                   </h2>
//                 </Col>
//                 <Col className="featuringTrack" lg={3} xs={24}>
//                   <SortBy />
//                 </Col>
//               </Row>
//               <Row>
//                 <Col lg={8} md={6} sm={4} xs={24}>
//                   <div
//                     style={{ color: "#6e7377", paddingLeft: "25px" }}
//                     className="sortingHeading"
//                   >
//                     <div className="sortingArtistName">Title/Artist</div>
//                   </div>
//                 </Col>
//                 <Col lg={4} md={6} sm={8} xs={24}>
//                   <div
//                     className="sortingHeadDuration"
//                     style={{ marginBottom: "5px", color: "#6e7377" }}
//                   >
//                     <div className="sortingDuration">Duration</div>
//                   </div>
//                 </Col>
//               </Row>
//             </>
//           )}

//           <div>
//             {tracks.map((track) => (
//               <React.Fragment key={`track${track.id}`}>
//                 <Track music={track} />
//                 <AltVersionTrack track={track} />
//               </React.Fragment>
//             ))}

//             {loading && tracks.length === 0 && (
//               <div className="loading-tracks">
//                 {times(10).map((itr) => (
//                   <Skeleton
//                     avatar
//                     paragraph={{ rows: 0 }}
//                     active
//                     key={`TSkeleton-${itr}`}
//                   />
//                 ))}
//               </div>
//             )}

//             {!loading && tracks.length === 0 && <h2>No Tracks Found</h2>}
//           </div>

//           {totalRecords > 0 && !hasSimilarFilter && (
//             <Row>
//               <Col
//                 md={4}
//                 xs={24}
//                 className="d-flex pageColumn justify-content-end"
//               >
//                 <PerPage />
//               </Col>
//               <Col md={6} xs={24} className="paginateColumn">
//                 <ReactPaginate
//                   nextLabel="next"
//                   previousLabel="prev"
//                   marginPagesDisplayed={2}
//                   pageRangeDisplayed={3}
//                   breakClassName={"break-me"}
//                   pageCount={Math.ceil(totalRecords / limit)}
//                   onPageChange={handlePageClick}
//                   containerClassName={"pagination"}
//                   activeClassName={"active"}
//                 />
//               </Col>
//             </Row>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Search;

import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect, useCallback } from "react";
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
  { ssr: false }
);
const Track = dynamic(() => import("../components/SearchTracks/Track"), {
  ssr: false,
});

const Search: NextPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  // Pull everything directly from Redux
  const {
    loading,
    tracks,
    totalRecords,
    totalPages,
    currentPage,
    limit,
    tracksRecords,
  } = useSelector((state: RootState) => state.tracks);
  const search = useSelector((state: RootState) => state.search);
  const hasSimilarFilter = search.query.some((f) => f.type === "similar");
  const { user } = useSelector((state: RootState) => state.auth);

  // 1) On mount: parse URL query & load first page
  useEffect(() => {
    // Look for ?query=<encodedJSON>&sort=<encodedJSON>
    const asPath = router.asPath;
    const queryPart = asPath.split("?query=");
    let newSearch = cloneDeep(search);
    if (queryPart.length === 2) {
      const [rawQueryEncoded, rest] = queryPart[1].split("&sort=");
      try {
        const newQuery = JSON.parse(decodeURIComponent(rawQueryEncoded));
        const newSort = JSON.parse(decodeURIComponent(rest));
        newSearch = { ...search, query: newQuery, sort: newSort };
        dispatch(updateQuery(newSearch));
      } catch {
        // ignore parse errors
      }
    }

    // Trigger initial fetch
    if (!loading) {
      dispatch(setLoadStatus(true));
      dispatch(fetchTracks(newSearch));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // empty array: only on initial mount

  // 2) Whenever the path changes, set SFX status
  useEffect(() => {
    const isSFX = window.location.pathname === "/sfx";
    dispatch(setSFXStatus(isSFX));
  }, [router.pathname, dispatch]);

  // 3) Whenever `search` in Redux changes (query or sort), reflect in URL
  useEffect(() => {
    // Only update URL if we're on the search page and router is ready
    if (router.pathname !== "/search" || !router.isReady) return;

    const timeoutId = setTimeout(() => {
      const encodedQuery = encodeURIComponent(JSON.stringify(search.query));
      const encodedSort = encodeURIComponent(JSON.stringify(search.sort));
      const newQuery = `?query=${encodedQuery}&sort=${encodedSort}`;

      // Only update if the URL would actually change
      if (router.asPath !== `/search${newQuery}`) {
        // Use router.replace to update URL without adding to history
        router
          .replace(`/search${newQuery}`, undefined, { shallow: true })
          .catch(() => {
            // Ignore router errors - they shouldn't happen with shallow replace
          });
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [search.query, search.sort, router]);

  // 4) If user becomes eligible for YouTube filter, add it—but only once
  useEffect(() => {
    if (user?.youtubeClearedContent) {
      const alreadyHasFilter = search.query.some(
        (f) => f.key === "YouTube ContentID Cleared"
      );

      if (!alreadyHasFilter) {
        // Create a new array copy so we don't mutate Redux state directly
        const newFilters = [
          ...search.query,
          {
            key: "YouTube ContentID Cleared",
            value: "youTubeCidCleared",
            type: "switches",
          },
        ];
        dispatch(
          updateQuery({
            ...search,
            query: newFilters,
          })
        );
        dispatch(fetchTracks({ ...search, query: newFilters }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.youtubeClearedContent]); // only fire when that flag changes

  // 5) Pagination handler
  const handlePageClick = useCallback(
    (event: { selected: number }) => {
      const nextPage = event.selected + 1;
      // Create a shallow copy, updating only `page`
      const updatedSearch = {
        ...search,
        page: nextPage,
      };
      dispatch(setLoadStatus(true));
      dispatch(updatePage(updatedSearch));
      dispatch(fetchTracks(updatedSearch));
      window.scrollTo(0, 0);
    },
    [dispatch, search]
  );

  return (
    <>
      <Head>
        <title>Our Music | Discover New Artists & Bands | Audiosocket</title>
        <meta
          name="description"
          content="Search our deep and diverse catalog of trending music from top indie artists and bands. Discover the perfect soundtrack for your content."
        />
        <meta
          name="keywords"
          content="soundtracks for videos, music for videos, music licensing, music for content creators, music discovery, pop music, rock music, hip hop music, electronic music, trending indie artists"
        />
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
              <div className="search-tracks-header">
                <div className="tracks-count-col">
                  <h2 className="totalTracking">
                    Tracks <span>({tracksRecords})</span>
                  </h2>
                </div>
                <div className="sort-by-col featuringTrack">
                  <SortBy />
                </div>
              </div>

              <div
                className="search-tracks-columns"
                // style={{ background: "red" }}
              >
                <div className="title-artist-col">
                  <div
                    style={{ color: "#6e7377", paddingLeft: "25px" }}
                    className="sortingHeading"
                  >
                    <div className="sortingArtistName">Title/Artist</div>
                  </div>
                </div>
                <div className="duration-col">
                  <div
                    className="sortingHeadDuration"
                    style={{ marginBottom: "5px", color: "#6e7377" }}
                  >
                    <div className="sortingDuration">Duration</div>
                  </div>
                </div>
              </div>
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

          {totalRecords > 0 && !hasSimilarFilter && (
            <div className="search-pagination-row">
              <div className="per-page-col pageColumn">
                <PerPage />
              </div>
              <div className="paginate-col paginateColumn">
                <ReactPaginate
                  nextLabel="next"
                  previousLabel="prev"
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  breakClassName={"break-me"}
                  pageCount={Math.ceil(totalRecords / limit)}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  activeClassName={"active"}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;
