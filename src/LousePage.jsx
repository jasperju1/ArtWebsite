import App from './App.jsx'
import FooterCard from './components/FooterCard.jsx';
import LouseArticleCard from './components/LouseArticleCard.jsx';
import LouseCard from './components/LouseCard.jsx';

export default function LousePage() {
    return (
        <>
            <App />
            <LouseCard />
            <LouseArticleCard />
            <FooterCard />
        </>
    )
}
