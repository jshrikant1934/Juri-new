import React, { useState } from 'react';
import { FaGavel, FaBalanceScale, FaUserGraduate } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

function UseCases() {
  const [activeTab, setActiveTab] = useState('advocates');
  const { t } = useLanguage();

  return (
    <section id="use-cases" className="page-section use-cases-section">
      <div className="use-cases-container">
        <div className="features-header">
          <h2>{t('A Tool Tailored For You')}</h2>
          <p>{t('Jurisynth is built to serve the unique needs of every role within the legal ecosystem.')}</p>
        </div>

        <div className="use-case-tabs">
          <button
            className={`tab-link ${activeTab === 'advocates' ? 'active' : ''}`}
            onClick={() => setActiveTab('advocates')}
          >
            <FaGavel />
            {t('For Advocates')}
          </button>
          <button
            className={`tab-link ${activeTab === 'judges' ? 'active' : ''}`}
            onClick={() => setActiveTab('judges')}
          >
            <FaBalanceScale />
            {t('For Judges')}
          </button>
          <button
            className={`tab-link ${activeTab === 'paralegals' ? 'active' : ''}`}
            onClick={() => setActiveTab('paralegals')}
          >
            <FaUserGraduate />
            {t('For Paralegals')}
          </button>
        </div>

        <div className="tab-content-container">

          {activeTab === 'advocates' && (
            <div className="tab-content active animate-fade-in-up">
              <div className="tab-icon"><FaGavel /></div>
              <h3>{t("Find the 'Smoking Gun' in Minutes")}</h3>
              <p>
                {t("Stop manually cross-referencing hundreds of documents. Our AI reads everything and instantly flags contradictions between spoken testimony and written evidence, helping you build a stronger, fact-checked case.")}
              </p>
              <ul>
                <li><span className="check">✓</span> {t('Instantly find contradictions.')}</li>
                <li><span className="check">✓</span> {t('Search all case files with natural language.')}</li>
                <li><span className="check">✓</span> {t('Prepare for cross-examinations faster.')}</li>
              </ul>
            </div>
          )}

          {activeTab === 'judges' && (
            <div className="tab-content active animate-fade-in-up">
              <div className="tab-icon"><FaBalanceScale /></div>
              <h3>{t('Get the Full Picture, Fast')}</h3>
              <p>
                {t('Receive a neutral, AI-generated summary of all evidence and arguments in a complex case before you even enter the courtroom. Understand the core facts without bias, saving valuable judicial time.')}
              </p>
              <ul>
                <li><span className="check">✓</span> {t('Unbiased executive summaries.')}</li>
                <li><span className="check">✓</span> {t('View timelines of key evidence.')}</li>
                <li><span className="check">✓</span> {t('Reduce pre-hearing reading load.')}</li>
              </ul>
            </div>
          )}

          {activeTab === 'paralegals' && (
            <div className="tab-content active animate-fade-in-up">
              <div className="tab-icon"><FaUserGraduate /></div>
              <h3>{t('Stop Organizing, Start Analyzing')}</h3>
              <p>
                {t('Instantly OCR, transcribe, and index thousands of documents, from handwritten notes to multi-hour audio files. Our system automatically categorizes everything so you can find what you need in seconds, not days.')}
              </p>
              <ul>
                <li><span className="check">✓</span> {t('Automated document indexing.')}</li>
                <li><span className="check">✓</span> {t('High-accuracy transcription.')}</li>
                <li><span className="check">✓</span> {t('Lightning-fast search across all data.')}</li>
              </ul>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default UseCases;