import './App.css'
import { Link } from 'react-router-dom'


function App() {
  return (
    <>
    <header>
      <div className='flex flex-row justify-between border-b-1 pt-15 pb-3 ml- mr-'>
        <div>
          <Link to="/" className='font-semibold text-2xl' href="">FYRRE MAGAZINE</Link>
        </div>
        <div className='flex flex-row gap-5 items-center'>
          <div className='flex gap-5 text-xl font-normal'>
          <Link to='/second'>Magazine</Link>
          <Link to='/fifth'>Authors</Link>
          <Link to='/fourth'>Podcast</Link>
          </div>
          <div className='border-b-1 w-4'></div>
          <div className='flex flex-row gap-3'>
          <a href=""><img src="pics/ri_instagram-line.png" alt="" /></a>
          <a href=""><img src="pics/ri_twitter-fill.png" alt="" /></a>
          <a href=""><img src="pics/ri_youtube-fill.png" alt="" /></a>
          <a href=""><img src="pics/ri_rss-fill.png" alt="" /></a>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}

export default App