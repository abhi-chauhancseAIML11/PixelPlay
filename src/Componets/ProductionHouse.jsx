import React from 'react'
import log from './../assets/Images/pixel.png'
import marvel from './../assets/Images/marvel.png'
import nationalG from './../assets/Images/nationalG.png'
import pixar from './../assets/Images/pixar.png'
import starwar from './../assets/Images/starwar.png'
 
import starwarV from './../assets/Videos/star-wars.mp4'
import disneyV from './../assets/Videos/disney.mp4'
import marvelV from './../assets/Videos/marvel.mp4'
import nationalGeographicV from './../assets/Videos/national-geographic.mp4'
import pixarV from './../assets/Videos/pixar.mp4'


function ProductionHouse() {
    const productionHouseList=[
        {
            id:1,
            image:log,
            video:disneyV
        },
        {
            id:2,
            image:pixar,
            video:pixarV
        },
        {
            id:3,
            image:marvel,
            video:marvelV
        },
        {
            id:4,
            image:starwar,
            video:starwarV
        },
        {
            id:5,
            image:nationalG,
            video:nationalGeographicV
        },

    ]
    return (
  <div className="flex gap-4 md:gap-8 p-4 px-6 md:px-16 flex-wrap justify-center">
    {productionHouseList.map((item, index) => (
      <div
        key={index}
        className="relative group w-[120px] md:w-[180px] lg:w-[220px] h-[70px] md:h-[100px] lg:h-[120px] 
                   rounded-xl overflow-hidden border border-gray-700 
                   shadow-lg shadow-gray-900 cursor-pointer
                   hover:shadow-2xl hover:shadow-gray-800 
                   transform hover:scale-110 transition-all duration-500"
      >
        {/* Background video on hover */}
        <video
          src={item.video}
          autoPlay
          loop
          playsInline
          muted
          className="absolute top-0 left-0 w-full h-full object-cover 
                     opacity-0 group-hover:opacity-60 transition-opacity duration-500"
        />

        {/* Logo image */}
        <img
          src={item.image}
          alt={item.name}
          className="relative z-10 w-full h-full object-contain p-4 
                     group-hover:opacity-90 transition-all duration-500"
        />
      </div>
    ))}
  </div>
);

}
export default ProductionHouse