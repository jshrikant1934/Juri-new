import React from 'react';
import { FaLock, FaUserShield, FaDatabase } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

function Security() {
  const { t } = useLanguage();

  return (
    <section id="security" className="page-section security-section">
      <div className="security-container">
        <div className="security-header">
          <h2>{t('Security & Confidentiality by Design')}</h2>
          <p>{t("Your data is sensitive. We're built to protect it.")}</p>
        </div>
        <div className="security-grid">
          {/* --- Item 1 --- */}
          <div className="security-item">
            <div className="security-icon">
              <FaLock />
            </div>
            <h4>{t('End-to-End Encryption')}</h4>
            <p>
              {t('All data, whether at rest or in transit, is encrypted using industry-leading AES-256 encryption.')}
            </p>
          </div>
          {/* --- Item 2 --- */}
          <div className="security-item">
            <div className="security-icon">
              <FaUserShield />
            </div>
            <h4>{t('Role-Based Access')}</h4>
            <p>
              {t('You have full control. Decide exactly who can view, edit, or access specific cases and documents within your firm.')}
            </p>
          </div>
          {/* --- Item 3 --- */}
          <div className="security-item">
            <div className="security-icon">
              <FaDatabase />
            </div>
            <h4>{t('Data Sovereignty')}</h4>
            <p>
              {t('Your data is yours, always. We provide clear data processing agreements and never use your case data for other purposes.')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Security;