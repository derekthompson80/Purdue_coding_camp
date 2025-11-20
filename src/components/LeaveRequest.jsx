import { useState } from 'react';
import { storage } from '../storage';

const LEAVE_TYPES = ['Vacation', 'Sick Leave', 'Personal', 'Unpaid'];

export default function LeaveRequest({ user }) {
  const [requests, setRequests] = useState(storage.getLeaveRequestsByEmail(user.email));
  const [form, setForm] = useState({
    leaveType: 'Vacation',
    startDate: '',
    endDate: '',
    reason: ''
  });
  const [msg, setMsg] = useState('');

  function refresh() {
    setRequests(storage.getLeaveRequestsByEmail(user.email));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (new Date(form.startDate) > new Date(form.endDate)) {
      setMsg('End date must be after start date');
      setTimeout(() => setMsg(''), 3000);
      return;
    }
    storage.addLeaveRequest({
      email: user.email,
      name: user.name,
      ...form
    });
    setForm({ leaveType: 'Vacation', startDate: '', endDate: '', reason: '' });
    setMsg('Leave request submitted');
    setTimeout(() => setMsg(''), 3000);
    refresh();
  }

  function handleCancel(id) {
    const ok = confirm('Cancel this leave request?');
    if (!ok) return;
    storage.deleteLeaveRequest(id);
    refresh();
  }

  function getStatusColor(status) {
    switch (status) {
      case 'Approved': return '#4caf50';
      case 'Rejected': return '#f44336';
      default: return '#ff9800';
    }
  }

  return (
    <div className="card">
      <h2>Leave Requests</h2>

      <details open style={{ marginBottom: 24 }}>
        <summary><strong>Submit New Leave Request</strong></summary>
        <form onSubmit={handleSubmit} className="form" style={{ marginTop: 16 }}>
          <label>
            Leave Type
            <select name="leaveType" value={form.leaveType} onChange={handleChange} required>
              {LEAVE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>
          <label>
            Start Date
            <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
          </label>
          <label>
            End Date
            <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
          </label>
          <label>
            Reason
            <textarea name="reason" value={form.reason} onChange={handleChange} rows="3" required style={{ resize: 'vertical' }} />
          </label>
          <button type="submit">Submit Request</button>
          {msg && <span style={{ marginLeft: 12, color: msg.includes('submitted') ? '#4caf50' : '#f44336' }}>{msg}</span>}
        </form>
      </details>

      <h3>My Leave Requests</h3>
      {requests.length === 0 ? (
        <p>No leave requests yet.</p>
      ) : (
        <div className="list">
          {requests.map(req => (
            <div key={req.id} style={{ borderBottom: '1px solid #eee', padding: '12px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong>{req.leaveType}</strong>
                <span style={{ 
                  padding: '4px 12px', 
                  borderRadius: 4, 
                  backgroundColor: getStatusColor(req.status),
                  color: 'white',
                  fontSize: 12,
                  fontWeight: 'bold'
                }}>
                  {req.status}
                </span>
              </div>
              <div style={{ fontSize: 14, color: '#666' }}>
                {req.startDate} to {req.endDate}
              </div>
              <div style={{ fontSize: 14, color: '#666', marginTop: 4 }}>
                Reason: {req.reason}
              </div>
              {req.hrNotes && (
                <div style={{ fontSize: 14, color: '#666', marginTop: 4, fontStyle: 'italic' }}>
                  HR Notes: {req.hrNotes}
                </div>
              )}
              <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                Submitted: {new Date(req.submittedAt).toLocaleString()}
              </div>
              {req.status === 'Pending' && (
                <button 
                  onClick={() => handleCancel(req.id)} 
                  className="danger" 
                  style={{ marginTop: 8 }}
                >
                  Cancel Request
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}