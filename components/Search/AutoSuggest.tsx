// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { Audio } from "react-loader-spinner";
// import { useSelector, useDispatch } from "react-redux";
// import { Row, Col, Button } from "antd";
// import { DebounceInput } from "react-debounce-input";
// import { MdCancel } from "react-icons/md";
// import { AppDispatch, RootState } from "../../store";
// import FilterList from "./FilterList";
// import {
//   setLoadingStatus,
//   emptySuggestions,
//   updateQuery,
// } from "../../store/searchSlice";
// import { setLoadStatus } from "../../store/tracksSlice";
// import {
//   cloneDeep,
//   compact,
//   filter,
//   findIndex,
//   flatten,
//   groupBy,
//   isEmpty,
//   merge,
//   reverse,
//   sortBy,
// } from "lodash";
// import { fetchExtraMappings } from "../../store/services/mappings";
// import { fetchTracks } from "../../store/services/track";
// import UploadTrack from "./UploadTrack";
// import SearchIcon from "../../images/redesign/ai-search.svg";

// const AutoSuggest = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { suggestions, loading, isSFX } = useSelector(
//     (state: RootState) => state.search
//   );
//   const { isSyncHit } = useSelector((state: RootState) => state.stores);
//   const tLoading = useSelector((state: RootState) => state.tracks.loading);
//   const [freeSearch, setFreeSearch] = useState("");
//   const [filters, setFilters] = useState([]);
//   let search = cloneDeep(useSelector((state: RootState) => state.search));

//   useEffect(() => {
//     if (!isEmpty(suggestions)) {
//       const sortSuggestions = reverse(
//         sortBy(suggestions, (suggestion) => {
//           return suggestion.count;
//         })
//       );
//       const maps = groupBy(sortSuggestions, (map) => map.type);
//       // [maps.keywords, maps.description]
//       let keywords = compact(flatten([maps.keywords]));
//       keywords = reverse(sortBy(keywords, (keyword) => keyword.count));
//       let reArrangment = [
//         ["Genres", maps.genres],
//         ["Moods", maps.moods],
//         ["Themes", maps.themes],
//         ["Artist", maps.performedBy],
//         ["Keywords", keywords],
//       ];
//       // @ts-ignore
//       reArrangment = filter(reArrangment, (rearrange) => {
//         return rearrange[1] && rearrange[1].length > 0;
//       });
//       // @ts-ignore
//       setFilters(reArrangment);
//     }
//   }, [suggestions]);

//   const triggerSearch = (search: string) => {
//     setFreeSearch(search);
//     if (search !== "") {
//       dispatch(setLoadingStatus(true));
//       dispatch(fetchExtraMappings(search));
//     } else {
//       removeSuggestion();
//     }
//   };

//   const searchOnEnter = (event) => {
//     if (event.key === "Enter" || event.keyCode === 13) {
//       triggerFreeSearch(event.target.value);
//     }
//   };

//   const triggerFreeSearch = (searchTerm: string) => {
//     if (searchTerm !== "") {
//       dispatch(setLoadStatus(true));
//       if (isUrl(searchTerm)) {
//         const checkYoutubeRegex =
//           /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)/i;
//         if (checkYoutubeRegex.test(searchTerm)) {
//           const regex =
//             /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([\w-]{11})(?:\S+)?$/;
//           const youtubeId = searchTerm.replace(regex, "$1");
//           const url = `https://www.youtube.com/watch?v=${youtubeId}`;
//           search.query = [
//             {
//               key: url,
//               value: `url:${url}`,
//               type: "similar",
//             },
//           ];
//         } else {
//           search.query = [
//             {
//               key: searchTerm,
//               value: `url:${searchTerm}`,
//               type: "similar",
//             },
//           ];
//         }
//         search.sort = null;
//       } else {
//         search.query.push({
//           key: searchTerm,
//           value: searchTerm,
//           type: "free",
//         });
//         search.sort = null;
//       }
//       search.page = 1;
//       dispatch(updateQuery(search));
//       dispatch(fetchTracks(search));
//       setTimeout(() => {
//         setFreeSearch("");
//       }, 310);
//       removeSuggestion();
//     }
//   };

//   const removeSuggestion = () => {
//     dispatch(setLoadingStatus(false));
//     dispatch(emptySuggestions(true));
//     setFilters([]);
//   };

//   const isUrl = (s) => {
//     var regexp =
//       /(http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
//     return regexp.test(s);
//   };

