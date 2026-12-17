
function Home () {
  return (
    <div className="flex w-6xl p-6 justify-between">
      <div className="max-w-xl space-y-6 mt-18">
        <h1 className="font-display text-white text-7xl tracking-tight">
          I build for the browser. I'm learning what happens behind it.
        </h1>
        <p className="font-display text-gray-400 text-lg max-w-lg">
          Second-year CSE student at DSCE Bengaluru. I build React projects, practise DSA in C++, and I'm moving toward backend and AI engineering.
        </p>
      </div>

      <div className="mt-18 -space-y-5">
        <h2 className="font-hand text-[#8FD3F4] text-3xl -rotate-3 ml-10">
          that's me, in text
        </h2>
        <div className="grid place-items-center">
          <div className="col-start-1 row-start-1 z-10 bg-[#1b1d1f] h-[350px] w-[500px] rounded-2xl -rotate-2 mt-16 ml-12">
            
          </div>
          <div className="col-start-1 row-start-1 z-20 bg-[#0e0d0d] h-[350px] w-[500px] rounded-2xl rotate-1 ml-4">
            <div className="relative flex h-10 items-center gap-3 rounded-t-2xl bg-[#1b1d1f] px-4">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              </div>
              <h2 className="absolute left-1/2 -translate-x-1/2 text-sm text-[#8FD3F4]">
                aditya:  ~/portfolio
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home;