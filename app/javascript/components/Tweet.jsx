import React from "react";

function Tweet({ user_name, user_id, tweet_title, tweet_body }) {
  return (
    <div
      className="container shadow-sm bg-white border rounded d-flex flex-column p-3"
      style={{ width: "70%" }}
    >
      <div>{user_name}</div>
      <div>{tweet_body}</div>
    </div>
  );
}

export default Tweet;
