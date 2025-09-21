// Helper to get full image URL
function getImageUrl(image) {
  if (!image) return '/default-image.jpg';
  const base = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  if (image.startsWith('http')) return image;
  return base + (image.startsWith('/') ? image : '/' + image);
}
import React, { useState, useEffect } from 'react';
import ConfirmModal from '../common/ConfirmModal';
import ToastNotification from '../common/ToastNotification';

const BASE_URL = process.env.REACT_APP_API_URL;

function CoursesManager() {
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({ name: '', by: '', duration: '', ratings: '', description: '', image: null });
  const [editCourseId, setEditCourseId] = useState(null);
  const [courseLoading, setCourseLoading] = useState(false);
  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState(null);

  // Fetch all courses
  useEffect(() => {
    setCourseLoading(true);
    fetch(`${BASE_URL}/api/courses`)
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setCourseLoading(false);
      })
      .catch(() => {
        setToast({ show: true, message: 'Failed to fetch courses', type: 'error' });
        setCourseLoading(false);
      });
  }, []);

  // Confirm modal for add/update
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [pendingSubmitEvent, setPendingSubmitEvent] = useState(null);

  // Add or update course
  const handleCourseSubmit = (e) => {
    e.preventDefault();
    setPendingSubmitEvent(e);
    setShowUpdateModal(true);
  };

  const doCourseSubmit = () => {
    setShowUpdateModal(false);
  setCourseLoading(true);
    const formData = new FormData();
    formData.append('name', courseForm.name);
    formData.append('by', courseForm.by);
    formData.append('duration', courseForm.duration);
    formData.append('ratings', courseForm.ratings);
    formData.append('description', courseForm.description);
    if (courseForm.image instanceof File) {
      formData.append('image', courseForm.image);
    }
    const method = editCourseId ? 'PUT' : 'POST';
    const url = editCourseId ? `${BASE_URL}/api/courses/${editCourseId}` : `${BASE_URL}/api/courses`;
    const token = localStorage.getItem('adminToken');
    fetch(url, {
      method,
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        setCourseForm({ name: '', by: '', duration: '', ratings: '', description: '', image: null });
        setEditCourseId(null);
        setToast({ show: true, message: editCourseId ? 'Course updated!' : 'Course added!', type: 'success' });
        // Refresh course list
        return fetch(`${BASE_URL}/api/courses`)
          .then(res => res.json())
          .then(setCourses);
      })
      .catch(() => setToast({ show: true, message: 'Failed to save course', type: 'error' }))
      .finally(() => setCourseLoading(false));
  };

  // Delete course
  const handleDelete = () => {
    setCourseLoading(true);
    const token = localStorage.getItem('adminToken');
    fetch(`${BASE_URL}/api/courses/${deleteCourseId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(() => {
        setCourses(courses.filter(c => c._id !== deleteCourseId));
        setToast({ show: true, message: 'Course deleted!', type: 'success' });
      })
      .catch(() => setToast({ show: true, message: 'Failed to delete', type: 'error' }))
      .finally(() => {
        setCourseLoading(false);
        setShowDeleteModal(false);
        setDeleteCourseId(null);
      });
  };

  return (
    <div className="card" style={{ maxHeight: '80vh', overflow: 'auto' }}>
      <div className="card-header bg-primary text-white">Manage Courses</div>
      <div className="card-body">
        {courseLoading && <div className="alert alert-info">Loading...</div>}
        <ToastNotification
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(t => ({ ...t, show: false }))}
        />
  <form onSubmit={handleCourseSubmit}>
          <div className="row g-2">
            <div className="col-md-6">
              <label className="form-label">Course Name</label>
              <input type="text" className="form-control" name="name" value={courseForm.name || ''} onChange={e => setCourseForm(f => ({ ...f, name: e.target.value }))} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">By</label>
              <input type="text" className="form-control" name="by" value={courseForm.by || ''} onChange={e => setCourseForm(f => ({ ...f, by: e.target.value }))} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Duration</label>
              <input type="text" className="form-control" name="duration" value={courseForm.duration || ''} onChange={e => setCourseForm(f => ({ ...f, duration: e.target.value }))} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Ratings</label>
              <input type="number" min="0" max="5" step="0.1" className="form-control" name="ratings" value={courseForm.ratings || ''} onChange={e => setCourseForm(f => ({ ...f, ratings: e.target.value }))} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Image</label>
              <input type="file" className="form-control" name="image" accept="image/*" onChange={e => {
                const file = e.target.files[0];
                if (file) {
                  setCourseForm(f => ({ ...f, image: file }));
                }
              }} />
            </div>
            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea className="form-control" name="description" value={courseForm.description} onChange={e => setCourseForm(f => ({ ...f, description: e.target.value }))} rows="2" required />
            </div>
          </div>
          <button type="submit" className="btn btn-success mt-3" disabled={courseLoading}>{editCourseId ? 'Update' : 'Add'} Course</button>
          {editCourseId && <button type="button" className="btn btn-secondary mt-3 ms-2" onClick={() => { setEditCourseId(null); setCourseForm({ name: '', by: '', duration: '', ratings: '', description: '', image: null }); }}>Cancel</button>}
        </form>
        <hr />
        <h5>All Courses</h5>
        <div className="table-responsive" style={{ maxHeight: '45vh', overflowY: 'auto' }}>
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>By</th>
                <th>Duration</th>
                <th>Ratings</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => {
                const imgUrl = getImageUrl(course.image);
                console.log('Image URL:', imgUrl);
                return (
                  <tr key={course._id}>
                    <td><img src={imgUrl} alt={course.name} style={{ height: 60, width: 90, objectFit: 'cover' }} /></td>
                    <td>{course.name}</td>
                    <td>{course.by}</td>
                    <td>{course.duration}</td>
                    <td><span className="text-warning">{'★'.repeat(Math.round(course.ratings))}</span> <span className="text-muted">({course.ratings})</span></td>
                    <td>{course.description}</td>
                    <td className='d-flex'>
                      <button className="btn btn-sm btn-primary me-2" onClick={() => { setEditCourseId(course._id); setCourseForm({ name: course.name, by: course.by, duration: course.duration, ratings: course.ratings, description: course.description, image: course.image }); }}><span className="bi bi-pencil"></span></button>
                      <button className="btn btn-sm btn-danger" onClick={() => {
                        setDeleteCourseId(course._id);
                        setShowDeleteModal(true);
                    }}><span className="bi bi-trash"></span></button>
                    </td>
                  </tr>
                );
              })}
              {courses.length === 0 && <tr><td colSpan="7" className="text-muted">No courses found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      <ConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        message="Are you sure you want to delete this course? This action cannot be undone."
      />
      <ConfirmModal
        show={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onConfirm={doCourseSubmit}
        message={editCourseId ? "Are you sure you want to update this course?" : "Are you sure you want to add this course?"}
      />
    </div>
  );
}

export default CoursesManager;
