import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import {
  FaArrowLeft, FaRobot, FaTimes, FaCheck,
  FaUpload, FaEye, FaFileAlt, FaGlobe, FaTrash,
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateCase } from '../services/translationService';


function CaseViewPage() {
  const { caseId } = useParams();
  const [caseDetails, setCaseDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [deletingDocId, setDeletingDocId] = useState(null);
  const [deleteConfirmDocId, setDeleteConfirmDocId] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const [descLang, setDescLang] = useState('eng_Latn');
  const [descTranslated, setDescTranslated] = useState(null);
  const [isTranslatingDesc, setIsTranslatingDesc] = useState(false);

  const [factsLang, setFactsLang] = useState('eng_Latn');
  const [factsTranslated, setFactsTranslated] = useState(null);
  const [isTranslatingFacts, setIsTranslatingFacts] = useState(false);

  const [summaryLang, setSummaryLang] = useState('eng_Latn');
  const [summaryTranslated, setSummaryTranslated] = useState(null);
  const [isTranslatingSummary, setIsTranslatingSummary] = useState(false);

  const fileInputRef = useRef(null);

  const userName = localStorage.getItem('loggedInUserName') || 'Guest';
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase() || 'G';

  const { t } = useLanguage();

  // ── Re-translate all sections when their lang changes and caseDetails is ready ──
  useEffect(() => {
    if (!caseDetails) return;
    if (descLang === 'eng_Latn') { setDescTranslated(null); return; }
    let cancelled = false;
    setIsTranslatingDesc(true);
    translateCase([caseDetails.description || ''], descLang)
      .then(result => {
        if (!cancelled && result?.translations) setDescTranslated(result.translations[0]);
      })
      .catch(err => console.error('Description translation failed:', err))
      .finally(() => { if (!cancelled) setIsTranslatingDesc(false); });
    return () => { cancelled = true; };
  }, [descLang, caseDetails]);

  useEffect(() => {
    if (!caseDetails) return;
    if (factsLang === 'eng_Latn') { setFactsTranslated(null); return; }
    let cancelled = false;
    setIsTranslatingFacts(true);
    translateCase(caseDetails.keyPoints || [], factsLang)
      .then(result => {
        if (!cancelled && result?.translations) setFactsTranslated(result.translations);
      })
      .catch(err => console.error('Key facts translation failed:', err))
      .finally(() => { if (!cancelled) setIsTranslatingFacts(false); });
    return () => { cancelled = true; };
  }, [factsLang, caseDetails]);

  useEffect(() => {
    if (!caseDetails) return;
    if (summaryLang === 'eng_Latn') { setSummaryTranslated(null); return; }
    let cancelled = false;
    setIsTranslatingSummary(true);
    translateCase([caseDetails.aiSummary || ''], summaryLang)
      .then(result => {
        if (!cancelled && result?.translations) setSummaryTranslated(result.translations[0]);
      })
      .catch(err => console.error('Summary translation failed:', err))
      .finally(() => { if (!cancelled) setIsTranslatingSummary(false); });
    return () => { cancelled = true; };
  }, [summaryLang, caseDetails]);

  const fetchCaseData = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/cases/${caseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCaseDetails(data);
      // Reset translated content on fresh fetch; section langs stay as-is
      // (so if user has a global lang set, translations will re-fire via the effects above)
      setDescTranslated(null);
      setFactsTranslated(null);
      setSummaryTranslated(null);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [caseId]);

  useEffect(() => { fetchCaseData(); }, [fetchCaseData]);

  const handleFileChange = e => {
    if (e.target.files?.[0]) setSelectedFile(e.target.files[0]);
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('caseId', caseId);
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:5000/api/documents`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      setSelectedFile(null);
      fetchCaseData();
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteDocument = async (docId) => {

    setDeletingDocId(docId);
    setDeleteError(null);

    try {

      const token = localStorage.getItem('token');

      const res = await fetch(`http://localhost:5000/api/documents/${docId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Delete failed");
      }

      fetchCaseData();
      setDeleteConfirmDocId(null);

    } catch (err) {

      setDeleteError(err.message);

    } finally {

      setDeletingDocId(null);

    }

  };

  const handleGenerateAI = async () => {
    setIsAnalyzing(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/summary/${caseId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data) {
        setCaseDetails(data);
        setDescTranslated(null);
        setFactsTranslated(null);
        setSummaryTranslated(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Individual section lang change handlers (manual override)
  const handleDescLangChange = (lang) => setDescLang(lang);
  const handleFactsLangChange = (lang) => setFactsLang(lang);
  const handleSummaryLangChange = (lang) => setSummaryLang(lang);

  const LangSelect = ({ value, onChange }) => (
    <div className="translation-toolbar">
      <FaGlobe className="icon-globe-sep" />
      <select value={value} className="language-select" onChange={e => onChange(e.target.value)}>
        <option value="eng_Latn">English</option>
        <option value="fra_Latn">Français</option>
        <option value="arb_Arab">العربية</option>
        <option value="zho_Hans">中文</option>
        <option value="spa_Latn">Español</option>
        <option value="deu_Latn">Deutsch</option>
        <option value="por_Latn">Português</option>
        <option value="rus_Cyrl">Русский</option>
        <option value="jpn_Jpan">日本語</option>
        <option value="kor_Hang">한국어</option>
        <option value="hin_Deva">हिन्दी</option>
        <option value="ita_Latn">Italiano</option>
        <option value="pol_Latn">Polski</option>
        <option value="tur_Latn">Türkçe</option>
        <option value="swe_Latn">Svenska</option>
        <option value="tha_Thai">ไทย</option>
        <option value="mar_Deva">मराठी</option>
      </select>
    </div>
  );

  const getStatus = () => {
    if (isAnalyzing) return { label: t('Processing...'), class: 'status-processing' };
    if (caseDetails?.status === 'ready') return { label: t('Analysis Ready'), class: 'status-ready' };
    if (caseDetails?.documents?.length > 0) return { label: t('Pending Analysis'), class: 'status-pending' };
    return { label: t('Awaiting Documents'), class: 'status-new' };
  };

  if (isLoading || !caseDetails)
    return (
      <DashboardLayout userName={userName} userInitials={userInitials}>
        <div className="loading-container">{t('Loading...')}</div>
      </DashboardLayout>
    );

  const status = getStatus();

  return (
    <DashboardLayout userName={userName} userInitials={userInitials}>
      <LanguageSwitcher />
      <div className="case-view-container">

        <div className="case-view-header">
          <Link to="/dashboard" className="back-link">
            <FaArrowLeft className="back-icon" />
            {t('Back to Dashboard')}
          </Link>
          <div className="header-split">
            <div className="header-title">
              <div className="title-row">
                <h1>{caseDetails.title}</h1>
                <span className={`status-badge ${status.class}`}>{status.label}</span>
              </div>
              <span className="case-number-badge">{t('Case')} #{caseDetails.caseNumber}</span>
            </div>
            <button
              className={`generate-ai-btn ${isAnalyzing ? 'pulse' : ''}`}
              onClick={handleGenerateAI}
              disabled={isAnalyzing}

            >

              <FaRobot />
              {isAnalyzing ? t('Analyzing...') : t('Generate AI Insights')}
            </button>

          </div>

        </div>

        <div className="case-view-grid">

          <div className="main-content-area">

            <div className="case-card">
              <h3 className="card-title">{t('Case Description')}</h3>
              <LangSelect value={descLang} onChange={handleDescLangChange} />
              <div className="translated-content">
                {isTranslatingDesc ? (
                  <span className="translation-loading">{t('Translating...')}</span>
                ) : (
                  descTranslated || caseDetails?.description || t('No description provided.')
                )}
              </div>
            </div>

            <div className="case-card">
              <h3 className="card-title">{t('Key Facts')}</h3>
              <LangSelect value={factsLang} onChange={handleFactsLangChange} />
              <div className="translated-content">
                {isTranslatingFacts ? (
                  <span className="translation-loading">{t('Translating...')}</span>
                ) : (
                  <ul className="points-list">
                    {(caseDetails.keyPoints || []).map((point, i) => (
                      <li key={i}>{factsTranslated?.[i] || point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="case-card">
              <h3 className="card-title">{t('AI Legal Analysis')}</h3>
              <LangSelect value={summaryLang} onChange={handleSummaryLangChange} />
              <div className="translated-content">
                {isAnalyzing ? (
                  <div className="skeleton-loader-text">{t('Analyzing legal implications...')}</div>
                ) : isTranslatingSummary ? (
                  <span className="translation-loading">{t('Translating...')}</span>
                ) : (
                  <p className="analysis-text">
                    {summaryTranslated || caseDetails.aiSummary || t('Pending analysis...')}
                  </p>
                )}
              </div>
            </div>

          </div>

          <div className="sidebar-area">
            <div className="case-card">

              <h3>{t('Documents & Evidence')}</h3>

              <div className="uploaded-docs-list">
                {caseDetails.documents?.map((doc, idx) => (
                  <div key={idx} className="doc-list-item">

                    <div className="doc-left">
                      <div className="doc-preview">
                        <FaFileAlt />
                      </div>

                      <div className="doc-meta">
                        <div className="doc-header">
                          <span className="doc-name" title={doc.fileName}>
                            {doc.fileName}
                          </span>

                          <button
                            className="delete-doc-btn"
                            onClick={() => setDeleteConfirmDocId(doc._id)}
                            disabled={deletingDocId === doc._id}
                          >
                            {deletingDocId === doc._id
                              ? <span className="deleting-spinner" />
                              : <FaTrash />
                            }
                          </button>
                        </div>

                        <a
                          href={`http://localhost:5000/${doc.filePath?.replace(/\\/g, '/')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="view-link"
                        >
                          <FaEye /> {t('View')}
                        </a>

                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <hr className="divider" />

              {!selectedFile ? (
                <button className="select-file-btn" onClick={() => fileInputRef.current.click()}>
                  <FaUpload /> {t('Add Document')}
                </button>
              ) : (
                <div className="upload-confirmation-ui">
                  <p className="file-preview">📄 {selectedFile.name}</p>
                  <div className="confirmation-actions">
                    <button className="confirm-btn" onClick={handleUploadSubmit} disabled={isUploading}>
                      <FaCheck />
                      {isUploading ? t('Uploading...') : t('Confirm')}
                    </button>
                    <button className="cancel-btn" onClick={() => setSelectedFile(null)}>
                      <FaTimes />
                    </button>
                  </div>
                </div>
              )}

              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
                accept=".pdf,.docx,.txt"
              />

            </div>
          </div>

        </div>
      </div>
      {deleteConfirmDocId && (

        <div
          className="delete-modal-overlay"
          onClick={() => {
            setDeleteConfirmDocId(null);
            setDeleteError(null);
          }}
        >

          <div
            className="delete-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="delete-modal-icon">
              <FaTrash />
            </div>

            <h3 className="delete-modal-title">
              {t('Delete Document?')}
            </h3>

            <p className="delete-modal-subtitle">
              {t('Are you sure you want to delete this document?')}
            </p>

            <div className="delete-modal-actions">

              <button
                className="btn-cancel-delete"
                onClick={() => {
                  setDeleteConfirmDocId(null);
                  setDeleteError(null);
                }}
              >
                {t('Cancel')}
              </button>

              <button
                className="btn-confirm-delete"
                disabled={deletingDocId === deleteConfirmDocId}
                onClick={() => handleDeleteDocument(deleteConfirmDocId)}
              >
                {deletingDocId === deleteConfirmDocId
                  ? t('Deleting...')
                  : t('Yes, Delete')}
              </button>

            </div>

            {deleteError && (
              <p className="delete-modal-error">{deleteError}</p>
            )}

          </div>

        </div>

      )}
    </DashboardLayout>
  );
}

export default CaseViewPage;