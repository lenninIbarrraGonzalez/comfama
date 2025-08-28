// src/utils/idaptive.ts
import React, { useEffect, useState } from 'react';
import { IdaptiveAuth } from '@comfama/comfama-idaptive-auth';

export const idaptiveAuth = new IdaptiveAuth(
  process.env.GATSBY_REDIRECT_URI!,   // nota el prefijo GATSBY_
  process.env.GATSBY_AUTH_ENDPOINT!,
  process.env.GATSBY_TOKEN_ENDPOINT!,
  process.env.GATSBY_CLIENT_ID!,
  process.env.GATSBY_CLIENT_SECRET!,
  'comfama_idaptive'
);


// 2️⃣ Use it inside any React component
const IdaptiveComponent = () => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    idaptiveAuth
      .getToken()            // Attempts silent login / refresh
      .then(setToken)
      .catch(console.error);
  }, []);

  const handleLogin = () => {
    idaptiveAuth.login();    // Redirects to Comfama SSO
  };

  const handleLogout = () => {
    idaptiveAuth.logout();   // Clears tokens & storage
    setToken(null);
  };

  return (
    <div>
      {token ? (
        <>
          <p>Welcome! Token: {token.slice(0, 20)}...</p>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <button onClick={handleLogin}>Login with Comfama</button>
      )}
    </div>
  );
};

export default IdaptiveComponent;