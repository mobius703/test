import React from "react";

const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const dialogStyle = {
  background: "#fff",
  borderRadius: 8,
  padding: "24px 32px",
  minWidth: 260,
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  textAlign: "center",
  fontWeight: 600,
};

export const ScreenLockDialog = ({ open, message = "検索中です..." }) => {
  if (!open) {
    return null;
  }

  return (
    <div style={overlayStyle} role="dialog" aria-modal="true" aria-label="loading-dialog">
      <div style={dialogStyle}>{message}</div>
    </div>
  );
};
