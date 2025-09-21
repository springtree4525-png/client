  import React, { useEffect, useState } from 'react';
import ToastNotification from '../../components/common/ToastNotification';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';


function Contact() {
  const [data, setData] = useState({ heading: '', text: '', image: '' });
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    fetch(`${BASE_URL}/api/contact`)
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await res.json();
      if (res.ok) {
        setSuccess('Message sent successfully!');
        setToastType('success');
        setToastMessage('Message sent successfully!');
        setShowToast(true);
        setForm({ name: '', email: '', phone: '', message: '' });
      } else {
        setError(result.error || 'Failed to send message');
        setToastType('error');
        setToastMessage(result.error || 'Failed to send message');
        setShowToast(true);
      }
    } catch (err) {
      setError('Failed to send message');
      setToastType('error');
      setToastMessage('Failed to send message');
      setShowToast(true);
    }
    setSubmitting(false);
  };

  if (loading) return <div className="container mt-5">Loading...</div>;

  return (
    <>
      <ToastNotification show={showToast} message={toastMessage} type={toastType} onClose={() => setShowToast(false)} />
      <div className="container mt-5">
        <h2>{data.heading || 'Contact Us'}</h2>
        <div style={{whiteSpace:'pre-line'}}>{data.text}</div>
        {data.image && <img src={data.image} alt="Contact" className="img-fluid mt-3" style={{maxWidth:400}} />}

        <div className="row justify-content-center mt-5">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h4 className="mb-4 text-center">Send us a message</h4>
                {/* Toast notifications are now handled globally */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input type="tel" className="form-control" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea className="form-control" id="message" name="message" value={form.message} onChange={handleChange} rows="4" placeholder="Type your message here..." required></textarea>
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Contact;
