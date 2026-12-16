import { useState } from "react"
import { useNavigate } from "react-router-dom"
const initialform = {
    company: '',
    role: '',
    status: 'applied',
    appliedDate: '',
    salary: '',
    jobUrl: '',
    notes: ''
}
function AddApplication({ onAddApplications }) {
    const [form, setForm] = useState(initialform)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    function handleChange(event) {
        const { name, value } = event.target
        setForm((current) => ({ ...current, [name]: value }))
        setError('')
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (!form.company.trim() || !form.role.trim()) {
            setError('Valid Company and Role are required')
            return
        }

        onAddApplications({
            id: crypto.randomUUID(),
            company: form.company.trim(),
            role: form.role.trim(),
            status: form.status,
            appliedDate: form.appliedDate || new Date().toISOString().split('T')[0],
            salary: form.salary.trim(),
            jobUrl: form.jobUrl.trim(),
            notes: form.notes.trim()
        })
        navigate('/')
    }

    return (
        <div>
            <h1> Add Application </h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Company
                    <input type="text" name="company" value={form.company} onChange={handleChange} />
                </label>
                <label>
                    Role
                    <input type="text" name="role" value={form.role} onChange={handleChange} />
                </label>
                <label>
                    Status
                    <select name="status" value={form.status} onChange={handleChange}>
                        <option value='applied'>Applied</option>
                        <option value='interview'>Interview</option>
                        <option value='offer'>Offer</option>
                        <option value='rejected'>Rejected</option>
                    </select>
                </label>
                <label>
                    Applied Date
                    <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
                </label>
                <label>
                    Salary
                    <input type="text" name="salary" value={form.salary} onChange={handleChange} />
                </label>
                <label>
                    Job Url
                    <input type="url" name="jobUrl" value={form.jobUrl} onChange={handleChange} />
                </label>
                <label>
                    Notes
                    <textarea name="notes" value={form.notes} onChange={handleChange} />
                </label>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Save Application</button>
            </form>
        </div>
    )
}
export default AddApplication
