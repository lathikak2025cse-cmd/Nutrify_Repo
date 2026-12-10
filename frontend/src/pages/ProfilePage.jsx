import { useEffect, useState } from 'react';
import { Save, User } from 'lucide-react';
import { getProfile, updateProfile } from '../api/userApi';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    name: '',
    age: '',
    height: '',
    weight: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;
    getProfile()
      .then((data) => {
        if (!active) return;
        setProfile(data);
        setForm({
          name: data?.name || '',
          age: String(data?.age ?? ''),
          height: String(data?.height ?? ''),
          weight: String(data?.weight ?? ''),
        });
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.friendlyMessage || 'Failed to load profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.name.trim().length < 3) {
      setError('Name must be at least 3 characters long.');
      return;
    }
    const ageNum = Number(form.age);
    if (!Number.isFinite(ageNum) || ageNum < 16) {
      setError('Age must be at least 16.');
      return;
    }
    const heightNum = Number(form.height);
    if (!Number.isFinite(heightNum) || heightNum <= 0) {
      setError('Height must be a positive number.');
      return;
    }
    const weightNum = Number(form.weight);
    if (!Number.isFinite(weightNum) || weightNum <= 0) {
      setError('Weight must be a positive number.');
      return;
    }

    setSaving(true);
    try {
      const res = await updateProfile(form);
      if (res?.user) {
        setProfile(res.user);
      }
      setSuccess(res?.message || 'Profile updated successfully.');
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const heightMeters = Number(form.height) / 100;
  const weightKg = Number(form.weight);
  const bmi =
    heightMeters > 0 && weightKg > 0
      ? (weightKg / (heightMeters * heightMeters)).toFixed(1)
      : null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>View and update your personal body metrics</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card card-pad" style={{ maxWidth: '680px' }}>
        {loading ? (
          <div className="empty-state">Loading profile...</div>
        ) : (
          <form onSubmit={handleSubmit} className="form-grid">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="brand-icon">
                  <User size={18} />
                </span>
                <div>
                  <div style={{ fontWeight: 700 }}>{profile?.email}</div>
                  <span
                    className={`role-badge ${
                      profile?.role === 'admin' ? 'admin' : 'user'
                    }`}
                  >
                    {profile?.role}
                  </span>
                </div>
              </div>

              {bmi && (
                <div className="user-pill">
                  <span>Estimated BMI:</span>
                  <strong>{bmi}</strong>
                </div>
              )}
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="profile-name">Full Name</label>
                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  minLength={3}
                  className="input"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="profile-age">Age</label>
                <input
                  id="profile-age"
                  name="age"
                  type="number"
                  min={16}
                  className="input"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="profile-height">Height (cm)</label>
                <input
                  id="profile-height"
                  name="height"
                  type="number"
                  min={1}
                  step="any"
                  className="input"
                  value={form.height}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="profile-weight">Weight (kg)</label>
                <input
                  id="profile-weight"
                  name="weight"
                  type="number"
                  min={1}
                  step="any"
                  className="input"
                  value={form.weight}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Save size={16} />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
