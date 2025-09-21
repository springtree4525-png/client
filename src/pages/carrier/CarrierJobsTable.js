import React, { useEffect, useState } from 'react';
import CarrierForm from './CarrierForm';
import Header from '../../components/common/Header';
import ToastNotification from '../../components/common/ToastNotification';
import Footer from '../../components/common/Footer';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function CarrierJobsTable() {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetch(`${BASE_URL}/api/carrier-jobs`)
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  const handleApply = job => {
    setSelectedJob(job);
    setShowForm(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div className="container py-5 flex-grow-1">
        <h2 className="mb-4 text-center">Job Opportunities</h2>
        {/* Table only for lg and above */}
        <div className="table-responsive d-none d-lg-block">
          <table className="table table-bordered table-hover align-middle" style={{minWidth: '600px'}}>
            <thead className="table-dark">
              <tr>
                <th scope="col">Job Title</th>
                <th scope="col">Role</th>
                <th scope="col">Technology Required</th>
                <th scope="col">Description</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job._id}>
                  <td>{job.jobTitle}</td>
                  <td>{job.role}</td>
                  <td>{job.technologyRequired}</td>
                  <td>{job.description}</td>
                  <td><button className="btn btn-primary btn-sm w-100" onClick={() => handleApply(job)}>Apply Now</button></td>
                </tr>
              ))}
              {jobs.length === 0 && <tr><td colSpan="5" className="text-muted text-center">No jobs found.</td></tr>}
            </tbody>
          </table>
        </div>
        {/* Card view for md and below */}
        <div className="d-block d-lg-none mt-4">
          {jobs.map(job => (
            <div key={job._id} className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{job.jobTitle}</h5>
                <p className="mb-1"><strong>Role:</strong> {job.role}</p>
                <p className="mb-1"><strong>Technology Required:</strong> {job.technologyRequired}</p>
                <p className="mb-2"><strong>Description:</strong> {job.description}</p>
                <button className="btn btn-primary btn-sm w-100" onClick={() => handleApply(job)}>Apply Now</button>
              </div>
            </div>
          ))}
          {jobs.length === 0 && <div className="text-muted text-center">No jobs found.</div>}
        </div>
        {showForm && selectedJob && (
          <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Apply for {selectedJob.jobTitle}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowForm(false)}></button>
                </div>
                <div className="modal-body">
                  <CarrierForm
                    hideHeaderFooter={true}
                    job={selectedJob}
                    onClose={() => setShowForm(false)}
                    onSuccess={() => setToast({ show: true, message: 'Application submitted successfully!', type: 'success' })}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        <ToastNotification
          show={toast.show}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(t => ({ ...t, show: false }))}
        />
      </div>
      <Footer />
    </div>
  );
}

export default CarrierJobsTable;
