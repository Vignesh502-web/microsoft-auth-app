export const msalConfig = {
  auth: {
    clientId: "6792d0b5-d6cf-41f9-bcb4-bd9e285660b5",
    authority: "https://login.microsoftonline.com/cbbf8c52-b5a2-4bfd-a2d4-474413654504",
    redirectUri: "http://localhost:5174",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false
  }
};

export const loginRequest = {
  scopes: ["User.Read"],
};
