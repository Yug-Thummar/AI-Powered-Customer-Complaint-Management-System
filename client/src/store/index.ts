import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import complaintsReducer from './slices/complaintsSlice';
import aiAssistantReducer from './slices/aiAssistantSlice';
import capaReducer from './slices/capaSlice';

export const store = configureStore({
  reducer: {
    complaints: complaintsReducer,
    aiAssistant: aiAssistantReducer,
    capa: capaReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
