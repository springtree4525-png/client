import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ToastNotification from '../common/ToastNotification';
const BASE_URL = process.env.REACT_APP_API_URL;

function toInputDateTime(val) {
  if (!val) return '';
  const d = new Date(val);
  const pad = n => n.toString().padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function NoticeManager() {
  const [regularNotice, setRegularNotice] = useState('');
  const [calendarNotices, setCalendarNotices] = useState([]);
  const [newCal, setNewCal] = useState({ text: '', start: '', end: '' });
  const [editCal, setEditCal] = useState(null); // { _id, text, start, end }
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [showModal, setShowModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // { type: 'add'|'delete', data }

  // Fetch all notices
  const fetchNotices = () => {
    setLoading(true);
    fetch(`${BASE_URL}/api/notice`)
      .then(res => res.json())
      .then(data => {
        console.log('Fetched notices:', data);
        setRegularNotice(data.regularNotice || '');
        setCalendarNotices(data.allCalendarNotices || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // Regular notice update
  const handleRegularSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setToast({ show: false, message: '', type: 'success' });
    fetch(`${BASE_URL}/api/notice/regular`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ regularNotice }),
    })
      .then(res => res.json())
      .then(() => {
        setToast({ show: true, message: 'Regular notice updated!', type: 'success' });
        setLoading(false);
      })
      .catch(() => {
        setToast({ show: true, message: 'Failed to update regular notice', type: 'error' });
        setLoading(false);
      });
  };

  // Add new calendar notice
  const handleAddCal = e => {
    e.preventDefault();
    setPendingAction({ type: 'add', data: { ...newCal } });
    setShowModal(true);
  };

  // Edit calendar notice
  const handleEditCal = e => {
    e.preventDefault();
    setLoading(true);
    setToast({ show: false, message: '', type: 'success' });
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    fetch(`${BASE_URL}/api/notice/calendar/${editCal._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        text: editCal.text,
        start: editCal.start ? new Date(editCal.start).toISOString() : '',
        end: editCal.end ? new Date(editCal.end).toISOString() : ''
      }),
    })
      .then(res => res.json())
      .then(() => {
        setToast({ show: true, message: 'Calendar notice updated!', type: 'success' });
        setEditCal(null);
        fetchNotices();
        setLoading(false);
      })
      .catch(() => {
        setToast({ show: true, message: 'Failed to update calendar notice', type: 'error' });
        setLoading(false);
      });
  };

  // Delete calendar notice
  const handleDeleteCal = id => {
    setPendingAction({ type: 'delete', data: id });
    setShowModal(true);
  };

  return (
    <div style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <p className='p-2 text-white' style={{ backgroundColor: '#00AEEF'}}>Notice Manager</p>
    <div className="card p-4">
      
      <form onSubmit={handleRegularSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Regular Notice</label>
          <textarea
            className="form-control"
            value={regularNotice}
            onChange={e => setRegularNotice(e.target.value)}
            rows={2}
            placeholder="Enter regular notice to display on the site..."
          />
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Regular Notice'}
        </button>
      </form>

      <hr />
      <h5>Add Calendar Notice</h5>
      <form onSubmit={editCal ? handleEditCal : handleAddCal} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Notice Text</label>
          <textarea
            className="form-control"
            value={editCal ? editCal.text : newCal.text}
            onChange={e => editCal ? setEditCal({ ...editCal, text: e.target.value }) : setNewCal({ ...newCal, text: e.target.value })}
            rows={2}
            placeholder="Enter calendar notice text..."
          />
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Start Date & Time</label>
            <input
              type="datetime-local"
              className="form-control"
              value={editCal ? toInputDateTime(editCal.start) : newCal.start}
              onChange={e => editCal ? setEditCal({ ...editCal, start: e.target.value }) : setNewCal({ ...newCal, start: e.target.value })}
            />
          </div>
          <div className="col">
            <label className="form-label">End Date & Time</label>
            <input
              type="datetime-local"
              className="form-control"
              value={editCal ? toInputDateTime(editCal.end) : newCal.end}
              onChange={e => editCal ? setEditCal({ ...editCal, end: e.target.value }) : setNewCal({ ...newCal, end: e.target.value })}
            />
          </div>
        </div>
        <button className="btn btn-success me-2" type="submit" disabled={loading}>
          {editCal ? (loading ? 'Saving...' : 'Update Calendar Notice') : (loading ? 'Saving...' : 'Add Calendar Notice')}
        </button>
        {editCal && <button className="btn btn-secondary" type="button" onClick={() => setEditCal(null)}>Cancel</button>}
      </form>

      <h5>All Calendar Notices</h5>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Notice Text</th>
              <th>Start</th>
              <th>End</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {calendarNotices.length === 0 && <tr><td colSpan={4}>No calendar notices.</td></tr>}
            {calendarNotices.map(n => (
              <tr key={n._id}>
                <td>{n.text}</td>
                <td>{toInputDateTime(n.start).replace('T', ' ')}</td>
                <td>{toInputDateTime(n.end).replace('T', ' ')}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => setEditCal({ ...n })}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDeleteCal(n._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToastNotification show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />

      {/* Bootstrap 'Are you sure?' modal for update confirmation */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Are you sure?</h5>
              </div>
              <div className="modal-body">
                <p>Do you want to confirm this calendar notice operation?</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-primary" onClick={() => {
                  if (pendingAction?.type === 'add') {
                    setLoading(true);
                    setToast({ show: false, message: '', type: 'success' });
                    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
                    fetch(`${BASE_URL}/api/notice/calendar`, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                      },
                      body: JSON.stringify({
                        text: pendingAction.data.text,
                        start: pendingAction.data.start ? new Date(pendingAction.data.start).toISOString() : '',
                        end: pendingAction.data.end ? new Date(pendingAction.data.end).toISOString() : ''
                      }),
                    })
                      .then(res => res.json())
                      .then(() => {
                        setToast({ show: true, message: 'Calendar notice added!', type: 'success' });
                        setNewCal({ text: '', start: '', end: '' });
                        fetchNotices();
                        setLoading(false);
                      })
                      .catch(() => {
                        setToast({ show: true, message: 'Failed to add calendar notice', type: 'error' });
                        setLoading(false);
                      });
                  } else if (pendingAction?.type === 'delete') {
                    setLoading(true);
                    setToast({ show: false, message: '', type: 'success' });
                    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
                    fetch(`${BASE_URL}/api/notice/calendar/${pendingAction.data}`, {
                      method: 'DELETE',
                      headers: {
                        'Authorization': `Bearer ${token}`
                      }
                    })
                      .then(res => res.json())
                      .then(() => {
                        setToast({ show: true, message: 'Calendar notice deleted!', type: 'success' });
                        fetchNotices();
                        setLoading(false);
                      })
                      .catch(() => {
                        setToast({ show: true, message: 'Failed to delete calendar notice', type: 'error' });
                        setLoading(false);
                      });
                  }
                  setShowModal(false);
                  setPendingAction(null);
                }}>Yes, Confirm</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setPendingAction(null); }}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
      </div>
  );
}

export default NoticeManager;
