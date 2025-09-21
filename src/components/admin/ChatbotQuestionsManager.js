import React, { useEffect, useState } from 'react';

const BASE_URL = process.env.REACT_APP_API_URL;

function ChatbotQuestionsManager() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(BASE_URL + '/api/chatbot/questions')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load questions');
        setLoading(false);
      });
  }, []);

  return (
    <div className="card mt-3">
      <div className="card-header">
        <h5>Chatbot User Questions</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-danger">{error}</div>
        ) : questions.length === 0 ? (
          <div>No questions submitted yet.</div>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q, idx) => (
                <tr key={q._id || idx}>
                  <td>{idx + 1}</td>
                  <td>{q.question}</td>
                  <td>{new Date(q.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ChatbotQuestionsManager;
