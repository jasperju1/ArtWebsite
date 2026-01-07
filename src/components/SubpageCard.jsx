export default function SubpageCard() {
    return (
        <>
            <div className='flex justify-between items-center mb-15 pb-20 mt-10'>
                <div className="flex flex-row items-center gap-4">
                    <img className='h-5' src="pics/ri_arrow-right-line.png" alt="" />
                    <a className='text-xl font-semibold' href="">GO BACK</a>
                </div>
                <p className="text-4xl font-semibold">MAGAZINE</p>
            </div>
                <div className='flex flex-col justify-between gap-10 mb-15'>
                    <div className='flex justify-between'>
                    <p className='font-semibold text-9xl leading-tight'>HOPE DIES LAST</p>
                        <p className='text-lg leading-loose font-medium w-200'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.</p>
                    </div>
                    <div className='flex justify-between mt-16'>
                        <div className='flex gap-8'>
                            <div className='flex flex-row gap-3'>
                                <p className='font-semibold'>Text</p>
                                <p>Jakob Gronberg</p>
                            </div>
                            <div className='flex flex-row gap-3'>
                                <p className='font-semibold'>Date</p>
                                <p>16. March 2022</p>
                            </div>
                            <div className='flex flex-row gap-3'>
                                <p className='font-semibold'>Duration</p>
                                <p>1 Min</p>
                            </div>
                        </div>
                        <a className='border-1 pt-2 pb-2 pr-4 pl-4 rounded-full' href="">LABEL</a>
                    </div>
                <div className='flex justify-center mb-15'>
                    <img className='w-500' src="pics/image (6).png" alt="" />
                </div>
                </div>
        </>
    )
}
