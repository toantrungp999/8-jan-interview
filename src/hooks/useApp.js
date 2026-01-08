import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
import { fetchApp } from "../stores/slices/appSlice";

// Typed hooks for better TypeScript-like experience
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

// Custom hooks for app operations
export const useApp = () => {
  const app = useAppSelector((state) => state.app.items);
  const loading = useAppSelector((state) => state.app.loading);
  const error = useAppSelector((state) => state.app.error);
  const dispatch = useAppDispatch();

  const onFetchApp = useCallback(async () => {
    dispatch(fetchApp());
  }, [dispatch]);

  return { app, loading, error, onFetchApp };
};
