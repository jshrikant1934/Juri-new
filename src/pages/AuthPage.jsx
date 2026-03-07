import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaScaleBalanced, FaArrowRight } from 'react-icons/fa6';
import { GoogleLogin } from '@react-oauth/google';
import { useLanguage } from '../context/LanguageContext';

function AuthPage() {

  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('advocate');

  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useLanguage();

  const API_URL = 'http://localhost:5000/api/auth';

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setIsLoading(true);

    const endpoint = isLogin
      ? `${API_URL}/login`
      : `${API_URL}/register`;

    const payload = isLogin
      ? { email, password }
      : { name, email, password, role };

    try {

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (!isLogin) {

        setIsLogin(true);
        setSuccessMsg('Account created successfully! Please log in.');
        setPassword('');

      } else {

        localStorage.setItem('token', data.token);

        if (data.name) {
          localStorage.setItem('loggedInUserName', data.name);
        }

        if (data.role) {
          localStorage.setItem('userRole', data.role);
        }

        if (data._id) {
          localStorage.setItem('userId', data._id);
        }

        navigate('/dashboard');

      }

    } catch (err) {

      setError(err.message);

    } finally {

      setIsLoading(false);

    }
  };


  const handleGoogleSuccess = async (credentialResponse) => {

    setError(null);

    try {

      const response = await fetch(`${API_URL}/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: credentialResponse.credential })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Google Auth Failed on Backend');
      }

      localStorage.setItem('token', data.token);

      if (data.name) {
        localStorage.setItem('loggedInUserName', data.name);
      }

      if (data.role) {
        localStorage.setItem('userRole', data.role);
      }

      if (data._id) {
        localStorage.setItem('userId', data._id);
      }

      navigate('/dashboard');

    } catch (err) {

      setError('Network error during Google login');

    }
  };


  return (
    <div className="auth-page-layout">

      <div className="auth-branding-panel">
        <FaScaleBalanced style={{ color: 'var(--primary-color)', marginRight: '300px', fontSize: '2.5rem' }} />
        <a href="/" className="branding-logo">


          <p>Jurisynth</p>
        </a>

        <div className="branding-content">
          <FaScaleBalanced className="branding-icon" />
          <h2>{t('The AI advantage for modern legal teams.')}</h2>
          <p>
            {t('Join thousands of legal professionals automating summaries, tracking contradictions, and organizing cases securely.')}
          </p>
        </div>

      </div>


      <div className="auth-form-panel">

        <div className="auth-card">

          <h2>{isLogin ? t('Welcome back') : t('Create an account')}</h2>

          {error && (
            <div style={{
              color: '#F87171',
              background: 'rgba(248,113,113,0.1)',
              padding: '10px',
              borderRadius: '8px',
              margin: '0 0 15px 0',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          {successMsg && (
            <div style={{
              color: '#10B981',
              background: 'rgba(16,185,129,0.1)',
              padding: '10px',
              borderRadius: '8px',
              margin: '0 0 15px 0',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              {successMsg}
            </div>
          )}


          <div className="google-login-container" style={{ display: 'flex', justifyContent: 'center' }}>

            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError('Google widget failed to load or user closed popup.')}
              theme="outline"
              size="large"
              text="continue_with"
            />

          </div>


          <div className="auth-divider">
            <span>{t('OR EMAIL')}</span>
          </div>


          <form className="auth-form" onSubmit={handleSubmit}>

            {!isLogin && (
              <>
                <div className="form-group">

                  <label>{t('I am a:')}</label>

                  <div className="user-type-toggle">

                    <label className={role === 'advocate' ? 'active' : ''}>
                      <input
                        type="radio"
                        name="role"
                        value="advocate"
                        checked={role === 'advocate'}
                        onChange={(e) => setRole(e.target.value)}
                      />
                      {t(' Lawyer')}
                    </label>

                    <label className={role === 'user' ? 'active' : ''}>
                      <input
                        type="radio"
                        name="role"
                        value="user"
                        checked={role === 'user'}
                        onChange={(e) => setRole(e.target.value)}
                      />
                      {t('Client')}
                    </label>

                  </div>

                </div>


                <div className="form-group">
                  <label htmlFor="name">{t('Full Name')}</label>
                  <input
                    type="text" 
                    id="name"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

              </>
            )}


            <div className="form-group">
              <label htmlFor="email">{t('Work Email')}</label>
              <input
                type="email"
                id="email"
                placeholder="name@firm.com"
                value={email}hZZZZZZZZZZZZZZ
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>


            <div className="form-group">
              <label htmlFor="password">{t('Password')}</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>


            {isLogin && (
              <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
                <a href="#" className="forgot-password">
                  {t('Forgot password?')}
                </a>
              </div>
            )}


            <button type="submit" className="btn btn-primary submit" disabled={isLoading}>

              {isLoading
                ? t('Processing...')
                : (isLogin ? t('Sign In') : t('Create Account'))
              }

              {!isLoading && <FaArrowRight style={{ marginLeft: '8px' }} />}

            </button>

          </form>


          <div className="auth-toggle">

            <p>

              {isLogin
                ? t("Don't have an account?")
                : t("Already have an account?")
              }

              {' '}

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                  setSuccessMsg(null);
                }}
              >
                {isLogin ? t('Sign up') : t('Log in')}
              </button>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AuthPage;