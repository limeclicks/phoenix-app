import React, { useState } from "react";
import { ITrack } from "../../store/tracksSlice";
import Submit from "../Artists/music/Submit";
import Remove from "../Artists/music/Remove";
import { Alert, Tag, Modal, Descriptions } from "antd";
import { FaInfoCircle } from "react-icons/fa";
import EditTrackModal from "../Artists/music/EditTrackModal";

interface ITrackProps {
  track: ITrack;
}

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const TrackArtistIcons = ({ track }: ITrackProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const trackData = track as any;

  const getWriters = () => {
    const writers: { name: string; percentage: string; pro: string; ipi: string }[] = [];
    for (let i = 1; i <= 10; i++) {
      const name = trackData[`writer_${i}_name`];
      if (name) {
        writers.push({
          name,
          percentage: trackData[`writer_${i}_percentage`],
          pro: trackData[`writer_${i}_pro`],
          ipi: trackData[`writer_${i}_cae_ipi`],
        });
      }
    }
    return writers;
  };

  const getPublishers = () => {
    const publishers: { name: string; percentage: string; pro: string; ipi: string }[] = [];
    for (let i = 1; i <= 10; i++) {
      const name = trackData[`publisher_${i}_name`];
      if (name) {
        publishers.push({
          name,
          percentage: trackData[`publisher_${i}_percentage`],
          pro: trackData[`publisher_${i}_pro`],
          ipi: trackData[`publisher_${i}_ipi`],
        });
      }
    }
    return publishers;
  };

  const writers = getWriters();
  const publishers = getPublishers();

  return (
    <>
      {track.processed ? (
        <>
          {track.draft ? (
            <div className="artist-track-actions">
              <Remove id={track.id} />
              <EditTrackModal track={track} />
              <Submit id={track.id} />
              <FaInfoCircle
                size={20}
                style={{ cursor: 'pointer', marginLeft: 8 }}
                onClick={() => setIsModalOpen(true)}
                title="Track Details"
              />
              {track.classified ? (
                <Tag
                  style={{ marginLeft: 8 }}
                  color={track.published ? 'green' : 'red'}
                >
                  {track.published ? 'Published' : 'Unpublished'}
                </Tag>
              ) : null}
            </div>
          ) : (
            <>
              <FaInfoCircle
                size={20}
                style={{ cursor: 'pointer', marginLeft: 8 }}
                onClick={() => setIsModalOpen(true)}
                title="Track Details"
              />
              {track.classified ? (
                <Tag
                  style={{ marginLeft: 8 }}
                  color={track.published ? 'green' : 'red'}
                >
                  {track.published ? 'Published' : 'Unpublished'}
                </Tag>
              ) : null}
            </>
          )}
        </>
      ) : track.processingError ? (
        <div className="artist-track-actions" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Remove id={track.id} />
          <Alert
            className='track-processing-error'
            style={{ textAlign: "center", flex: 1 }}
            message={<>Please re-upload the track. If it still doesn&apos;t work, please contact support at <a href="mailto:artists@audiosocket.com">artists@audiosocket.com</a></>}
            type="error"
          />
        </div>
      ) : (
        <Alert
          className='track-being-processed'
          style={{ textAlign: "center" }}
          message="Track is processing"
          type="info"
        />
      )}

      <Modal
        title="Track Details"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={600}
      >
        <Descriptions bordered column={1} size="small">
          <Descriptions.Item label="Status">
            {track.draft ? 'Draft' : 'Submitted'}
          </Descriptions.Item>
          <Descriptions.Item label="BPM">{trackData.bpm || '-'}</Descriptions.Item>
          <Descriptions.Item label="Tempo">{trackData.tempo || '-'}</Descriptions.Item>
          <Descriptions.Item label="Duration">
            {trackData.duration ? formatDuration(trackData.duration) : '-'}
          </Descriptions.Item>
        </Descriptions>

        {writers.length > 0 && (
          <>
            <h4 style={{ marginTop: 16, marginBottom: 8 }}>Writers</h4>
            <Descriptions bordered column={1} size="small">
              {writers.map((writer, index) => (
                <Descriptions.Item key={index} label={writer.name}>
                  {writer.percentage}% | PRO: {writer.pro || '-'} | IPI: {writer.ipi || '-'}
                </Descriptions.Item>
              ))}
            </Descriptions>
          </>
        )}

        {publishers.length > 0 && (
          <>
            <h4 style={{ marginTop: 16, marginBottom: 8 }}>Publishers</h4>
            <Descriptions bordered column={1} size="small">
              {publishers.map((publisher, index) => (
                <Descriptions.Item key={index} label={publisher.name}>
                  {publisher.percentage}% | PRO: {publisher.pro || '-'} | IPI: {publisher.ipi || '-'}
                </Descriptions.Item>
              ))}
            </Descriptions>
          </>
        )}
      </Modal>
    </>
  );
};

export default TrackArtistIcons;
