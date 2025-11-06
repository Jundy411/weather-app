import PropTypes from "prop-types";

const FullName = ({ fullName, setFullName }) => {
  return (
    <input
      type="text"
      name="firstname"
      placeholder="input first Name"
      value={fullName}
      onChange={(event) => setFullName(event.target.value)}
      required
      className=" px-3 py-1 outline-none border"
    />
  );
};

FullName.propTypes = {
  fullName: PropTypes.node,
  setFullName: PropTypes.func,
};

export default FullName;
