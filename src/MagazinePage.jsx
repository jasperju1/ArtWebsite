import App from './App.jsx'
import CategoryCard from "./components/CategoryCard.jsx";
import CardGrid from "./components/CardGrid.jsx";
import FooterCard from './components/FooterCard.jsx';

export default function MagazinePage() {
  return (
    <>
    <App />
    <p className='flex justify-center text-[341px] leading-tight font-semibold'>MAGAZINE</p>
    <CategoryCard />
    <CardGrid />
    <div className='flex flex-row items-center gap-4 justify-end mb-20'>
      <a className='text-lg font-semibold' href="">NEXT</a>
      <img className='h-4.5' src="pics/Vector.png" alt="" />
    </div>
    <FooterCard />
    </>
  )
}
