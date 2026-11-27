import React, { useState, useEffect } from "react";
import { HiSparkles } from "react-icons/hi";
import ConfirmationModal from "../../Common/ConfirmationModal";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getAllChildren } from "../../../services/oparations/InterestFormAPI";

function ActivitiesPage() {
  const dispatch = useDispatch();
  const { children = [], childrenLoaded } = useSelector((state) => state.profile);

  const [selectedChildId, setSelectedChildId] = useState("");
  const [scheduledActivities, setScheduledActivities] = useState([]);
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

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

  // Suggested activities dynamically linked to the child
  const baseActivities = [
    { id: 1, name: "Reading & Comprehension", description: "Improve vocabulary and reading habit", duration: "1 hr", coins: 15, benefit: "Enhances literacy and focus" },
    { id: 2, name: "Math & Logic Puzzles", description: "Solve fun brain teasers and math riddles", duration: "1.5 hrs", coins: 20, benefit: "Boosts problem-solving skills" },
    { id: 3, name: "Art & Craft Workshop", description: "Create DIY crafts and sketching", duration: "2 hrs", coins: 25, benefit: "Enhances creativity and fine motor skills" },
  ];

  const dailyActivities = [
    { id: 4, name: "Outdoor Sports & Play", description: "Physical active play and cycling", duration: "1 hr", coins: 15, benefit: "Improves cardiovascular fitness and health" },
    { id: 5, name: "Science DIY Experiment", description: "Safe at-home fun science experiment", duration: "1.5 hrs", coins: 20, benefit: "Stimulates curiosity and inquiry" },
    { id: 6, name: "Story Writing & Journaling", description: "Write reflections and creative short stories", duration: "1 hr", coins: 15, benefit: "Fosters self-expression" },
    { id: 7, name: "Mindfulness & Meditation", description: "Breathing and relaxation session", duration: "30 mins", coins: 10, benefit: "Reduces anxiety and calms mind" },
  ];

  useEffect(() => {
    if (activeChild) {
      setScheduledActivities(baseActivities);
      setSelectedActivities([]);
    } else {
      setScheduledActivities([]);
    }
  }, [selectedChildId]);

  const openFeedbackModal = (activity) => {
    setModalData({
      text1: `Provide feedback for ${activity.name}`,
      text2: `Rate ${activeChild?.firstName || "child"}'s engagement, enjoyment and completion.`,
      activityId: activity.id,
    });
    setIsModalOpen(true);
  };

  const handleActivitySelect = (activityId) => {
    if (selectedActivities.includes(activityId)) {
      setSelectedActivities(selectedActivities.filter((id) => id !== activityId));
    } else {
      setSelectedActivities([...selectedActivities, activityId]);
    }
  };

  const handleSave = () => {
    alert(`Selected activities have been scheduled for ${activeChild?.firstName || "your child"}!`);
  };

  if (!childrenLoaded) {
    return (
      <div className="w-full h-full p-8 flex items-center justify-center">
        <p className="text-richblue-600 font-medium">Loading child activities...</p>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div className="p-8 max-w-4xl mx-auto mt-8 flex flex-col items-center justify-center bg-lightblue-100 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-richblue-800 mb-2">No Registered Children Found</h2>
        <p className="text-md text-richblue-600 mb-6 text-center max-w-md">
          Please add your child in My Profile first to view and schedule customized developmental activities.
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
    <div className="p-6 rounded-lg shadow-lg w-full max-w-4xl mx-auto mt-8">
      {/* Heading and Child Selection */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-richblue-900 text-3xl font-bold">
          Activities for {activeChild?.firstName || "Child"}
        </h2>
        <select
          className="p-2 rounded-md bg-blu text-white font-medium"
          value={selectedChildId}
          onChange={(e) => setSelectedChildId(e.target.value)}
        >
          {children.map((child) => (
            <option key={child._id} value={child._id}>
              {child.firstName} {child.lastName || ""} (Age: {child.age})
            </option>
          ))}
        </select>
      </div>

      {/* Ongoing/Scheduled Activities */}
      <h3 className="text-richblue-900 text-2xl font-semibold mb-4">Ongoing / Scheduled Activities</h3>
      <div className="flex flex-col gap-y-4">
        {scheduledActivities.length > 0 ? (
          scheduledActivities.map((activity) => (
            <div
              key={activity.id}
              className="bg-llblue border border-gray-200 shadow-lg rounded-lg p-4 flex justify-between items-center"
            >
              <div className="flex flex-col gap-y-2">
                <h3 className="text-xl font-bold text-richblue-700">{activity.name}</h3>
                <p className="text-md text-richblue-600">
                  <strong>Description:</strong> {activity.description}
                </p>
                <p className="text-md text-richblue-800">
                  <HiSparkles className="inline-block mr-1 text-yellow-600" />
                  {activity.benefit}
                </p>
              </div>
              <div className="flex flex-col items-end gap-y-2">
                <p className="text-md text-richblue-600"><strong>Duration:</strong> {activity.duration}</p>
                <p className="text-md font-semibold text-richblue-700"><strong>Coins:</strong> +{activity.coins}</p>
                <button
                  className="px-4 py-2 bg-blu text-white font-semibold rounded-lg hover:bg-blue-400 transition"
                  onClick={() => openFeedbackModal(activity)}
                >
                  Verify & Rate Completion
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-richblue-600">No ongoing activities scheduled yet.</p>
        )}
      </div>

      {/* Recommended Additional Activities */}
      <h3 className="text-richblue-900 text-2xl font-semibold mt-8 mb-4">Recommended Daily Activities</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dailyActivities.map((activity) => (
          <div
            key={activity.id}
            onClick={() => handleActivitySelect(activity.id)}
            className={`cursor-pointer p-4 rounded-lg border transition ${
              selectedActivities.includes(activity.id)
                ? "bg-blue-100 border-blu shadow-md"
                : "bg-white border-gray-200 hover:border-blue-300"
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-bold text-richblue-800">{activity.name}</h4>
              <span className="text-sm font-semibold text-richblue-700">+{activity.coins} coins</span>
            </div>
            <p className="text-sm text-richblue-600 mb-2">{activity.description}</p>
            <p className="text-xs text-richblue-500 font-medium">Duration: {activity.duration}</p>
          </div>
        ))}
      </div>

      {selectedActivities.length > 0 && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-blu text-white font-semibold rounded-lg hover:bg-blue-400 transition"
          >
            Save ({selectedActivities.length}) Selected Activities
          </button>
        </div>
      )}

      {isModalOpen && (
        <ConfirmationModal
          modalData={modalData}
          setModalOpen={setIsModalOpen}
        />
      )}
    </div>
  );
}

export default ActivitiesPage;
