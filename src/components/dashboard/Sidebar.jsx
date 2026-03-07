import React, { useRef } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import {
  FaHome, FaFolder, FaSearch, FaUpload, FaCog, FaSignOutAlt, FaPlus
} from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import { FaScaleBalanced } from 'react-icons/fa6';

function Sidebar({ userName, userInitials }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { t } = useLanguage();

  const handleLogout = () => {
    localStorage.removeItem('loggedInUserName');
    alert(t('You have been logged out.'));
    navigate('/auth');
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      console.log('File selected:', selectedFile.name);
      alert(`${t('You selected')}: ${selectedFile.name}`);
    }
  };

  return (
    <aside className="sidebar">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div className="sidebar-top">
        <div className="sidebar-logo-img">
          <FaScaleBalanced />
        </div>
        <NavLink to="/dashboard" className="sidebar-logo">

          Jurisynth
        </NavLink>
        <button className="btn btn-primary sidebar-new-case">
          <FaPlus /> <span>{t('New Case')}</span>
        </button>
        <nav className="sidebar-nav">
          <ul>
            <li className="nav-item">
              <NavLink to="/dashboard" end>
                <FaHome />
                <span className="nav-text">{t('Dashboard')}</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/all-cases">
                <FaFolder />
                <span className="nav-text">{t('All Cases')}</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/search">
                <FaSearch />
                <span className="nav-text">{t('Global Search')}</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <button className="nav-button-link" onClick={handleUploadClick}>
                <FaUpload />
                <span className="nav-text">{t('Upload')}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <ul className="sidebar-bottom">
        <li className="sidebar-user">
          <span className="user-avatar">{userInitials}</span>
          <span className="user-name">{userName}</span>
        </li>
        <li className="nav-item">
          <NavLink to="/settings">
            <FaCog />
            <span className="nav-text">{t('Settings')}</span>
          </NavLink>
        </li>
        <li className="nav-item">
          <button onClick={handleLogout} className="nav-button-link nav-item-logout">
            <FaSignOutAlt />
            <span className="nav-text">{t('Logout')}</span>
          </button>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;