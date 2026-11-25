"use client";
import { configureStore } from "@reduxjs/toolkit";
import modalReducer from "./frontendSlice/modalSlice"

export const store = configureStore({
  reducer: {
    modal: modalReducer,
  },
});