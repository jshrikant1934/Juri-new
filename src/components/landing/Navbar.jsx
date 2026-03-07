import React from 'react';
import { FaGavel, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from '../LanguageSwitcher';
import { FaScaleBalanced } from 'react-icons/fa6';

function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo-img">
          <FaScaleBalanced/>
        </div>
        <Link to="/" className="navbar-logo">


          Jurisynth
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <a href="/#features" className="nav-link">{t('Features')}</a>
          </li>
          <li className="nav-item">
            <a href="/#security" className="nav-link">{t('Security')}</a>
          </li>
          <li className="nav-item">
            <a href="/#pricing" className="nav-link">{t('Pricing')}</a>
          </li>
          <li className="nav-item">
            <a href="/#contact" className="nav-link">{t('Contact')}</a>
          </li>
        </ul>

        <div className="nav-buttons">
          <div className="nav-dropdown-wrapper">
            <button className="btn btn-secondary nav-login-btn">
              {t('Login')}
            </button>
            <ul className="dropdown-menu">
              <li>
                <Link to="/auth">
                  <FaUser /> {t('Login as User')}
                </Link>
              </li>
              <li>
                <Link to="/auth">
                  <FaGavel /> {t('Login as Advocate')}
                </Link>
              </li>
            </ul>
          </div>
          <div className="page-lang-switcher">
            <LanguageSwitcher />
          </div>

          <a href="/#demo" className="btn btn-primary">{t('Request a Demo')}</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;