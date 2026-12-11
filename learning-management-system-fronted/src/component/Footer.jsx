import React from 'react'
import logo from "../assets/logo.jpg"
import { useNavigate } from 'react-router-dom'
function Footer() {
    const navigate=useNavigate()
  return (
    <div className='bg-black text-gray-300 py-10 px-6'>
       <div className='max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-start items-start justify-between gap-10 lg:gap-16'>
          <div className='w-full lg:w-[40%]'>
            <img src={logo} alt="" className='h-10 mb-3 border-1 rounded-[5px]'/>
            <h2 className='text-xl font-bold text-white mb-3'>Virtual Courses</h2>
            <p className='text-sm'>AI-powered learning plateform to help you grow smarter. Learn anything, anytime, anywhere.</p>
         </div>
         <div className='lg:w-[30%] md:w-[100%] '>
            <div className='text-white font-semibold mb-2'>Quick Links</div>
            <ul className='text-sm space-y-1'>
                <li className='hover:text-white cursor-pointer' onClick={()=>navigate("/")}>Home</li>
                <li className='hover:text-white cursor-pointer'  onClick={()=>navigate("/allcourses")}>AllCourses</li>
                <li className='hover:text-white cursor-pointer'  onClick={()=>navigate("/login")}>Login</li>
                <li className='hover:text-white cursor-pointer'  onClick={()=>navigate("/profile")}>My Profile</li>
            </ul>
         </div>
          <div className='lg:w-[30%] md:w-[100%] '>
            <div className='text-white font-semibold mb-2'>Categories</div>
            <ul className='text-sm space-y-1'>
                <li className='hover:text-white'>Web Development</li>
                <li className='hover:text-white'>App Development</li>
                <li className='hover:text-white'>AI/ML</li>
                <li className='hover:text-white'>UI/UX Designing</li>
            </ul>
         </div>
       </div>
       <div className='border-t border-gray-700 mt-10 pt-5 text-sm text-center text-gray-500'>© {new Date().getFullYear()} LearnAI. All rights reserved.</div>
    </div>
  )
}
export default Footer