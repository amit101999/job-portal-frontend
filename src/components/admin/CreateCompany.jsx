import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { setSingleCompany } from "@/redux/companySlice";
import { useDispatch } from "react-redux";
import {
  Building2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import Navbar from "../shared/Nabvar";

const CreateCompany = () => {
  const navigate = useNavigate();
  const [companyName, setComapanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Please enter a company name");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_COMPANY_API_END_POINT}/register`,
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setSingleCompany(res.data.company));
        const cmpID = res?.data?.company?._id;
        navigate(`/admin/companies/${cmpID}`);
      }
    } catch (err) {
      console.error("Error in registering new company", err);
      toast.error("Failed to create company. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      registerNewCompany();
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Main Form Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-8">
              {/* Form Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md mb-4">
                  <Building2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Step 1 of 3
                  </span>
                </div>
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  Create Your Company
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your company name to get started. You can update this
                  information later.
                </p>
              </div>

              {/* Input Section */}
              <div className="space-y-6">
                <div>
                  <Label
                    htmlFor="companyName"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block"
                  >
                    Company Name *
                  </Label>
                  <div className="relative">
                    <Input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setComapanyName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Enter your company name"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                    {companyName && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    This will be displayed on your company profile and job
                    postings
                  </p>
                </div>

                {/* Company Name Preview */}
                {companyName && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-md border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-md flex items-center justify-center">
                        <span className="text-white dark:text-gray-900 font-semibold text-sm">
                          {companyName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {companyName}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Company preview
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/admin/companies")}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md transition-colors duration-200"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Cancel
                  </Button>

                  <Button
                    onClick={registerNewCompany}
                    disabled={!companyName.trim() || isLoading}
                    className="flex items-center gap-2 px-6 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        Creating...
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateCompany;
