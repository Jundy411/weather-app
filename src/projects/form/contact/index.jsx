import PropTypes from "prop-types";

const Contact = ({contact, setContact}) => {
  return (
    <input
      type="number"
      name="number"
      placeholder="input phone"
      value={contact}
      onChange={(event) => setContact(event.target.value)}
      required
      className=" px-3 py-1 outline-none border"
    />
  );
};
Contact.propTypes = {
    contact: PropTypes.node,
    setContact: PropTypes.func,
}
export default Contact;
