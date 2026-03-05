import "./index.css"

function App() {
  return(
    <div className="min-h-screen flex items-center justify-center bg-grey-100">
      <div className="bg-white p-8 rounded-xl shadow-xl">
        <h1 className="text-2xl font-bold text-blue-600">
          Tailwind is working!
        </h1>
        <button className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg">
          Click Me
        </button>

        <div className="columns-2">
          <p >1.Well, let me tell you something, ...</p>
          <p className="break-before-auto">2.Sure, go ahead, laugh...</p>
          <p className="break-after-column">3.Maybe we can live without...</p>
          <p className="break-inside-avoid-column">4.Look. If you think this is...</p>
          </div>

          <div className="flow-root">
            <div className="contents">
              <div className="float-left w-20 h-20 bg-blue-300"></div>
              <p>Text beside float</p>
              </div>
              </div>

              {/* <div class="relative">
                <div class="absolute z-50 bg-blue-300">Popup</div>
                </div>
                <div class="relative z-40 bg-red-300">
                  Another Section
                  </div>  */}

<div>Z-index = which element appears on top when elements overlap </div>
          <div className="relative w-64 h-64 bg-gray-200">
            <div className="absolute top-6 left-6 w-32 h-32 bg-red-400 z-10">
              Red (z-10)
              </div>
            <div className="absolute top-12 left-12 w-32 h-32 bg-blue-400 z-20">
              Blue (z-20)
              </div>
          </div>  

<div>Flex-basis - initial width of a flex item</div>
          <div className="flex gap-4 bg-gray-200 p-4"> 
            <div className="basis-64 bg-blue-400 text-white p-4">01</div>
            <div className="basis-64 bg-green-400 text-white p-4">02</div>
            <div className="basis-128 bg-red-400 text-white p-4">03</div>
          </div>      

          <div className="flex bg-gray-200 p-4">
            <div className="basis-1/3 bg-purple-400 p-4 text-white">1/3</div>
            <div className="basis-2/3 bg-pink-400 p-4 text-white">2/3</div>
          </div>

          <div className="flex flex-col">
            <div className="basis-full bg-yellow-400 p-4">Full Width</div>
            </div>



          <div className="bg-blue-300 [inline-size:100px] p-4">
            Logical Width
            </div>

            <div className="bg-blue-300 [min-inline-size:200px] p-4">
            Logical Width
            </div>

            <div className="bg-green-300 [block-size:150px] p-4">
              Logical Height
            </div>

            <p className="antialiased">Smooth Text</p>
            <p className="subpixel-antialiased">Default Text</p>


            <p className="font-stretch-extra-condensed">The quick brown fox...</p>
            <p className="font-stretch-condensed">The quick brown fox...</p>
            <p className="font-stretch-normal">The quick brown fox...</p>
            <p className="font-stretch-expanded">The quick brown fox...</p>
            <p className="font-stretch-extra-expanded">The quick brown fox...</p>

            <ul className="list-disc">
              <li>Now this is a story all about how, my life got flipped-turned upside down</li>
            </ul>
            <ol className="list-decimal">
              <li>Now this is a story all about how, my life got flipped-turned upside down</li>
            </ol>
            <ul className="list-none">
              <li>Now this is a story all about how, my life got flipped-turned upside down</li>
            </ul>         
      </div>  
    </div>
  )
}

export default App;