import React, { FC, PropsWithChildren, ReactElement } from 'react';

interface ConditionallyRenderProps extends PropsWithChildren {
  condition: boolean;
  fallback?: ReactElement
}

const ConditionallyRender: FC<ConditionallyRenderProps> = ({ condition, fallback, children }) => {
  if (condition) {
    return <>{children}</>
  }

  if (fallback) {
    return <>{fallback}</>
  }

  return <></>
}

export default ConditionallyRender;
