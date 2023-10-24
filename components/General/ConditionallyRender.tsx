import React from 'react';

const ConditionallyRender = ({ condition, fallback, children }) => {
  if (condition) {
    return <>{children}</>
  }

  if (fallback) {
    return <>{fallback}</>
  }

  return <></>
}

export default ConditionallyRender;
