import defaultProfile from '../images/profile.png'

const Profile = ({ profile }) => {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <img
        src={profile?.photoUrl || defaultProfile}
        alt="Profile"
        style={{ width: '120px', height: '130px', borderRadius: '50%', objectFit: 'cover' }}
      />

      <h2>{profile?.name || 'Richard Barnett'}</h2>

      <p>{profile?.email || 'RichardB26@gmail.com'}</p>
    </div>
  )
}

export default Profile
