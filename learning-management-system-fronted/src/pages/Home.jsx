import React from 'react'
import Nav from '../component/Nav'
import home from "../assets/home1.jpg"
import { SiViaplay } from "react-icons/si";
import ai from "../assets/ai.png"
import ai1 from "../assets/SearchAi.png"
import Logos from '../component/Logos'
import ExploreCourses from '../component/ExploreCourses';
import CardPage from '../component/CardPage';
import { useNavigate } from 'react-router-dom';
import About from '../component/About';
import Footer from '../component/Footer';
import ReviewPage from '../component/ReviewPage';


function Home() {
   const navigate=useNavigate()
  return (
    <div className='w-[100%] overflow-hidden'>
      <div className='w-full lg:h-[110vh] min-h-[75vh] pb-8 lg:pb-0 relative'>
        <Nav/>
        <img src={home} className='object-cover md:object-fill w-[100%] lg:h-[100%] h-[50vh]' alt="" />
        <div className='absolute lg:top-[14%] top-[16%] w-full px-4 flex flex-col items-center text-center gap-1'>
          <span className='lg:text-[64px] md:text-[40px] text-[22px] leading-tight text-white font-bold'>Grow Your Skills to Advance</span>
          <span className='lg:text-[64px] md:text-[40px] text-[22px] leading-tight text-white font-bold'>Your Career Path</span>
        </div>
        <div className='lg:absolute lg:top-[36%] mt-6 lg:mt-0 px-4 w-full flex items-center justify-center gap-3 flex-wrap'>
          <button className='px-[20px] py-[10px] border-2 lg:border-white border-black lg:text-white text-black rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer' onClick={()=>navigate("/allcourses")}>View All Courses <SiViaplay className='w-[30px] h-[30px] lg:fill-white fill-black'/></button>
          <button className='px-[20px] py-[10px] lg:bg-white bg-black  lg:text-black text-white rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer items-center justify-center' onClick={()=>navigate("/search")}>Search with Ai <img src={ai} className='w-[30px] h-[30px] rounded-full hidden lg:block 'alt="" />
          <img src={ai1} className='w-[35px] h-[35px] rounded-full lg:hidden 'alt="" /></button>
        </div>
      
      </div>
          <Logos/>
          <ExploreCourses/>
          <CardPage/>
          <About/>
          <ReviewPage/>
          <Footer/>
    </div>
  )
}

export default Home
