import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api/tasks/'

const emptyForm = {
  title: '',
  description: '',
  completed: false,
}

function App() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Could not load tasks from the API.')
      }

      const data = await response.json()
      setTasks(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  function updateField(event) {
    const { name, value, type, checked } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function startEdit(task) {
    setEditingId(task.id)
    setForm({
      title: task.title,
      description: task.description,
      completed: task.completed,
    })
    setNotice(`Editing "${task.title}".`)
    setError('')
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setNotice('Ready to create a new task.')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    setNotice('')

    const requestUrl = editingId ? `${API_URL}${editingId}/` : API_URL
    const method = editingId ? 'PUT' : 'POST'

    try {
      const response = await fetch(requestUrl, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const data = await response.json()
        const firstError = Object.values(data)[0]
        throw new Error(Array.isArray(firstError) ? firstError[0] : 'Could not save the task.')
      }

      await loadTasks()
      setForm(emptyForm)
      setEditingId(null)
      setNotice(editingId ? 'Task updated.' : 'Task created.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function toggleCompleted(task) {
    setError('')

    try {
      const response = await fetch(`${API_URL}${task.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          completed: !task.completed,
        }),
      })

      if (!response.ok) {
        throw new Error('Could not update task status.')
      }

      await loadTasks()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function deleteTask(taskId) {
    setError('')

    try {
      const response = await fetch(`${API_URL}${taskId}/`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not delete the task.')
      }

      await loadTasks()

      if (editingId === taskId) {
        cancelEdit()
      }

      setNotice('Task deleted.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <div className="page-shell">
      <main className="app-shell">
        <section className="hero-card">
          <p className="eyebrow">Django Rest Framework + React</p>
          <h1>Task board CRUD starter</h1>
          <p className="hero-copy">
            A small full-stack app for creating, listing, updating, and deleting tasks through a DRF API.
          </p>
        </section>

        <section className="content-grid">
          <article className="panel form-panel">
            <div className="panel-heading">
              <h2>{editingId ? 'Edit task' : 'Create task'}</h2>
              {editingId ? (
                <button className="ghost-button" type="button" onClick={cancelEdit}>
                  Cancel
                </button>
              ) : null}
            </div>

            <form className="task-form" onSubmit={handleSubmit}>
              <label>
                <span>Title</span>
                <input
                  required
                  maxLength="120"
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Add a task title"
                />
              </label>

              <label>
                <span>Description</span>
                <textarea
                  name="description"
                  rows="5"
                  value={form.description}
                  onChange={updateField}
                  placeholder="Write a few details"
                />
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  name="completed"
                  checked={form.completed}
                  onChange={updateField}
                />
                <span>Mark as completed</span>
              </label>

              <button className="primary-button" type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : editingId ? 'Update task' : 'Create task'}
              </button>
            </form>

            {notice ? <p className="notice success">{notice}</p> : null}
            {error ? <p className="notice error">{error}</p> : null}
          </article>

          <article className="panel list-panel">
            <div className="panel-heading">
              <h2>Tasks</h2>
              <button className="ghost-button" type="button" onClick={loadTasks}>
                Refresh
              </button>
            </div>

            {loading ? <p className="empty-state">Loading tasks...</p> : null}

            {!loading && tasks.length === 0 ? (
              <p className="empty-state">No tasks yet. Create your first one from the form.</p>
            ) : null}

            <div className="task-list">
              {tasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <div className="task-card-top">
                    <div>
                      <span className={`status-pill ${task.completed ? 'done' : 'open'}`}>
                        {task.completed ? 'Completed' : 'Open'}
                      </span>
                      <h3>{task.title}</h3>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleCompleted(task)}
                      />
                      <span>Done</span>
                    </label>
                  </div>

                  <p>{task.description || 'No description provided.'}</p>

                  <div className="task-actions">
                    <button className="ghost-button" type="button" onClick={() => startEdit(task)}>
                      Edit
                    </button>
                    <button className="danger-button" type="button" onClick={() => deleteTask(task.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
