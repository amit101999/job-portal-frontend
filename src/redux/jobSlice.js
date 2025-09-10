import { createSlice } from "@reduxjs/toolkit";
import { all } from "axios";

const jobSlice = createSlice({
  name: "job",
  initialState: {
    allJobs: null,
    singleJob: null,
    allAdminJobs: [],
    searchJobByText: "",
    allAppliedJob: [],
    searchedQuery: "",
    allRecommendedJobs: [],
  },
  reducers: {
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
    },
    setSingleJob: (state, action) => {
      state.singleJob = action.payload;
    },
    setAllAdminJob: (state, action) => {
      state.allAdminJobs = action.payload;
    },
    setSearchJobByText: (state, action) => {
      state.searchJobByText = action.payload;
    },
    setAllAppliedJobs: (state, action) => {
      state.allAppliedJob = action.payload;
    },
    setSearchedQuery: (state, action) => {
      state.searchedQuery = action.payload;
    },
    setAllRecommendedJobs: (state, action) => {
      state.allRecommendedJobs = action.payload;
    },
  },
});

export const {
  setAllJobs,
  setSingleJob,
  setAllAdminJob,
  setSearchJobByText,
  setAllAppliedJobs,
  setSearchedQuery,
  setAllRecommendedJobs,
} = jobSlice.actions;

export default jobSlice.reducer;
