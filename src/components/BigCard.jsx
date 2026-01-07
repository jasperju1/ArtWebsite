export default function BigCard() {
    return (
        <>
        <div className='flex flex-row justify-between gap-10 mt-20 mb-15'>
            <p className='font-semibold text-9xl leading-tight'>DON'T CLOSE YOUR EYES</p>
            <div className='flex flex-col justify-between mt-6 w-350'>
            <p className='text-lg leading-loose'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.</p>
        <div className='flex justify-between'>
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
      </div>
    </div>
    <div className='flex justify-center mb-15'>
      <img className='w-500' src="pics/dimitar-belchev-fRBpWLAcWIY-unsplash 1.png" alt="" />
    </div>
        </>
    )
}
