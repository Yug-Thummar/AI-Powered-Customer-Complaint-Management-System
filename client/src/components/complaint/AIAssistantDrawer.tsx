import React, { useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { 
  parseDocumentAndExtract, 
  extractFromRawText, 
  sendChatMessage, 
  addUserChatMessage
} from '../../store/slices/aiAssistantSlice';
import { Progress } from '../ui/Progress';
import { Button } from '../ui/Button';
import { 
  Sparkles, 
  UploadCloud, 
  FileText, 
  Bot, 
  Send, 
  CheckCircle2, 
  Info,
  AlertTriangle
} from 'lucide-react';

export const AIAssistantDrawer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAnalyzing, extractionProgress, extractedData, chatMessages } = useAppSelector((state) => state.aiAssistant);

  const [activeInputTab, setActiveInputTab] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [chatInput, setChatInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      dispatch(parseDocumentAndExtract(file));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      dispatch(parseDocumentAndExtract(file));
    }
  };

  const handlePasteSubmit = () => {
    if (pastedText.trim()) {
      dispatch(extractFromRawText(pastedText));
    }
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    dispatch(addUserChatMessage(msg));
    setChatInput('');
    dispatch(sendChatMessage({ message: msg, context: extractedData }));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-5 flex flex-col h-full">
      
      {/* Drawer Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
          <h3 className="font-bold text-slate-900 text-base">AI Complaint Intake Assistant</h3>
        </div>
        <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase">
          BETA
        </span>
      </div>

      {/* Upload or Paste Toggle Tabs */}
      <div className="space-y-3">
        <div className="flex rounded-md bg-slate-100 p-1 text-xs font-semibold">
          <button
            onClick={() => setActiveInputTab('upload')}
            className={`flex-1 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 ${
              activeInputTab === 'upload' ? 'bg-white shadow-xs text-blue-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            Upload File
          </button>
          <button
            onClick={() => setActiveInputTab('paste')}
            className={`flex-1 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 ${
              activeInputTab === 'paste' ? 'bg-white shadow-xs text-blue-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Paste Text / Email
          </button>
        </div>

        {/* Tab 1: Drag & Drop Zone */}
        {activeInputTab === 'upload' ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-blue-200 hover:border-blue-400 bg-blue-50/40 hover:bg-blue-50 transition-all rounded-xl p-6 text-center cursor-pointer space-y-2 group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".pdf,.docx,.txt,.eml"
              className="hidden"
            />
            <div className="w-10 h-10 rounded-full bg-blue-100 group-hover:bg-blue-200 text-blue-600 flex items-center justify-center mx-auto transition-all">
              <UploadCloud className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              Drag & drop complaint document here
            </p>
            <p className="text-xs text-blue-600 font-medium">or click to browse</p>
          </div>
        ) : (
          /* Tab 2: Paste Raw Text Zone */
          <div className="space-y-2">
            <textarea
              rows={4}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste email notification, customer letter, or analytical lab log here..."
              className="w-full text-xs p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <Button
              onClick={handlePasteSubmit}
              disabled={!pastedText.trim() || isAnalyzing}
              className="w-full text-xs"
            >
              Analyze & Extract Fields
            </Button>
          </div>
        )}

        {/* Supported Formats Banner */}
        <div className="flex items-start gap-2 bg-emerald-50/80 border border-emerald-200 rounded-lg p-2.5 text-[11px] text-emerald-800">
          <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Supported formats: PDF, DOCX, TXT, EML</p>
            <p className="text-[10px] text-emerald-700">Max file size: 10MB</p>
          </div>
        </div>
      </div>

      {/* Extraction Progress Bar */}
      {isAnalyzing && (
        <div className="space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>EXTRACTION PROGRESS</span>
            <span className="text-blue-600">{extractionProgress}%</span>
          </div>
          <Progress value={extractionProgress} />
          <p className="text-[11px] text-slate-500 animate-pulse">
            Analyzing document content and extracting key details... Please wait, this may take a few moments.
          </p>
        </div>
      )}

      {/* Extracted Insights Summary (When complete) */}
      {extractedData && !isAnalyzing && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between font-bold text-slate-800">
            <span className="flex items-center gap-1.5 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" /> AI Auto-Extraction Complete
            </span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
              {Math.round((extractedData.confidence_score || 0.95) * 100)}% Confidence
            </span>
          </div>
          <p className="text-slate-600 text-[11px]">
            <span className="font-semibold text-slate-800">Defect Classification:</span> {extractedData.defect_classification || 'Pending Triage'}
          </p>
          {extractedData.is_health_hazard && (
            <div className="flex items-center gap-1.5 text-red-700 bg-red-50 p-2 rounded border border-red-200 text-[11px] font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Flagged as Health Hazard Risk (21 CFR Priority Escalation)</span>
            </div>
          )}
        </div>
      )}

      {/* AI ASSISTANT Card & Interactive Chat */}
      <div className="space-y-3 flex-1 flex flex-col justify-end">
        <h4 className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">AI ASSISTANT</h4>
        
        {/* Chat History Box */}
        <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 max-h-48 overflow-y-auto space-y-3 text-xs">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}
              <div
                className={`p-2.5 rounded-lg max-w-[85%] text-xs ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-medium'
                    : 'bg-white text-slate-800 border border-slate-200 shadow-2xs'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input Field */}
        <div className="relative">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
            placeholder="Ask me anything about this complaint..."
            className="w-full pl-3 pr-10 py-2.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
          />
          <button
            onClick={handleSendChat}
            disabled={!chatInput.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-md flex items-center justify-center transition-all"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-[10px] text-slate-400 text-center">
          AI responses may contain errors. Please verify information.
        </p>
      </div>

    </div>
  );
};
