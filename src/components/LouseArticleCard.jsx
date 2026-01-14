export default function LouseArticleCard() {
    return (
        <>
            <div className='flex flex-row items-center justify-between mb-5 mt-20 border-t-1 pt-20'>
                <p className='font-semibold text-7xl'>Articles by Louise Jensen</p>
            </div>
            <div className='flex justify-center mb-50'>
                <div className='grid grid-cols-2'>
                    <div className='p-8 border-l-1 border-t-1 flex flex-row gap-12 w-180'>
                        <img className="w-35 h-35" src="pics/Second/image-2.png" alt="" />
                        <div className='flex flex-col gap-5 mt-8'>
                            <p className='font-semibold text-3xl'>The best art museums</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16. March 2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Read</span>10 Min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-8 border-l-1 border-t-1 border-r-1 flex flex-row gap-12'>
                        <img className="w-35 h-35" src="pics/Second/image-16.png" alt="" />
                        <div className='flex flex-col gap-5 mt-8'>
                            <p className='font-semibold text-3xl'>An inde­struc­tible hope</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16. March 2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Read</span>10 Min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-8 border-l-1 border-t-1 border-b-1 flex flex-row gap-12 w-180'>
                        <img className="w-35 h-35" src="pics/Second/image-3.png" alt="" />
                        <div className='flex flex-col gap-5 mt-8'>
                            <p className='font-semibold text-3xl'>The chains of our lives</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16. March 2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Read</span>10 Min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-8 border-1 flex flex-row gap-12'>
                        <img className="w-35 h-35" src="pics/Second/image-9.png" alt="" />
                        <div className='flex flex-col gap-5 mt-8'>
                            <p className='font-semibold text-3xl'>Keep on smiling</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16. March 2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Read</span>10 Min</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
