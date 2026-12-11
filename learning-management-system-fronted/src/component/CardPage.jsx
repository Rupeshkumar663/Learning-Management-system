import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Card from "../component/Card";

function CardPage(){
    const {courseData}=useSelector(state=>state.course)
    const [popularCourses,setPopularCourses]=useState([])
    useEffect(()=>{
        setPopularCourses(courseData?.slice(0,6)||[]);
    },[courseData])
    return (
        <div className="relative flex items-center justify-center flex-col">
         <h1 className="md:text-[45px] text-[30px] font-semibold text-center mt-[30px] px-[20px] ">Our Popoular Courses</h1>
         <span className="lg:w-[50%] md:w-[80%] text-[15px] text-center mt-[30px] mb-[30px] px-[20px] ">Explore top-rated courses designed to boost your skills,enhance careers,and unlock opportunities in tech,AI,business,and beyond.</span>
         
         <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center lg:px-[50px] md:px-[30px] px-4 py-6 mb-[40px]">
            {
                popularCourses?.map((course,index)=>(
                    <Card key={index} thumbnail={course.thumbnail}
                    title={course.title} category={course.category} price={course.price} id={course._id} reviews={course.reviews}/>
                ))
            }
         </div>
        </div>
    )
}
export default CardPage