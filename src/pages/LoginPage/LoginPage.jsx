import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { useAuth } from '../../context';
import { ROUTES } from '../../constants';
import '../../features/auth/AuthForm.scss';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password });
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
          <span className="eyebrow">SIGN IN</span>
          <h2 className="auth-form__title">Welcome Back to Jervix</h2>
          <p className="auth-form__subtitle">
            Log in to access your purchased eBooks and ATS Resume Builder.
          </p>
        </div>

        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}

        <div className="auth-form__field">
          <label htmlFor="login-email" className="auth-form__label">
            Email Address
          </label>
          <input
            id="login-email"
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
          <label htmlFor="login-password" className="auth-form__label">
            Password
          </label>
          <div className="auth-form__input-wrap">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              className="auth-form__input auth-form__input--password"
              placeholder="Enter your password"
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

        <button type="submit" className="btn btn--primary btn--full">
          Login to Dashboard &rarr;
        </button>

        <p className="auth-form__footer">
          New to Jervix Publications?{' '}
          <Link to={ROUTES.REGISTER} className="auth-form__link">
            Register for an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
