import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

function DataFetcher({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);
    setData(null);

    const fetchData = async () => {
      try {
        const response = await axios(url);
        if (isMounted) setData(response);
      } catch (error) {
        setError(error.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return children({ data, loading, error });
}

DataFetcher.propTypes = {
  url: PropTypes.string.isRequired,
  children: PropTypes.func.isRequired,
};

export default DataFetcher;
