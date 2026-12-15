import { useEffect, useState } from "react";

const initialState = {
  url: null,
  loading: false,
  data: null,
  error: "",
};

export function useData(url) {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    if (!url) {
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error || "Request failed");
        }

        setState({
          url,
          loading: false,
          data: payload,
          error: "",
        });
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setState({
            url,
            loading: false,
            data: null,
            error: requestError.message,
          });
        }
      }
    }

    fetchData();
    return () => controller.abort();
  }, [url]);

  if (!url) {
    return initialState;
  }

  if (state.url !== url) {
    return {
      url,
      loading: true,
      data: null,
      error: "",
    };
  }

  return state;
}