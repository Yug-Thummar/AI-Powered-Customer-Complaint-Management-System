import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Complaint, ComplaintFormData } from '../../types/complaint';
import { apiClient } from '../../lib/api-client';

interface ComplaintsState {
  items: Complaint[];
  selectedComplaint: Complaint | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ComplaintsState = {
  items: [],
  selectedComplaint: null,
  status: 'idle',
  error: null,
};

export const fetchComplaints = createAsyncThunk('complaints/fetchComplaints', async () => {
  const response = await apiClient.get('/complaints/');
  return response.data as Complaint[];
});

export const fetchComplaintById = createAsyncThunk('complaints/fetchComplaintById', async (id: string) => {
  const response = await apiClient.get(`/complaints/${id}`);
  return response.data as Complaint;
});

export const createComplaint = createAsyncThunk('complaints/createComplaint', async (formData: Partial<ComplaintFormData>) => {
  const response = await apiClient.post('/complaints/', formData);
  return response.data as Complaint;
});

export const updateComplaintStatus = createAsyncThunk(
  'complaints/updateStatus',
  async ({ id, status, reason }: { id: string; status: string; reason: string }) => {
    const response = await apiClient.patch(`/complaints/${id}/status`, { status, reason });
    return response.data as Complaint;
  }
);

const complaintsSlice = createSlice({
  name: 'complaints',
  initialState,
  reducers: {
    clearSelectedComplaint: (state) => {
      state.selectedComplaint = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComplaints.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch complaints';
      })
      .addCase(fetchComplaintById.fulfilled, (state, action) => {
        state.selectedComplaint = action.payload;
      })
      .addCase(createComplaint.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateComplaintStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.selectedComplaint?.id === action.payload.id) {
          state.selectedComplaint = action.payload;
        }
      });
  },
});

export const { clearSelectedComplaint } = complaintsSlice.actions;
export default complaintsSlice.reducer;
