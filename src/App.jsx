import { useMsal } from "@azure/msal-react";

const App = () => {
  const { instance } = useMsal();

  const handleLogin = () => {
    instance.loginPopup().catch(e => {
      console.error(e);
    });
  };

  return (
    <div>
      <h1>Microsoft Login</h1>
      <button onClick={handleLogin}>Sign in with Microsoft</button>
    </div>
  );
};

export default App;
