import PropTypes from "prop-types";

function withLoading(WrappedComponent) {
  const Loading = (props) => {
    const { isLoading, ...restProps } = props;

    if (isLoading) return <div>Loading....</div>;

    return <WrappedComponent {...restProps} />;
  };

  /* PropTypes */
  Loading.propTypes = {
    isLoading: PropTypes.bool.isRequired,
  };

  return Loading;
}

export default withLoading;
