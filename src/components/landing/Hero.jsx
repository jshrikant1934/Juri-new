import React from 'react';
import heroImage from '../../assets/hero-gavel.jpeg'; 
import { useLanguage } from '../../context/LanguageContext';

function Hero() {
  const { t } = useLanguage();

  return (
    <header className="hero">
      <div className="hero-container">
        
        <div className="hero-content">
          <h1 className="hero-headline animate-fade-in-up">
            {t('Turn Thousands of Case Pages into Actionable Insights in Minutes.')}
          </h1>
          <p className="hero-subheadline animate-fade-in-up animate-delay-1">
            {t('Our AI reads, transcribes, and summarizes your case files, highlighting critical evidence, contradictions, and legal precedents.')}
          </p>
          
          <a href="#demo" className="btn btn-primary btn-large animate-fade-in-up animate-delay-2">
            {t('Request a Demo')}
          </a>
        </div>
        
        <div className="hero-visual animate-fade-in animate-delay-3">
          <img className="software-mockup-img"
            src={heroImage} 
            alt={t('Gavel and legal books')}
          />
        </div>

      </div>
    </header>
  );
}

export default Hero;