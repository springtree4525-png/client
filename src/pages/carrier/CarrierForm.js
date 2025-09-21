import React, { useState } from 'react';
import ToastNotification from '../../components/common/ToastNotification';
import Header from '../../components/common/Header';


function CarrierForm({ hideHeaderFooter, job, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', resume: null });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resume') {
      setForm(f => ({ ...f, resume: files[0] }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('mobile', form.mobile);
    formData.append('email', form.email);
    if (form.resume) formData.append('resume', form.resume);
    if (job) {
      formData.append('jobTitle', job.jobTitle || '');
      formData.append('role', job.role || '');
      formData.append('technologyRequired', job.technologyRequired || '');
    }
    try {
      const res = await fetch(process.env.REACT_APP_API_URL + '/api/carrier', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) throw new Error('Failed to submit');
  setForm({ name: '', mobile: '', email: '', resume: null });
  if (onSuccess) onSuccess();
  if (onClose) onClose();
    } catch {
      setToast({ show: true, message: 'Failed to submit application. Try again.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {!hideHeaderFooter && <Header />}
      <div className={hideHeaderFooter ? '' : 'container py-5'}>
        <h2 className={hideHeaderFooter ? 'mb-4 text-center' : 'mb-4 text-center'}>Application</h2>
        {job && (
          <div className="alert alert-info">
            <strong>Applying for:</strong> {job.jobTitle} <br />
            <strong>Role:</strong> {job.role} <br />
            <strong>Technology Required:</strong> {job.technologyRequired}
          </div>
        )}
        <form onSubmit={handleSubmit} className="card p-4" encType="multipart/form-data" style={{ maxWidth: 500, margin: '0 auto' }}>
          {/* ...existing code... */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Mobile No.</label>
            <input type="tel" className="form-control" name="mobile" value={form.mobile} onChange={handleChange} required pattern="[0-9]{10}" />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Resume (PDF only)</label>
            <input type="file" className="form-control" name="resume" accept="application/pdf" onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</button>
        </form>
        {/* ToastNotification removed, now handled by parent */}
      </div>

    </>
  );
}

export default CarrierForm;
