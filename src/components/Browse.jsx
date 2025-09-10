import React, { useEffect } from "react";
import Job from "./Job";
import Nabvar from "./shared/Nabvar";
import { useDispatch, useSelector } from "react-redux";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import useGetAllRecommendedJobs from "@/hooks/useGetAllRecommendedJobs";

const randomJobs = [1, 2, 3];

const Browse = () => {
  //   useGetAllJobs();
  //   const { allJobs } = useSelector((store) => store.job);
  //   const dispatch = useDispatch();
  const { allRecommendedJobs } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  console.log("all recommended jobs", allRecommendedJobs);
  //   console.log(user?._id);

  // call the recommedended jobs api
  useGetAllRecommendedJobs(user?._id);

  return (
    <div>
      <Nabvar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold">Search Results : ({randomJobs.length}) </h1>
        <div className="grid grid-cols-3 gap-4 mt-5 ">
          {allRecommendedJobs?.map((job, index) => (
            <Job key={index} job={job.job} similarity={job.similarity} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