//   return (
//     <div className="auto-suggest-drop-down">
//       <Row style={{ border: "none" }} gutter={[16, 16]}>
//         <Col xxl={18} xl={18} lg={18} md={24} xs={24} className="p-0">
//           <DebounceInput
//             minLength={2}
//             debounceTimeout={300}
//             onChange={(event) => triggerSearch(event.target.value)}
//             className="suggestion-input"
//             placeholder={
//               !isSFX
//                 ? isSyncHit
//                   ? "Enter a keyword to seach..."
//                   : "Enter a keyword, YouTube link, or Spotify song link…"
//                 : "Search by keyword to find animal sounds, background noises, vehicles, etc."
//             }
//             value={freeSearch}
//             forceNotifyByEnter={false}
//             onKeyDown={(e) => searchOnEnter(e)}
//           />
//           <div className="suggestion-loader">
//             <Audio
//               height="30"
//               width="30"
//               color="#C1D72E"
//               ariaLabel="audio-loading"
//               wrapperStyle={{}}
//               wrapperClass="wrapper-class"
//               // @ts-ignore
//               visible={false}
//             />
//             {!isSFX &&
//               !loading &&
//               suggestions.length > 0 &&
//               freeSearch !== "" && (
//                 <MdCancel onClick={removeSuggestion} size={32} />
//               )}
//           </div>
//           {!isSFX && suggestions.length > 0 && freeSearch !== "" && (
//             <div className="suggestions">
//               {filters.map((filter) => {
//                 return (
//                   <Row key={`autoSuggest-${filter[0]}`} gutter={[8, 8]}>
//                     <Col md={2} sm={4} xs={6} className="filter-title">
//                       {filter[0]}
//                     </Col>
//                     <Col md={22} sm={20} xs={18} className="filter-suggestion">
//                       <FilterList
//                         type={filter[0]}
//                         list={filter[1]}
//                         key={filter[0]}
//                       />
//                     </Col>
//                   </Row>
//                 );
//               })}
//             </div>
//           )}
//         </Col>
//         <Col
//           xxl={6}
//           xl={6}
//           lg={6}
//           md={24}
//           xs={24}
//           className="p-0 mob-flex-center"
//           style={{ display: "flex", justifyContent: "flex-end" }}
//         >
//           <Button
//             type="primary"
//             className="txt-search-btn"
//             onClick={(e) => triggerFreeSearch(freeSearch)}
//             loading={tLoading}
//           >
//             Search
//             <Image src={SearchIcon} width={32} alt="search" />
//           </Button>
//           {isSFX || isSyncHit ? <></> : <UploadTrack />}
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default AutoSuggest;

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Audio } from "react-loader-spinner";
import { useSelector, useDispatch } from "react-redux";
import { Row, Col, Button } from "antd";
import { DebounceInput } from "react-debounce-input";
import { MdCancel } from "react-icons/md";
import { AppDispatch, RootState } from "../../store";
import FilterList from "./FilterList";
import {
  setLoadingStatus,
  emptySuggestions,
  updateQuery,
} from "../../store/searchSlice";
import { setLoadStatus } from "../../store/tracksSlice";
import {
  cloneDeep,
  compact,
  filter,
  findIndex,
  flatten,
  groupBy,
  isEmpty,
  merge,
  reverse,
  sortBy,
} from "lodash";
import { fetchExtraMappings } from "../../store/services/mappings";
import { fetchTracks } from "../../store/services/track";
import UploadTrack from "./UploadTrack";
import SearchIcon from "../../images/redesign/ai-search.svg";

