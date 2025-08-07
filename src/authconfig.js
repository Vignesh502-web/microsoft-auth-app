// src/authConfig.js
export const msalConfig = {
  auth: {
    clientId: "YOUR_CLIENT_ID_HERE", // Replace with your actual Client ID
    authority: "https://login.microsoftonline.com/common",
    redirectUri: "http://localhost:5173",
  },
};
