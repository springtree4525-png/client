// ...existing code...

import React, { useEffect, useState } from 'react';
import ToastNotification from '../common/ToastNotification';
import io from 'socket.io-client';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function ContactManager() {
	const [contacts, setContacts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
	const [modal, setModal] = useState({ show: false, contact: null });
	const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

	useEffect(() => {
		const token = localStorage.getItem('adminToken');
	fetch(`${BASE_URL}/api/contact`, {
			headers: {
				'Authorization': `Bearer ${token}`
			}
		})
			.then(res => res.json())
			.then(data => {
				setContacts(data);
				setLoading(false);
			})
			.catch(() => {
				setToast({ show: true, message: 'Failed to fetch contact messages', type: 'error' });
				setLoading(false);
			});

		// Real-time updates
		const socket = io(BASE_URL);
		socket.on('new-contact', (contact) => {
			setContacts(prev => [contact, ...prev]);
		});
		socket.on('deleteContact', (id) => {
			setContacts(prev => prev.filter(c => c._id !== id));
		});
		return () => socket.disconnect();
	}, []);

	// Delete logic
	const handleDelete = (id) => {
		setConfirmDelete({ show: true, id });
	};

	const confirmDeleteAction = async () => {
		const id = confirmDelete.id;
		setConfirmDelete({ show: false, id: null });
		try {
			const token = localStorage.getItem('adminToken');
			const res = await fetch(`${BASE_URL}/api/contact/${id}`, {
				method: 'DELETE',
				headers: {
					'Authorization': `Bearer ${token}`
				}
			});
			if (res.ok) {
				setContacts(contacts.filter(c => c._id !== id));
				setToast({ show: true, message: 'Contact deleted!', type: 'success' });
			} else {
				setToast({ show: true, message: 'Failed to delete contact', type: 'error' });
			}
		} catch {
			setToast({ show: true, message: 'Failed to delete contact', type: 'error' });
		}
	};

	return (
		<>
			<div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
				<div className="card-header bg-primary text-white">Contact Messages</div>
				<div className="card-body">
					<h5 className="mb-4">Contact Form Submissions</h5>
					{loading && <div className="alert alert-info">Loading...</div>}
					<ToastNotification
						show={toast.show}
						message={toast.message}
						type={toast.type}
						onClose={() => setToast(t => ({ ...t, show: false }))}
					/>
					{!loading && contacts.length === 0 && <div>No contact messages found.</div>}
					{contacts.length > 0 && (
						<div className="table-responsive">
							<table className="table table-bordered table-hover align-middle">
								<thead className="table-light">
									<tr>
										<th>Name</th>
										<th>Email</th>
										<th>Phone</th>
										<th>Message</th>
										<th>Date</th>
										<th>Action</th>
									</tr>
								</thead>
								<tbody>
									{contacts.map(c => (
										<tr key={c._id}>
											<td>{c.name}</td>
											<td>{c.email}</td>
											<td>{c.phone}</td>
											<td style={{whiteSpace:'pre-line',maxWidth:200,overflow:'hidden',textOverflow:'ellipsis'}}>
												{c.message.length > 40 ? c.message.slice(0, 40) + '...' : c.message}
											</td>
											<td>{new Date(c.createdAt).toLocaleString()}</td>
											<td>
												<button className="btn btn-primary btn-sm me-2" title="View" onClick={() => setModal({ show: true, contact: c })}>
													<i className="bi bi-eye"></i>
												</button>
												<button className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id)}><span className="bi bi-trash"></span></button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>

			{/* View Message Modal */}
			{modal.show && (
				<div className="modal d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,0.5)' }}>
					<div className="modal-dialog modal-dialog-centered" role="document">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title">Contact Message</h5>
								<button type="button" className="btn-close" onClick={() => setModal({ show: false, contact: null })}></button>
							</div>
							<div className="modal-body">
								<p><strong>Name:</strong> {modal.contact.name}</p>
								<p><strong>Email:</strong> {modal.contact.email}</p>
								<p><strong>Phone:</strong> {modal.contact.phone}</p>
								<p><strong>Message:</strong><br />{modal.contact.message}</p>
								<p><strong>Date:</strong> {new Date(modal.contact.createdAt).toLocaleString()}</p>
							</div>
							<div className="modal-footer">
								<button type="button" className="btn btn-secondary" onClick={() => setModal({ show: false, contact: null })}>Close</button>
							</div>
						</div>
					</div>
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
								<p>Are you sure you want to delete this contact message?</p>
							</div>
							<div className="modal-footer">
								<button type="button" className="btn btn-secondary" onClick={() => setConfirmDelete({ show: false, id: null })}><span className="bi bi-x"></span></button>
								<button type="button" className="btn btn-danger" onClick={confirmDeleteAction}><span className="bi bi-trash"></span></button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

export default ContactManager;
