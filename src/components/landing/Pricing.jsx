import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="page-section pricing-section">
      <div className="pricing-container">
        <div className="features-header">
          <h2>{t('Flexible Pricing for Every Need')}</h2>
          <p>{t("Choose the plan that's right for your practice, from solo work to large-scale court systems.")}</p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card animate-fade-in-up animate-delay-1">
            <h3>{t('Solo Practitioner')}</h3>
            <p className="price">$49 <span>{t('/ month')}</span></p>
            <p className="description">{t('Ideal for individual lawyers and small private practices.')}</p>
            <ul>
              <li><span className="check">✓</span> {t('20 Cases per Month')}</li>
              <li><span className="check">✓</span> {t('5 GB Document Storage')}</li>
              <li><span className="check">✓</span> {t('OCR & Speech-to-Text')}</li>
              <li><span className="check">✓</span> {t('Standard Case Summarization')}</li>
              <li><span className="check">✓</span> {t('Email Support')}</li>
            </ul>
            <button className="btn btn-secondary">{t('Get Started')}</button>
          </div>

          <div className="pricing-card popular animate-fade-in-up animate-delay-2">
            <span className="popular-badge">{t('Most Popular')}</span>
            <h3>{t('Law Firm')}</h3>
            <p className="price">$199 <span>{t('/ month')}</span></p>
            <p className="description">{t('For established firms managing multiple clients and advocates.')}</p>
            <ul>
              <li><span className="check">✓</span> <strong>{t('Unlimited')}</strong> {t('Cases')}</li>
              <li><span className="check">✓</span> {t('50 GB Secure Storage')}</li>
              <li><span className="check">✓</span> {t('Advanced NLP & Search')}</li>
              <li><span className="check">✓</span> {t('Contradiction Highlighting')}</li>
              <li><span className="check">✓</span> {t('Priority Phone & Email Support')}</li>
            </ul>
            <button className="btn btn-primary">{t('Choose Firm Plan')}</button>
          </div>

          <div className="pricing-card animate-fade-in-up animate-delay-3">
            <h3>{t('Enterprise')}</h3>
            <p className="price">{t('Custom')}</p>
            <p className="description">{t('For large firms, judicial bodies, and court systems.')}</p>
            <ul>
              <li><span className="check">✓</span> {t('Unlimited Cases & Storage')}</li>
              <li><span className="check">✓</span> {t('On-Premise Deployment Option')}</li>
              <li><span className="check">✓</span> {t('Custom AI Model Training')}</li>
              <li><span className="check">✓</span> {t('Dedicated Support & SLA')}</li>
              <li><span className="check">✓</span> {t('Full API Access')}</li>
            </ul>
            <button className="btn btn-secondary">{t('Contact Sales')}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;