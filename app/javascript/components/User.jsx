import { gql } from "@apollo/client";
import React from "react";
import query from "../gql/useQuery.js";
import { useLoaderData, useParams, useRouteLoaderData } from "react-router-dom";

function GET_USER(user_id, current_user_id) {
  return gql`
    {
      user(id: ${user_id}) {
        id
        relationships(followerId: ${user_id}, followeeId: ${current_user_id}) {
          followeeId
        }
      }
    }
  `;
}

function UserFollowButton(data) {
  if (data.user.relationships.length < 1) {
    return <button onClick={() => followUser(data)}>Follow User</button>;
  }
}
function User() {
  const params = useParams();
  const user_page_id = params.id;

  const ld = useRouteLoaderData("requireAuth");
  const { loading, error, data } = query(
    GET_USER(user_page_id, ld.user.userId),
  );
  function userFiew() {
    if (loading) {
      return <h1>Loading user</h1>;
    } else if (error) {
      return <h1>Error</h1>;
    } else {
      return (
        <>
          <h1>{data.user.id}</h1>
          {UserFollowButton(data)}
        </>
      );
    }
  }

  return <>{userFiew()}</>;
}

export default User;
