import PropTypes from "prop-types";

const Email = ({ email, setEmail }) => {
  return (
    <input
      type="email"
      name="lastname"
      placeholder="input email"
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      required
      className=" px-3 py-1 outline-none border"
    />
  );
};

Email.propTypes = {
  email: PropTypes.node,
  setEmail: PropTypes.func,
};

export default Email;
