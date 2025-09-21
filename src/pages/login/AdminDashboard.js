import NoticeManager from '../../components/admin/NoticeManager';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmModal from '../../components/common/ConfirmModal';
import AdminHeader from '../../components/common/AdminHeader';
import CoursesManager from '../../components/admin/CoursesManager';
import SlidersManager from '../../components/admin/SlidersManager';
import HomeEditor from '../../components/admin/HomeEditor';
import AboutEditor from '../../components/admin/AboutEditor';
import ContactEditor from '../../components/admin/ContactEditor';
import AdminSidebar from '../../components/admin/AdminSidebar';
import EnquiryManager from '../../components/admin/EnquiryManager';
import SoftwareDevelopmentManager from '../../components/admin/SoftwareDevelopmentManager';
import CorporateTrainingManager from '../../components/admin/CorporateTrainingManager';
import CarrierManager from '../../components/admin/CarrierManager';
import ChatbotQuestionsManager from '../../components/admin/ChatbotQuestionsManager';
import FAQManager from '../../components/admin/FAQManager';
import CarrierJobManager from '../../components/admin/CarrierJobManager';

const BASE_URL = process.env.REACT_APP_API_URL;

const pageOptions = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  // { key: 'services', label: 'Services' },
  { key: 'contact', label: 'Contact' },
  { key: 'courses', label: 'Courses' },
  { key: 'sliders', label: 'Slider' },
];

const initialContent = {
  home: { heading: '', text: '', heading2: '', text2: '', heading3: '', text3: '', image: '' },
  about: { heading: '', text: '', heading2: '', text2: '', heading3: '', text3: '', image: '' },
  // services: { heading: '', text: '', heading2: '', text2: '', heading3: '', text3: '', image: '' },
  contact: { heading: '', text: '', image: '' },
};

function AdminDashboard() {
  const [selectedPage, setSelectedPage] = useState('home');
  const [content, setContent] = useState(initialContent);
  const [form, setForm] = useState({ ...initialContent[selectedPage] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState(null);
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  // Redirect to login if not authenticated
  useEffect(() => {
    if (localStorage.getItem('isAdmin') !== 'true') {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Fetch page content or courses from backend when selectedPage changes
  React.useEffect(() => {
    if (['home', 'about', 'contact'].includes(selectedPage)) {
      setLoading(true);
      setError('');
      setSuccess('');
      fetch(`${BASE_URL}/api/pages/${selectedPage}`)
        .then((res) => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then((data) => {
          setForm({
            heading: data.heading || '',
            text: data.text || '',
            heading2: data.heading2 || '',
            text2: data.text2 || '',
            heading3: data.heading3 || '',
            text3: data.text3 || '',
            image: data.image || ''
          });
          setContent((prev) => ({ ...prev, [selectedPage]: {
            heading: data.heading || '',
            text: data.text || '',
            heading2: data.heading2 || '',
            text2: data.text2 || '',
            heading3: data.heading3 || '',
            text3: data.text3 || '',
            image: data.image || ''
          } }));
          setLoading(false);
        })
        .catch(() => {
          setForm({ ...initialContent[selectedPage] });
          setLoading(false);
        });
    }
  }, [selectedPage]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files && files.length > 0) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((prev) => ({ ...prev, image: ev.target.result || '' }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setForm((prev) => ({ ...prev, [name]: value !== undefined && value !== null ? value : '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    fetch(`${BASE_URL}/api/pages/${selectedPage}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setContent((prev) => ({ ...prev, [selectedPage]: form }));
        setSuccess('Content updated successfully!');
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to update content');
        setLoading(false);
      });
  };

  return (
    <>
      <AdminHeader />
      <div className="container-fluid mt-4">
        <div className="row">
          <AdminSidebar selectedPage={selectedPage} setSelectedPage={setSelectedPage} handleLogout={handleLogout} />
          <div className="col-md-9">
            {selectedPage === 'courses' ? (
              <CoursesManager
                showDeleteModal={showDeleteModal}
                setShowDeleteModal={setShowDeleteModal}
                deleteCourseId={deleteCourseId}
                setDeleteCourseId={setDeleteCourseId}
              />
            ) : selectedPage === 'sliders' ? (
              <SlidersManager />
            ) : selectedPage === 'home' ? (
              <HomeEditor
                form={form}
                setForm={setForm}
                loading={loading}
                error={error}
                success={success}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            ) : selectedPage === 'about' ? (
              <AboutEditor
                form={form}
                setForm={setForm}
                loading={loading}
                error={error}
                success={success}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            // Removed services option and ServicesEditor
            ) : selectedPage === 'notice' ? (
              <NoticeManager />
            ) : selectedPage === 'contact' ? (
              <ContactEditor
                form={form}
                setForm={setForm}
                loading={loading}
                error={error}
                success={success}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            ) : selectedPage === 'softwareDevelopmentManager' ? (
              <SoftwareDevelopmentManager />
            ) : selectedPage === 'corporateTrainingManager' ? (
              <CorporateTrainingManager />
            ) : selectedPage === 'enquiry' ? (
              <EnquiryManager />
            ) : selectedPage === 'carrier' ? (
              <CarrierManager />
              ) : selectedPage === 'chatbotQuestions' ? (
                <ChatbotQuestionsManager />
                ) : selectedPage === 'faqManager' ? (
                  <FAQManager />
                ) : selectedPage === 'carrierJobManager' ? (
                  <CarrierJobManager />
            ) : null}
          </div>
        </div>
        <ConfirmModal
          show={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => {
            setCourseLoading(true);
            fetch(`${BASE_URL}/api/courses/${deleteCourseId}`, { method: 'DELETE' })
              .then(res => res.json())
              .then(() => setCourses(courses.filter(c => c._id !== deleteCourseId)))
              .catch(() => setCourseError('Failed to delete'))
              .finally(() => {
                setCourseLoading(false);
                setShowDeleteModal(false);
                setDeleteCourseId(null);
              });
          }}
          title="Delete Course"
          message="Are you sure you want to delete this course?"
          confirmText="Delete"
          cancelText="Cancel"
        />
      </div>
    </>
  );
}

export default AdminDashboard;
