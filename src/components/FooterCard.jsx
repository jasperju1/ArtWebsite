export default function FooterCard() {
    return (
        <>
    <footer className='bg-black -ml-12 -mr-13.5'>
    <div className="flex flex-row bg-black -ml-12 w-468 p-5 items-center gap-6 overflow-hidden">
      {/* Moving content */}
      <div className="relative overflow-hidden whitespace-nowrap flex-1">
        <div className="animate-marquee inline-block">
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>

          {/* Duplicate for seamless loop */}
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
          <span className="text-white font-semibold text-2xl font-light tracking-wide mx-5">
          NEWSLETTER+++
          </span>
        </div>
      </div>
      {/* Animation CSS */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
    <div>
      <div className='flex flew-row justify-around gap-60 mt-40'>
        <p className='text-[100px] leading-tight font-semibold text-white'>DESIGN NEWS TO <br/> YOUR INBOX</p>
        <div className='flex flex-row gap-5 items-center'>
          <search className='text-[#949494] pt-4 pb-4 pr-80 pl-4 bg-white'>Email</search>
          <a className='bg-white text-black font-medium pb-4 pt-4 pl-6 pr-6' href="">SIGN UP</a>
        </div>
      </div>
      <div className='flex flew-row justify-around gap-50 mt-40'>
        <p className='text-3xl font-semibold text-white'>FYRRE MAGAZINE</p>
        <div className='grid grid-cols-3 gap-5'>
        <div>
          <a className='font-light text-white text-lg mr-90' href="">Art</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="/third">Magazine</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="">Styleguide</a>
        </div>
                <div>
          <a className='font-light text-white text-lg' href="">Design</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="/fourth">Podcast</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="">Licensing</a>
        </div>
                <div>
          <a className='font-light text-white text-lg' href="">Architecture</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="/fifth">Authors</a>
        </div>
        <div>
          <a className='font-light text-white text-lg' href="">Changelog</a>
        </div>
        </div>
      </div>
    </div>
    <div className='flex flex-row justify-around gap-300 mt-40 pb-10'>
      <p className='text-white font-thin text-lg'>© Made by Pawel Gola -  Powered by Webflow</p>
      <div className='flex flex-row gap-3'>
        <a href=""><img src="pics/ri_instagram-line1.png" alt="" /></a>
        <a href=""><img src="pics/ri_twitter-fill1.png" alt="" /></a>
        <a href=""><img src="pics/ri_youtube-fill(1).png" alt="" /></a>
        <a href=""><img src="pics/ri_rss-fill(1).png" alt="" /></a>
      </div>
    </div>
    </footer>
        </>
    )
}
