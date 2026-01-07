
export default function NewsTicker() {
  return (
    <>
    <div className="flex flex-row bg-black p-5 items-center gap-6 overflow-hidden">
      {/* Static label */}
      <p className="font-medium text-white text-2xl flex-shrink-0">
        NEWS TICKER+++
      </p>

      {/* Moving content */}
      <div className="relative overflow-hidden whitespace-nowrap flex-1">
        <div className="animate-marquee inline-block">
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
          </span>
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
          </span>
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
          </span>

          {/* Duplicate for seamless loop */}
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
          </span>
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
          </span>
          <span className="text-white text-xl font-light tracking-wide mx-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit +++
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
    </>
  )
}