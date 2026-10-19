import { useState, useRef } from 'react'
import Navbar from './navbar'
import defaultProfile from '../images/profile.png'
import logo from '../images/logo.png'
import {
  Camera,
  RotateCcw,
  CheckCircle,
  ShieldCheck,
  Edit3,
  Save,
  Mail,
  User,
  Trash2
} from 'lucide-react'

const Profile = ({ profile, onUpdateProfile, onDeleteProfile, pageNav }) => {
  // My state to hold personal profile details
  const [formData, setFormData] = useState({
    name: profile?.name || 'Richard Barnett',
    email: profile?.email || '123@sun.ac.za',
    bio: profile?.bio || 'Tracking my monthly budget and personal savings with Hydra.',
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
            <h1 className="hydra-page-title">Personal Profile & Photo ID</h1>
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

        {/* Profile Card & Info Layout */}
        <div className="profile-grid">
          {/* Photo ID Card (without barcode) */}
          <div className="photo-id-card-wrapper">
            <div className="photo-id-card">
              {/* Card Top Header */}
              <div className="card-top-bar">
                <div className="card-brand">
                  <img src={logo} alt="Hydra" className="card-logo-mini" />
                  <div>
                    <span className="card-uni-title">HYDRA BUDGETING</span>
                    <span className="card-sub-title">MEMBER PHOTO ID</span>
                  </div>
                </div>
                <div className="card-chip">
                  <div className="chip-gold"></div>
                </div>
              </div>

              {/* Card Body */}
              <div className="card-main-content">
                {/* Photo frame with upload buttons */}
                <div className="card-photo-box">
                  <img
                    src={currentDisplayPhoto}
                    alt={formData.name}
                    className="card-photo-img"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = defaultProfile
                    }}
                  />
                  <div className="photo-controls">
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
                </div>

                {/* Card Details */}
                <div className="card-details">
                  <div className="detail-item">
                    <span className="detail-label">FULL NAME</span>
                    <span className="detail-value highlight">{formData.name}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">EMAIL ADDRESS</span>
                    <span className="detail-value" style={{ fontSize: '13px' }}>{formData.email}</span>
                  </div>

                  <div className="detail-row">
                    <div className="detail-item">
                      <span className="detail-label">MEMBER STATUS</span>
                      <span className="detail-value" style={{ color: '#34d399' }}>Active</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">JOINED</span>
                      <span className="detail-value">2026</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer (without barcode) */}
              <div className="card-footer-bar" style={{ justifyContent: 'center' }}>
                <div className="card-security-badge" style={{ flexDirection: 'row', gap: '8px', alignItems: 'center' }}>
                  <ShieldCheck size={18} className="shield-icon" />
                  <span style={{ fontSize: '11px', letterSpacing: '0.8px' }}>HYDRA VERIFIED MEMBER</span>
                </div>
              </div>
            </div>

            <p className="photo-help-text">
              <Camera size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              Click <strong>Change Photo</strong> to upload a photo ID from your device, or <strong>Reset</strong> to restore the default.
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
                    <span className="meta-val font-semibold">{formData.name}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Email:</span>
                    <span className="meta-val">{formData.email}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Account Status:</span>
                    <span className="meta-val" style={{ color: '#34d399', fontWeight: 600 }}>Active Member</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Default Currency:</span>
                    <span className="meta-val font-semibold">South African Rand (R)</span>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="meta-label" style={{ display: 'block', marginBottom: '6px' }}>Personal Budget Notes:</label>
                  <p style={{ color: '#cbd5e1', fontSize: '13.5px', lineHeight: '1.5', margin: 0 }}>
                    {formData.bio}
                  </p>
                </div>

                {/* Delete Account Section (replaces reset sample data) */}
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

