import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

const AppSumoSubsInfo = () => {
  const { user, loading } = useSelector((state: RootState) => state.auth);

  const headerStyle: React.CSSProperties = {
    backgroundColor: "#333333",
    color: "#ffffff",
  };

  const cellStyle: React.CSSProperties = {
    padding: "8px",
    border: "1px solid #dddddd",
    textAlign: "left",
  };

  if (loading) {
    return (
      <div className="boxWithShadow">
        <div className="boxHeading">Subscription Details</div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="boxWithShadow">
      <div className="boxHeading">Subscription Details</div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "sans-serif",
          marginTop: "16px",
        }}
      >
        <tbody>
          <tr style={{ backgroundColor: "#ffffff" }}>
            <td style={cellStyle}>Access</td>
            <td style={cellStyle}>Lifetime access</td>
          </tr>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <td style={cellStyle}>License Type</td>
            <td style={cellStyle}>{(user?.appSumoSubTier === 2) ? 'Commercial' : 'Personal'}</td>
          </tr>
          <tr style={{ backgroundColor: "#ffffff" }}>
            <td style={cellStyle}>
              Web streaming on social media (YouTube, Vimeo, Instagram)
            </td>
            <td style={cellStyle}>✔️</td>
          </tr>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <td style={cellStyle}>
              YouTube monetization for your personal account
            </td>
            <td style={cellStyle}>✔️</td>
          </tr>
          <tr style={{ backgroundColor: "#ffffff" }}>
            <td style={cellStyle}>
              Personal video projects, school projects
            </td>
            <td style={cellStyle}>✔️</td>
          </tr>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <td style={cellStyle}>
              {(user?.appSumoSubTier === 2) ? 'Commercial license (Website, social media, web ads)' : 'Limited commercial license (<50 employees)'}
            </td>
            <td style={cellStyle}>✔️</td>
          </tr>
          <tr style={{ backgroundColor: "#ffffff" }}>
            <td style={cellStyle}>SFX library</td>
            <td style={cellStyle}>✔️</td>
          </tr>
        </tbody>
      </table>
      <div style={{ textAlign: 'center', paddingTop: '25px' }} >
        <a className="btn btnMainSmall" href='https://appsumo.com/account/products/' target="_blank" >Manage Subscription</a>
      </div>
    </div>
  );
};

export default AppSumoSubsInfo;
