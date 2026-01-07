export default function CategoryCard() {
    return (
        <>
            <div className='flex justify-between mt-10'>
                <p className='font-medium text-xl'>CATEGORIES</p>
                <div className="flex gap-4">
                <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full' href="">ALL</a>
                <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full' href="">ART</a>
                <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full' href="">STREET ART</a>
                <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full' href="">SCULPTURES</a>
                </div>
              </div>
        </>
    )
}

