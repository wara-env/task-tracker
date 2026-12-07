import { useEffect, useMemo, useState } from 'react';

const API = 'http://localhost:5000/api';
const emptyForm = { title: '', description: '', status: 'pending', priority: 'medium', dueDate: '' };
const statusLabels = { pending: 'Pending', 'in-progress': 'In Progress', completed: 'Completed' };
const priorityLabels = { low: 'Low', medium: 'Medium', high: 'High' };

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  async function loadTasks() {
    setLoading(true); setError('');
    try {
      const response = await fetch(`${API}/tasks`);
      if (!response.ok) throw new Error('Gagal mengambil data tugas.');
      setTasks(await response.json());
    } catch { setError('Tidak dapat terhubung ke server. Pastikan backend Node.js sudah berjalan.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadTasks(); }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    progress: tasks.filter(t => t.status === 'in-progress').length,
    pending: tasks.filter(t => t.status === 'pending').length
  }), [tasks]);

  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchesFilter = filter === 'all' || task.status === filter;
    const term = query.toLowerCase();
    const matchesSearch = task.title.toLowerCase().includes(term) || task.description.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  }), [tasks, filter, query]);

  function openCreate() { setEditingId(null); setForm(emptyForm); setModalOpen(true); }
  function openEdit(task) {
    setEditingId(task.id);
    setForm({ title: task.title, description: task.description, status: task.status, priority: task.priority, dueDate: task.dueDate || '' });
    setModalOpen(true);
  }
  async function saveTask(event) {
    event.preventDefault(); setSaving(true); setError('');
    try {
      const response = await fetch(editingId ? `${API}/tasks/${editingId}` : `${API}/tasks`, {
        method: editingId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal menyimpan tugas.');
      await loadTasks(); setModalOpen(false);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  async function changeStatus(task, status) {
    try {
      const response = await fetch(`${API}/tasks/${task.id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
      if (!response.ok) throw new Error();
      setTasks(current => current.map(item => item.id === task.id ? { ...item, status } : item));
    } catch { setError('Status tugas gagal diperbarui.'); }
  }
  async function deleteTask(task) {
    if (!window.confirm(`Hapus tugas "${task.title}"?`)) return;
    try {
      const response = await fetch(`${API}/tasks/${task.id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error();
      setTasks(current => current.filter(item => item.id !== task.id));
    } catch { setError('Tugas gagal dihapus.'); }
  }

  return <div className="app-shell">
    <aside className="sidebar d-none d-lg-flex">
      <a className="brand" href="#home"><span className="brand-icon"><i className="bi bi-check2-square" /></span>TaskFlow</a>
      <div className="side-label">WORKSPACE</div>
      <a className="side-link active" href="#tasks"><i className="bi bi-grid-1x2-fill" /> Overview</a>
      <a className="side-link" href="#tasks" onClick={() => setFilter('all')}><i className="bi bi-list-task" /> All tasks <span className="side-count">{stats.total}</span></a>
      <a className="side-link" href="#tasks" onClick={() => setFilter('completed')}><i className="bi bi-check-circle" /> Completed</a>
      <a className="side-link" href="#tasks" onClick={() => setFilter('pending')}><i className="bi bi-clock" /> Pending</a>
      <div className="sidebar-bottom"><div className="mini-avatar">M</div><div><div className="profile-name">My Workspace</div><div className="profile-caption">Personal account</div></div><i className="bi bi-three-dots ms-auto" /></div>
    </aside>

    <main className="main-content" id="home">
      <header className="topbar"><div className="breadcrumb-text">Workspace <i className="bi bi-chevron-right" /> <strong>Overview</strong></div><div className="topbar-right"><span className="today-label"><i className="bi bi-calendar3" /> {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span><div className="top-avatar">M</div></div></header>
      <section className="page-content">
        <div className="welcome-row"><div><div className="eyebrow">YOUR PERSONAL WORKSPACE</div><h1>Good day, Maheswara <span>✦</span></h1><p className="subheading">Make today count. One task at a time.</p></div><button className="btn btn-primary add-button" onClick={openCreate}><i className="bi bi-plus-lg me-2" />Add new task</button></div>
        {error && <div className="alert alert-warning alert-dismissible" role="alert">{error}<button className="btn-close" onClick={() => setError('')} aria-label="Close" /></div>}

        <div className="stats-grid">
          <StatCard label="Total tasks" value={stats.total} icon="bi-layers" tone="blue" note="Across your workspace" />
          <StatCard label="In progress" value={stats.progress} icon="bi-arrow-repeat" tone="purple" note="Currently working on" />
          <StatCard label="Completed" value={stats.completed} icon="bi-check2-circle" tone="green" note="Nicely done!" />
          <StatCard label="Pending" value={stats.pending} icon="bi-hourglass-split" tone="orange" note="Waiting to get started" />
        </div>

        <section className="task-panel" id="tasks">
          <div className="panel-heading"><div><h2>Your tasks</h2><p>Keep track of what needs to get done.</p></div><span className="task-total">{visibleTasks.length} tasks</span></div>
          <div className="toolbar"><div className="search-box"><i className="bi bi-search" /><input aria-label="Search tasks" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your tasks..." /></div><div className="filter-wrap"><i className="bi bi-sliders2" /><select className="form-select" value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter tasks"><option value="all">All tasks</option><option value="pending">Pending</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div></div>
          {loading ? <div className="empty-state"><div className="spinner-border text-primary" role="status" /><p>Loading tasks...</p></div> : visibleTasks.length === 0 ? <div className="empty-state"><div className="empty-icon"><i className="bi bi-clipboard2-check" /></div><h3>No tasks found</h3><p>Try another search or create a new task.</p><button className="btn btn-outline-primary btn-sm" onClick={openCreate}>Create a task</button></div> : <div className="table-responsive"><table className="table task-table align-middle"><thead><tr><th>TASK NAME</th><th>PRIORITY</th><th>DUE DATE</th><th>STATUS</th><th className="text-end">ACTIONS</th></tr></thead><tbody>{visibleTasks.map(task => <tr key={task.id}><td><div className="task-name">{task.title}</div><div className="task-description">{task.description || 'No description'}</div></td><td><span className={`priority priority-${task.priority}`}><span />{priorityLabels[task.priority]}</span></td><td className="due-date">{task.dueDate ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</td><td><select className={`status-select status-${task.status}`} value={task.status} onChange={e => changeStatus(task, e.target.value)} aria-label={`Status ${task.title}`}>{Object.entries(statusLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></td><td><div className="action-buttons"><button className="icon-btn" title="Edit task" onClick={() => openEdit(task)}><i className="bi bi-pencil" /></button><button className="icon-btn delete-btn" title="Delete task" onClick={() => deleteTask(task)}><i className="bi bi-trash3" /></button></div></td></tr>)}</tbody></table></div>}
        </section>
        <footer className="footer-note">Built with <strong>React</strong>, <strong>Bootstrap</strong> & <strong>Node.js</strong> <span>·</span> TaskFlow v1.0</footer>
      </section>
    </main>

    {modalOpen && <div className="modal-backdrop-custom" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setModalOpen(false); }}><div className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><div className="eyebrow">TASK DETAILS</div><h2 id="modal-title">{editingId ? 'Edit task' : 'Create a task'}</h2></div><button className="icon-btn" onClick={() => setModalOpen(false)} aria-label="Close"><i className="bi bi-x-lg" /></button></div><form onSubmit={saveTask}><div className="mb-3"><label className="form-label" htmlFor="task-title">Task name</label><input id="task-title" className="form-control" autoFocus required maxLength={100} placeholder="e.g. Finish networking assignment" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div><div className="mb-3"><label className="form-label" htmlFor="task-description">Description</label><textarea id="task-description" className="form-control" rows="3" placeholder="Add some details..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div><div className="row g-3 mb-3"><div className="col-6"><label className="form-label" htmlFor="task-priority">Priority</label><select id="task-priority" className="form-select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></div><div className="col-6"><label className="form-label" htmlFor="task-status">Status</label><select id="task-status" className="form-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="pending">Pending</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div></div><div className="mb-4"><label className="form-label" htmlFor="task-date">Due date</label><input id="task-date" type="date" className="form-control" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} /></div><div className="modal-actions"><button type="button" className="btn btn-light" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Save changes' : 'Create task'}</button></div></form></div></div>}
  </div>;
}

function StatCard({ label, value, icon, tone, note }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><i className={`bi ${icon}`} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}

export default App;
