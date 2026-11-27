import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getAllChildren } from "../../../services/oparations/InterestFormAPI";

export default function GoalsPage() {
  const dispatch = useDispatch();
  const { children = [], childrenLoaded } = useSelector((state) => state.profile);

  const [selectedChildId, setSelectedChildId] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [suggestion, setSuggestion] = useState("");

  const defaultSchedule = [
    { time: "3:30 PM", activity: "Healthy Snack & Transition Time" },
    { time: "4:00 PM", activity: "Homework & Academic Focus" },
    { time: "5:00 PM", activity: "Creative Time / Reading" },
    { time: "5:30 PM", activity: "Outdoor Physical Play & Sports" },
    { time: "6:30 PM", activity: "Screen Time (capped to 30 mins)" },
    { time: "7:00 PM", activity: "Family Dinner & Conversation" },
    { time: "8:00 PM", activity: "Story Time, Wind-down and Bedtime Routine" },
  ];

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
    }
  }, [children, selectedChildId]);

  const activeChild = children.find((c) => c._id === selectedChildId);

  const handleApprove = () => {
    alert(`Timetable for ${activeChild?.firstName || "child"} has been approved!`);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveSuggestion = () => {
    alert(`Suggestion saved! New timetable recommendations for ${activeChild?.firstName || "child"} will be applied.`);
    setIsEditing(false);
    setSuggestion("");
  };

  if (!childrenLoaded) {
    return (
      <div className="w-full h-full p-8 flex items-center justify-center">
        <p className="text-richblue-600 font-medium">Loading goals timetable...</p>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div className="p-8 max-w-4xl mx-auto mt-8 flex flex-col items-center justify-center bg-lightblue-100 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-richblue-800 mb-2">No Registered Children Found</h2>
        <p className="text-md text-richblue-600 mb-6 text-center max-w-md">
          Please add your child in My Profile first to generate and track daily balanced study and screen time goals.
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

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header with dynamic child dropdown */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-richblue-700">Daily Goals & Activities Timetable</h2>
        <select
          value={selectedChildId}
          onChange={(e) => {
            setSelectedChildId(e.target.value);
            setIsEditing(false);
            setSuggestion("");
          }}
          className="px-3 py-2 bg-llblue text-richblue-700 border border-gray-300 rounded-md bg-white font-medium"
        >
          {children.map((child) => (
            <option key={child._id} value={child._id}>
              {child.firstName} {child.lastName || ""} (Age: {child.age})
            </option>
          ))}
        </select>
      </div>

      {/* Timetable Section */}
      <h3 className="text-xl font-semibold text-richblue-700">
        Balanced Daily Schedule for {activeChild?.firstName || "Child"}
      </h3>
      <div className="space-y-3">
        {defaultSchedule.map((entry, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-llblue border border-gray-200 shadow rounded-lg p-4"
          >
            <span className="text-md font-bold text-richblue-700">{entry.time}</span>
            <span className="text-md text-richblue-800 font-medium">{entry.activity}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-x-4 justify-end mt-6">
        <button
          onClick={handleApprove}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
        >
          Approve Timetable
        </button>
        <button
          onClick={handleEdit}
          className="px-6 py-2 bg-yellow-500 text-richblack-900 font-semibold rounded-lg hover:bg-yellow-400 transition"
        >
          Request Adjustments
        </button>
      </div>

      {/* Suggestion / Adjustment Box */}
      {isEditing && (
        <div className="mt-4 p-4 bg-white border border-yellow-300 rounded-lg shadow-sm">
          <h4 className="text-lg font-semibold text-richblue-800 mb-2">Adjust Routine Preferences</h4>
          <textarea
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            placeholder={`Enter any specific routine requests or exam priorities for ${activeChild?.firstName}...`}
            className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:border-blue-400"
            rows="3"
          />
          <div className="mt-3 flex justify-end">
            <button
              onClick={handleSaveSuggestion}
              className="px-5 py-2 bg-blu text-white font-medium text-sm rounded-md hover:bg-blue-400 transition"
            >
              Submit Routine Adjustment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
