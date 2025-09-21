import React, { useState, useEffect, useRef } from 'react';
import { FaCommentDots, FaTimes } from 'react-icons/fa';

function normalize(str) {
  return str.trim().toLowerCase();
}

const styles = {
  button: {
    position: 'fixed',
    bottom: '40px',
    right: '32px',
    zIndex: 1000,
    backgroundColor: '#007bff',
    color: 'white',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
    cursor: 'pointer',
    fontSize: '34px',
    transition: 'box-shadow 0.2s',
  },
  chatWindow: {
    position: 'fixed',
    bottom: '110px',
    right: '90px',
    width: '300px',
    height: '400px',
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.22)',
    zIndex: 1001,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    transition: 'right 0.3s, left 0.3s',
  },
  '@media (max-width: 600px)': {
    chatWindow: {
      left: '50%',
      right: 'auto',
      transform: 'translateX(-50%)',
      width: '95vw',
      minWidth: '0',
      maxWidth: '340px',
    },
  },
  header: {
    background: '#007bff',
    color: 'white',
    padding: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: '600',
  },
  messages: {
    flex: 1,
    padding: '16px',
    overflowY: 'auto',
    background: '#f5f6fa',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  botBubble: {
    maxWidth: '70%',
    alignSelf: 'flex-start',
    padding: '12px 16px',
    borderRadius: '12px 12px 12px 4px',
    background: '#e3f0ff',
    color: '#222',
    fontSize: '15px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  userBubble: {
    maxWidth: '70%',
    alignSelf: 'flex-end',
    padding: '12px 16px',
    borderRadius: '12px 12px 4px 12px',
    background: '#007bff',
    color: 'white',
    fontSize: '15px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  optionBubble: {
    minWidth: '90px',
    maxWidth: '120px',
    alignSelf: 'flex-end',
    padding: '7px 10px',
    borderRadius: '10px',
    background: '#007bff',
    color: 'white',
    fontSize: '13px',
    cursor: 'pointer',
    border: 'none',
    marginBottom: '0px',
    marginRight: '6px',
    fontWeight: '500',
    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    transition: '0.2s',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  navButtons: {
    display: 'flex',
    gap: '8px',
    marginTop: '8px',
    alignSelf: 'flex-end',
  },
  submit: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: '400',
  },
};

