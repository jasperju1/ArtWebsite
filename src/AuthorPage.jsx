import App from './App.jsx'
import FooterCard from './components/FooterCard.jsx';
import AuthList from './components/AuthList.jsx';


export default function AuthorPage() {
    return (
        <>
            <App />
            <p className='flex justify-center text-[341px] leading-tight font-semibold'>AUTHORS</p>
            <AuthList />
            <FooterCard />
        </>
    )
}
