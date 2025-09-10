import React, { useState } from "react";
import Nabvar from "./shared/Nabvar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Contact,
  Mail,
  Pen,
  FileText,
  Briefcase,
  User,
  Award,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobs from "./AppliedJobs";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useDispatch, useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import axios from "axios";
import { setAuthUser } from "@/redux/authSlice";
import Payment from "./shared/Payment";

const skills = ["html", "js", "css", "react"];
const Profile = () => {
  const [summaryloader, setSummaryLoader] = useState(false);
  const ishaveResume = true;
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  useGetAppliedJobs();

  const genrateSummary = async () => {
    try {
      setSummaryLoader(true);
      const res = await axios.put(
        `${
          import.meta.env.VITE_USER_API_END_POINT
        }/profile/generateSummary?resume=${user.profile.resume}`,
        {},
        { withCredentials: true }
      );
      console.log("summary is : ", res.data);
      dispatch(setAuthUser(res.data.user));
      setSummaryLoader(false);
    } catch (err) {
      setSummaryLoader(false);
      console.log("error in genratign summary :", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Nabvar />

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Main Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Header Section */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 border-2 border-gray-100 dark:border-gray-600">
                  <AvatarImage src={user.profile.profilePic} />
                </Avatar>
                <div className="space-y-1">
                  <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {user?.fullname}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    {user?.profile?.bio}
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setOpen(true)}
                className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white font-medium px-4 py-2 rounded-md transition-colors duration-200"
                variant="outline"
              >
                <Pen className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
          <Payment />

          {/* Contact Information */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Contact Information
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-md">
                <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-md">
                  <Mail className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Email
                  </p>
                  <span className="text-gray-900 dark:text-white font-medium">
                    {user?.email}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-md">
                <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-md">
                  <Contact className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Phone
                  </p>
                  <span className="text-gray-900 dark:text-white font-medium">
                    {user?.phoneNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Skills
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills.length != 0 ? (
                user?.profile?.skills.map((item, index) => (
                  <Badge
                    key={index}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-normal rounded-full border-0 transition-colors duration-200"
                  >
                    {item}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-500 dark:text-gray-400 italic">
                  No skills added yet
                </span>
              )}
            </div>
          </div>

          {/* Resume Section */}
          <div className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <FileText className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <Label className="text-lg font-medium text-gray-900 dark:text-white">
                Resume
              </Label>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-md">
              {ishaveResume ? (
                <a
                  href={user?.profile?.resume}
                  target="blank"
                  className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium hover:underline cursor-pointer transition-colors duration-200"
                >
                  <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-md">
                    <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </div>
                  <span>{user?.profile?.resumeOriginalName}</span>
                </a>
              ) : (
                <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
                  <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-md">
                    <FileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  </div>
                  <span className="italic">No Resume Found</span>
                </div>
              )}
            </div>
            {ishaveResume && (
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-100 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Profile Description
                    </span>
                    {!summaryloader && (
                      <div>
                        <p className="mt-4 text-gray-700 dark:text-gray-300">
                          {user?.profile?.profileSummary}
                        </p>
                      </div>
                    )}
                    <button
                      className=" float-right px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors duration-200"
                      onClick={genrateSummary}
                    >
                      {summaryloader ? (
                        <>Generating please wait....</>
                      ) : (
                        "Generate Summary"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Applied Jobs Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-md">
                <Briefcase className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </div>
              <h1 className="text-lg font-medium text-gray-900 dark:text-white">
                Applied Jobs
              </h1>
            </div>
          </div>
          <div className="p-8">
            <AppliedJobs />
          </div>
        </div>
      </div>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
