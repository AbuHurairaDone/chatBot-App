import { createSlice } from '@reduxjs/toolkit';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    addLocalMessage(state, action) {
      state.messages.push(action.payload);
    },
    addAiMessage(state, action) {
      state.messages.push(action.payload);
    },
    chatPending(state) {
      state.status = 'loading';
      state.error = null;
    },
    chatSuccess(state) {
      state.status = 'succeeded';
    },
    chatFailure(state, action) {
      state.status = 'failed';
      state.error = action.payload || 'Send failed';
    },
    clearMessages(state) {
      state.messages = [];
      state.status = 'idle';
      state.error = null;
    },
  },
});

export const {
  addLocalMessage,
  addAiMessage,
  chatPending,
  chatSuccess,
  chatFailure,
  clearMessages,
} = chatSlice.actions;
export default chatSlice.reducer;
