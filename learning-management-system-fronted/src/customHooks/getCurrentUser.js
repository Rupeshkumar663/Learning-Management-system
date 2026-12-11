import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { setUserData } from "../redux/userSlice"
import { serverUrl } from "../App"

export const useCurrentUser=()=>{
  const dispatch=useDispatch()
  useEffect(()=>{
    const fetchUser=async()=>{
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const result=await axios.get(`${serverUrl}/api/user/getcurrentuser`, {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` }
        })
        dispatch(setUserData(result.data.user || result.data)) 
      }catch(error){
        console.log("User not logged in", error.response?.data);
      }
    }
    fetchUser()
  }, [dispatch])
}