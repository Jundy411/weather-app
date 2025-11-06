import PropTypes from "prop-types";

const Resume = ({ setFile }) => {
  return (
    <input
      type="file"
      name="file"
      id="file"
      onChange={(e) => setFile(e.target.files([0]))}
      placeholder="Enter upload file"
      required
      className=" px-3 py-1 outline-none border"
    />
  );
};

Resume.propTypes = {
  setFile: PropTypes.func,
};

export default Resume;
