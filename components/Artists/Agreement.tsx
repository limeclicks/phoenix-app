import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import ConditionallyRender from '../General/ConditionallyRender';

const Agreement = () => {
  const user = useSelector((state: RootState)=> state.auth.user);
  const agreement = user?.agreement;
  return (
    <ConditionallyRender condition={!!agreement}>
      <div dangerouslySetInnerHTML={{__html: agreement as string }} className='mt-5'></div>
    </ConditionallyRender>
  )
};

export default Agreement;