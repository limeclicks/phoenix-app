import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import { Row, Col, Skeleton } from "antd";
import { AppDispatch, RootState } from "../../store";
import { fetchFavorites } from "../../store/services/auth";
import { times } from "lodash";
const Track = dynamic(() => import("../SearchTracks/Track"), {
  ssr: false,
});
const Favorites = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, favorites, loading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    if (user && user.favoritesMusic.length > 0) {
      dispatch(fetchFavorites());
    }
  }, [user]);

  return (
    <>
      <h2
        style={{
          marginBottom: "7px",
          fontWeight: "500",
          lineHeight: "1.2",
          fontSize: "28px",
        }}
      >
        Favorites ({favorites.length})
      </h2>
      {!loading && favorites.length !== 0 && (
        <>
          <Row>
            <Col lg={16} md={12} sm={8} xs={24}>
              <div
                style={{ color: "#6e7377", paddingLeft: "25px" }}
                className="sortingHeading"
              >
                <div className="sortingArtistName">Title/Artist</div>
              </div>
            </Col>
            <Col lg={8} md={12} sm={16} xs={24}>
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
        {favorites.map((track) => (
          <Track music={track} key={track.id} />
        ))}
        {loading && favorites.length === 0 && (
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
        {!loading && favorites.length === 0 && (
          <h4
            style={{
              marginBottom: "7px",
              fontWeight: "500",
              lineHeight: "1.2",
              textAlign: "center",
              fontSize: "28px",
            }}
          >
            No Tracks Found
          </h4>
        )}
      </div>
    </>
  );
};

export default Favorites;
