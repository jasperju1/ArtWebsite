export default function AuthorCard() {
    return (
        <>
    <div className='flex flex-row items-center justify-between mb-25 mt-25 border-t-1 pt-20'>
      <p className='font-semibold text-8xl'>AUTHORS</p>
      <div className='flex flex-row items-center gap-4'>
        <a className='text-lg font-semibold' href="">ALL AUTHORS</a>
        <img className='h-5' src="pics/Vector.png" alt="" />
      </div>
    </div>
    <div className='flex justify-center mb-50'>
      <div className='grid grid-cols-2'>
        <div className='p-8 border-l-1 border-t-1 flex flex-row gap-12 w-180'>
          <img src="pics/imagep.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Jakob Grønberg</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Artist</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>Berlin</p>
            </div>
          </div>
        </div>
        <div className='p-8 border-l-1 border-t-1 border-r-1 flex flex-row gap-12'>
          <img src="pics/image-1.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Louise Jensen</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Artist</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>Stockholm</p>
            </div>
          </div>
        </div>
        <div className='p-8 border-l-1 border-t-1 flex flex-row gap-12 w-180'>
          <img src="pics/image-2.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Anne Henry</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Photograph</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>New York</p>
            </div>
          </div>
        </div>
        <div className='p-8 border-l-1 border-t-1 border-r-1 flex flex-row gap-12'>
          <img src="pics/image-3.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Anna Nielsen</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Columnists</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>Copenhagen</p>
            </div>
          </div>
        </div>
        <div className='p-8 border-l-1 border-b-1 border-t-1 flex flex-row gap-12 w-180'>
          <img src="pics/image-4.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Jane Cooper</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Artist</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>Berlin</p>
            </div>
          </div>
        </div>
        <div className='p-8 border-1 flex flex-row gap-12'>
          <img src="pics/image-5.png" alt="" />
          <div className='flex flex-col gap-5 mt-8'>
            <p className='font-semibold text-3xl'>Cristofer Vaccaro</p>
            <div className='flex flex-row gap-5'>
            <p className='flex gap-3'><span className='font-semibold'>Job</span>Artist</p>
            <p className='flex gap-3'><span className='font-semibold'>City</span>Lisbon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
        </>
    )
}
