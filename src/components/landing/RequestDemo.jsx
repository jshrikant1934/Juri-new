import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

// This component will have the ID "demo" so the nav link works
function RequestDemo() {
  const { t } = useLanguage();

  return (
    <section id="demo" className="page-section demo-section">
      <div className="demo-container">
        <div className="demo-content">
          <h2 className="animate-fade-in-up">{t('See Jurisynth in Action')}</h2>
          <p className="animate-fade-in-up animate-delay-1">
            {t('Schedule a live, personalized demo with our team. We\'ll show you how our AI can read, summarize, and connect your case files in minutes, not hours.')}
          </p>
          <ul className="demo-perks">
            <li className="animate-fade-in-up animate-delay-2">
              <span className="check">✓</span> {t('Find hidden evidence & contradictions')}
            </li>
            <li className="animate-fade-in-up animate-delay-3">
              <span className="check">✓</span> {t('Automate your document review')}
            </li>
            <li className="animate-fade-in-up animate-delay-3">
              <span className="check">✓</span> {t('Ask questions in natural language')}
            </li>
          </ul>
        </div>

        <form className="demo-form animate-fade-in-up animate-delay-2">
          <h3>{t('Request Your Demo')}</h3>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="first-name">{t('First Name')}</label>
              <input type="text" id="first-name" name="first-name" required />
            </div>
            <div className="form-group">
              <label htmlFor="last-name">{t('Last Name')}</label>
              <input type="text" id="last-name" name="last-name" required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="work-email">{t('Work Email')}</label>
            <input type="email" id="work-email" name="work-email" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="organization">{t('Law Firm / Organization')}</label>
            <input type="text" id="organization" name="organization" />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="role">{t('Your Role')}</label>
              <select id="role" name="role">
                <option value="advocate">{t('Advocate')}</option>
                <option value="judge">{t('Judge')}</option>
                <option value="paralegal">{t('Paralegal')}</option>
                <option value="student">{t('Student')}</option>
                <option value="other">{t('Other')}</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="users">{t('Number of Users')}</label>
              <select id="users" name="users">
                <option value="1">{t('Just Me')}</option>
                <option value="2-10">2-10</option>
                <option value="11-50">11-50</option>
                <option value="50+">50+</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary submit">{t('Submit Demo Request')}</button>
          <p className="form-footer">
            {t("We'll contact you within one business day to schedule.")}
          </p>
        </form>
      </div>
    </section>
  );
}

export default RequestDemo;