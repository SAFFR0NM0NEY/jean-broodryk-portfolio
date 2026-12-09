import { Route, Routes } from 'react-router'
import { Shell } from './components/Shell'
import { sections } from './data/portfolio'
import { HomePage } from './pages/HomePage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return <Routes>
    <Route element={<Shell />}>
      <Route index element={<HomePage />} />
      {sections.filter(section => section.path !== '/').map(section =>
        <Route key={section.path} path={section.path} element={<PlaceholderPage section={section} />} />,
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
}
