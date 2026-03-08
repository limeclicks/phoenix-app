import { Button, Divider, Space } from "antd";
import React, { useEffect } from "react";
import AlertBox from "../../General/AlertBox";
import PartnerStyles from "../../../styles/Parner.module.scss";
import { useDispatch } from "react-redux";
import { setShowAddMusicModal } from "../../../store/artistSlice";
import MusicTable from "./MusicTable";
import AddMusicAlbumModal from "./AddMusicAlbumModal";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { isEmpty } from "lodash";
import { setNotification } from "../../../store/notificationSlice";
import { useRouter } from "next/router";
import { UploadOutlined } from "@ant-design/icons";

const Music = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, collaborator, loading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    if (user && user.collaborators) {
      const hasProWriter = user.collaborators.some((collaborator: any) => {
        return (
          collaborator.collaborator.type === "writer" &&
          collaborator.collaborator.pro &&
          collaborator.collaborator.pro.trim() !== ""
        );
      });

      if (!hasProWriter && isEmpty(user?.writerPRO)) {
        router.push("/artists/partner");
        dispatch(
          setNotification({
            message: "One Writer with PRO Required!",
            description: "Please add one writer with PRO details.",
            type: "error",
          })
        );
      }
    }
  }, [user]);

  const openMusicAlbumModal = () => {
    dispatch(setShowAddMusicModal(true));
  };

  return (
    <div className={PartnerStyles.partner}>
      <div
        // className='mt-4 mb-5'
        style={{ marginTop: "1.5rem", marginBottom: "3rem" }}
      >
        <AlertBox>
          <h3>Create new albums and upload tracks to your portal</h3>
          <p>
            You and your collaborators must own 100% of the master and
            publishing rights to the music you&apos;re submitting.{" "}
            <span>No covers or samples please.</span>
          </p>
          <p>
            When uploading tracks, please review your track names. Tracks should
            be edited to include what you would like them displayed as Ex:{" "}
            <span>&ldquo;Track Name master WAV&rdquo;</span> should be edited to{" "}
            <strong>
              <i>&ldquo;Track Name&rdquo;</i>
            </strong>
            .
          </p>
          <p>
            Our clients love Instrumental and alternative versions, stems, SFX &
            SF. If you have any of these, please upload them as well. Stems can
            be uploaded within the same album as the main versions live. If
            you&apos;re also uploading stems, please make sure to describe it
            under the track name. Ex:{" "}
            <strong>
              <i>&ldquo;Track Name (STEM-Strings Only)&rdquo;</i>
            </strong>
          </p>
          <p>
            If tracks are explicit, please mark as such in the title. Please
            include a clean version.
          </p>
          <h3>Representation and Warranty:</h3>
          <p>
            By submitting any musical composition under this agreement, the
            Artist represents and warrants that the composition is wholly
            original and created solely by the Artist, without the use of
            Generative AI and free and clear of samples or original works by
            others not party to this Agreement. The Artist further agrees to
            provide documentation or evidence of their creative process if
            requested by the Company to verify compliance with this clause.
          </p>
          <h3>Acknowledgment:</h3>
          <p>
            The Artist acknowledges that this clause is essential to preserving
            the integrity, authenticity, and originality of works accepted under
            this agreement and agrees to comply fully with its terms
          </p>
        </AlertBox>
      </div>

      <div
        // className="mb-5"
        style={{ marginBottom: "3rem" }}
      >
        <div className={PartnerStyles.header}>
          <h1 style={{ marginBottom: "14px" }}>Albums</h1>
          <Button
            disabled={collaborator ? !collaborator?.invite?.canModify : false}
            onClick={openMusicAlbumModal}
            type="primary"
          >
            Create an album
          </Button>
          <Space>
            {user?.isLabel && (
              <Button
                type="primary"
                disabled={
                  collaborator ? !collaborator?.invite?.canModify : false
                }
                onClick={() => router.push("/artists/music/bulk-uploader")}
                icon={<UploadOutlined />}
              >
                Bulk Upload
              </Button>
            )}
            {/* <Button
              disabled={collaborator ? !collaborator?.invite?.canModify : false}
              onClick={openMusicAlbumModal}
              type="primary"
            >
              Create an album
            </Button> */}
          </Space>
        </div>
        <Divider />
        <div>
          <MusicTable />
        </div>
      </div>

      <AddMusicAlbumModal />
    </div>
  );
};

export default Music;
