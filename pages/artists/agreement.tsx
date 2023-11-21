import React from 'react';
import type { MenuProps } from 'antd';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import { useDispatch } from 'react-redux';
import { updateAgreementStatus } from '../../store/services/artist';
import ConditionallyRender from '../../components/General/ConditionallyRender';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useRouter } from 'next/router';
import { DownloadOutlined } from '@ant-design/icons';
import { downloadAgreement } from '../../store/services/download';
import jsPDF from 'jspdf';
import dynamic from 'next/dynamic';

const Agreement = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const agreement = user?.agreement;

  const ArtistAgreement = dynamic(()=> import("../../components/Artists/Agreement"),{ssr:false});

  return (
    <ArtistLayout step={0} page='agreement'>
      <ArtistAgreement />
    </ArtistLayout>
  )
};

export default Agreement;