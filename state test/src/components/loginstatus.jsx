import { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>Login Status</h2>

      {!isLoggedIn ? (
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
      ) : (
        <>
          <p>Welcome back!</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;