import PropTypes from "prop-types";

const About = ({ about, setAbout }) => {
  return (
    <textarea
      name="about"
      id="about"
      rows={10}
      cols={10}
      placeholder="about your self"
      value={about}
      required
      onChange={(e) => setAbout(e.target.value)}
      className=" my-5 outline-none"
    />
  );
};

About.propTypes = {
  about : PropTypes.node,
  setAbout : PropTypes.func
}

export default About;
