"use client";
import { setIsModal, setModalData } from "../store/frontendSlice/modalSlice";
import { useDispatch, useSelector } from "react-redux";

export const useModal = () => {
  const dispatch = useDispatch();
  const { isModal, modalData } = useSelector((state) => state.modal || {});

  const openModal = (type, data = null) => {
    dispatch(setIsModal(type));
    dispatch(setModalData(data));
    document.body.classList.add("overflow-hidden");
  };

  const closeModal = () => {
    dispatch(setIsModal(null));
    dispatch(setModalData(null));
    document.body.classList.remove("overflow-hidden");
  };

  return { openModal, closeModal, isModal, modalData };
};
