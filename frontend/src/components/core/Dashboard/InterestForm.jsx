import React, { useState, useEffect } from "react";
import {
  fetchChildrenInterestData,
  getAllChildren,
} from "../../../services/oparations/InterestFormAPI";
import { useDispatch, useSelector } from "react-redux";
import { currentChild, setInterestData } from "../../../slices/profileSlice";
import { Link, useParams } from "react-router-dom";

function InterestForm() {
  const dispatch = useDispatch();
  const { children, interestData, currentChildData, childrenLoaded } = useSelector(
    (state) => state.profile
  );
  const [selectedChildId, setSelectedChildId] = useState("");

  const pathname = useParams();
  const [formData, setFormData] = useState({
    personalityTraits: "",
    hobbies: "",
    likes: "",
    dislikes: "",
    strengths: "",
    weaknesses: "",
    freeTimeActivities: "",
    favoriteSubjects: "",
    schoolTimings: "",
    examDates: "",
  });
  console.log("formData:", formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    dispatch(fetchChildrenInterestData(formData, selectedChildId));
    const newInterestData = {
      childId: selectedChildId,
      ...formData,
    };
    dispatch(setInterestData(newInterestData));
    alert("Form data has been saved successfully!");
  };

  useEffect(() => {
    if (!childrenLoaded) {
      dispatch(getAllChildren());
    }
  }, [dispatch, childrenLoaded]);

  const defaultFormData = {
    personalityTraits: "",
    hobbies: "",
    likes: "",
    dislikes: "",
    strengths: "",
    weaknesses: "",
    freeTimeActivities: "",
    favoriteSubjects: "",
    schoolTimings: "",
    examDates: "",
  };

  useEffect(() => {
    const correctChildId = pathname.childId
      ? pathname.childId
      : (interestData[0]?.childId || children[0]?._id || "");

    if (children.length > 0) {
      const activeId = correctChildId || children[0]?._id;
      setSelectedChildId(activeId);
      const childData = interestData.find((c) => c.childId === activeId);
      setFormData(childData ? { ...defaultFormData, ...childData } : defaultFormData);

      if (activeId) {
        dispatch(currentChild(activeId));
      }
    }
  }, [children, interestData, pathname.childId]);

  const handleChildChange = (e) => {
    const selectedId = e.target.value;
    setSelectedChildId(selectedId);
    const selectedChild = interestData.find(
      (child) => child.childId === selectedId
    );
    dispatch(currentChild(selectedId));
    setFormData(selectedChild ? { ...defaultFormData, ...selectedChild } : defaultFormData);
  };

  if (!childrenLoaded) {
    return (
      <div className="w-full h-full p-8 flex items-center justify-center">
        <p className="text-richblue-600 font-medium">Loading child interest form...</p>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div className="p-8 max-w-3xl mx-auto mt-6 flex flex-col items-center justify-center bg-lightblue-100 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-richblue-800 mb-2">No Registered Children Found</h2>
        <p className="text-md text-richblue-600 mb-6 text-center max-w-md">
          Please add your child in My Profile first before setting up personalized interest profiles.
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
    <div className="p-5 rounded-lg shadow-lg w-full max-w-3xl mx-auto mt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-richblue-800 text-3xl font-bold">
          Interest Form for {currentChildData?.firstName || "Child"}
        </h2>
        <select
          className="p-2 rounded-md bg-blu text-white font-medium"
          value={selectedChildId}
          onChange={handleChildChange}
        >
          {children.map((child) => (
            <option key={child._id} value={child._id}>
              {child.firstName} {child.lastName}
            </option>
          ))}
        </select>
      </div>

      <form className="space-y-5">
        {[
          { label: "Personality Traits *", name: "personalityTraits" },
          { label: "Hobbies *", name: "hobbies" },
          { label: "Likes *", name: "likes" },
          { label: "Dislikes *", name: "dislikes" },
          { label: "Strengths *", name: "strengths" },
          { label: "Weaknesses *", name: "weaknesses" },
          { label: "Free Time Activities *", name: "freeTimeActivities" },
          { label: "Favorite Subjects *", name: "favoriteSubjects" },
          { label: "School Timings *", name: "schoolTimings" },
          { label: "Exam Dates (From - To)", name: "examDates" },
        ].map((field) => (
          <div key={field.name}>
            <label className="text-richblue-800 font-medium mb-1 block">
              {field.label}
            </label>
            <input
              type="text"
              name={field.name}
              placeholder={`Enter ${field.label.toLowerCase()}`}
              value={formData[field.name] || ""}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-llblue text-black"
              required={field.label.includes("*")}
            />
          </div>
        ))}

        <button
          type="submit"
          onClick={handleSave}
          className="w-full p-3 bg-richblue-600 text-white font-semibold rounded-md hover:bg-richblue-800 transition duration-300"
        >
          Save Answers
        </button>
      </form>
    </div>
  );
}

export default InterestForm;
