import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-links">
          
          <div className="footer-link-group">
            <h4>{t('Product')}</h4>
            <a href="#features">{t('Features')}</a>
            <a href="#security">{t('Security')}</a>
            <a href="#pricing">{t('Pricing')}</a>
            <a href="#demo">{t('Demo')}</a>
          </div>

          <div className="footer-link-group">
            <h4>{t('Company')}</h4>
            <a href="/about">{t('About Us')}</a>
            <a href="/contact">{t('Contact')}</a>
            <a href="/careers">{t('Careers')}</a>
          </div>

          <div className="footer-link-group">
            <h4>{t('Legal')}</h4>
            <a href="/privacy">{t('Privacy Policy')}</a>
            <a href="/terms">{t('Terms of Service')}</a>
          </div>

        </div>

        <div className="footer-bottom">
          <span className="footer-logo">{t('Jurisynth')}</span>
          <span className="footer-copyright">
            {t('© 2025 Jurisynth. All rights reserved.')}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;