export default function LouseCard() {
    return (
        <>
            <div className='flex justify-between items-center mb-15 pb-20 mt-10'>
                <div className="flex flex-row items-center gap-4">
                    <img className='h-5' src="pics/ri_arrow-right-line.png" alt="" />
                    <a className='text-xl font-semibold' href="">GO BACK</a>
                </div>
                <p className="text-4xl font-semibold">AUTHOR</p>
            </div>
            <div className="flex flex-row justify-center gap-25 mt-30">
                <div>
                    <div className="border-b-1 pb-10">
                        <img className="flex w-80" src="pics/louse.png" alt="" />
                    </div>
                    <div className="flex flex-col pt-10">
                        <div className="flex flex-row justify-between">
                            <p className="font-semibold">FOLLOW</p>
                            <div className="flex flex-row justify-between gap-4">
                                <img src="pics/ri_instagram-line.png" alt="" />
                                <img src="pics/ri_twitter-fill.png" alt="" />
                                <img src="pics/ri_youtube-fill.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex flex-col gap-8">
                        <p className="text-8xl font-semibold">LOUISE <br /> JENSEN</p>
                        <p className="font-medium text-xl leading-loose">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod <br /> tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare <br /> arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. <br /> Porttitor leo a diam.</p>
                        <p className="font-light leading-relaxed mb-20">Porttitor rhoncus dolor purus non enim praesent elementum. Eget dolor morbi non <br /> arcu risus quis varius. Posuere ac ut consequat semper viverra nam libero. In ornare <br /> quam viverra orci sagittis eu. Tristique risus nec feugiat in fermentum posuere urna <br /> nec. Tempus quam pellentesque nec nam aliquam sem et. Convallis a cras semper <br /> auctor neque vitae tempus quam pellentesque. Sollicitudin ac orci phasellus egestas <br /> tellus rutrum tellus pellentesque. Sed egestas egestas fringilla phasellus faucibus <br /> scelerisque eleifend donec pretium. Sit amet porttitor eget dolor morbi non arcu <br /> risus. Justo eget magna fermentum iaculis eu non diam phasellus. Sit amet luctus <br /> venenatis lectus magna fringilla.</p>
                    </div>
                </div>
            </div>
        </>
    )
}
