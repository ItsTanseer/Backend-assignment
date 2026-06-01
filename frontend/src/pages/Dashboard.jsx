import { useEffect, useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  
  // Task Form State
  const [editingId, setEditingId] = useState(null);
  const [taskForm, setTaskForm] = useState({ title: '', description: '', priority: 'medium', status: 'pending', dueDate: '' });
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    fetchTasks();
    if (user?.role === 'admin') fetchUsers();
  }, [user]);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (error) { console.error('Failed to fetch tasks'); }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (error) { console.error('Failed to fetch users'); }
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, taskForm);
      } else {
        await api.post('/tasks', taskForm);
      }
      setTaskForm({ title: '', description: '', priority: 'medium', status: 'pending', dueDate: '' });
      setEditingId(null);
      fetchTasks();
    } catch (error) { console.error('Task save failed'); }
  };

  const handleEditTask = (task) => {
    setEditingId(task._id);
    setTaskForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
    });
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) { console.error('Failed to delete task'); }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.patch(`/admin/users/${userId}/role`, { role: newRole });
      fetchUsers();
    } catch (error) { console.error('Role update failed'); }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/admin/users/${userId}`);
      fetchUsers();
    } catch (error) { console.error('Failed to delete user'); }
  };

  const filteredTasks = tasks.filter(task => {
    return (statusFilter ? task.status === statusFilter : true) &&
           (priorityFilter ? task.priority === priorityFilter : true);
  });

  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p>Welcome, {user.name} ({user.role})</p>
        </div>
        <button onClick={logout} className="btn-danger">Logout</button>
      </header>

      <main className="main-content">
        <section className="task-section">
          <div className="task-form-container">
            <h2>{editingId ? 'Edit Task' : 'Create Task'}</h2>
            <form onSubmit={handleTaskSubmit} className="task-form">
              <input type="text" placeholder="Title" value={taskForm.title} onChange={(e) => setTaskForm({...taskForm, title: e.target.value})} required />
              <textarea placeholder="Description" value={taskForm.description} onChange={(e) => setTaskForm({...taskForm, description: e.target.value})} />
              <div className="row">
                <select value={taskForm.priority} onChange={(e) => setTaskForm({...taskForm, priority: e.target.value})}>
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <select value={taskForm.status} onChange={(e) => setTaskForm({...taskForm, status: e.target.value})}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <input type="date" value={taskForm.dueDate} onChange={(e) => setTaskForm({...taskForm, dueDate: e.target.value})} />
              </div>
              <button type="submit" className="btn-primary">{editingId ? 'Update Task' : 'Add Task'}</button>
              {editingId && <button type="button" onClick={() => {setEditingId(null); setTaskForm({ title: '', description: '', priority: 'medium', status: 'pending', dueDate: '' })}} className="btn-secondary">Cancel</button>}
            </form>
          </div>

          <div className="task-list-container">
            <div className="filters">
              <h2>My Tasks</h2>
              <select onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <select onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="task-grid">
              {filteredTasks.map(task => (
                <div key={task._id} className={`task-card ${task.priority}`}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <div className="task-meta">
                    <span className={`badge ${task.status}`}>{task.status}</span>
                    <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'None'}</span>
                  </div>
                  {user.role === 'admin' && <small>Created by: {task.createdBy?.email}</small>}
                  <div className="task-actions">
                    <button onClick={() => handleEditTask(task)} className="btn-secondary">Edit</button>
                    <button onClick={() => handleDeleteTask(task._id)} className="btn-danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {user.role === 'admin' && (
          <section className="admin-section">
            <h2>Admin Panel (User Management)</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <select value={u.role} onChange={(e) => handleRoleChange(u._id, e.target.value)}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <button onClick={() => handleDeleteUser(u._id)} className="btn-danger" disabled={u._id === user._id}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;