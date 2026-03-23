import './App.css'
import { Routes, Route } from "react-router-dom"
import LoginPlayer from './pages/LoginPlayer'
import Player from './pages/Player'
import Host from './pages/Host'
import Quizz from './pages/Question'
import GameLayout from './contexts/GameLayout'
import CarouselPage from './pages/Carousel'
import SelectCarousel from './pages/SelectCarousel'
import SurveyPage from './pages/Survey'
import SelectSurvey from './pages/SelectSurvey'
import BlindTest from './pages/BlindTest'

function App() {
  return (
    <Routes>
      <Route element={<GameLayout />}>
        <Route path="/" element={<Host />} />
        <Route path="/host" element={<Host />} />

        <Route path="/quizz" element={<Quizz />} />
        <Route path="/carousel-selection" element={<SelectCarousel />} />
        <Route path="/carousel" element={<CarouselPage />} />
        <Route path="/survey-selection" element={<SelectSurvey/>} />
        <Route path="/survey" element={<SurveyPage/>} />
        <Route path="/blind-test" element={<BlindTest />} />
      </Route>
      <Route path="/play" element={<Player />} />
      <Route path="/login" element={<LoginPlayer />} />
    </Routes>
  )
}

export default App
