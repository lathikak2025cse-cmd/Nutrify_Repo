import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Salad } from 'lucide-react';
import { registerUser } from '../api/authApi';
import { USER_ROLES } from '../constants/foodConstants';
import { useAuth } from '../context/useAuth';

export default function RegisterPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    password: '',
    height: '',
    weight: '',
    role: 'user',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (form.name.trim().length < 3) {
      return 'Name must be at least 3 characters long.';
    }
    const ageNum = Number(form.age);
    if (!Number.isFinite(ageNum) || ageNum < 16) {
      return 'Age must be a number and at least 16.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    const heightNum = Number(form.height);
    if (!Number.isFinite(heightNum) || heightNum <= 0) {
      return 'Height must be a positive number.';
    }
    const weightNum = Number(form.weight);
    if (!Number.isFinite(weightNum) || weightNum <= 0) {
      return 'Weight must be a positive number.';
    }
    if (!USER_ROLES.includes(form.role)) {
      return 'Please select a valid role.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await registerUser(form);
      setSuccess(res?.message || 'User Created Successfully');
      redirectTimerRef.current = setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.friendlyMessage || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <div className="auth-header">
          <div className="brand">
            <span className="brand-icon">
              <Salad size={20} />
            </span>
            <span>Nutrify</span>
          </div>
          <h1>Create your account</h1>
          <p>Start tracking daily calories, macros, and micronutrients</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success} — redirecting to login...</div>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="reg-name">Full Name</label>
              <input
                id="reg-name"
                name="name"
                type="text"
                minLength={3}
                className="input"
                placeholder="Min 3 characters"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="reg-age">Age</label>
              <input
                id="reg-age"
                name="age"
                type="number"
                min={16}
                className="input"
                placeholder="16+"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                name="email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                name="password"
                type="password"
                minLength={8}
                className="input"
                placeholder="Min 8 characters"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-3">
            <div className="field">
              <label htmlFor="reg-height">Height (cm)</label>
              <input
                id="reg-height"
                name="height"
                type="number"
                min={1}
                step="any"
                className="input"
                placeholder="e.g. 172"
                value={form.height}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="reg-weight">Weight (kg)</label>
              <input
                id="reg-weight"
                name="weight"
                type="number"
                min={1}
                step="any"
                className="input"
                placeholder="e.g. 68"
                value={form.weight}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="reg-role">Role</label>
              <select
                id="reg-role"
                name="role"
                className="select"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
