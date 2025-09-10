import { setAllRecommendedJobs } from "@/redux/jobSlice";
import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllRecommendedJobs = (id) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAllRecommendedJJobs = async () => {
      try {
        console.log("fetch recommended jobs called:::::");
        const res = await axios.get(
          `${import.meta.env.VITE_JOB_API_END_POINT}/recommended-jobs`,
          {
            withCredentials: true,
          }
        );
        if (res.data.success) {
          dispatch(setAllRecommendedJobs(res.data.jobs));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchAllRecommendedJJobs();
  }, []);
};

export default useGetAllRecommendedJobs;
