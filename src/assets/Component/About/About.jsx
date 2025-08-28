import { Link } from "react-router-dom";
import about1 from "../../../Gallery/About.jpeg"; // বাম পাশের ছবি
import about2 from "../../../Gallery/about2.jpeg"; // ডান পাশের ছবি

export default function About() {
  return (
    <div id="about" className="bg-black py-20 px-6 lg:px-20 relative">
      <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-12">
        
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={about1}
            alt="Photographer"
            className="w-[320px] lg:w-[380px] rounded-lg shadow-lg hover:scale-95 transition duration-700"
          />
        </div>

        {/* Text Content */}
        <div className="text-center lg:text-left max-w-xl">
          <h2 className="text-white text-4xl lg:text-5xl font-bold leading-snug">
            REFRAME captures <span className="italic text-red-700">All of Your</span> <br />
            beautiful memories
          </h2>
          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            Reframe Photography Agency runs wide and deep. Across many markets,
            geographies & typologies, our team members are some of the finest
            people of photographers in the industry wide and deep. Hire Kimono
            for your event.
          </p>
          
          {/* Stats */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-10 mt-8">
            <div>
              <h3 className="text-white text-3xl font-bold">100%</h3>
              <p className="text-gray-400 text-sm">Customer Satisfaction</p>
            </div>
            <div>
              <h3 className="text-white text-3xl font-bold">350+</h3>
              <p className="text-gray-400 text-sm">Photography Sessions</p>
            </div>
          </div>

          {/* Button */}
          <div className="mt-10">
            <Link to="/contact">
              <button className="bg-red-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-600 shadow-lg hover:scale-105 transition duration-700">
                Explore Us
              </button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={about2}
            alt="Studio Work"
            className="w-[320px] lg:w-[380px] rounded-lg shadow-lg hover:scale-95 transition duration-700"
          />
        </div>
      </div>
    </div>
  );
}
