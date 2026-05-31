import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";

const slides = [
  {
    image:
      "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Highlight-Surface-Pro-AI-11Ed-Sapphire-MC001-3000x1682:VP5-1920x600",
    title: "Meet Surface Pro",
    description:
      "This laptop's unrivalled flexibility and AI features enable you to do more than you ever imagined.",
    button: "Learn More",
    link:"https://www.microsoft.com/en-in/surface/devices/surface-pro"
  },
  {
    image:
      "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Hero-Desktop-M365-Icon-Bounce-Premium:VP5-1920x600",
    title: "Your productivity, supercharged",
    description:
      "Microsoft 365 delivers cloud storage, advanced security and Microsoft Copilot in your favourite apps – all in one plan..",
    button: "Shop microsoft365",
    link:"https://www.microsoft.com/en-in/microsoft-365/buy/compare-all-microsoft-365-products?icid=mscom_marcom_H2a_M365Compare2026"
  }
];

const icons=[
  {
    logo:"https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Microsoft-365?wid=40&hei=40",
    name:"Shop Microsoft 365",
    link:"https://www.microsoft.com/en-in/microsoft-365/buy/compare-all-microsoft-365-products?icid=MSCOM_QL_M365"
  },
  {
    logo:"https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Xbox-Games-Consoles?wid=40&hei=40",
    name:"Shop XBOX",
    link:"https://www.xbox.com/en-in?icid=MSCOM_QL_Xbox"
  },
  {
    logo:"https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Microsoft-365?wid=40&hei=40",
    name:"Get Windows 11",
    link:"https://www.microsoft.com/en-in/windows/get-windows-11?icid=MSCOM_QL_Windows&r=1"
  },
  {
    logo:"https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Surface-Devices?wid=40&hei=40",
    name:"Shop Surface",
    link:"https://www.microsoft.com/en-in/surface?icid=MSCOM_QL_Surface"
  },
]
 const cards=[
 {
  image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Surface-Laptop-AI-7Ed-Sapphire-MC001?wid=406&hei=230&fit=crop",
  title:"Surface Laptop, Copilot+ PC",
  des:"Unlock AI features like Live Captions and Cocreator with this exceptionally powerful laptop.",
  btnname:"Learn more",
  link:"https://www.microsoft.com/en-in/surface/devices/surface-laptop"
 },
 {
  image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Digital-Content-Xbox-Game-Pass-Oct25?fmt=png-alpha&wid=406&hei=230&fit=crop",
  title:"XBOX Game Pass Ultimate",
  des:"Play new titles on day one. Enjoy hundreds of high-quality games with friends on console, PC or cloud.",
  btnname:"Join now",
  link:"https://www.xbox.com/en-in/games/store/xbox-game-pass-ultimate/cfq7ttc0khs0?icid=mscom_marcom_CPH2a_GamePass"
 },
 {
  image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSX-CP-Xbox-Series-X?wid=406&hei=230&fit=crop",
  title:"XBOX Series X",
  des:"The fastest, most powerful XBOX ever.",
  btnname:"Shope XBOX Series X",
  link:"https://www.xbox.com/en-in/consoles/xbox-series-x?icid=mscom_marcom_CPH3a_XboxSeriesX"
 },
 {
  image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSS-CP-Xbox-Series-S-Evergreen?wid=406&hei=230&fit=crop",
  title:"XBOX Series S",
  des:"XBOX Series X",
  btnname:"Shope XBOX Series S",
  link:"https://www.xbox.com/en-in/consoles/xbox-series-s?icid=mscom_marcom_CPH4a_XboxSeriesS"
 },

]
const business=[
  {
     image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Reimagine-Surface-Laptop-Intel-13in-1Ed-13pt8in-15in-8Ed-Trio-Platinum-COMMR-Homepage?wid=406&hei=230&fit=crop",
     title:"New Surface for Business PCs are here",
     des:"Fast performance for demanding apps, all-day battery life and built-in security – powered by Intel® Core™ Ultra Series 3 processors.* ​",
     btnname:"Learn more",
     link:"https://www.microsoft.com/en-in/surface/business?icid=mscom_marcom_CPW1a_SurfaceForBusinessFamily_Spring2026"
  },
  {
     image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Microsoft-365-Copilot-COMMR-0625?wid=406&hei=230&fit=crop",
     title:"Microsoft 365 Copilot",
     des:"Save time and focus on the things that matter most with AI in Microsoft 365 for business.",
     btnname:"Learn more",
     link:"https://www.microsoft.com/en-in/microsoft-365-copilot?icid=mscom_marcom_CPW2a_M365forBusiness_Copilot"
  },
  {
     image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Azure-AI-Bloom?wid=406&hei=230&fit=crop",
     title:"Join the era of AI",
     des:"Create, communicate, and code with the latest Microsoft AI solutions. ",
     btnname:"Explore AI solutions",
     link:"https://www.microsoft.com/en-in/ai?icid=mscom_marcom_CPW3a_AzureAI"
  },
  {
     image:"https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Windows-11-Business?wid=406&hei=230&fit=crop",
     title:"Windows 11 for business",
     des:"Designed for hybrid work. Powerful for employees. Consistent for IT. Secure for all.",
     btnname:"Learn more",
     link:"https://www.microsoft.com/en-in/windows/business?icid=mscom_marcom_CPW4a_Windows11forBusiness"
  },
]
export default function LandingPage() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full">
      <section id="hero" className="relative h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute w-full h-full transition-opacity duration-700 ${
              current === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />


            <div className="absolute top-1/2 left-24 -translate-y-1/2 bg-white/90 p-10 max-w-xl shadow-lg">
              <h1 className="text-5xl font-bold mb-6">
                {slide.title}
              </h1>

              <p className="text-gray-700 text-lg mb-6">
                {slide.description}
              </p>

              <a href={slide.link} className="bg-blue-600 text-white px-6 py-3 font-semibold hover:bg-blue-700">
                {slide.button}
              </a>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
        >
          <ChevronRight />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                current === index
                  ? "bg-black"
                  : "bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto grid grid-cols-4 md:grid-cols-4 gap-6 ">
         
    {
      icons.map((item)=>(
            <div>
            <div className="text-5xl mb-3">
              <img src={item.logo} className="h-13 w-13 ml-7" alt="" />
            </div>
            <a href={item.link}
              className="text-blue-600 font-semibold underline" > {item.name}</a>
          </div>
      ))
    }


        </div>
      </section>
      {/* card section */}
      <section>
        <div className="max-w-8xl px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
          {
            cards.map((item)=>(
              <div className="flex flex-col max-w-sm mx-auto bg-white shadow-md rounded overflow-hidden">
          <img
           className="w-full h-48 object-cover"
           src={item.image} alt="" />
           <div className="p-6">
           <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
           <p className="text-gray-600 mb-4 flex-grow">{item.des}</p>
            <a href={item.link}
           className="inline-block text-white px-4  py-2 bg-blue-700 hover:bg-blue-800 rounded-sm mt-auto">{item.btnname}</a>
           </div>
          
        </div>
            ))
          }
        </div>
      </section>

      {/* banner */}
      <section className="py-12 px-15">
        <div className="relative">
          <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Highlight-Hero-Windows11-GlobalLaunch:VP5-1596x600" alt="" 
          className="w-500 h-[600px] object-cover"/>
          <div className="absolute inset-0 flex items-center">
            <div className="ml-16 max-w-lg ">
              <h1 className="text-4xl text-white mb-6 ">Designed for life today – <br/>and tomorrow</h1>
            <p className="text-lg text-white mb-5">The next-generation of games. Your goals. Friends and family. Windows 11 was made to bring you closer to everything you love.</p>
            <a href="https://www.microsoft.com/en-in/windows/windows-11?icid=mscom_marcom_MPH1a_Win11PChlth&r=1#pchealthcheck" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded mt-3">See if your PC is ready</a>
   
              </div>    
                 </div>
        </div>
      </section>

      {/* for business */}
      <section>
        <h1 className="text-3xl px-15 font-semibold">Form business</h1>
        <div className="max-w-8xl mx-auto px-15 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
         {
          business.map((item)=>(
            <div className="flex flex-col shadow-2xl overflow-hidden bg-white">
           <img src={item.image} className="w-full object-cover h-48" alt="" />
           <h3 className="text-3xl mb-3 pt-7 font-semibold px-4 ">{item.title}</h3>
           <p className=" px-3 text-gray-600">{item.des} ​</p>
           <div className="p-5">
             <a href={item.link}className="inline-block  h-10 w-30 px-3 py-2  bg-blue-500 hover:bg-blue-600 text-white ">{item.btnname}</a>
           </div>
         </div>
          ))
         }
        </div>
      </section>

      {/* last */}
      <section className="px-15 py-10">
        <div className="relative">
          <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Hero-Desktop-AI-Sustainability-Less-Plastic:VP5-1920x600" alt="" />
          <div className="absolute inset-0">
           <div>
            <h2 className="text-white text-4xl font-semibold mb-4 pt-27 ml-200">Less plastic, more planet​</h2>
            <p className="text-white mb-5 ml-200">From phasing out single-use plastics to monitoring our <br /> climate, discover how Microsoft is helping protect and <br /> support the planet.</p>
            <a href="https://unlocked.microsoft.com/sustainability/?icid=mscom_marcom_SAM1a_Sustainability2026"  className=" ml-200 bg-blue-600 hover:bg-blue-700 px-3 py-2 text-white rounded">Learn more</a>
           </div>
          </div>
        </div>
      </section>
      <section>
        <div className="flex flex-cols gap-2">
          <p className="text-xl font-semibold px-15">Follow Microsoft</p>
           <a href="https://www.facebook.com/MicrosoftIndia" ><FaFacebookF className="text-2xl " /></a>
           <a href="https://x.com/microsoftindia"><FaXTwitter className="text-2xl"/></a>
           <a href="https://www.youtube.com/user/IndiaMicrosoftVideos"><FaYoutube className="text-2xl"/></a>
           <a href="#hero" className="bg-gray-300 px-2 py-2 font-semibold ml-240 mb-3
           
           ">↑ Back to Top</a>
        </div>
      </section>
    </div>
  );
}