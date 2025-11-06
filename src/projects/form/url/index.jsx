import PropTypes from "prop-types";

const Url = ({ url, setUrl }) => {
  return (
    <input
      type="text"
      name="url"
      placeholder="input your url"
      value={url}
      onChange={(event) => setUrl(event.target.value)}
      required
      className=" px-3 py-1 outline-none border"
    />
  );
};

Url.propTypes ={
    url : PropTypes.node,
    setUrl : PropTypes.func
}

export default Url;
