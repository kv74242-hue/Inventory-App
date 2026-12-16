import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import AddApplication from './pages/AddApplication.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ApplicationDetailPage from './pages/ApplicationDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
function App() {
  const [applications, setApplications] = useLocalStorage('job-applications', [])
  const onAddApplication = (newApp) => {
    setApplications((prev) => [...prev, newApp])
  }

  const updateApplication = (id, updatedFields) => {
    setApplications((prev) =>
      prev.map((item) => item.id === id ?
        { ...item, ...updatedFields }
        : item))
  }

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<DashboardPage applications={applications} />} />
          <Route path='/add' element={<AddApplication onAddApplications={onAddApplication} />} />
          <Route path='/applications/:id' element={<ApplicationDetailPage
            applications={applications}
            onUpdate={updateApplication}
            onDelete={deleteApplication} />} />
          <Route path='*' element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App