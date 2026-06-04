import React from 'react'
import Video from '../../Video/Hero.mp4'

function Home() {
  return (
    <div>
      <div className="overflow-hidden bg-gray-900 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">

            <div className="lg:pt-4 lg:pr-8">
              <div className="lg:max-w-lg">
                <h2 className="text-base font-semibold text-[#48cae4]">
                  Inside Neue Klasse
                </h2>

                <p className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Bayerische Motoren Werke
                </p>

                <p className="mt-6 text-lg text-gray-300">
                  A video series with people at BMW shaping the future
                </p>
              </div>
              <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
                <a
                  href="#"
                  className="rounded-md bg-gray-700 px-5 py-2.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Get started
                </a>

                <a
                  href="#"
                  className="text-sm font-semibold text-white hover:text-gray-100 flex items-center transition hover:translate-x-1"
                >
                  Learn more
                  <span className="text-2xl ml-1 transition hover:translate-x-1">→</span>

                </a>
              </div>

            </div>

            <video
              src={Video}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
