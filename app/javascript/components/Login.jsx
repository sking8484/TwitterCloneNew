import React from "react";
import { useMutation } from "@apollo/client/react";

import { gql } from "@apollo/client";
import { useNavigate, useRevalidator } from "react-router-dom";

const CREATE_USER = gql`
  mutation CreateUser($email: String!, $password: String!) {
    signIn(input: { credentials: { email: $email, password: $password } }) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

function Login() {
  const naviage = useNavigate();
  const [createUser, { loading, error, data }] = useMutation(CREATE_USER);

  const revalidator = useRevalidator();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const result = await createUser({
        variables: {
          email: formData.get("email"),
          password: formData.get("password"),
        },
      });

      console.log("Created user:", result.data.createUser);
      localStorage.setItem("authToken", result.data.signIn.token);
      revalidator.revalidate();

      naviage("/");
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  return (
    <div
      style={{ height: "90vh" }}
      className="d-flex justify-content-center align-items-center"
    >
      <div
        className="container border rounded p-5 d-flex flex-column justify-content-around align-items-center"
        style={{ width: "50vw", height: "60vh" }}
      >
        <h3>Log in</h3>
        <form onSubmit={handleSubmit} style={{ width: "30vw" }}>
          <div className="form-group mb-2">
            <label for="email">Email</label>
            <input
              name="email"
              id="email"
              type="email"
              placeholder="Email"
              required
              className="form-control"
            />
          </div>

          <div className="form-group mb-2">
            <label for="password">Password</label>
            <input
              className="form-control"
              name="password"
              type="password"
              id="password"
              placeholder="Password"
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary mt-3"
            style={{ width: "100%" }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
          {error && <p>Error: {error.message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;