function FAQChatbot() {
  const [open, setOpen] = useState(false);
  const [faqs, setFaqs] = useState([]);
  const [stepPath, setStepPath] = useState([]);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Get current node in MCQ tree (supports nested subOptions)
  const getCurrentNode = () => {
    let node = null;
    let options = faqs;
    for (let i = 0; i < stepPath.length; i++) {
      node = options[stepPath[i]];
      // If this node has subOptions, go deeper
      if (node && node.subOptions && node.subOptions.length > 0) {
        options = node.subOptions;
      } else {
        options = node.options || [];
      }
    }
    return node || null;
  };

  // User selects an option (supports subOptions and answer)
  const handleMCQSelect = (idx) => {
    let node = getCurrentNode();
    let optionsArr = [];
    if (node && node.options && Array.isArray(node.options) && node.options.length > 0) {
      optionsArr = node.options;
    } else if (node && node.subOptions && Array.isArray(node.subOptions) && node.subOptions.length > 0) {
      optionsArr = node.subOptions;
    } else if (stepPath.length === 0 && faqs.length > 0 && faqs[0].options && faqs[0].options.length > 0) {
      optionsArr = faqs[0].options;
    }
    const option = optionsArr[idx];
    if (!option) return;
    // Show user bubble
    setMessages((prev) => [...prev, { sender: 'user', text: option.text }]);
    setTyping(true);
    setTimeout(() => {
      setStepPath([...stepPath, idx]);
      if (option.answer && !(option.subOptions && option.subOptions.length > 0)) {
        setMessages((prev) => [...prev, { sender: 'bot', text: option.answer }]);
      }
      setTyping(false);
    }, 700);
  };

  const handleBack = () => {
    setStepPath(stepPath.slice(0, -1));
  };

  const handleHome = () => {
    setStepPath([]);
    setMessages([]);
  };

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + '/api/faq')
      .then(res => res.json())
      .then(data => {
        setFaqs(data);
        // Start chat with first bot message
        if (data.length > 0) {
          setMessages([{ sender: 'bot', text: data[0].question }]);
        }
      })
      .catch(() => setFaqs([]));
    const timer = setTimeout(() => {
      setOpen(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // Show next bot message when stepPath changes
  useEffect(() => {
    if (stepPath.length === 0) return;
    const node = getCurrentNode();
    if (!node) return;
    // Prevent duplicate messages
    setMessages((prev) => {
      const lastMsg = prev[prev.length - 1];
      if (node.answer) {
        if (!lastMsg || lastMsg.text !== node.answer) {
          return [...prev, { sender: 'bot', text: node.answer }];
        }
        return prev;
      } else if (node.question || node.text) {
        const qText = node.question || node.text;
        if (!lastMsg || lastMsg.text !== qText) {
          return [...prev, { sender: 'bot', text: qText }];
        }
        return prev;
      }
      return prev;
    });
  }, [stepPath]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  return (
    <>
      {!open && (
        <div style={styles.button} onClick={() => setOpen(true)} title="Chatbot">
          <FaCommentDots />
        </div>
      )}
      {open && (
        <div style={{
          ...styles.chatWindow,
          ...(window.innerWidth <= 600 ? {
            left: '50%',
            right: 'auto',
            transform: 'translateX(-50%)',
            width: '95vw',
            minWidth: 0,
            maxWidth: '340px',
          } : {})
        }}>
          {/* Header */}
          <div style={styles.header}>
            <span>Springtree Support</span>
            <button
              style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
              onClick={() => setOpen(false)}
            >
              <FaTimes />
            </button>
          </div>
          {/* Chat bubbles */}
          <div style={styles.messages}>
            {messages.map((msg, i) => (
              <div key={i} style={msg.sender === 'bot' ? styles.botBubble : styles.userBubble}>
                {msg.text}
              </div>
            ))}
            {/* Show options as chat bubbles inside chat */}
            {(() => {
              let node = getCurrentNode();
              let optionsArr = [];
              if (node && node.options && node.options.length > 0) {
                optionsArr = node.options;
              } else if (node && node.subOptions && node.subOptions.length > 0) {
                optionsArr = node.subOptions;
              } else if (stepPath.length === 0 && faqs.length > 0 && faqs[0].options && faqs[0].options.length > 0) {
                optionsArr = faqs[0].options;
              }
              if (optionsArr.length > 0 && !typing) {
                return (
                  <div style={{ display: 'flex', flexDirection: 'row', gap: '6px', marginTop: '8px', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                    {optionsArr.map((opt, i) => (
                      <button
                        key={i}
                        style={styles.optionBubble}
                        onClick={() => handleMCQSelect(i)}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                );
              }
              return null;
            })()}
            {typing && (
              <div style={styles.botBubble}>
                <span style={{ fontSize: '18px', color: '#007bff', fontWeight: 400 }}>Typing...</span>
                <span style={{ fontSize: '22px', color: '#007bff', marginLeft: '8px' }}>•••</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          {/* Show answer node, contact info, and nav buttons only when answer is present and not at root */}
          {(() => {
            let node = getCurrentNode();
            let optionsArr = [];
            if (node && node.options && node.options.length > 0) {
              optionsArr = node.options;
            } else if (node && node.subOptions && node.subOptions.length > 0) {
              optionsArr = node.subOptions;
            } else if (stepPath.length === 0 && faqs.length > 0 && faqs[0].options && faqs[0].options.length > 0) {
              optionsArr = faqs[0].options;
            }
            // Only show answer/contact/nav if answer is present and not at root
            if (node && node.answer && stepPath.length > 0) {
              return (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '8px' }}>
                  <div style={{ marginBottom: '8px', color: '#007bff', fontWeight: 500 }}>
                    <strong>Answer:</strong> {node.answer}
                  </div>
                  <div style={{ background: '#e3f0ff', borderRadius: '8px', padding: '10px', fontSize: '15px', color: '#222', marginBottom: '8px' }}>
                    <div>For more info or direct contact:</div>
                    <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" style={{ color: '#25d366', fontWeight: 'bold', marginRight: '8px', textDecoration: 'none', fontSize: '16px' }}>WhatsApp</a>
                    <span>or</span>
                    <a href="tel:+919999999999" style={{ color: '#007bff', fontWeight: 'bold', textDecoration: 'none', fontSize: '16px' }}>+91-9999999999</a>
                  </div>
                  <div style={styles.navButtons}>
                    <button style={styles.submit} onClick={handleBack}>Back</button>
                    <button style={styles.submit} onClick={handleHome}>Home</button>
                  </div>
                </div>
              );
            }
            return null;
          })()}
        </div>
      )}
    </>
  );
}

export default FAQChatbot;
