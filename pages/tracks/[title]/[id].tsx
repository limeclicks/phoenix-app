import React, { useEffect } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { Button, Row, Col, Skeleton } from "antd";

import { fetchTrack, fetchTracks } from "../../../store/services/track";
import { setLoadStatus } from "../../../store/tracksSlice";
import { cloneDeep, isEmpty, times } from "lodash";
import dynamic from "next/dynamic";
import TrackMetaInfo from "../../../components/SearchTracks/TrackMetaInfo";
const AltVersionTrack = dynamic(
  () => import("../../../components/SearchTracks/AltVersionTrack"),
  {
    ssr: false
  }
);
const Track = dynamic(() => import("../../../components/SearchTracks/Track"), {
  ssr: false
});

const Details: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, tracks, track } = useSelector(
    (state: RootState) => state.tracks
  );
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  useEffect(() => {
    if (router.query.id && !loading) {
      dispatch(setLoadStatus(true));
      search.query = [
        {
          key: `Similar: ${router.query.id}`,
          value: `id:${router.query.id}`,
          type: "similar"
        }
      ];
      dispatch(fetchTrack(router.query.id));
      dispatch(fetchTracks(search));
    }
  }, [router.query.id]);

  return (
    <>
      <Head>
        {!isEmpty(track) && (
          <>
            <title>
              {track.title} | {track.artist} | Audiosocket
            </title>
            <meta name="keywords" content={track.keywords} />
          </>
        )}
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="generalContent">
        <div className="fixed-container">
          <section className="TrackingSection">
            {!isEmpty(track) && (
              <>
                <h1 style={{ display: "inline-block" }}>{track.title}</h1>{" "}
                <h3 style={{ display: "inline-block", marginLeft: "18px" }}>
                  by {track.artist}
                </h3>
                <Track music={track} />
                <hr />
                <h3>Track Info.</h3>
                <Row gutter={16}>
                  <TrackMetaInfo title="ID" collection={[track?.id]} />
                  <TrackMetaInfo
                    title="DURATION"
                    collection={[`${track.duration} sec`]}
                  />
                  {track.isSFX ? (
                    <>
                      <TrackMetaInfo title="Sound Design" collection={track.soundDesign} />
                      <TrackMetaInfo title="Sound Effects" collection={track.soundEffects} />
                      <TrackMetaInfo title="Sub Sound Effects" collection={track.subSoundEffects} />                      
                    </>
                  ) : (
                    <>
                      <>
                        <Col
                          md={3}
                          sm={4}
                          xs={8}
                          className="track-meta-info-head"
                        >
                          <span className="GenresInfoSpan">Explicit</span>
                        </Col>
                        <Col
                          md={5}
                          sm={8}
                          xs={16}
                          className="track-meta-info-value"
                        >
                          {track?.explicit ? "Yes" : "No"}
                        </Col>
                      </>
                      <TrackMetaInfo title="BPM" collection={[track?.bpm]} />
                      <TrackMetaInfo
                        title="TEMPO"
                        collection={[track?.tempo]}
                      />
                      <TrackMetaInfo
                        title="Key"
                        collection={[track?.musicalKey]}
                      />
                      <TrackMetaInfo title="GENRES" collection={track.genres} />
                      <TrackMetaInfo title="MOODS" collection={track.moods} />
                      <TrackMetaInfo title="VOCALS" collection={track.vocals} />
                      <TrackMetaInfo title="THEMES" collection={track.themes} />
                      <TrackMetaInfo
                        title="INSTRUMENTS"
                        collection={track.instruments}
                      />
                    </>
                  )}
                </Row>
                <hr />
              </>
            )}

            {/* <Row className="TracksCard">
              <Col span={24}>
                <Row className="TracksInfoContent ">
                  <Col span={24} className="trackerContainerInfo">
                  <div>
                      <span className="GenresInfoSpan">GENRES</span>
                      <p className="trackContinfo">{track.genres.length > 0 ? track.genres.join(", ") : "N/A"}</p>
                    </div>
                    <div>
                      <span className="GenresInfoSpan">MOODS</span>
                      <p className="trackContinfo">{track.moods.length > 0 ? track.moods.join(", ") : "N/A"}</p>
                    </div>
                    <div>
                      <span className="GenresInfoSpan">VOCALS</span>
                      <p className="trackContinfo"> {track.moods.length > 0 ? track.vocals.join(", ") : "N/A"}</p>
                    </div>
                    <div>
                      <span className="GenresInfoSpan">THEMES</span>
                      <p className="trackContinfo">{track.themes.length > 0 ? track.themes.join(", ") : "N/A"}</p>
                    </div>
                    <div>
                      <span className="GenresInfoSpan">INSTRUMENTS</span>
                      <p className="trackContinfo">{track.moods.length > 0 ? track.instruments.join(", ") : "N/A"}</p>
                    </div>
                  </Col>
                  <Col span={24} className="btnTrackHead">
                    <Button className="btn btnMainLarge">
                      <FaShare /> Share
                    </Button>
                    <Button className="btn btnMainLarge">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14.987"
                        height="14.189"
                        viewBox="0 0 14.987 14.189"
                        style={{ marginRight: "3px", marginBottom: "5px" }}
                      >
                        <g
                          id="icon-download"
                          transform="translate(0.5 13.689) rotate(-90)"
                        >
                          <path
                            id="Shape_111"
                            data-name="Shape 111"
                            d="M7.455,2.737V.608A.592.592,0,0,0,6.881,0H.573A.592.592,0,0,0,0,.608V13.379a.592.592,0,0,0,.573.608H6.881a.592.592,0,0,0,.573-.608V11.251"
                            fill="none"
                            stroke="#1a1c1d"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1"
                          />
                          <path
                            id="Shape_112"
                            data-name="Shape 112"
                            d="M0,0H10.9"
                            transform="translate(2.294 6.994)"
                            fill="none"
                            stroke="#1a1c1d"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1"
                          />
                          <path
                            id="Shape_113"
                            data-name="Shape 113"
                            d="M2.867,0,0,3.041,2.867,6.081"
                            transform="translate(2.294 3.953)"
                            fill="none"
                            stroke="#1a1c1d"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1"
                          />
                        </g>
                      </svg>
                      Lyrics
                    </Button>
                  </Col>
                </Row>
              </Col>
            </Row> */}
            <h3 style={{ marginTop: "25px" }}>Similar Tracks</h3>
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
          </section>
        </div>
      </div>
    </>
  );
};

export default Details;
