import { useQuery } from "@apollo/client/react";

function query(QUERY) {
  const token = localStorage.getItem("authToken");
  const { loading, error, data } = useQuery(QUERY, {
    fetchPolicy: "network-only",
    context: {
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  });

  return { loading, error, data };
}

export default query;
