import React, { useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import Tweet from "./Tweet.jsx";
import { gql } from "@apollo/client";
import { useNavigate, useRevalidator } from "react-router-dom";
import query from "../gql/useQuery.js";

const GET_FEED = gql`
  {
    feed {
      id
      title
      body
      user {
        id
        name
      }
    }
  }
`;

function Feed() {
  const { loading, error, data } = query(GET_FEED);

  function feedView() {
    if (loading) {
      return <h1>Loading feed</h1>;
    } else if (error) {
      return <h1>Error</h1>;
    } else {
      return data.feed.map((feed) => {
        return (
          <Tweet
            user_name={feed.user.name}
            user_id={feed.user.id}
            tweet_title={feed.title}
            tweet_body={feed.body}
          />
        );
      });
    }
  }

  return (
    <div className="vw-100 mt-5 mb-5 d-flex flex-column align-items-center justify-center">
      {feedView()}
    </div>
  );
}

export default Feed;
