import React from "react";
import { useMutation } from "@apollo/client/react";

import { gql } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!, $password: String!) {
    createUser(
      input: {
        name: $name
        authProvider: { credentials: { email: $email, password: $password } }
      }
    ) {
      id
      name
      email
    }
  }
`;

function CreateUserForm() {
  const naviage = useNavigate();
  const [createUser, { loading, error, data }] = useMutation(CREATE_USER);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const result = await createUser({
        variables: {
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
        },
      });

      console.log("Created user:", result.data.createUser);
      naviage("/login");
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
        <h3>Sign up</h3>
        <form onSubmit={handleSubmit} style={{ width: "30vw" }}>
          <div className="form-group mb-2">
            <label for="name">Name</label>
            <input
              id="name"
              name="name"
              placeholder="Name"
              required
              class="form-control"
            />
          </div>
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
            {loading ? "Creating..." : "Sign Up"}
          </button>
          {error && <p>Error: {error.message}</p>}
        </form>
      </div>
    </div>
  );
}

export default CreateUserForm;
