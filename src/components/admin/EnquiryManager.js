import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import ToastNotification from '../common/ToastNotification';

const BASE_URL = process.env.REACT_APP_API_URL;
const SOCKET_URL = BASE_URL.replace(/\/api.*/, '');



function EnquiryManager() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterName, setFilterName] = useState('');
  const [filterPhone, setFilterPhone] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  // Delete functionality
  const handleDelete = (id) => {
    setConfirmDelete({ show: true, id });
  };

  const confirmDeleteAction = async () => {
    const id = confirmDelete.id;
    setConfirmDelete({ show: false, id: null });
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`${BASE_URL}/api/enquiries/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setEnquiries(enquiries.filter(e => e._id !== id));
        setToast({ show: true, message: 'Enquiry deleted!', type: 'success' });
      } else {
        setToast({ show: true, message: 'Failed to delete enquiry', type: 'error' });
      }
    } catch {
      setToast({ show: true, message: 'Failed to delete enquiry', type: 'error' });
    }
  };

  // Socket.IO connection
  useEffect(() => {
    const socket = io(SOCKET_URL);
    socket.on('connect', () => {
      // console.log('Connected to Socket.IO');
    });
    socket.on('new-enquiry', (enquiry) => {
      setModalData(enquiry);
      setShowModal(true);
      // Fetch latest enquiries
      const token = localStorage.getItem('adminToken');
      fetch(`${BASE_URL}/api/enquiries`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => res.json())
        .then(data => setEnquiries(data));
    });
    return () => socket.disconnect();
  }, []);

useEffect(() => {
  const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
  fetch(`${BASE_URL}/api/enquiries`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      // Always set enquiries as an array to avoid .filter error
      setEnquiries(Array.isArray(data) ? data : []);
      setLoading(false);
    })
    .catch(() => {
      setError('Failed to fetch enquiries');
      setToast({ show: true, message: 'Failed to fetch enquiries', type: 'error' });
      setLoading(false);
    });
}, []);

  // Filtering
  let filtered = enquiries.filter(enq => {
    const nameMatch = enq.name.toLowerCase().includes(filterName.toLowerCase());
    const phoneMatch = enq.phone.includes(filterPhone);
    const dateMatch = filterDate ? (new Date(enq.createdAt).toISOString().slice(0,10) === filterDate) : true;
    return nameMatch && phoneMatch && dateMatch;
  });

  // Sorting
  if (sortField) {
    filtered = filtered.slice().sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];
      if (sortField === 'createdAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else {
        aValue = (aValue || '').toString().toLowerCase();
        bValue = (bValue || '').toString().toLowerCase();
      }
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header bg-primary text-white">Enquiries</div>
      <div className="card-body">
        {/* Modal for new enquiry notification */}
        {showModal && modalData && (
          <div className="modal fade show" style={{display:'block'}} tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">New Enquiry Received</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <p><strong>Name:</strong> {modalData.name}</p>
                  <p><strong>Phone:</strong> {modalData.phone}</p>
                  <p><strong>Email:</strong> {modalData.email}</p>
                  <p><strong>Course:</strong> {modalData.course}</p>
                  {modalData.question && <p><strong>Question:</strong> {modalData.question}</p>}
                  <p><strong>Date:</strong> {new Date(modalData.createdAt).toLocaleString()}</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Filter and sort controls */}
        <div className="row mb-3">
          <div className="col-md-3 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Filter by Name"
              value={filterName}
              onChange={e => setFilterName(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Filter by Phone"
              value={filterPhone}
              onChange={e => setFilterPhone(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <input
              type="date"
              className="form-control"
              value={filterDate}
              onChange={e => setFilterDate(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <select
              className="form-control"
              value={sortField}
              onChange={e => setSortField(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
              <option value="phone">Phone</option>
              <option value="createdAt">Date</option>
            </select>
            {sortField && (
              <button
                className="btn btn-sm btn-outline-secondary ms-2"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                {sortOrder === 'asc' ? 'Asc' : 'Desc'}
              </button>
            )}
          </div>
        </div>
        {loading && <div className="alert alert-info">Loading...</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th style={{cursor:'pointer'}} onClick={() => handleSort('name')}>Name</th>
                  <th style={{cursor:'pointer'}} onClick={() => handleSort('phone')}>Phone</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Question</th>
                  <th style={{cursor:'pointer'}} onClick={() => handleSort('createdAt')}>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((enq) => (
                  <tr key={enq._id}>
                    <td>{enq.name}</td>
                    <td>{enq.phone}</td>
                    <td>{enq.email}</td>
                    <td>{enq.course}</td>
                    <td>{enq.question || ''}</td>
                    <td>{new Date(enq.createdAt).toLocaleString()}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(enq._id)}>
                        <span className="bi bi-trash"></span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="text-center">No enquiries found.</div>}
          </div>
        )}
        {/* Delete Confirmation Modal */}
        {confirmDelete.show && (
          <div className="modal d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Delete</h5>
                  <button type="button" className="btn-close" onClick={() => setConfirmDelete({ show: false, id: null })}></button>
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this enquiry?</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setConfirmDelete({ show: false, id: null })}>Cancel</button>
                  <button type="button" className="btn btn-danger" onClick={confirmDeleteAction}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        )}
        <ToastNotification show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />
      </div>
    </div>
  );
}

export default EnquiryManager;
