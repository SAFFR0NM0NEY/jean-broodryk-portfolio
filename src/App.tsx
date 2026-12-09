import { Route, Routes } from 'react-router'
import { Shell } from './components/Shell'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ExpertisePage } from './pages/ExpertisePage'
import { CertificationsPage } from './pages/CertificationsPage'
import { EducationPage } from './pages/EducationPage'
import { CvPage } from './pages/CvPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return <Routes>
    <Route element={<Shell />}>
      <Route index element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/experience" element={<ExperiencePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/expertise" element={<ExpertisePage />} />
      <Route path="/certifications" element={<CertificationsPage />} />
      <Route path="/education" element={<EducationPage />} />
      <Route path="/cv" element={<CvPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
}
