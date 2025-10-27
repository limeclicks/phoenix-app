import React, { useMemo, useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Modal, notification, Form, Select, Input } from 'antd';
import { RootState, AppDispatch } from '../../store';
import { exportPartner } from '../../store/services/playlist';
import { FaExternalLinkAlt } from 'react-icons/fa';

const AUTHORIZED_EMAILS = [
  'matt@flowplay.com',
  'muaaz+acid2@audiosocket.com',
  'tomi@gmail.com'
  // Add more authorized emails here as needed
];

const STATIONS = [
  'electronic',
  'pop',
  'rock',
  'jazz',
  'country',
  'xmas',
  'halloween',
  '80s',
  'disco',
  'soul',
  'hiphop',
  'rb',
  'reggae',
  'summer',
  'world',
  'blues',
];

const ExportPartner: React.FC = () => {
  const { current } = useSelector((state: RootState) => state.playList);
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  const [open, setOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [form] = Form.useForm();

  const isAuthorized = useMemo(
    () => Boolean(user?.email && AUTHORIZED_EMAILS.includes(user.email)),
    [user?.email]
  );

  // Pre-populate form fields when modal opens and values are available
  useEffect(() => {
    if (open && current) {
      form.setFieldsValue({
        station: current.partnerStation || undefined,
        destination: current.partnerDestination || '',
      });
    }
  }, [open, current, form]);

  if (!isAuthorized) return null;

  const handleOpen = () => setOpen(true);
  const handleCancel = () => {
    setOpen(false);
    form.resetFields();
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields(); // throws if invalid
      const { station, destination } = values;

      setIsExporting(true);
      await dispatch(
        exportPartner({
          id: current._id,
          station,
          destination,
        })
      ).unwrap();

      notification.success({
        message: 'Publish Enqueued',
        description:
          'Your playlist has been queued for publishing and will be updated shortly.',
        duration: 4.5,
      });
      setOpen(false);
      form.resetFields();
    } catch (err) {
      if (err && typeof err === 'object') {
        // validation error already highlighted by antd
      } else {
        notification.error({
          message: 'Error Exporting',
          description: 'An error occurred while exporting the playlist.',
          duration: 4.5,
        });
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Button
        className="btn btn-primary btn-theme-color"
        size="large"
        style={{ borderRadius: '20px', padding: '20px' }}
        onClick={handleOpen}
        loading={isExporting}
      >
        <FaExternalLinkAlt /> Publish To Partner
      </Button>

      <Modal
        title="Publish To Partner"
        open={open}
        onCancel={handleCancel}
        confirmLoading={isExporting}
        destroyOnClose
        maskClosable={false}
        footer={[
          <Button
            key="confirm"
            type="primary"
            onClick={handleOk}
            loading={isExporting}
            style={{
              backgroundColor: '#d4e157',
              border: 'none',
              borderRadius: '20px',
              padding: '0 20px',
            }}
          >
            Confirm Publish
          </Button>,
        ]}
      >
        <p style={{ marginBottom: 16 }}>
          Once confirmed, this playlist will be updated on the partner end.
        </p>

        <Form
          form={form}
          layout="vertical"
          name="exportPartnerForm"
          initialValues={{ station: undefined, destination: '' }}
        >
          <Form.Item
            label="Station"
            name="station"
            rules={[{ required: true, message: 'Please select a station' }]}
          >
            <Select
              placeholder="Select a station"
              options={STATIONS.map((s) => ({ label: s, value: s }))}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item
            label="Destination"
            name="destination"
          >
            <Input placeholder="e.g., Rome, London, New York.," />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ExportPartner;
