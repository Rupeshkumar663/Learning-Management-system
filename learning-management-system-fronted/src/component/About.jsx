import React from 'react'
import about from '../assets/about.jpg'
import video from '../assets/video.mp4'
import { TfiLayoutLineSolid } from "react-icons/tfi";
import { BsFillPatchCheckFill } from "react-icons/bs";

function About() {
  return (
    <div className='w-full py-12 px-4 flex flex-col lg:flex-row items-center justify-center gap-10 mb-8 overflow-hidden'>
    {/*For Image */}
      <div className='lg:w-[40%] md:w-[80%] w-full flex items-center justify-center relative pb-8 sm:pb-0'>
      <img src={about} alt="" className='w-[85%] sm:w-[80%] rounded-lg object-cover'/>
      <div className="absolute bottom-2 right-4 sm:top-[70%] sm:left-[75%] sm:bottom-auto sm:right-auto sm:-translate-x-1/2 sm:-translate-y-1/2 w-[150px] sm:w-[190px] md:w-[220px] lg:w-[250px] z-20">
            <video 
              src={video} 
              className="w-full h-[120px] md:h-[140px] lg:h-[160px] object-cover rounded-xl shadow-xl border-2 border-white"
              controls 
              autoPlay 
              loop
              muted
            />
        </div>
      </div>

    {/*For About Info */}
      <div className='lg:w-[50%] md:w-[80%] w-full flex items-start justify-center flex-col px-4 sm:px-8 lg:px-12'>

        <div className='flex text-[20px] items-center justify-center gap-[20px]'>
          About Us 
          <TfiLayoutLineSolid className='w-[40px] h-[40px]'/>
        </div>

        <div className='md:text-[45px] text-[35px] font-semibold'>
             We Are Maximize Your Learning Growth
        </div>

        <div className='text-[15px]'>
          We provide a modern Learning Management System to simplify online education ,track progress,and enhance student-instructor collaboration efficiently.
        </div>

        <div className='w-full lg:w-[85%] grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-sm sm:text-base'>
          <div className='flex items-center gap-2.5'>
            <BsFillPatchCheckFill className='w-5 h-5 shrink-0'/>
            <span>Simplified Learning</span>
          </div>

          <div className='flex items-center gap-2.5'>
            <BsFillPatchCheckFill className='w-5 h-5 shrink-0'/>
            <span>Expert Trainers</span>
          </div>

          <div className='flex items-center gap-2.5'>
            <BsFillPatchCheckFill className='w-5 h-5 shrink-0'/>
            <span>Big Experience</span>
          </div>

          <div className='flex items-center gap-2.5'>
            <BsFillPatchCheckFill className='w-5 h-5 shrink-0'/>
            <span>LifeTime Access</span>
          </div>
        </div>
      </div>
  
    </div>
  )
}

export default About