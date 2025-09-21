import React, { useEffect, useState } from 'react';

const BASE_URL = process.env.REACT_APP_API_URL;

function FAQManager() {
  const [faqs, setFaqs] = useState([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [options, setOptions] = useState([{ text: '', answer: '', subOptions: [] }]);
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const fetchFaqs = () => {
    setLoading(true);
    fetch(BASE_URL + '/api/faq')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setFaqs(data);
        } else {
          setFaqs([]);
          setError('Failed to load FAQs');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load FAQs');
        setFaqs([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!question || (!answer && options.length === 0)) return;
    setLoading(true);
    const payload = { question };
    if (options.length > 0 && options.some(opt => opt.text && (opt.answer || (opt.subOptions && opt.subOptions.length > 0)))) {
      payload.options = options.filter(opt => opt.text && (opt.answer || (opt.subOptions && opt.subOptions.length > 0)));
    } else {
      payload.answer = answer;
    }
    if (editMode && editId) {
      fetch(BASE_URL + '/api/faq/' + editId, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(payload)
      })
        .then(res => res.json())
        .then(() => {
          setQuestion('');
          setAnswer('');
          setOptions([{ text: '', answer: '', subOptions: [] }]);
          setEditId(null);
          setEditMode(false);
          fetchFaqs();
        })
        .catch(() => setError('Failed to update FAQ'));
    } else {
      fetch(BASE_URL + '/api/faq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(payload)
      })
        .then(res => res.json())
        .then(() => {
          setQuestion('');
          setAnswer('');
          setOptions([{ text: '', answer: '', subOptions: [] }]);
          fetchFaqs();
        })
        .catch(() => setError('Failed to add FAQ'));
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this FAQ?')) return;
    setLoading(true);
    fetch(BASE_URL + '/api/faq/' + id, {
      method: 'DELETE',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token')
      }
    })
      .then(res => res.json())
      .then(() => fetchFaqs())
      .catch(() => setError('Failed to delete FAQ'));
  };

  const handleEdit = (faq) => {
    setEditId(faq._id);
    setEditMode(true);
    setQuestion(faq.question);
    setAnswer(faq.answer || '');
    setOptions(faq.options ? faq.options.map(opt => ({
      text: opt.text || '',
      answer: opt.answer || '',
      subOptions: opt.subOptions ? opt.subOptions.map(sub => ({ text: sub.text || '', answer: sub.answer || '' })) : []
    })) : [{ text: '', answer: '', subOptions: [] }]);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditMode(false);
    setQuestion('');
    setAnswer('');
    setOptions([{ text: '', answer: '', subOptions: [] }]);
  };

  return (
    <div className="card" style={{  minHeight: '600px', maxHeight: '80vh', overflowY: 'auto'}}>
      <div className="card-header" style={{backgroundColor: '#00AEEF'}}>
        <p className='text-white'>Springtree (Chatbot)</p>
      </div>
      <div className="card-body">
        <form className="mb-3" onSubmit={handleAddOrEdit}>
          <div className="row g-2">
            <div className="col-md-5">
              <input type="text" className="form-control" placeholder="Question" value={question} onChange={e => setQuestion(e.target.value)} required />
            </div>
            <div className="col-md-5">
              <input type="text" className="form-control" placeholder="Answer (for simple FAQ)" value={answer} onChange={e => setAnswer(e.target.value)} />
            </div>
          </div>
          <div className="mt-2 mb-2">
            <label>Multiple Choice Options (for MCQ):</label>
            {options.map((opt, idx) => (
              <div className="row mb-1" key={idx}>
                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder={`Option ${idx+1} text`} value={opt.text} onChange={e => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, text: e.target.value } : o))} />
                </div>
                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder={`Option ${idx+1} answer (leave blank for sub-options)`} value={opt.answer} onChange={e => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, answer: e.target.value } : o))} />
                </div>
                <div className="col-md-2">
                  <button type="button" className="btn btn-danger" onClick={() => setOptions(opts => opts.filter((_,i) => i!==idx))}>Remove</button>
                </div>
                <div className="col-md-2">
                  <button type="button" className="btn btn-info" onClick={() => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, subOptions: [...(o.subOptions||[]), { text: '', answer: '' }] } : o))}>Add Sub-Option</button>
                </div>
                {/* Sub-options UI */}
                {opt.subOptions && opt.subOptions.length > 0 && (
                  <div className="col-12 ms-4">
                    <label>Sub-Options:</label>
                    {opt.subOptions.map((sub, sidx) => (
                      <div className="row mb-1" key={sidx}>
                        <div className="col-md-5">
                          <input type="text" className="form-control" placeholder={`Sub-option ${sidx+1} text`} value={sub.text} onChange={e => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, subOptions: o.subOptions.map((so,j) => j===sidx ? { ...so, text: e.target.value } : so) } : o))} />
                        </div>
                        <div className="col-md-5">
                          <input type="text" className="form-control" placeholder={`Sub-option ${sidx+1} answer`} value={sub.answer} onChange={e => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, subOptions: o.subOptions.map((so,j) => j===sidx ? { ...so, answer: e.target.value } : so) } : o))} />
                        </div>
                        <div className="col-md-2">
                          <button type="button" className="btn btn-danger" onClick={() => setOptions(opts => opts.map((o,i) => i===idx ? { ...o, subOptions: o.subOptions.filter((_,j) => j!==sidx) } : o))}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button type="button" className="btn btn-secondary" onClick={() => setOptions(opts => [...opts, { text: '', answer: '', subOptions: [] }])}>Add Option</button>
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>{editMode ? 'Update' : 'Add'}</button>
          {editMode && <button type="button" className="btn btn-warning w-100 mt-2" onClick={handleCancelEdit}>Cancel Edit</button>}
        </form>
        {loading ? <div>Loading...</div> : null}
        {error ? <div className="text-danger">{error}</div> : null}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>Question</th>
              <th>Answer</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((faq, idx) => (
              <tr key={faq._id || idx}>
                <td>{idx + 1}</td>
                <td>{faq.question}</td>
                <td>{faq.answer}</td>
                <td>{new Date(faq.createdAt).toLocaleString()}</td>
                <td>
                  <button className="btn btn-info btn-sm me-2" onClick={() => handleEdit(faq)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(faq._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FAQManager;
