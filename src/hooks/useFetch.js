import { useCallback, useEffect, useState } from "react";

import api, { getErrorMessage } from "../api/client";

/** Get data from the API. Old data stays visible while the next page loads. */
export default function useFetch(url, params) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [version, setVersion] = useState(0);
  const query = JSON.stringify(params ?? {});

  useEffect(() => {
    const controller = new AbortController();
    setState((old) => ({ ...old, error: null, loading: true }));
    api
      .get(url, { params: JSON.parse(query), signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (controller.signal.aborted) return; // a newer request replaced this one
        setState({ data: null, error: getErrorMessage(error), loading: false });
      });
    return () => controller.abort();
  }, [url, query, version]);

  const reload = useCallback(() => setVersion((old) => old + 1), []);
  const setData = useCallback((data) => setState((old) => ({ ...old, data })), []);
  return { ...state, reload, setData };
}
