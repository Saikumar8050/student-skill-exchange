import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';

export default function Register() {
  const [form, setForm] = useState({
    name: '', username: '', email: '', mobileNumber: '', password: '', confirmPassword: '',
    college: '', course: '', year: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      login(res.data);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="It takes a minute. You can add your skills later." tab="register">
      <form onSubmit={submit}>
        <div className="grid-2">
          <div><label>Full Name</label><input value={form.name} onChange={update('name')} required /></div>
          <div><label>Username</label><input value={form.username} onChange={update('username')} required /></div>
        </div>
        <div className="grid-2">
          <div><label>Email</label><input type="email" value={form.email} onChange={update('email')} required /></div>
          <div>
            <label>Mobile Number</label>
            <input
              value={form.mobileNumber}
              onChange={e => update('mobileNumber')({ target: { value: e.target.value.replace(/\D/g, '').slice(0, 10) } })}
              placeholder="9876543210"
              maxLength={10}
              required
            />
          </div>
        </div>
        <div className="grid-2">
          <div>
            <label>Password</label>
            <input type="password" value={form.password} onChange={update('password')} required />
          </div>
          <div><label>Confirm Password</label><input type="password" value={form.confirmPassword} onChange={update('confirmPassword')} required /></div>
        </div>
        <PasswordStrengthMeter password={form.password} />
        <div className="grid-3">
          <div><label>College</label><input value={form.college} onChange={update('college')} /></div>
          <div><label>Course</label><input value={form.course} onChange={update('course')} /></div>
          <div><label>Year</label><input value={form.year} onChange={update('year')} /></div>
        </div>
        {error && <p className="error-text">{error}</p>}
        <button className="btn" style={{ width: '100%' }} disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      </form>
      <p style={{ marginTop: 16, fontSize: 14 }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login</Link>
      </p>
    </AuthShell>
  );
}
