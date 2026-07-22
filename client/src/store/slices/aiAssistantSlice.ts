import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ExtractedComplaintData, ChatMessage } from '../../types/ai';
import { apiClient } from '../../lib/api-client';

interface AIAssistantState {
  isAnalyzing: boolean;
  extractionProgress: number;
  extractedData: ExtractedComplaintData | null;
  chatMessages: ChatMessage[];
  parsedText: string;
}

const initialState: AIAssistantState = {
  isAnalyzing: false,
  extractionProgress: 0,
  extractedData: null,
  chatMessages: [
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: 'Upload a complaint document or paste text above. I will automatically extract the details and populate the form for you.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  parsedText: '',
};

export const parseDocumentAndExtract = createAsyncThunk(
  'aiAssistant/parseDocumentAndExtract',
  async (file: File, { dispatch }) => {
    dispatch(setExtractionProgress(10));
    const formData = new FormData();
    formData.append('file', file);

    const parseRes = await apiClient.post('/ai/parse-document', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    dispatch(setExtractionProgress(40));
    const text = parseRes.data.extracted_text || '';

    dispatch(setExtractionProgress(70));
    const extractRes = await apiClient.post('/ai/run-intake-agent', { raw_text: text });

    dispatch(setExtractionProgress(100));
    return {
      text,
      extractedData: extractRes.data as ExtractedComplaintData
    };
  }
);

export const extractFromRawText = createAsyncThunk(
  'aiAssistant/extractFromRawText',
  async (rawText: string, { dispatch }) => {
    dispatch(setExtractionProgress(20));
    dispatch(setExtractionProgress(60));

    const res = await apiClient.post('/ai/run-intake-agent', { raw_text: rawText });
    dispatch(setExtractionProgress(100));
    return {
      text: rawText,
      extractedData: res.data as ExtractedComplaintData
    };
  }
);

export const sendChatMessage = createAsyncThunk(
  'aiAssistant/sendChatMessage',
  async ({ message, context }: { message: string; context?: any }) => {
    const res = await apiClient.post('/ai/chat', { message, complaint_context: context });
    return res.data.reply as string;
  }
);

const aiAssistantSlice = createSlice({
  name: 'aiAssistant',
  initialState,
  reducers: {
    setExtractionProgress: (state, action: PayloadAction<number>) => {
      state.extractionProgress = action.payload;
    },
    resetAIExtraction: (state) => {
      state.isAnalyzing = false;
      state.extractionProgress = 0;
      state.extractedData = null;
      state.parsedText = '';
    },
    addUserChatMessage: (state, action: PayloadAction<string>) => {
      state.chatMessages.push({
        id: `msg-${Date.now()}`,
        sender: 'user',
        text: action.payload,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(parseDocumentAndExtract.pending, (state) => {
        state.isAnalyzing = true;
      })
      .addCase(parseDocumentAndExtract.fulfilled, (state, action) => {
        state.isAnalyzing = false;
        state.parsedText = action.payload.text;
        state.extractedData = action.payload.extractedData;
      })
      .addCase(parseDocumentAndExtract.rejected, (state) => {
        state.isAnalyzing = false;
        state.extractionProgress = 0;
      })
      .addCase(extractFromRawText.pending, (state) => {
        state.isAnalyzing = true;
      })
      .addCase(extractFromRawText.fulfilled, (state, action) => {
        state.isAnalyzing = false;
        state.parsedText = action.payload.text;
        state.extractedData = action.payload.extractedData;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.chatMessages.push({
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          text: action.payload,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      });
  }
});

export const { setExtractionProgress, resetAIExtraction, addUserChatMessage } = aiAssistantSlice.actions;
export default aiAssistantSlice.reducer;
