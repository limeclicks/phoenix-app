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
const ChildTracks = dynamic(
  () => import("../../../components/SearchTracks/ChildTracks"),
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
            <meta name="description" content={track.lyrics} />
            <meta name="keywords" content={track.keywords} />
            {window.location.hostname !== process.env.NEXT_PUBLIC_OWN_STORE_URL && (
              <meta name="robots" content="noindex" />
            )}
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
                <ChildTracks />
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
                      <TrackMetaInfo
                        title="Sound Design"
                        collection={track.soundDesign}
                      />
                      <TrackMetaInfo
                        title="Sound Effects"
                        collection={track.soundEffects}
                      />
                      <TrackMetaInfo
                        title="Sub Sound Effects"
                        collection={track.subSoundEffects}
                      />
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
            {track && !track.isSFX && (
              <h3 style={{ marginTop: "25px" }}>Similar Tracks</h3>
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
          </section>
        </div>
      </div>
    </>
  );
};

export default Details;
