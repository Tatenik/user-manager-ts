import { createSlice } from "@reduxjs/toolkit";

export type UsersReducerType = {
  userData: { id: string; name: string }[];
};

const initialState: UsersReducerType = {
  userData: [],
};

export const UsersReducer = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, { payload }) => {
      state.userData.push(payload);
    },
    deleteUserById: (state, { payload }) => {
      const newUsersArray = state.userData.filter(
        (user) => user.id !== payload
      );
      state.userData = newUsersArray;
    },
  },
});

export default UsersReducer.reducer;

// eslint-disable-next-line react-refresh/only-export-components
export const { addUser, deleteUserById } = UsersReducer.actions;
