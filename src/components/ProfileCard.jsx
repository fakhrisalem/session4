import PropTypes from 'prop-types';

const ProfileCard = ({ name = "Guest", age, role = "Member", isOnline }) => {
  return (
    <div className="card-wrapper">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Role: {role}</p>
      <p>{isOnline ? "🟢 Online" : "🔴 Offline"}</p>
    </div>
  );
};

ProfileCard.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number.isRequired,
  role: PropTypes.string,
  isOnline: PropTypes.bool
};

export default ProfileCard;