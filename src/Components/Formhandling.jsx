import { useState } from "react";

function FormHandling() {
  const [loginCred, setLoginCred] = useState({ username: "", password: "" });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setLoginCred((old) => ({ ...old, [name]: value }));
  };

  const login = (e) => {
    e.preventDefault();
    alert("login succesfully");
    console.log(loginCred);
  };

  return (
    <div>
      <form onSubmit={login}>
        <label>Username: </label>&nbsp;
        <input
          type="text"
          name="username"
          value={loginCred.username}
          onChange={inputHandler}
        />
        <br />
        <br />
        <label>Password: </label>&nbsp;
        <input
          type="text"
          name="password"
          value={loginCred.password}
          onChange={inputHandler}
        />
        <br />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default FormHandling;