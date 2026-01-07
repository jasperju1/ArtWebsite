export default function LatestPostCard() {
    return (
        <>
    <div className='flex flex-row items-center justify-between mb-25 mt-25 border-t-1 pt-20'>
      <p className='font-semibold text-8xl'>LATEST POSTS</p>
      <div className='flex flex-row items-center gap-4'>
        <a className='text-lg font-semibold' href="">SEE ALL</a>
        <img className='h-5' src="pics/Vector.png" alt="" />
      </div>
    </div>
            <div className='flex justify-center mt-30 mb-20'>
                <div className='grid grid-cols-3'>
                    <div className='p-10 border-l-1 border-t-1 border-b-1'>
                        <div className='flex justify-between items-center mb-8'>
                            <p className='font-light'>16. March 2022</p>
                            <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full text-sm' href="/third">ART</a>
                        </div>
                        <img src="pics/Second/image.png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <div className="flex flex-col gap-4">
                                <p className='font-semibold text-3xl'>Hope dies last</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br /> sed do eiusmod tempor incididunt ut labore et dolore <br /> magna aliqua.
                                    Egestas dui id ornare arcu odio ut sem. <br /> Cras ornare arcu dui vivamus arcu felis bibendum ut. <br /> Porttitor leo a diam.</p>
                            </div>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Text</span>Jakob Gronberg</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>1 min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-10 border-l-1 border-t-1 border-b-1'>
                        <div className='flex justify-between items-center mb-8'>
                            <p className='font-light'>16. March 2022</p>
                            <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full text-sm' href="">ART</a>
                        </div>
                        <img src="pics/Second/image-1.png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <div className="flex flex-col gap-4">
                                <p className='font-semibold text-3xl'>Don’t close your eyes</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br /> sed do eiusmod tempor incididunt ut labore et dolore <br /> magna aliqua.
                                    Egestas dui id ornare arcu odio ut sem. <br /> Cras ornare arcu dui vivamus arcu felis bibendum ut. <br /> Porttitor leo a diam.</p>
                            </div>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Text</span>Jakob Gronberg</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>1 min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-10 border-1'>
                        <div className='flex justify-between items-center mb-8'>
                            <p className='font-light'>16. March 2022</p>
                            <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full text-sm' href="">SCULPTURES</a>
                        </div>
                        <img src="pics/Second/image-2.png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <div className="flex flex-col gap-4">
                                <p className='font-semibold text-3xl'>The best art museums</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br /> sed do eiusmod tempor incididunt ut labore et dolore <br /> magna aliqua.
                                    Egestas dui id ornare arcu odio ut sem. <br /> Cras ornare arcu dui vivamus arcu felis bibendum ut. <br /> Porttitor leo a diam.</p>
                            </div>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Text</span>Jakob Gronberg</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>1 min</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
