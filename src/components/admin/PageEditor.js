
import React, { useState } from 'react';
import ConfirmModal from '../common/ConfirmModal';
import ToastNotification from '../common/ToastNotification';

function PageEditor({ form, setForm, loading, error, success, handleChange, handleSubmit, pageLabel }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingEvent, setPendingEvent] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const onUpdateClick = (e) => {
    e.preventDefault();
    setPendingEvent(e);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    if (pendingEvent) {
      handleSubmit(pendingEvent);
      setPendingEvent(null);
      setToast({ show: true, message: `${pageLabel} page updated!`, type: 'success' });
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
    setPendingEvent(null);
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header bg-primary text-white">
        Edit {pageLabel} Page
      </div>
      <div className="card-body">
        {loading && <div className="alert alert-info">Loading...</div>}
        <ToastNotification
          show={!!error || toast.show}
          message={error ? error : toast.message}
          type={error ? 'error' : toast.type}
          onClose={() => { setToast(t => ({ ...t, show: false })); }}
        />
        <form onSubmit={onUpdateClick}>
          <div className="mb-3">
            <label className="form-label">Heading</label>
            <input type="text" className="form-control" name="heading" value={form.heading || ''} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea className="form-control" name="text" value={form.text || ''} onChange={handleChange} rows="3" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Heading 2</label>
            <input type="text" className="form-control" name="heading2" value={form.heading2 || ''} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Description 2</label>
            <textarea className="form-control" name="text2" value={form.text2 || ''} onChange={handleChange} rows="3" />
          </div>
          <div className="mb-3">
            <label className="form-label">Heading 3</label>
            <input type="text" className="form-control" name="heading3" value={form.heading3 || ''} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Description 3</label>
            <textarea className="form-control" name="text3" value={form.text3 || ''} onChange={handleChange} rows="3" />
          </div>
          <div className="mb-3">
            <label className="form-label">Image</label>
            <input type="file" className="form-control" name="image" accept="image/*" onChange={handleChange} />
            {form.image && (
              <img src={form.image} alt="Preview" className="img-thumbnail mt-2" style={{ maxWidth: 200 }} />
            )}
          </div>
          <button type="submit" className="btn btn-success" disabled={loading}>Update</button>
        </form>
        <ConfirmModal
          show={showConfirm}
          onClose={handleCancel}
          onConfirm={handleConfirm}
          title={`Update ${pageLabel} Page`}
          message={`Are you sure you want to update the ${pageLabel.toLowerCase()} page content?`}
          confirmText="Update"
          cancelText="Cancel"
        />
      </div>
    </div>
  );
}

export default PageEditor;
