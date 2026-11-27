import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  children: [],
  childrenLoaded: false,
  loading: false,
  interestData: [],
  currentChildData: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState: initialState,
  reducers: {
    setUser(state, value) {
      state.user = value.payload;
    },
    setLoading(state, value) {
      state.loading = value.payload;
    },
    addChild(state, action) {
      state.children.push(action.payload);
      state.childrenLoaded = true;
    },
    setInterestData: (state, action) => {
      const existingIndex = state.interestData.findIndex(
        (user) => user.childId === action.payload.childId
      );

      if (existingIndex !== -1) {
        state.interestData[existingIndex] = action.payload;
      } else {
        state.interestData.push(action.payload);
      }
    },
    getChildren(state, action) {
      state.children = action.payload || [];
      state.childrenLoaded = true;
    },
    currentChild(state, action) {
      const [filteredData] = state.children.filter(
        (child) => child._id === action.payload
      );
      state.currentChildData = filteredData || null;
    },
    resetProfileState(state) {
      state.user = null;
      state.children = [];
      state.childrenLoaded = false;
      state.loading = false;
      state.interestData = [];
      state.currentChildData = null;
    },
  },
});

export const {
  setUser,
  setLoading,
  addChild,
  setInterestData,
  getChildren,
  currentChild,
  resetProfileState,
} = profileSlice.actions;

export default profileSlice.reducer;
