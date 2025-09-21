import React, { useEffect, useState } from 'react';
import { AiOutlineEye } from 'react-icons/ai';
import io from 'socket.io-client';
import ConfirmModal from '../common/ConfirmModal';
import ToastNotification from '../common/ToastNotification';
const BASE_URL = process.env.REACT_APP_API_URL || '';


function CarrierManager() {
  const [carriers, setCarriers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewData, setViewData] = useState(null);
  const [filter, setFilter] = useState({ name: '', mobile: '', email: '', date: '' });
  const [deletingId, setDeletingId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    // Track read/unread status in local state (by _id)
    const [readIds, setReadIds] = useState(() => {
      // Try to load from localStorage for persistence
      try {
        const saved = localStorage.getItem('carrierReadIds');
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    });

useEffect(() => {
  // Use correct token key for admin authentication
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
  fetch(BASE_URL + '/api/carrier/all', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      // Always set carriers as an array to avoid .filter error
      setCarriers(Array.isArray(data) ? data : []);
      setLoading(false);
    })
    .catch(() => {
      setCarriers([]);
      setLoading(false);
    });
}, []);
    // Save readIds to localStorage when changed
    useEffect(() => {
      try {
        localStorage.setItem('carrierReadIds', JSON.stringify(readIds));
      } catch {}
    }, [readIds]);

  // Filtered data
  const filteredCarriers = carriers.filter(c => {
    const matchesName = c.name.toLowerCase().includes(filter.name.toLowerCase());
    const matchesMobile = c.mobile.toLowerCase().includes(filter.mobile.toLowerCase());
    const matchesEmail = c.email.toLowerCase().includes(filter.email.toLowerCase());
    const matchesDate = filter.date
      ? new Date(c.createdAt).toISOString().slice(0, 10) === filter.date
      : true;
    return matchesName && matchesMobile && matchesEmail && matchesDate;
  });

  const handleDelete = (id) => {
    setPendingDeleteId(id);
    setShowConfirm(true);
  };

  const doDelete = async () => {
    setShowConfirm(false);
    setDeletingId(pendingDeleteId);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(BASE_URL + '/api/carrier/' + pendingDeleteId, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setCarriers(prev => prev.filter(c => c._id !== pendingDeleteId));
        setToast({ show: true, message: 'Application deleted!', type: 'success' });
      } else {
        setToast({ show: true, message: 'Failed to delete application', type: 'error' });
      }
    } catch {
      setToast({ show: true, message: 'Failed to delete application', type: 'error' });
    } finally {
      setDeletingId(null);
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header bg-primary text-white">Carrier Applications</div>
      <div className="card-body">
        {loading && <div className="alert alert-info">Loading...</div>}
        {/* Filter Inputs */}
        <div className="row mb-3">
          <div className="col-md-3 mb-2">
            <input type="text" className="form-control" placeholder="Filter by Name" value={filter.name} onChange={e => setFilter(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="col-md-3 mb-2">
            <input type="text" className="form-control" placeholder="Filter by Mobile" value={filter.mobile} onChange={e => setFilter(f => ({ ...f, mobile: e.target.value }))} />
          </div>
          <div className="col-md-3 mb-2">
            <input type="text" className="form-control" placeholder="Filter by Email" value={filter.email} onChange={e => setFilter(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="col-md-3 mb-2">
            <input type="date" className="form-control" placeholder="Filter by Date" value={filter.date} onChange={e => setFilter(f => ({ ...f, date: e.target.value }))} />
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th style={{width: 60}}>S. No.</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Job Title</th>
                {/* <th>Role</th>
                <th>Technology</th> */}
                <th>Resume</th>
                <th>View</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredCarriers.length === 0 && !loading ? (
                <tr><td colSpan="7" className="text-center">No applications found.</td></tr>
              ) : (
                filteredCarriers.map((c, idx) => (
                  <tr key={c._id}>
                    <td>{idx + 1}</td>
                    <td>
                      {c.name}
                      {!readIds.includes(c._id) && (
                        <span className="badge bg-success ms-2" style={{fontSize:'0.75em',verticalAlign:'middle'}}>New</span>
                      )}
                    </td>
                    <td>{c.mobile}</td>
                    <td>{c.email}</td>
                    <td>{c.jobTitle || '-'}</td>
                    {/* <td>{c.role || '-'}</td>
                    <td>{c.technologyRequired || '-'}</td> */}
                    <td>
                      <a href={BASE_URL + c.resume} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success me-2"><span className="bi bi-cloud-arrow-down-fill"></span></a>
                      <button className="btn btn-sm btn-danger" disabled={deletingId === c._id} onClick={() => handleDelete(c._id)}>
                        {deletingId === c._id ? 'Deleting...' : <span className="bi bi-trash-fill"></span>}
                      </button>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-info position-relative" title="View Details" onClick={() => {
                        setViewData(c);
                        if (!readIds.includes(c._id)) setReadIds(ids => [...ids, c._id]);
                      }}>
                        <AiOutlineEye size={20} />
                        {!readIds.includes(c._id) && (
                          <span style={{position:'absolute',top:2,right:2,width:10,height:10,borderRadius:'50%',background:'#dc3545',display:'inline-block',border:'2px solid #fff'}} title="Unread"></span>
                        )}
                      </button>
                    </td>
                    <td>{new Date(c.createdAt).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* View Modal */}
      {viewData && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.4)' }} tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Application Details</h5>
                <button type="button" className="btn-close" onClick={() => setViewData(null)}></button>
              </div>
              <div className="modal-body">
                <p><strong>Name:</strong> {viewData.name}</p>
                <p><strong>Mobile:</strong> {viewData.mobile}</p>
                <p><strong>Email:</strong> {viewData.email}</p>
                <p><strong>Job Title:</strong> {viewData.jobTitle || '-'}</p>
                <p><strong>Role:</strong> {viewData.role || '-'}</p>
                <p><strong>Technology Required:</strong> {viewData.technologyRequired || '-'}</p>
                <p><strong>Date:</strong> {new Date(viewData.createdAt).toLocaleString()}</p>
                <p><strong>Resume:</strong> <a href={BASE_URL + viewData.resume} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success">Download PDF</a></p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setViewData(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Confirm Modal for Delete */}
      <ConfirmModal
        show={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={doDelete}
        title="Delete Application"
        message="Are you sure you want to delete this application? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />
      {/* Toast Notification */}
      <ToastNotification
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(t => ({ ...t, show: false }))}
      />
    </div>
  );
}

export default CarrierManager;
