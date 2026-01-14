import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'


import BigCard from './components/BigCard.jsx'
import FooterCard from './components/FooterCard.jsx'
import CardList from './components/CardList.jsx'
import PodCard from './components/PodCard.jsx'
import AuthorCard from './components/AuthorCard.jsx'

import App from './App.jsx'
import MagazinePage from './MagazinePage.jsx'
import NewsTicker from './components/NewsTicker.jsx'
import MagSubpage from './MagSubpage.jsx'
import PodcastPage from './PodcastPage.jsx'
import AuthorPage from './AuthorPage.jsx'
import LousePage from './LousePage.jsx'
import PodSubPage from './PodSubPage.jsx'

function Home() {
  return (
    <>
      <App />
      <p className='flex justify-center text-[341px] leading-tight font-semibold'>ART & LIFE</p>
      <NewsTicker />
      <BigCard />
      <CardList />
      <PodCard />
      <AuthorCard />
      <FooterCard />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/second" element={<MagazinePage />} />
        <Route path="/third" element={<MagSubpage />} />
        <Route path="/fourth" element={<PodcastPage />} />
        <Route path='/fifth' element={<AuthorPage />} />
        <Route path='/sixth' element={<LousePage />} />
        <Route path='/seventh' element={<PodSubPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

