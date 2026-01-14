import App from './App.jsx'
import FooterCard from './components/FooterCard.jsx';
import LatestPodCard from './components/LatestPodCard.jsx';
import PodSubCard from './components/PodSubCard.jsx';


export default function PodSubPage() {
    return (
        <>
            <App />
            <PodSubCard />
            <LatestPodCard />
            <FooterCard />
        </>
    )
}
