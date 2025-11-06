import PropTypes from 'prop-types'

const Gender = ({gender, setGender}) => {
  return (
    <div className=" flex gap-5 ml-5">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === "male"}
              onChange={(event) => setGender(event.target.value)}
            />
            male
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === "female"}
              onChange={(event) => setGender(event.target.value)}
            />
            female
            
          </div>
  )
}

Gender.propTypes = {
    gender:PropTypes.node,
    setGender:PropTypes.func
}

export default Gender