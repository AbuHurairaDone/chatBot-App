import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    authPending(state) {
      state.status = 'loading';
      state.error = null;
    },
    authSuccess(state, action) {
      state.status = 'succeeded';
      state.user = action.payload.user || null;
      state.token = action.payload.token || null;
    },
    authFailure(state, action) {
      state.status = 'failed';
      state.error = action.payload || 'Authentication failed';
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
  },
});

export const { authPending, authSuccess, authFailure, logout } = authSlice.actions;
export default authSlice.reducer;
