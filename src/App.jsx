import { Navigate, Route, Routes } from 'react-router-dom'
import CandidateListPage from './pages/CandidateListPage.jsx'
import Layout from './components/Layout.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import CandidateDetailPage from './pages/CandidateDetailPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import LoginPage from './pages/LoginPage.jsx'
import CandidateFormPage from './pages/CandidateFormPage.jsx'
import LessonsPanel from './pages/LessonsPanel.jsx'
import LessonFormPage from './pages/LessonFormPage.jsx'

// Sve rute dijele zajednički raspored (Layout). Nepostojeća adresa završava na "*".
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/candidates" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="candidates">
          <Route index element={<CandidateListPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="new" element={<CandidateFormPage />} />
            <Route path=":id/edit" element={<CandidateFormPage />} />
          </Route>
          <Route path=":id" element={<CandidateDetailPage />}>
            <Route index element={<LessonsPanel />} />
            <Route element={<ProtectedRoute />}>
              <Route path="lessons/new" element={<LessonFormPage />} />
              <Route path="lessons/:lessonId/edit" element={<LessonFormPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
