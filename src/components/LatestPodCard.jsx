export default function LatestPodCard() {
    return (
        <>
            <div className='flex flex-row items-center justify-between mb-25 border-t-1 pt-15'>
                <p className='font-semibold text-8xl'>LATEST EPISODES</p>
                <div className='flex flex-row items-center gap-4'>
                    <a className='text-lg font-semibold' href="">ALL EPISODES</a>
                    <img className='h-5' src="pics/Vector.png" alt="" />
                </div>
            </div>
            <div className='flex justify-center mb-40'>
                <div className='grid grid-cols-3 w-366'>
                    <div className='p-10 border-l-1 border-t-1 border-b-1'>
                        <img src="pics/podcast-cover.png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <p className='font-semibold text-3xl'>The Problem of today's <br /> cultural development</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16.06.2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>1h20 min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-10 border-l-1 border-t-1 border-b-1'>
                        <img src="pics/podcast-cover (1).png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <p className='font-semibold text-3xl'>The hidden messages of <br /> Jack Nielson</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16.06.2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>60 min</p>
                            </div>
                        </div>
                    </div>
                    <div className='p-10 border-1'>
                        <img src="pics/podcast-cover (2).png" alt="" />
                        <div className='flex flex-col gap-10 mt-8'>
                            <p className='font-semibold text-3xl'>Behind the scenes of the<br /> street art culture</p>
                            <div className='flex flex-row gap-5'>
                                <p className='flex gap-3'><span className='font-semibold'>Date</span>16.06.2022</p>
                                <p className='flex gap-3'><span className='font-semibold'>Duration</span>45 min</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
