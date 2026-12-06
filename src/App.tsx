import { BrowserRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from './context/ThemeProvider'
import ScrollToTop from './components/ui/ScrollToTop'
import MainLayout from './pages/MainLayout'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import JourneyPage from './pages/JourneyPage'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="inicio" element={<HomePage />} />
            <Route path="sobre" element={<AboutPage />} />
            <Route path="percurso" element={<JourneyPage />} />
            <Route path="projetos" element={<ProjectsPage />} />
            <Route path="competencias" element={<SkillsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
