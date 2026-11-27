import React, { useState, useEffect } from "react";
import WeeklyReportLineChart from "./Charts/WeeklyReportLineChart";
import { RiCoinsFill } from "react-icons/ri";
import CustomModal from "../../Common/CustomModal";
import { FaUserClock } from "react-icons/fa6";
import { FaClock } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getAllChildren } from "../../../services/oparations/InterestFormAPI";
import { apiConnector } from "../../../services/apiConnector";
import { parentEndpoints } from "../../../services/api";
import { toast } from "react-hot-toast";

function ChildDashboard() {
  const dispatch = useDispatch();
  const { children = [], childrenLoaded } = useSelector((state) => state.profile);

  const [selectedChildId, setSelectedChildId] = useState("");
  const [usageData, setUsageData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUsageLimit, setNewUsageLimit] = useState("");

  useEffect(() => {
    if (!childrenLoaded) {
      dispatch(getAllChildren());
    }
  }, [childrenLoaded, dispatch]);

  useEffect(() => {
    if (children.length > 0) {
      if (!selectedChildId || !children.some((c) => c._id === selectedChildId)) {
        setSelectedChildId(children[0]._id);
      }
    } else {
      setSelectedChildId("");
      setUsageData(null);
    }
  }, [children, selectedChildId]);

  useEffect(() => {
    if (!selectedChildId) return;

    const fetchChildUsage = async () => {
      try {
        const response = await apiConnector(
          "GET",
          `${parentEndpoints.GET_MOBILE_USAGE}?childId=${selectedChildId}`
        );
        if (response?.data?.data && response.data.data.length > 0) {
          setUsageData(response.data.data[0]);
        } else {
          setUsageData({
            weeklyUsage: [2, 3.5, 4, 3, 2.5, 3.5, 2],
            coinsGenerated: 120,
            continuousUsageLimit: "60 minutes",
            dailyAverageLimit: "3.5 hours",
            modelPrediction: "2.5 hours",
          });
        }
      } catch (err) {
        console.error("Error fetching usage data from DB:", err);
        setUsageData({
          weeklyUsage: [2, 3, 3.5, 4, 3, 2.5, 2],
          coinsGenerated: 100,
          continuousUsageLimit: "60 minutes",
          dailyAverageLimit: "3.5 hours",
          modelPrediction: "2.5 hours",
        });
      }
    };

    fetchChildUsage();
  }, [selectedChildId]);

  const activeChild = children.find((c) => c._id === selectedChildId);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!newUsageLimit) {
      setIsModalOpen(false);
      return;
    }

    const formattedLimit =
      newUsageLimit.includes("minute") || newUsageLimit.includes("hour")
        ? newUsageLimit
        : `${newUsageLimit} minutes`;

    try {
      const response = await apiConnector(
        "PUT",
        parentEndpoints.UPDATE_USAGE_LIMIT,
        {
          childId: selectedChildId,
          limit: formattedLimit,
        }
      );

      if (response?.data?.success) {
        setUsageData((prev) => ({
          ...prev,
          continuousUsageLimit: formattedLimit,
        }));
        toast.success("Continuous usage limit updated in database!");
      }
    } catch (err) {
      console.error("Error updating limit in DB:", err);
      toast.error("Failed to update limit in database");
    } finally {
      setIsModalOpen(false);
    }
  };

  if (!childrenLoaded) {
    return (
      <div className="w-full h-full p-8 flex items-center justify-center">
        <p className="text-richblue-600 font-medium">Loading child data...</p>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div className="w-full h-full p-8 flex flex-col items-center justify-center bg-lightblue-100 rounded-lg">
        <h2 className="text-2xl font-bold text-richblue-800 mb-2">No Children Registered Yet</h2>
        <p className="text-md text-richblue-600 mb-6 text-center max-w-md">
          You don't have any children added to your account yet. Add your child in My Profile to start tracking their screen time, rewards, and activities.
        </p>
        <Link
          to="/dashboard/my-profile"
          className="px-6 py-2.5 bg-blu text-white font-medium rounded-lg hover:bg-blue-400 transition"
        >
          Add Child in My Profile
        </Link>
      </div>
    );
  }

  const currentUsage = usageData || {
    weeklyUsage: [2, 3, 3.5, 4, 3, 2.5, 2],
    coinsGenerated: 120,
    continuousUsageLimit: "60 minutes",
    dailyAverageLimit: "3.5 hours",
    modelPrediction: "2.5 hours",
  };

  return (
    <div className="w-full h-full px-6 pt-1 bg-lightblue-100">
      {/* Dashboard Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-richblue-700">
          Dashboard for {activeChild?.firstName || "Child"}
        </h1>
        <div>
          <select
            value={selectedChildId}
            onChange={(e) => setSelectedChildId(e.target.value)}
            className="border border-blue-600 py-2 px-4 rounded-lg text-sm text-blue-700 bg-white"
          >
            {children.map((child) => (
              <option key={child._id} value={child._id}>
                {child.firstName} {child.lastName || ""} (Age: {child.age})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="flex gap-6">
        {/* Left side: Line Chart */}
        <div className="w-full md:w-1/2 lg:w-3/5">
          <WeeklyReportLineChart data={currentUsage.weeklyUsage || [2, 3, 4, 3, 2, 4, 2]} />
        </div>

        {/* Right side: KPIs/Statistics */}
        <div className="w-2/5 grid grid-cols-2 gap-4">
          <div className="bg-blu w-full p-4 border border-lblue shadow-md rounded-lg shadow-dblue">
            <div className="flex flex-row items-start justify-items-end gap-x-3">
              <div className="flex flex-col justify-center gap-y-1">
                <p className="text-white font-medium opacity-80 text-lg">Reward Coins of child</p>
                <h3 className="text-white font-semibold text-xl">{currentUsage.coinsGenerated}</h3>
              </div>
              <div>
                <RiCoinsFill className="text-richblue-600 w-[40px] h-[40px]" />
              </div>
            </div>
          </div>

          <div
            className="bg-richblue-500 w-full p-4 border border-l-blue-25 shadow-md rounded-lg shadow-dblue cursor-pointer"
            onClick={handleOpenModal}
          >
            <div className="flex flex-row items-start gap-x-3">
              <div className="flex flex-col justify-center gap-y-1">
                <p className="text-white font-medium opacity-80 text-lg">Continuous Usage Limit</p>
                <h3 className="text-white font-semibold text-xl">{currentUsage.continuousUsageLimit}</h3>
              </div>
              <div>
                <FaClock className="text-lblue w-[30px] h-[30px]" />
              </div>
            </div>
          </div>

          <div className="bg-richblue-500 w-full p-4 border border-l-blue-25 shadow-md rounded-lg shadow-dblue">
            <div className="flex flex-row items-start gap-x-3">
              <div className="flex flex-col justify-center gap-y-1">
                <p className="text-white font-medium opacity-80 text-lg">Daily Average Limit</p>
                <h3 className="text-white font-semibold text-xl">{currentUsage.dailyAverageLimit}</h3>
              </div>
              <div>
                <FaUserClock className="text-lblue w-[37px] h-[37px]" />
              </div>
            </div>
          </div>

          <div className="bg-blu w-full p-4 border border-lblue shadow-md rounded-lg shadow-dblue">
            <div className="flex flex-row items-start justify-items-end gap-x-3">
              <div className="flex flex-col justify-center gap-y-1">
                <p className="text-white font-medium opacity-80 text-lg">Model Predicted Value</p>
                <h3 className="text-white font-semibold text-xl">{currentUsage.modelPrediction}</h3>
              </div>
              <div>
                <FaUserClock className="text-richblue-600 w-[36px] h-[36px]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="mt-6 p-4 bg-lightblue-200 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-richblue-600 mb-2">Insights</h2>
        <ul className="list-disc pl-6 gap-y-3">
          <div className="flex items-center bg-blu text-white rounded-lg p-[5px] w-full shadow-lg mr-4">
            <HiSparkles className="text-white" />
            <span className="text-md pl-3 font-semibold">
              The child's continuous phone usage time is {currentUsage.continuousUsageLimit}. For better health, it should be reduced by 30%.
            </span>
          </div>
          <div className="flex items-center bg-richblue-700 text-white rounded-lg mt-4 p-[7px] w-full shadow-lg mr-4">
            <HiSparkles className="text-white" />
            <span className="text-md pl-3 font-semibold">
              The average daily usage time is {currentUsage.dailyAverageLimit}, but it could be reduced to {currentUsage.modelPrediction} by selecting more activities.
            </span>
          </div>
        </ul>
      </div>

      {/* Modal for Updating Continuous Usage Limit */}
      {isModalOpen && (
        <CustomModal
          modalData={{
            title: "Update Continuous Usage Limit",
            description: "Set a new value for Continuous Usage Limit (e.g., 45 minutes or 1 hour):",
            cancelText: "Cancel",
            saveText: "Save",
            onCancel: () => setIsModalOpen(false),
          }}
          inputValue={newUsageLimit}
          setInputValue={setNewUsageLimit}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default ChildDashboard;
