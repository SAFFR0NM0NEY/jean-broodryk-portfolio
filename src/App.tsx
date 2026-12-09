import { Route, Routes } from 'react-router'
import { Shell } from './components/Shell'
import { sections } from './data/portfolio'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return <Routes>
    <Route element={<Shell />}>
      <Route index element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/experience" element={<ExperiencePage />} />
      {sections.filter(section => !['/', '/about', '/experience'].includes(section.path)).map(section =>
        <Route key={section.path} path={section.path} element={<PlaceholderPage section={section} />} />,
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
}