const AutoSuggest = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { suggestions, loading, isSFX } = useSelector(
    (state: RootState) => state.search
  );
  const { isSyncHit } = useSelector((state: RootState) => state.stores);
  const tLoading = useSelector((state: RootState) => state.tracks.loading);
  const [freeSearch, setFreeSearch] = useState("");
  const [filters, setFilters] = useState([]);
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  useEffect(() => {
    if (!isEmpty(suggestions)) {
      const sortSuggestions = reverse(
        sortBy(suggestions, (suggestion) => {
          return suggestion.count;
        })
      );
      const maps = groupBy(sortSuggestions, (map) => map.type);
      let keywords = compact(flatten([maps.keywords]));
      keywords = reverse(sortBy(keywords, (keyword) => keyword.count));
      let reArrangment = [
        ["Genres", maps.genres],
        ["Moods", maps.moods],
        ["Themes", maps.themes],
        ["Artist", maps.performedBy],
        ["Keywords", keywords],
      ];
      // @ts-ignore
      reArrangment = filter(reArrangment, (rearrange) => {
        return rearrange[1] && rearrange[1].length > 0;
      });
      // @ts-ignore
      setFilters(reArrangment);
    }
  }, [suggestions]);

  const triggerSearch = (search: string) => {
    setFreeSearch(search);
    if (search !== "") {
      dispatch(setLoadingStatus(true));
      dispatch(fetchExtraMappings(search));
    } else {
      removeSuggestion();
    }
  };

  const searchOnEnter = (event) => {
    if (event.key === "Enter" || event.keyCode === 13) {
      triggerFreeSearch(event.target.value);
    }
  };

  const triggerFreeSearch = (searchTerm: string) => {
    if (searchTerm !== "") {
      dispatch(setLoadStatus(true));
      if (isUrl(searchTerm)) {
        const checkYoutubeRegex =
          /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)/i;
        if (checkYoutubeRegex.test(searchTerm)) {
          const regex =
            /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([\w-]{11})(?:\S+)?$/;
          const youtubeId = searchTerm.replace(regex, "$1");
          const url = `https://www.youtube.com/watch?v=${youtubeId}`;
          search.query = [
            {
              key: url,
              value: `url:${url}`,
              type: "similar",
            },
          ];
        } else {
          search.query = [
            {
              key: searchTerm,
              value: `url:${searchTerm}`,
              type: "similar",
            },
          ];
        }
        search.sort = null;
      } else {
        search.query.push({
          key: searchTerm,
          value: searchTerm,
          type: "free",
        });
        search.sort = null;
      }
      search.page = 1;
      dispatch(updateQuery(search));
      dispatch(fetchTracks(search));
      setTimeout(() => {
        setFreeSearch("");
      }, 310);
      removeSuggestion();
    }
  };

  const removeSuggestion = () => {
    dispatch(setLoadingStatus(false));
    dispatch(emptySuggestions(true));
    setFilters([]);
  };

  const isUrl = (s) => {
    var regexp =
      /(http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return regexp.test(s);
  };

  return (
    <div className="auto-suggest-drop-down">
      <div className="search-row">
        <div className="search-input-wrapper">
          <DebounceInput
            minLength={2}
            debounceTimeout={300}
            onChange={(event) => triggerSearch(event.target.value)}
            className="suggestion-input"
            placeholder={
              !isSFX
                ? isSyncHit
                  ? "Enter a keyword to seach..."
                  : "Enter a keyword, YouTube link, or Spotify song link…"
                : "Search by keyword to find animal sounds, background noises, vehicles, etc."
            }
            value={freeSearch}
            forceNotifyByEnter={false}
            onKeyDown={(e) => searchOnEnter(e)}
          />
          <div className="suggestion-loader">
            <Audio
              height="30"
              width="30"
              color="#C1D72E"
              ariaLabel="audio-loading"
              wrapperStyle={{}}
              wrapperClass="wrapper-class"
              // @ts-ignore
              visible={false}
            />
            {!isSFX &&
              !loading &&
              suggestions.length > 0 &&
              freeSearch !== "" && (
                <MdCancel onClick={removeSuggestion} size={32} />
              )}
          </div>
          {!isSFX && suggestions.length > 0 && freeSearch !== "" && (
            <div className="suggestions">
              {filters.map((filter) => {
                return (
                  <Row key={`autoSuggest-${filter[0]}`} gutter={[8, 8]}>
                    <Col md={2} sm={4} xs={6} className="filter-title">
                      {filter[0]}
                    </Col>
                    <Col md={22} sm={20} xs={18} className="filter-suggestion">
                      <FilterList
                        type={filter[0]}
                        list={filter[1]}
                        key={filter[0]}
                      />
                    </Col>
                  </Row>
                );
              })}
            </div>
          )}
        </div>
        <div className="search-buttons">
          <Button
            type="primary"
            className="txt-search-btn"
            onClick={(e) => triggerFreeSearch(freeSearch)}
            loading={tLoading}
          >
            Search
            <Image src={SearchIcon} width={32} alt="search" />
          </Button>
          {isSFX || isSyncHit ? <></> : <UploadTrack />}
        </div>
      </div>
    </div>
  );
};

export default AutoSuggest;
