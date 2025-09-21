
import React, { useEffect, useState } from 'react';
import ToastNotification from '../common/ToastNotification';
const BASE_URL = process.env.REACT_APP_API_URL;

function CorporateTrainingManager() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: 'Corporate Training', title: '', description: '', image: null });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const fetchServices = () => {
    setLoading(true);
    fetch(`${BASE_URL}/api/corporate-training-services`)
      .then(res => res.json())
      .then(data => { setServices(data); setLoading(false); })
      .catch(() => { setToast({ show: true, message: 'Failed to fetch services', type: 'error' }); setLoading(false); });
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (form.image instanceof File) formData.append('image', form.image);
    else if (editId && form.image) formData.append('oldImage', form.image);
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${BASE_URL}/api/corporate-training-services/${editId}` : `${BASE_URL}/api/corporate-training-services`;
    fetch(url, {
      method,
      body: formData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setForm({ name: 'Corporate Training', title: '', description: '', image: null });
        setEditId(null);
        setToast({ show: true, message: editId ? 'Service updated!' : 'Service added!', type: 'success' });
        fetchServices();
      })
      .catch(() => setToast({ show: true, message: 'Failed to save service', type: 'error' }))
      .finally(() => setLoading(false));
  };

  const handleDelete = (id) => {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setToast({ show: true, message: 'Admin token missing. Please log in again.', type: 'error' });
      setLoading(false);
      return;
    }
    fetch(`${BASE_URL}/api/corporate-training-services/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token.trim()}`
      }
    })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          setServices(services.filter(s => s._id !== id));
          setToast({ show: true, message: 'Service deleted!', type: 'success' });
        } else {
          setToast({ show: true, message: 'Failed to delete', type: 'error' });
        }
      })
      .catch(() => setToast({ show: true, message: 'Failed to delete', type: 'error' }))
      .finally(() => setLoading(false));
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header bg-primary text-white">Manage Corporate Training</div>
      <div className="card-body">
        {loading && <div className="alert alert-info">Loading...</div>}
        <ToastNotification
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(t => ({ ...t, show: false }))}
        />
        <h5>{editId ? 'Edit Service' : 'Add Service Content'}</h5>
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="row g-2">
            <div className="col-md-4">
              <label className="form-label">Image</label>
              <input type="file" className="form-control" accept="image/*" onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))} />
              {form.image && form.image instanceof File && (
                <img src={URL.createObjectURL(form.image)} alt="Preview" className="img-thumbnail mt-2" style={{ maxWidth: 120 }} />
              )}
            </div>
            <div className="col-md-8">
              <label className="form-label">Title</label>
              <input type="text" className="form-control mb-2" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              <label className="form-label">Description</label>
              <textarea className="form-control mb-2" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />
            </div>
          </div>
          <button type="submit" className="btn btn-success mt-3" disabled={loading}>{editId ? 'Update' : 'Add'} Service</button>
          {editId && <button type="button" className="btn btn-secondary mt-3 ms-2" onClick={() => { setEditId(null); setForm({ name: 'Corporate Training', title: '', description: '', image: null }); }}>Cancel</button>}
        </form>
        <hr />
        <h5 className="mt-4">Corporate Training Services List</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.length === 0 && (
                <tr><td colSpan="4" className="text-center">No services found.</td></tr>
              )}
              {services.map(service => (
                <tr key={service._id}>
                  <td>{service.title}</td>
                  <td>{service.description}</td>
                  <td>{service.image && <img src={service.image.startsWith('http') ? service.image : `${BASE_URL}${service.image}`} alt={service.title || service.name} style={{ maxWidth: 80, maxHeight: 60 }} />}</td>
                  <td className='d-flex'>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => { setEditId(service._id); setForm({ name: service.name, title: service.title, description: service.description, image: service.image }); }}><span className="bi bi-pencil"></span></button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(service._id)}><span className="bi bi-trash"></span></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CorporateTrainingManager;
