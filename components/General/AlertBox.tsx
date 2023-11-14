import React from 'react';
import Styles from "../../styles/AlertBox.module.scss";

const AlertBox = ({children}) => {
  return (
    <div className={Styles.alertBox}>
      <div className="alert-box-content">
        <div className="ant-alert-description">
          {children}
        </div>
      </div>
    </div>
  )
};

export default AlertBox;
