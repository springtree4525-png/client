import React, { useEffect, useState } from 'react';
import ToastNotification from '../common/ToastNotification';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function CarrierJobManager() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ jobTitle: '', role: '', technologyRequired: '', description: '' });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const fetchJobs = () => {
    setLoading(true);
    fetch(`${BASE_URL}/api/carrier-jobs`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
    })
      .then(res => res.json())
      .then(data => { setJobs(data); setLoading(false); })
      .catch(() => { setToast({ show: true, message: 'Failed to fetch jobs', type: 'error' }); setLoading(false); });
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${BASE_URL}/api/carrier-jobs/${editId}` : `${BASE_URL}/api/carrier-jobs`;
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
      },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setToast({ show: true, message: editId ? 'Job updated!' : 'Job added!', type: 'success' });
      setForm({ jobTitle: '', role: '', technologyRequired: '', description: '' });
      setEditId(null);
      fetchJobs();
    } else {
      setToast({ show: true, message: 'Failed to save job', type: 'error' });
    }
    setLoading(false);
  };

  const handleEdit = job => {
    setEditId(job._id);
    setForm({ jobTitle: job.jobTitle, role: job.role, technologyRequired: job.technologyRequired, description: job.description });
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this job?')) return;
    setLoading(true);
    const res = await fetch(`${BASE_URL}/api/carrier-jobs/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
    });
    if (res.ok) {
      setToast({ show: true, message: 'Job deleted!', type: 'success' });
      fetchJobs();
    } else {
      setToast({ show: true, message: 'Failed to delete job', type: 'error' });
    }
    setLoading(false);
  };

  return (
  <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
     <p className='p-2 text-white' style={{backgroundColor: '#00AEEF'}}>Carrier Jobs</p>
      <div>
      <ToastNotification {...toast} onClose={() => setToast({ ...toast, show: false })} />
     
      <form onSubmit={handleSubmit} className="mb-4 container-fluid">
        <div className="row g-2">
          <div className="col-md-3"><input name="jobTitle" value={form.jobTitle} onChange={handleChange} className="form-control" placeholder="Job Title" required /></div>
          <div className="col-md-3"><input name="role" value={form.role} onChange={handleChange} className="form-control" placeholder="Role" required /></div>
          <div className="col-md-3"><input name="technologyRequired" value={form.technologyRequired} onChange={handleChange} className="form-control" placeholder="Technology Required" required /></div>
          <div className="col-md-3"><input name="description" value={form.description} onChange={handleChange} className="form-control" placeholder="Description" required /></div>
        </div>
        <button type="submit" className="btn btn-success mt-2" disabled={loading}>{editId ? 'Update' : 'Add'} Job</button>
        {editId && <button type="button" className="btn btn-secondary mt-2 ms-2" onClick={() => { setEditId(null); setForm({ jobTitle: '', role: '', technologyRequired: '', description: '' }); }}>Cancel</button>}
      </form>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Role</th>
              <th>Technology Required</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job._id}>
                <td>{job.jobTitle}</td>
                <td>{job.role}</td>
                <td>{job.technologyRequired}</td>
                <td>{job.description}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(job)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(job._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && <tr><td colSpan="5" className="text-muted">No jobs found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  );
}

export default CarrierJobManager;
