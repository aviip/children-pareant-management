import { toast } from "react-hot-toast";
import {
  addChild,
  getChildren,
  setInterestData,
} from "../../slices/profileSlice";
import { apiConnector } from "../apiConnector";
import { parentEndpoints } from "../api";

const {
  ADD_CHILD_UNDER_ME,
  FETCH_CHILDREN_INTEREST_DATA,
  INSERT_CHILDREN_INTEREST,
  GET_ALL_CHILDREN_DATA,
} = parentEndpoints;

export function fetchChildrenInterestData(fromData, childrenId) {
  return async (dispatch) => {
    const toastId = toast.loading("Saving interest...");
    try {
      const payload = {
        ...fromData,
        childrenId,
        platform: "web",
      };
      const response = await apiConnector(
        "POST",
        INSERT_CHILDREN_INTEREST,
        payload
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(response?.data?.message || "Interest saved successfully");
    } catch (error) {
      console.error("FORM INTEREST INSERT ERROR:", error);
      toast.error("Failed to save interest data");
    } finally {
      toast.dismiss(toastId);
    }
  };
}

export function addChildUnderMe(childData, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Adding child...");
    try {
      const response = await apiConnector(
        "POST",
        ADD_CHILD_UNDER_ME,
        childData
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(addChild(response.data.data));
      toast.success("Child added successfully!");

      navigate("/dashboard/interest-form");
    } catch (error) {
      console.error("ADD_CHILD_UNDER_ME API ERROR:", error);
      toast.error(error.message || "Failed to add child. Please try again.");
    } finally {
      toast.dismiss(toastId);
    }
  };
}

export function getAllChildren() {
  return async (dispatch) => {
    try {
      const response = await apiConnector("GET", GET_ALL_CHILDREN_DATA);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      const children = response?.data?.data || [];
      dispatch(getChildren(children));

      // Fetch interests for each child in background without toast noise
      for (let i = 0; i < children.length; i++) {
        dispatch(getInterestDataForChild(children[i]._id));
      }
    } catch (error) {
      console.error("GET_ALL_CHILDREN ERROR:", error);
      dispatch(getChildren([]));
    }
  };
}

export function getInterestDataForChild(childrenId) {
  return async (dispatch) => {
    try {
      const response = await apiConnector(
        "GET",
        `${FETCH_CHILDREN_INTEREST_DATA}?childrenId=${childrenId}`
      );

      if (response?.data?.success && response?.data?.data) {
        const newInterestData = { childId: childrenId, ...response.data.data };
        dispatch(setInterestData(newInterestData));
      }
    } catch (error) {
      console.error("GET_INTEREST_DATA ERROR:", error);
    }
  };
}
