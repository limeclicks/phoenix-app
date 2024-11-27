import React, { useState } from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import ProfileInfo from '../../components/Artists/profile/ProfileInfo';
import ContactInfo from '../../components/Artists/profile/ContactInfo';
import PaymentInfo from '../../components/Artists/profile/PaymentInfo';
import TaxInfo from '../../components/Artists/profile/TaxInfo';
import Security from '../../components/profile/Security';
import SocialMediaInfo from '../../components/Artists/profile/SocialMediaInfo';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { ProfileTabs, setActiveTab } from '../../store/artistSlice';
import { useDispatch } from 'react-redux';



const Profile = () => {
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const { activeTab } = useSelector((state: RootState) => state.artist);
  const onChange = (key: string) => {
    if(canNavigate(key)) {
      dispatch(setActiveTab(key));
    }
  };

  const canNavigate = (key) => {
    switch(key) {
      case ProfileTabs.Social: 
        if (!(user?.email && user?.avatar)) {
          return false;
        }

        return true;
      case ProfileTabs.Contact:
        if (!(user?.email && user?.avatar)) {
          return false;
        }
        return true;

      case ProfileTabs.Payment: 
        if (!(user?.email && user?.avatar && user?.address && user?.country && user?.postal)) {
          return false
        }

        return true;
      default: 
        return true;
    }
  }
  
  const items: TabsProps['items'] = [
    {
      key: ProfileTabs.Profile,
      label: 'Profile Info',
      children: <ProfileInfo activeTab={activeTab}/>,
    },
    {
      key: ProfileTabs.Social,
      label: 'Social Info',
      children: <SocialMediaInfo activeTab={activeTab}/>,
    },
    {
      key: ProfileTabs.Contact,
      label: 'Contact Info',
      children: <ContactInfo activeTab={activeTab}/>,
    },
    // {
    //   key: ProfileTabs.Payment,
    //   label: 'Payment Info',
    //   children: <PaymentInfo activeTab={activeTab}/>,
    // },
    // {
    //   key: ProfileTabs.Tax,
    //   label: 'Tax Info',
    //   children: <TaxInfo activeTab={activeTab}/>,
    // },
    {
      key: ProfileTabs.Security,
      label: 'Security',
      children: <Security disabled={collaborator ? !collaborator?.invite?.canModify : false}/>,
    },
  ];

  return (
    <ArtistLayout step={1} page='profile'>
      <div>
        <Tabs defaultActiveKey={ProfileTabs.Profile} items={items} onChange={onChange} size='large' activeKey={activeTab}/>
      </div>
    </ArtistLayout>
  )
};

export default Profile;
