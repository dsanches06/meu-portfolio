import { BrowserRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from './context/ThemeProvider'
import MainLayout from './pages/MainLayout'
import HomePage from './pages/HomePage'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
