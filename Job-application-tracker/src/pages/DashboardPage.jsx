import { useState } from "react"
import { Link } from "react-router-dom"

function DashboardPage({ applications }) {
    const [searchText, setSearchText] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('All')
    const query = searchText.trim().toLowerCase()
    const filteredApplications = applications.filter((app) => {
        const matchesSearch =
            app.company.toLowerCase().includes(query) ||
            app.role.toLowerCase().includes(query)

        const matchesStatus =
            selectedStatus === 'All' || app.status === selectedStatus
        return matchesSearch && matchesStatus
    })
    const Total = applications.length
    const interViewCount = applications.filter((app) => app.status === 'interview').length
    const OfferCount = applications.filter((app) => app.status === 'offer').length
    const RejectedCount = applications.filter((app) => app.status === 'rejected').length

    return (
        <div>
            <h1>Dashboard Page</h1>
            Total : {Total} | Interview : {interViewCount} | Offer : {OfferCount} | Rejected : {RejectedCount}
            <input type="text" name="Search company or role" value={searchText} onChange={(event) => setSearchText(event.target.value)} />
            <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
                <option value='All'>All Statuses</option>
                <option value='applied'>Applied</option>
                <option value='interview'>Interview</option>
                <option value='offer'>Offer</option>
                <option value='rejected'>Rejected</option>
            </select>

            {applications.length === 0 ? (
                <p>No applications yet</p>
            ) : filteredApplications.length === 0 ? (
                <p>NO applications match your filter</p>
            ) : (

                <ul>
                    {filteredApplications.map((app) => (
                        <li key={app.id}>
                            <Link
                                to={`/applications/${app.id}`}>
                                <article>
                                    <h2>{app.company}</h2>
                                    <p>Role : {app.role}</p>
                                    <p>Status : {app.status}</p>
                                </article>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default DashboardPage