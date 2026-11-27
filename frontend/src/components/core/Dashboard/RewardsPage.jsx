import { useState, useEffect } from "react";
import { HiSparkles } from "react-icons/hi";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { getAllChildren } from "../../../services/oparations/InterestFormAPI";

export default function RewardsPage() {
  const dispatch = useDispatch();
  const { children = [], childrenLoaded } = useSelector((state) => state.profile);

  const [selectedChildId, setSelectedChildId] = useState("");
  const [availableRewards, setAvailableRewards] = useState([]);
  const [redeemedRewards, setRedeemedRewards] = useState([]);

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

  const defaultRewards = [
    { id: 1, description: "75 coins - Extra 20 mins screen time on weekend" },
    { id: 2, description: "100 coins - Choose family movie night movie" },
    { id: 3, description: "120 coins - Trip to the community park / zoo" },
    { id: 4, description: "50 coins - Favorite ice cream treat" },
    { id: 5, description: "150 coins - New book / craft kit purchase" },
    { id: 6, description: "80 coins - Special bedtime story of choice" },
  ];

  // Function to add reward to "Available Rewards"
  const handleAddToCollection = (reward) => {
    if (!availableRewards.some((r) => r.id === reward.id)) {
      setAvailableRewards((prev) => [...prev, reward]);
    }
  };

  // Function to move a reward to "Redeemed Rewards"
  const handleRedeemReward = (rewardId) => {
    const rewardToRedeem = availableRewards.find((reward) => reward.id === rewardId);
    setAvailableRewards((prev) => prev.filter((reward) => reward.id !== rewardId));
    if (rewardToRedeem) {
      setRedeemedRewards((prev) => [...prev, rewardToRedeem]);
    }
  };

  // Function to mark a reward as "Completed"
  const handleMarkAsCompleted = (rewardId) => {
    setRedeemedRewards((prev) => prev.filter((reward) => reward.id !== rewardId));
  };

  if (!childrenLoaded) {
    return (
      <div className="w-full h-full p-8 flex items-center justify-center">
        <p className="text-richblue-600 font-medium">Loading rewards...</p>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div className="p-8 max-w-4xl mx-auto mt-8 flex flex-col items-center justify-center bg-lightblue-100 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-richblue-800 mb-2">No Registered Children Found</h2>
        <p className="text-md text-richblue-600 mb-6 text-center max-w-md">
          Please add your child in My Profile first to view reward suggestions and track coin incentives.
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
      {/* Header with dynamic dropdown */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-richblue-700">
          Reward Suggestions for {activeChild?.firstName || "Child"}
        </h2>
        <select
          value={selectedChildId}
          onChange={(e) => {
            setSelectedChildId(e.target.value);
            setAvailableRewards([]);
            setRedeemedRewards([]);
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

      {/* Reward Collection Section */}
      <h3 className="text-xl font-semibold text-richblue-700">Reward Catalog</h3>
      <div className="space-y-3">
        {defaultRewards.map((reward) => (
          <div
            key={reward.id}
            className="bg-llblue border border-gray-200 shadow-md rounded-lg p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-x-2">
              <HiSparkles className="text-yellow-600 text-xl" />
              <p className="text-lg font-semibold text-richblue-700">{reward.description}</p>
            </div>
            <button
              onClick={() => handleAddToCollection(reward)}
              className="px-4 py-2 bg-blu text-white text-sm font-semibold rounded-md hover:bg-blue-400 transition"
            >
              Add to Collection
            </button>
          </div>
        ))}
      </div>

      {/* Available Rewards for Child Section */}
      <h3 className="text-xl font-semibold text-richblue-700 mt-8">Available Rewards to Redeem</h3>
      <div className="space-y-3">
        {availableRewards.length > 0 ? (
          availableRewards.map((reward) => (
            <div
              key={reward.id}
              className="bg-white border border-blue-200 shadow rounded-lg p-4 flex justify-between items-center"
            >
              <p className="text-md font-medium text-richblue-800">{reward.description}</p>
              <button
                onClick={() => handleRedeemReward(reward.id)}
                className="px-4 py-1.5 bg-yellow-500 text-richblack-900 font-semibold text-sm rounded-md hover:bg-yellow-400 transition"
              >
                Redeem Reward
              </button>
            </div>
          ))
        ) : (
          <p className="text-sm text-richblue-500">No rewards added to collection yet. Click "Add to Collection" above.</p>
        )}
      </div>

      {/* Redeemed Rewards Section */}
      <h3 className="text-xl font-semibold text-richblue-700 mt-8">Redeemed Rewards (In Progress)</h3>
      <div className="space-y-3">
        {redeemedRewards.length > 0 ? (
          redeemedRewards.map((reward) => (
            <div
              key={reward.id}
              className="bg-green-50 border border-green-200 rounded-lg p-4 flex justify-between items-center"
            >
              <p className="text-md text-green-800 font-medium">{reward.description}</p>
              <button
                onClick={() => handleMarkAsCompleted(reward.id)}
                className="px-4 py-1.5 bg-green-600 text-white font-medium text-sm rounded-md hover:bg-green-700 transition"
              >
                Mark as Enjoyed
              </button>
            </div>
          ))
        ) : (
          <p className="text-sm text-richblue-500">No active redeemed rewards.</p>
        )}
      </div>
    </div>
  );
}
