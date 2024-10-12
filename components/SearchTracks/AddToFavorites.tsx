import { cloneDeep, find, uniq } from "lodash";
import React, { useEffect, useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { RiHeartsFill } from "react-icons/ri";
import { AppDispatch, RootState } from "../../store";
import { updateProfile } from "../../store/services/auth";
import AuthRequired from "../Auth/AuthRequired";
import { recordEvent } from "../../store/services/events";

interface FavoritesProps {
  id: number;
}

const AddToFavorites = ({ id }: FavoritesProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [exists, setExists] = useState(false);

  useEffect(() => {
    if (user) {
      const exists = find(user.favoritesMusic, (fav) => {
        return fav === id;
      });
      if (exists) {
        setExists(true);
      } else {
        setExists(false);
      }
    }
  }, [user]);

  const updateFavorites = () => {
    if (user) {
      let updatedUser = cloneDeep(user);
      if (exists) {
        updatedUser.favoritesMusic = updatedUser.favoritesMusic.filter(
          (fav) => {
            return fav !== id;
          }
        );
      } else {
        updatedUser.favoritesMusic.push(id);
      }
      updatedUser.favoritesMusic = uniq(updatedUser.favoritesMusic);
      // @ts-ignore
      dispatch(updateProfile(updatedUser));
      dispatch(recordEvent({
        body: {
          eventType: 'favourited',
          trackIds: [id],
        },
        type: 'track'
      }));
    }
  };
  return (
    <AuthRequired action={updateFavorites}>
      <OverlayTrigger
        overlay={<Tooltip>{exists ? "Remove" : "Add"} to favorites</Tooltip>}
      >
        {exists ? (
          <a>
            <RiHeartsFill size={28} color="#C1D72E" />
          </a>
        ) : (
          <a>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22.93"
              height="20.303"
              style={{ position: "relative", top: "3px" }}
              viewBox="0 0 22.93 20.303"
            >
              <g id="icon-add-to-favorites" transform="translate(0.619 0.513)">
                <path
                  id="Shape_185"
                  data-name="Shape 185"
                  d="M181.253,573.9l-7.07-7.281a5.369,5.369,0,0,1-1.031-6.258h0a5.532,5.532,0,0,1,8.8-1.409l1.516,1.382,1.516-1.382a5.532,5.532,0,0,1,8.8,1.409h0a5.36,5.36,0,0,1,.182,4.452"
                  transform="translate(-172.573 -557.365)"
                  fill="#fff"
                  stroke="#6e7377"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Oval_11"
                  data-name="Oval 11"
                  d="M189.254,577.1a5.683,5.683,0,1,0-5.684-5.683A5.683,5.683,0,0,0,189.254,577.1Z"
                  transform="translate(-173.153 -557.807)"
                  fill="none"
                  stroke="#6e7377"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_186"
                  data-name="Shape 186"
                  d="M189.571,568.73v5.684"
                  transform="translate(-173.469 -557.965)"
                  fill="none"
                  stroke="#6e7377"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
                <path
                  id="Shape_187"
                  data-name="Shape 187"
                  d="M192.254,571.73h-5.683"
                  transform="translate(-173.311 -558.123)"
                  fill="none"
                  stroke="#6e7377"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                />
              </g>
            </svg>
          </a>
        )}
      </OverlayTrigger>
    </AuthRequired>
  );
};

export default AddToFavorites;
