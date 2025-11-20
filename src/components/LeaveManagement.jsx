import { useMemo, useState } from 'react';
import { storage } from '../storage';

export default function LeaveManagement() {
  const [requests, setRequests] = useState(storage.getLeaveRequests());
  const [filter, setFilter] = useState('All'); // All | Pending | Approved | Rejected
  const [editingId, setEditingId] = useState(null);
  const [hrNotes, setHrNotes] = useState('');

  function refresh() {
    setRequests(storage.getLeaveRequests());
  }

  function handleApprove(id, notes = '') {
    storage.updateLeaveRequest(id, { 
      status: 'Approved', 
      hrNotes: notes,
      reviewedAt: new Date().toISOString()
    });
    setEditingId(null);
    setHrNotes('');
    refresh();
  }

  function handleReject(id, notes = '') {
    storage.updateLeaveRequest(id, { 
      status: 'Rejected', 
      hrNotes: notes,
      reviewedAt: new Date().toISOString()
    });
    setEditingId(null);
    setHrNotes('');
    refresh();
  }

  function handleDelete(id) {
    const ok = confirm('Delete this leave request?');
    if (!ok) return;
    storage.deleteLeaveRequest(id);
    refresh();
  }

  function exportCSV() {
    const rows = filtered.map(r => ({
      name: r.name || '',
      email: r.email || '',
      leaveType: r.leaveType || '',
      startDate: r.startDate || '',
      endDate: r.endDate || '',
      reason: r.reason || '',
      status: r.status || '',
      hrNotes: r.hrNotes || '',
      submittedAt: r.submittedAt || ''
    }));
    const header = Object.keys(rows[0] || {});
    const csv = [header.join(','), ...rows.map(r => header.map(k => escapeCSV(r[k])).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leave_requests.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeCSV(value) {
    const s = String(value ?? '');
    if (/[",\n]/.test(s)) {
      return '"' + s.replaceAll('"', '""') + '"';
    }
    return s;
  }

  const filtered = useMemo(() => {
    let arr = [...requests];
    if (filter !== 'All') {
      arr = arr.filter(r => r.status === filter);
    }
    // Sort by submission date, newest first
    arr.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    return arr;
  }, [requests, filter]);

  function getStatusColor(status) {
    switch (status) {
      case 'Approved': return '#4caf50';
      case 'Rejected': return '#f44336';
      default: return '#ff9800';
    }
  }

  const stats = useMemo(() => {
    const pending = requests.filter(r => r.status === 'Pending').length;
    const approved = requests.filter(r => r.status === 'Approved').length;
    const rejected = requests.filter(r => r.status === 'Rejected').length;
    return { pending, approved, rejected, total: requests.length };
  }, [requests]);

  return (
    <div className="card">
      <h2>Leave Management</h2>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8, flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 12, color: '#666' }}>Total Requests</div>
          <div style={{ fontSize: 24, fontWeight: 'bold' }}>{stats.total}</div>
        </div>
        <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8, flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 12, color: '#666' }}>Pending</div>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: '#ff9800' }}>{stats.pending}</div>
        </div>
        <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8, flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 12, color: '#666' }}>Approved</div>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: '#4caf50' }}>{stats.approved}</div>
        </div>
        <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8, flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 12, color: '#666' }}>Rejected</div>
          <div style={{ fontSize: 24, fontWeight: 'bold', color: '#f44336' }}>{stats.rejected}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="All">All Requests</option>
          <option value="Pending">Pending Only</option>
          <option value="Approved">Approved Only</option>
          <option value="Rejected">Rejected Only</option>
        </select>
        <button onClick={exportCSV}>Export CSV</button>
      </div>

      {filtered.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <div className="list">
          {filtered.map(req => (
            <div key={req.id} style={{ borderBottom: '1px solid #eee', padding: '12px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
                <div>
                  <strong>{req.name || 'Unknown'}</strong>
                  <div style={{ fontSize: 12, color: '#666' }}>{req.email}</div>
                </div>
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
              
              <div style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 14 }}><strong>{req.leaveType}</strong></div>
                <div style={{ fontSize: 14, color: '#666' }}>
                  {req.startDate} to {req.endDate}
                </div>
                <div style={{ fontSize: 14, color: '#666', marginTop: 4 }}>
                  Reason: {req.reason}
                </div>
              </div>

              {req.hrNotes && (
                <div style={{ 
                  padding: 8, 
                  backgroundColor: '#f5f5f5', 
                  borderRadius: 4, 
                  fontSize: 14, 
                  marginBottom: 8 
                }}>
                  <strong>HR Notes:</strong> {req.hrNotes}
                </div>
              )}

              <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>
                Submitted: {new Date(req.submittedAt).toLocaleString()}
                {req.reviewedAt && ` | Reviewed: ${new Date(req.reviewedAt).toLocaleString()}`}
              </div>

              {editingId === req.id ? (
                <div style={{ marginTop: 12 }}>
                  <label style={{ display: 'block', marginBottom: 8 }}>
                    HR Notes (optional)
                    <textarea 
                      value={hrNotes} 
                      onChange={e => setHrNotes(e.target.value)}
                      rows="2"
                      style={{ width: '100%', resize: 'vertical' }}
                    />
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => handleApprove(req.id, hrNotes)}>Approve</button>
                    <button onClick={() => handleReject(req.id, hrNotes)} className="danger">Reject</button>
                    <button onClick={() => { setEditingId(null); setHrNotes(''); }}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  {req.status === 'Pending' && (
                    <>
                      <button onClick={() => { setEditingId(req.id); setHrNotes(req.hrNotes || ''); }}>
                        Review
                      </button>
                      <button onClick={() => handleApprove(req.id)}>Quick Approve</button>
                    </>
                  )}
                  <button onClick={() => handleDelete(req.id)} className="danger">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}