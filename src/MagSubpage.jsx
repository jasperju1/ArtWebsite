import App from './App.jsx'
import FooterCard from './components/FooterCard.jsx';
import SubpageCard from './components/SubpageCard.jsx';
import LatestPostCard from './components/LatestPostCard.jsx';
import JakobCard from './components/JakobCard.jsx';

export default function MagSubpage() {
  return (
    <>
    <App />
    <SubpageCard />
    <JakobCard />
    <LatestPostCard />
    <FooterCard />
    </>
  )
}
