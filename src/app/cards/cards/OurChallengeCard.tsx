import Image from 'next/image';
import React, { useEffect, useState } from 'react';

interface ourChallengeprops {
  imageurl: string;
  title: string;
  description: string;
}

const OurChallengecard: React.FC<ourChallengeprops> = ({ imageurl, title, description }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 792);
      setIsHovered(false);

      setIsHovered(false)
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full bg-white rounded-xl shadow-xl flex flex-col items-center justify-start text-center overflow-hidden cursor-pointer transform transition-all duration-500 ease-out 
        hover:shadow-4xl hover:shadow-blue-300 ${isHovered ? 'h-[450px]' : 'h-[450px] xl:h-[450px] lg:h-[450px] md:h-[450px] sm:h-[500px]'} p-6 sm:p-8
      `}>

      <div>
        <h2
          className={`relative z-10 text-5xl sm:text-1xl font-bold text-white mb-2
          transform transition-transform duration-800 ease-out
          ${isHovered && !isMobile ? 'translate-y-10' : 'translate-y-2 xl:translate-y-35 lg:translate-y-20 md:translate-y-10 sm:translate-y-8 '}`}
        >
          {title}
        </h2>
      </div>

      <div
        className={`m-4 w-full h-full z-2  transform transition-transform duration-800 ease-out 
          `}
      >
        <Image
          src={imageurl}
          alt={title}
          fill
          objectFit='fill'
          className=" border border-black"
        />
        <div
          className={`absolute inset-0 z-10 transition-all duration-500 ease-out ${isHovered ? 'bg-black/80' : 'bg-transparent'
            }`}
        />
      </div>

      <div>
        <p
          className={`relative z-10 text-[14px] xl:text-[16px] lg:text-[13px] md:text-[15px] sm:Text-[13px]  text-white leading-relaxed 
          transition-all duration-800 ease-out delay-100
          px-2 overflow-hidden
          ${isHovered && !isMobile ? 'opacity-100 -translate-y-20 max-h-[300px]' : 'opacity-100 translate-y-4 max-h-[200px] xl:max-h-0 lg:max-h-0 md:max-h-0 sm:max-h-[200px]'}
        `}
        >
          {description}
        </p>

      </div>
    </div>
  );
};

export default OurChallengecard;
