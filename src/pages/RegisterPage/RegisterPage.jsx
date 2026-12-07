import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { useAuth } from '../../context';
import { ROUTES } from '../../constants';
import '../../features/auth/AuthForm.scss';

function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [hasPurchasedBook, setHasPurchasedBook] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = register({
      fullName,
      email,
      password,
      hasPurchasedBook,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <AuthLayout>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__header">
          <span className="eyebrow">CREATE ACCOUNT</span>
          <h2 className="auth-form__title">Register at Jervix</h2>
          <p className="auth-form__subtitle">
            Access your eBook library and build ATS-ready resumes.
          </p>
        </div>

        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}

        <div className="auth-form__field">
          <label htmlFor="register-name" className="auth-form__label">
            Full Name
          </label>
          <input
            id="register-name"
            type="text"
            required
            className="auth-form__input"
            placeholder="Your full name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              if (error) setError('');
            }}
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="register-email" className="auth-form__label">
            Email Address
          </label>
          <input
            id="register-email"
            type="email"
            required
            className="auth-form__input"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError('');
            }}
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="register-password" className="auth-form__label">
            Password
          </label>
          <div className="auth-form__input-wrap">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              required
              className="auth-form__input auth-form__input--password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (error) setError('');
              }}
            />
            <button
              type="button"
              className="auth-form__toggle-pw"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="auth-form__field">
          <label htmlFor="register-confirm" className="auth-form__label">
            Confirm Password
          </label>
          <input
            id="register-confirm"
            type={showPassword ? 'text' : 'password'}
            required
            className="auth-form__input"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              if (error) setError('');
            }}
          />
        </div>

        <label className="auth-form__checkbox-row">
          <input
            type="checkbox"
            checked={hasPurchasedBook}
            onChange={(event) => setHasPurchasedBook(event.target.checked)}
          />
          <span>
            I have purchased <strong>The Resume That Gets Noticed</strong> eBook
            (unlock reader access in my library)
          </span>
        </label>

        <button type="submit" className="btn btn--primary btn--full">
          Create Account &rarr;
        </button>

        <p className="auth-form__footer">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="auth-form__link">
            Login here
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;
