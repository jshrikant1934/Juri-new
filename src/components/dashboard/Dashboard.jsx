import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import {
  FaPlus, FaFileUpload, FaMicrophoneAlt,
  FaCheckCircle, FaExclamationTriangle, FaArchive, FaTimes, FaTrash
} from 'react-icons/fa';
import { MdOutlineSummarize } from 'react-icons/md';
import LanguageSwitcher from '../LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';


const attentionItems = [
  {
    id: 1,
    type: 'contradiction',
    icon: <FaExclamationTriangle />,
    text: "Contradiction found in 'ABC v. XYZ Corp'",
    actionText: 'Review Now',
    link: '/case/2025-081'
  },
  {
    id: 2,
    type: 'summary',
    icon: <FaExclamationTriangle />,
    text: "Summary ready for 'Johnson Property Dispute'",
    actionText: 'View Summary',
    link: '/case/2025-079'
  }
];

function Dashboard() {

  const navigate = useNavigate();
  const { t } = useLanguage();

  const [currentUser, setCurrentUser] = useState({ name: 'Guest', initials: 'G' });
  const [cases, setCases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState(null);

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    caseNumber: '',
    description: ''
  });

  useEffect(() => {

    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/auth');
      return;
    }

    let savedName = localStorage.getItem('loggedInUserName');

    if (
      !savedName ||
      typeof savedName !== "string" ||
      savedName.trim() === "" ||
      savedName.trim().toLowerCase() === "undefined" ||
      savedName.trim().toLowerCase() === "null"
    ) {
      savedName = "Guest";
    }

    const initials = savedName
      .split(' ')
      .filter(Boolean)
      .map(n => n[0])
      .join('')
      .toUpperCase();

    setCurrentUser({ name: savedName, initials });

    const fetchCases = async () => {

      try {

        const response = await fetch('http://localhost:5000/api/cases', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch cases');
        }

        setCases(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setIsLoading(false);

      }

    };

    fetchCases();

  }, [navigate]);

  const handleCreateCase = async (e) => {

    e.preventDefault();
    setIsSubmitting(true);
    setModalError(null);

    const token = localStorage.getItem('token');

    try {

      const response = await fetch('http://localhost:5000/api/cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create case');
      }

      setCases([data, ...cases]);
      setIsModalOpen(false);
      setFormData({ title: '', caseNumber: '', description: '' });

    } catch (err) {

      setModalError(err.message);

    } finally {

      setIsSubmitting(false);

    }

  };

  const handleDeleteCase = async (caseId) => {

    setIsDeleting(true);
    setDeleteError(null);

    const token = localStorage.getItem('token');

    try {

      const response = await fetch(`http://localhost:5000/api/cases/${caseId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete case');
      }

      setCases(cases.filter(c => c._id !== caseId));
      setDeleteConfirmId(null);

    } catch (err) {

      setDeleteError(err.message);

    } finally {

      setIsDeleting(false);

    }

  };

  const getStatusDisplay = (status) => {

    switch (status) {
      case 'ready':
        return { text: t('Ready'), icon: <FaCheckCircle />, cssClass: 'ready' };
      case 'closed':
        return { text: t('Closed'), icon: <FaArchive />, cssClass: 'closed' };
      default:
        return { text: t('Processing'), icon: <MdOutlineSummarize />, cssClass: 'processing' };
    }

  };

  return (

    <DashboardLayout userName={currentUser.name} userInitials={currentUser.initials}>

      <LanguageSwitcher />

      <div className="dashboard-header">
        <h1>{t('Welcome back')}, {currentUser.name}!</h1>
      </div>

      <section className="dashboard-section">

        <h2>{t('Quick Actions')}</h2>

        <div className="quick-actions-grid">

          <button className="action-card" onClick={() => setIsModalOpen(true)}>
            <span className="action-icon"><FaPlus /></span>
            {t('Create New Case')}
          </button>

          <button className="action-card">
            <span className="action-icon"><FaFileUpload /></span>
            {t('Upload Document')}
          </button>

          <button className="action-card">
            <span className="action-icon"><FaMicrophoneAlt /></span>
            {t('Transcribe Audio')}
          </button>

        </div>

      </section>

      <section className="dashboard-section">

        <h2>{t('Recent Cases')}</h2>

        {isLoading && <p>{t('Loading your cases...')}</p>}

        {error && <div className="fetch-error">Error: {error}</div>}

        {!isLoading && !error && cases.length === 0 && (
          <div className="empty-state">
            <p>{t("You don't have any cases yet.")}</p>
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              {t('Create Your First Case')}
            </button>
          </div>
        )}

        {!isLoading && !error && cases.length > 0 && (

          <div className="case-grid">

            {cases.slice(0, 3).map((caseItem) => {

              const statusDisplay = getStatusDisplay(caseItem.status);

              return (

                <div className="case-card" key={caseItem._id}>

                  <h4>{caseItem.title}</h4>

                  <p>{t('Case')} # {caseItem.caseNumber}</p>

                  <span className={`case-status ${statusDisplay.cssClass}`}>
                    {statusDisplay.icon} {statusDisplay.text}
                  </span>

                  <p className="case-activity">
                    {t('Created')} : {new Date(caseItem.createdAt).toLocaleDateString()}
                  </p>

                  <div className="case-card-actions">

                    <Link to={`/case/${caseItem._id}`} className="card-action-btn">
                      {t('View Details')}
                    </Link>

                    <button
                      className="card-action-btn delete-btn"
                      onClick={() => {
                        setDeleteConfirmId(caseItem._id);
                        setDeleteError(null);
                      }}
                    >
                      <FaTrash /> {t('Delete')}
                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </section>

      <section className="dashboard-section">

        <h2>{t('Attention Required')}</h2>

        <div className="attention-widget">

          {attentionItems.map(item => (

            <div key={item.id} className={`attention-item ${item.type}`}>
              <div className="attention-icon">{item.icon}</div>
              <div className="attention-text">{item.text}</div>
              <Link to={item.link} className="btn btn-secondary btn-small">
                {item.actionText}
              </Link>
            </div>

          ))}

        </div>

      </section>

      {/* CREATE CASE MODAL */}

      {isModalOpen && (

        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>

          <div className="modal" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>{t('Create New Case')}</h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleCreateCase}>

              <input
                type="text"
                placeholder="Case Title"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />

              <input
                type="text"
                placeholder="Case Number"
                required
                value={formData.caseNumber}
                onChange={(e) => setFormData({ ...formData, caseNumber: e.target.value })}
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              {modalError && <p className="fetch-error">{modalError}</p>}

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ?t ("Creating..." ): t("Create Case")}
              </button>

            </form>

          </div>

        </div>

      )}

      {/* DELETE CONFIRMATION MODAL */}

      {deleteConfirmId && (

        <div
          className="delete-modal-overlay"
          onClick={() => { setDeleteConfirmId(null); setDeleteError(null); }}
        >

          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>

            <div className="delete-modal-icon">
              <FaTrash />
            </div>

            <h3 className="delete-modal-title">{t('Delete Case?')}</h3>

            <p className="delete-modal-subtitle">{t('Are you sure you want to delete this Case?')}</p>

            <p className="delete-modal-casename">
              {cases.find(c => c._id === deleteConfirmId)?.title || t('Selected case')}
            </p>

            <div className="delete-modal-actions">

              <button
                className="btn-cancel-delete"
                onClick={() => { setDeleteConfirmId(null); setDeleteError(null); }}
              >
                {t('Cancel')}
              </button>

              <button
                className="btn-confirm-delete"
                disabled={isDeleting}
                onClick={() => handleDeleteCase(deleteConfirmId)}
              >
                {isDeleting ? t('Deleting...') : t('Yes, Delete')}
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

export default Dashboard;