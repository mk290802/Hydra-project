import { useState, useRef } from 'react'
import Navbar from './navbar'
import defaultProfile from '../images/profile.png'
import {
  Camera,
  RotateCcw,
  CheckCircle,
  Edit3,
  Save,
  Mail,
  User,
  Trash2
} from 'lucide-react'

const Profile = ({ profile, onUpdateProfile, onDeleteProfile, pageNav }) => {
  // State to hold personal profile details
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    bio: profile?.bio || '',
    photoUrl: profile?.photoUrl || '',
  })

  // Toggle for editing mode
  const [isEditing, setIsEditing] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const fileInputRef = useRef(null)

  // Handle uploading a custom profile picture
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size is too big. Please select a photo under 2MB.')
        return
      }
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64Photo = event.target?.result
        if (base64Photo) {
          const updated = { ...formData, photoUrl: base64Photo }
          setFormData(updated)
          onUpdateProfile(updated)
          triggerSaveNotice()
        }
      }
      reader.readAsDataURL(file)
    }
  }

  // Reset back to original photo
  const handleResetPhoto = () => {
    const updated = { ...formData, photoUrl: '' }
    setFormData(updated)
    onUpdateProfile(updated)
    triggerSaveNotice()
  }

  // Save updated profile data
  const handleSave = (e) => {
    e.preventDefault()
    onUpdateProfile(formData)
    setIsEditing(false)
    triggerSaveNotice()
  }

  const triggerSaveNotice = () => {
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const currentDisplayPhoto = formData.photoUrl || defaultProfile

  return (
    <div className="hydra-page-container">
      {/* Top Navigation */}
      <Navbar pageNav={pageNav} currentNav="profile" profile={formData} />

      <div className="hydra-content-wrapper">
        {/* Page Header */}
        <div className="page-header-row">
          <div>
            <h1 className="hydra-page-title">Personal Profile</h1>
            <p className="hydra-page-subtitle">
              Manage your personal photo identification and budgeting profile
            </p>
          </div>
          <div className="header-actions">
            {saveSuccess && (
              <span className="save-badge">
                <CheckCircle size={14} /> Profile Saved
              </span>
            )}
            <button
              type="button"
              className="hydra-btn hydra-btn-outline"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? <Save size={16} /> : <Edit3 size={16} />}
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>

        {/* Profile Layout */}
        <div className="profile-grid">
          {/* Avatar / Photo Management */}
          <div className="profile-photo-column">
            <div className="profile-avatar-wrapper">
              <img
                src={currentDisplayPhoto}
                alt={formData.name}
                className="profile-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = defaultProfile
                }}
              />
            </div>

            <div className="photo-controls photo-controls-centered">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className="photo-action-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Upload custom photo"
              >
                <Camera size={13} /> Change Photo
              </button>
              {formData.photoUrl && (
                <button
                  type="button"
                  className="photo-action-btn reset"
                  onClick={handleResetPhoto}
                  title="Reset to default photo"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>

            <p className="photo-help-text">
              <Camera size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              Upload a photo under 2MB, or reset to restore the default.
            </p>
          </div>

          {/* User Details & Edit Panel */}
          <div className="profile-details-column">
            {isEditing ? (
              <form onSubmit={handleSave} className="profile-edit-card">
                <h3 className="section-title">
                  <Edit3 size={18} /> Edit Personal Information
                </h3>

                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-with-icon">
                    <User size={16} />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-with-icon">
                    <Mail size={16} />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>About / Personal Budget Notes</label>
                  <textarea
                    rows={3}
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>

                <div className="form-actions-row">
                  <button type="submit" className="hydra-btn hydra-btn-primary">
                    <Save size={16} /> Save Changes
                  </button>
                  <button
                    type="button"
                    className="hydra-btn hydra-btn-secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info-card">
                <h3 className="section-title">
                  <User size={18} /> Personal Profile
                </h3>
                
                <div className="meta-list">
                  <div className="meta-row">
                    <span className="meta-label">Full Name:</span>
                    <span className="meta-val font-semibold">{formData.name || 'Not set yet'}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Email:</span>
                    <span className="meta-val">{formData.email || 'Not set yet'}</span>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="meta-label" style={{ display: 'block', marginBottom: '6px' }}>Personal Budget Notes:</label>
                  <p style={{ color: '#cbd5e1', fontSize: '13.5px', lineHeight: '1.5', margin: 0 }}>
                    {formData.bio || 'No notes added yet. Click Edit Profile to customize.'}
                  </p>
                </div>

                {/* Delete Account Section */}
                <div className="delete-account-section" style={{ paddingTop: '18px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <h4 style={{ color: '#f87171', margin: '0 0 6px 0', fontSize: '14px', fontWeight: 600 }}>Delete Account</h4>
                  <p style={{ fontSize: '12.5px', color: '#94a3b8', margin: '0 0 14px 0' }}>
                    Permanently delete your user profile and remove all stored accounts, transactions, and budgets.
                  </p>
                  <button
                    type="button"
                    className="hydra-btn hydra-btn-danger-outline"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete your account? This will clear your profile and personal budgeting records.')) {
                        onDeleteProfile()
                      }
                    }}
                  >
                    <Trash2 size={15} /> Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile