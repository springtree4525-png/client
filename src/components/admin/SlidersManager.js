import React, { useState, useEffect } from 'react';
import ConfirmModal from '../common/ConfirmModal';
import ToastNotification from '../common/ToastNotification';

const BASE_URL = process.env.REACT_APP_API_URL;

function SlidersManager() {
  const [sliders, setSliders] = useState([]);
  const [sliderForm, setSliderForm] = useState({ image: null, heading: '', text: '', buttonText: '', buttonLink: '' });
  const [editSliderId, setEditSliderId] = useState(null);
  const [sliderLoading, setSliderLoading] = useState(false);
  const [sliderError, setSliderError] = useState('');
  const [sliderSuccess, setSliderSuccess] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteSliderId, setDeleteSliderId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Fetch all sliders
  const fetchSliders = () => {
    setSliderLoading(true);
    setSliderError('');
    setSliderSuccess('');
    fetch(`${BASE_URL}/api/sliders`)
      .then((res) => res.json())
      .then((data) => {
        setSliders(data);
        setSliderLoading(false);
      })
      .catch(() => {
        setSliderError('Failed to fetch sliders');
        setSliderLoading(false);
      });
  };

  useEffect(() => {
    fetchSliders();
    // eslint-disable-next-line
  }, []);

  // Confirm modal for add/update
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [pendingSubmitEvent, setPendingSubmitEvent] = useState(null);

  // Add or update slider
  const handleSliderSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setPendingSubmitEvent(e);
    setShowUpdateModal(true);
  };

  const doSliderSubmit = () => {
    setShowUpdateModal(false);
    setSliderLoading(true);
    setSliderError('');
    setSliderSuccess('');
    const formData = new FormData();
    formData.append('heading', sliderForm.heading);
    formData.append('text', sliderForm.text);
    formData.append('buttonText', sliderForm.buttonText);
    formData.append('buttonLink', sliderForm.buttonLink);
    if (sliderForm.image instanceof File) {
      formData.append('image', sliderForm.image);
    } else if (editSliderId && sliderForm.image) {
      formData.append('oldImage', sliderForm.image);
    }
    const method = editSliderId ? 'PUT' : 'POST';
    const url = editSliderId ? `${BASE_URL}/api/sliders/${editSliderId}` : `${BASE_URL}/api/sliders`;
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    fetch(url, {
      method,
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        setSliderForm({ image: null, heading: '', text: '', buttonText: '', buttonLink: '' });
        setEditSliderId(null);
        setToast({ show: true, message: editSliderId ? 'Slider updated!' : 'Slider added!', type: 'success' });
        fetchSliders();
      })
      .catch(() => setToast({ show: true, message: 'Failed to save slider', type: 'error' }))
      .finally(() => setSliderLoading(false));
  };

  // Delete slider
  const handleDelete = () => {
    setSliderLoading(true);
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    fetch(`${BASE_URL}/api/sliders/${deleteSliderId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then((result) => {
        if (result.success) {
          setSliders(sliders.filter(s => s._id !== deleteSliderId));
          setToast({ show: true, message: 'Slider deleted!', type: 'success' });
        } else {
          setToast({ show: true, message: 'Failed to delete', type: 'error' });
        }
      })
      .catch(() => setToast({ show: true, message: 'Failed to delete', type: 'error' }))
      .finally(() => {
        setSliderLoading(false);
        setShowDeleteModal(false);
        setDeleteSliderId(null);
      });
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header bg-primary text-white">Manage Sliders</div>
      <div className="card-body">
        {sliderLoading && <div className="alert alert-info">Loading...</div>}
        {sliderError && <div className="alert alert-danger">{sliderError}</div>}
        {sliderSuccess && <div className="alert alert-success">{sliderSuccess}</div>}
        <form onSubmit={handleSliderSubmit}>
          <div className="row g-2">
            <div className="col-md-4">
              <label className="form-label">Image</label>
              <input type="file" className="form-control" name="image" accept="image/*" onChange={e => {
                const file = e.target.files[0];
                if (file) {
                  setSliderForm(f => ({ ...f, image: file }));
                }
              }} />
              {sliderForm.image && sliderForm.image instanceof File && (
                <img src={URL.createObjectURL(sliderForm.image)} alt="Preview" className="img-thumbnail mt-2" style={{ maxWidth: 120 }} />
              )}
            </div>
            <div className="col-md-8">
              <label className="form-label">Heading</label>
              <input type="text" className="form-control mb-2" name="heading" value={sliderForm.heading || ''} onChange={e => setSliderForm(f => ({ ...f, heading: e.target.value }))} required />
              <label className="form-label">Text</label>
              <input type="text" className="form-control mb-2" name="text" value={sliderForm.text || ''} onChange={e => setSliderForm(f => ({ ...f, text: e.target.value }))} required />
              <label className="form-label">Button Text</label>
              <input type="text" className="form-control mb-2" name="buttonText" value={sliderForm.buttonText || ''} onChange={e => setSliderForm(f => ({ ...f, buttonText: e.target.value }))} />
              <label className="form-label">Button Link</label>
              <input type="text" className="form-control mb-2" name="buttonLink" value={sliderForm.buttonLink || ''} onChange={e => setSliderForm(f => ({ ...f, buttonLink: e.target.value }))} />
            </div>
          </div>
          <button type="submit" className="btn btn-success mt-3" disabled={sliderLoading}>{editSliderId ? 'Update' : 'Add'} Slider</button>
          {editSliderId && <button type="button" className="btn btn-secondary mt-3 ms-2" onClick={() => { setEditSliderId(null); setSliderForm({ image: null, heading: '', text: '', buttonText: '', buttonLink: '' }); }}>Cancel</button>}
        </form>
        <hr />
        <h5>All Sliders</h5>
        <div className="row g-3">
          {sliders.map(slider => (
            <div className="col-md-6" key={slider._id}>
              <div className="card h-100">
                <img
                  src={
                    slider.image && slider.image.startsWith('/uploads/')
                      ? `${BASE_URL}${slider.image}`
                      : slider.image || '/default-image.jpg'
                  }
                  className="card-img-top"
                  alt={slider.heading}
                  style={{ height: 120, objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h6 className="card-title">{slider.heading}</h6>
                  <p className="mb-1">{slider.text}</p>
                  {slider.buttonText && <a href={slider.buttonLink} className="btn btn-sm btn-primary me-2">{slider.buttonText}</a>}
                  <button className="btn btn-sm btn-primary me-2" onClick={() => { setEditSliderId(slider._id); setSliderForm({ image: slider.image, heading: slider.heading, text: slider.text, buttonText: slider.buttonText, buttonLink: slider.buttonLink }); }}><span className="bi bi-pencil"></span></button>
                  <button className="btn btn-sm btn-danger" onClick={() => {
                    setDeleteSliderId(slider._id);
                    setShowDeleteModal(true);
                  }}><span className="bi bi-trash"></span></button>
                </div>
              </div>
            </div>
          ))}
          {sliders.length === 0 && <div className="text-muted">No sliders found.</div>}
        </div>
      </div>
      <ConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        message="Are you sure you want to delete this slider? This action cannot be undone."
      />
      <ConfirmModal
        show={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onConfirm={doSliderSubmit}
        message={editSliderId ? "Are you sure you want to update this slider?" : "Are you sure you want to add this slider?"}
      />
      <ToastNotification show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />
    </div>
  );
}

export default SlidersManager;
