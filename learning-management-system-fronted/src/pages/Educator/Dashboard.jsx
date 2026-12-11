import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import {Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis} from "recharts"
function Dashboard(){
     const {userData}=useSelector(state=>state.user)
     const navigate=useNavigate()
     const {creatorCourseData}=useSelector(state=>state.course)

     const CourseProgressData=creatorCourseData?.map((course)=>({
        name:course.title.slice(0,10)+"...",
        lectures:course.lectures?.length || 0
     })) || [];

      const EnrollData=creatorCourseData?.map((course)=>({
        name:course.title.slice(0,10)+"...",
        enrolled:course.enrolledStudents?.length || 0
     })) || [];

    const totalEarning=creatorCourseData?.reduce((sum,course)=>{
        const studentCount=course.enrolledStudents?.length || 0
        const courseRevenue=course.price? course.price*studentCount:0 

        return sum+courseRevenue;
    },0) ||0
    return (
        <div className='min-h-screen bg-gray-50 px-4 sm:px-6 py-8 relative'>
        <div className='max-w-6xl mx-auto space-y-8'>
         <FaArrowLeftLong className="w-[22px] h-[22px] cursor-pointer" onClick={()=>navigate("/")}/>
          {/*main section*/}
          <div className='max-w-5xl bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6'>
           {userData?.photoUrl ? (
          <img src={userData.photoUrl} className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-black shadow-md shrink-0" alt="Educator" />
          ):(
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold border-4 border-black shadow-md shrink-0">
            {userData?.name?.slice(0,1).toUpperCase() || "E"}
            </div>
          )}
                 <div className="text-center md:text-left space-y-1">
                  <h1 className="text-2xl font-bold text-gray-800">Welcome,{userData?.name ||"Educator"}👋</h1>
                  <h1 className="text-xl font-semibold text-gray-800">Total Earning :₹{totalEarning.toLocaleString()}</h1>
                  <p className="text-gray-600 text-sm">{userData?.description || "start Creating Courses for Your Students"}</p>
                  <button className='mt-2 px-5 py-2.5 bg-black text-white rounded-[10px] text-[15px] font-medium hover:bg-gray-800 transition cursor-pointer' onClick={()=>navigate("/courses")}>Manage Courses</button>
                 </div>
             </div>
            {/*graph section*/}
             <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/*for course Progress Graph */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-semibold mb-4">Course Progress(Lectures)</h2>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={CourseProgressData}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="name"/>
                        <Tooltip/>
                        <Bar dataKey="lectures" fill='black' radius={[5,5,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                </div>
            
                {/* Enrolled Data */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-semibold mb-4">Students Enrollment</h2>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={EnrollData}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="name"/>
                        <Tooltip/>
                        <Bar dataKey="enrolled" fill='black' radius={[5,5,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                </div>
             </div>
          </div>
        </div>
    )
}
export default Dashboard