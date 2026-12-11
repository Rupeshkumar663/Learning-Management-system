import React from 'react';
import { SiViaplay } from "react-icons/si";
import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { LiaUikit } from "react-icons/lia";
import { MdAppShortcut } from "react-icons/md";
import { FaHackerrank } from "react-icons/fa";
import { AiFillOpenAI } from "react-icons/ai";
import { SiGoogledataproc } from "react-icons/si";
import { BsClipboardData } from "react-icons/bs";
import { SiOpenaigym } from "react-icons/si";
import { useNavigate } from 'react-router-dom';
function ExploreCourses(){
    const navigate=useNavigate()
    return (
        <div className='w-full py-12 flex flex-col lg:flex-row items-center justify-center gap-8 px-4 sm:px-[30px]'>
            
            {/* left/top div */}
        <div className='w-full lg:w-[350px] flex flex-col items-center lg:items-start text-center lg:text-left justify-center gap-2 md:px-[20px] px-2'>
                <span className='text-[35px] font-semibold'>Explore</span>
                <span className='text-[35px] font-semibold'>our Courses</span>
                <p className='text-[17px]'>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et eaque non at voluptates nam enim tenetur odio iusto, nemo cupiditate?
                </p>
                <button className='px-[20px] py-[10px] border-2 bg-black border-white text-white rounded-[10px] text-[18px] font-light flex gap-2 mt-[40px] lg:mb-[20px]  cursor-pointer '  onClick={()=>navigate("/allcourses")}>Explore Courses <SiViaplay className='w-[30px] h-[30px] fill-white'/>
                </button>
            </div>

            {/* right/top div */}
            <div className='w-full max-w-[720px] grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 justify-items-center mb-6'>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#fbd9fb] rounded-lg flex items-center justify-center'>
                    <TbDeviceDesktopAnalytics className='w-[60px] h-[60px] text-[#6d6c6c]'/>
                    </div>
                     web Dev
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#d9fbe0] rounded-lg flex items-center justify-center'>
                    <LiaUikit className='w-[60px] h-[60px] text-[#6d6c6c]'/>
                    </div>
                     UI/UX Designing
                </div>
                 <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#fcb9c8] rounded-lg flex items-center justify-center'>
                    <MdAppShortcut className='w-[50px] h-[50px] text-[#6d6c6c]'/>
                    </div>
                     App Dev
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#fbd9fb] rounded-lg flex items-center justify-center'>
                    <FaHackerrank  className='w-[55px] h-[55px] text-[#6d6c6c]'/>
                    </div>
                     Ethical Hacking
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#b9fbe0] rounded-lg flex items-center justify-center'>
                    <AiFillOpenAI className='w-[60px] h-[60px] text-[#6d6c6c]'/>
                    </div>
                    AI/ML
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#fcb9c8] rounded-lg flex items-center justify-center'>
                    <SiGoogledataproc className='w-[50px] h-[50px] text-[#6d6c6c]'/>
                    </div>
                    Data Science
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#fbd9fb] rounded-lg flex items-center justify-center'>
                    <BsClipboardData className='w-[50px] h-[50px] text-[#6d6c6c]'/>
                    </div>
                     Data Analytics
                </div>

                <div className='w-[100px] h-[130px] font-light text-[13px] flex flex-col gap-3 text-center '>
                    <div className='w-[100px] h-[90px] bg-[#d9fbe0] rounded-lg flex items-center justify-center'>
                    <SiOpenaigym className='w-[50px] h-[50px] text-[#6d6c6c]'/>
                    </div>
                     AI Tools
                </div>
            </div>
        </div>
    )
}
export default ExploreCourses;
