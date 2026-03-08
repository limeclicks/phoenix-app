import { Button, Divider, Row } from "antd";
import React, { useEffect } from "react";
import AlertBox from "../../General/AlertBox";
import PartnerStyles from "../../../styles/Parner.module.scss";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { useDispatch } from "react-redux";
import {
  setShowCollaboratorModal,
  setShowPublisherModal,
} from "../../../store/artistSlice";
import AddCollaboratorModal from "./AddCollaboratorModal";
import AddPublisherModal from "./AddPublisherModal";
import CollaboratorsTable from "./CollaboratorsTable";
import PublishersTable from "./PublishersList";
import SelfWriterPROModal from "./SelfWriterPROModal";
import SelfPublisherPROModal from "./SelfPublisherPROModal";

const Partner = () => {
  const { collaborator } = useSelector((state: RootState) => state.auth);
  const { user } = useSelector((state: RootState) => state.auth);

  const dispatch = useDispatch();

  const openCollaboratorModal = () => {
    dispatch(setShowCollaboratorModal(true));
  };

  const openPublisherModal = () => {
    dispatch(setShowPublisherModal(true));
  };

  return (
    <div className={PartnerStyles.partner}>
      <div
        // className="mt-4 mb-5"
        style={{ marginTop: "1.5rem", marginBottom: "3rem" }}
      >
        {/* font-weight: 400;
      margin-bottom: 7px;
      font-size: 24px;
      padding-left: 10px; */}
        <AlertBox>
          <h3
            style={{
              marginBottom: "7px",
              fontSize: "24px",
              fontWeight: "400",
            }}
          >
            Partners in crime
          </h3>
          <p>
            Who&apos;s a collaborator? Anyone who&apos;s associated with this
            your artist(s). Your fellow band members, co-writers, a record label
            rep, or even your manager. Collaborators with an IPI number and PRO
            can be attached to track uploads as writers.
          </p>
          <p>
            All of your co-writers must be invited under the Collaborators
            section and they must accept the agreement before your music becomes
            live to our classification team.
          </p>
          <p>
            We&apos;ve added a section for Publishers. If you have a Publishing
            entity, you must list it here to receive publishing royalties.
          </p>
          Please note that you will not be able to edit a track&apos;s writers
          and publishers after submitting that track for classification. If
          needed, shoot us an email at{" "}
          <a style={{ color: "#0d6efd" }}>artists@audiosocket.com</a> and
          we&apos;ll unlock it.
        </AlertBox>
      </div>

      <div
        // className="mb-5"
        style={{ marginBottom: "3rem" }}
      >
        <div className={PartnerStyles.header}>
          <h1>Writers</h1>
          <Button
            disabled={collaborator ? !collaborator?.invite?.canModify : false}
            onClick={openCollaboratorModal}
            type="primary"
          >
            Add Writer
          </Button>
        </div>
        <Divider />
        <div>
          <CollaboratorsTable />
        </div>
      </div>
      {user?.agreementType?.toLowerCase() === "exclusive" ? null : (
        <>
          <div
            // className="mb-5"
            style={{ marginBottom: "3rem" }}
          >
            <div className={PartnerStyles.header}>
              <h1>Publishers</h1>
              <Button
                disabled={
                  collaborator ? !collaborator?.invite?.canModify : false
                }
                onClick={openPublisherModal}
                type="primary"
              >
                Add Publisher
              </Button>
            </div>
            <Divider />
            <div>
              <CollaboratorsTable isPublisher={true} />
            </div>
          </div>
          {/* <>
          <div className={PartnerStyles.header}>
            <h1>Publishers</h1>
            <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={openPublisherModal} type='primary'>
              Add Publisher
            </Button>
          </div>
          <Divider />
          <div>
            <PublishersTable />
          </div>
        </>       */}
        </>
      )}
      <AddCollaboratorModal />
      {/* <AddPublisherModal /> */}
      <SelfPublisherPROModal />
      <SelfWriterPROModal />
    </div>
  );
};

export default Partner;
