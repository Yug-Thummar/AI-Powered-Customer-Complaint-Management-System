import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '../../lib/api-client';

export interface CAPAItem {
  id: string;
  capa_number: string;
  complaint_id: string;
  root_cause_category?: string;
  root_cause_analysis?: string;
  corrective_action?: string;
  preventive_action?: string;
  target_completion_date?: string;
  status: string;
  created_at: string;
}

interface CAPAState {
  capas: CAPAItem[];
  loading: boolean;
}

const initialState: CAPAState = {
  capas: [],
  loading: false,
};

export const fetchCAPAsByComplaint = createAsyncThunk('capas/fetchByComplaint', async (complaintId: string) => {
  const res = await apiClient.get(`/capas/complaint/${complaintId}`);
  return res.data as CAPAItem[];
});

export const createCAPARecord = createAsyncThunk('capas/createCAPA', async (payload: Partial<CAPAItem>) => {
  const res = await apiClient.post('/capas/', payload);
  return res.data as CAPAItem;
});

const capaSlice = createSlice({
  name: 'capa',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCAPAsByComplaint.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCAPAsByComplaint.fulfilled, (state, action) => {
        state.loading = false;
        state.capas = action.payload;
      })
      .addCase(createCAPARecord.fulfilled, (state, action) => {
        state.capas.push(action.payload);
      });
  }
});

export default capaSlice.reducer;
