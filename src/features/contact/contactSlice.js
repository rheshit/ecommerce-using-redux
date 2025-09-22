// src/features/contact/contactSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    name: '',
    email: '',
    message: '',
  },
  submitted: false,
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    submitForm: (state) => {
      state.submitted = true;
    },
    resetForm: (state) => {
      state.formData = { name: '', email: '', message: '' };
      state.submitted = false;
    },
  },
});

export const { updateField, submitForm, resetForm } = contactSlice.actions;
export default contactSlice.reducer;
