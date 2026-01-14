import App from './App.jsx'
import FooterCard from './components/FooterCard.jsx';
import PodList from './components/PodList.jsx';


export default function PodcastPage() {
    return (
        <>
            <App />
            <p className='flex justify-center text-[341px] leading-tight font-semibold'>PODCAST</p>
            <PodList />
            <FooterCard />
        </>
    )
}
