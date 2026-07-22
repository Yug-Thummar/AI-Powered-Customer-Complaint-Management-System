import React from 'react';
import { ComplaintForm } from '../components/complaint/ComplaintForm';
import { AIAssistantDrawer } from '../components/complaint/AIAssistantDrawer';
import { useAppDispatch } from '../store';
import { createComplaint } from '../store/slices/complaintsSlice';
import { resetAIExtraction } from '../store/slices/aiAssistantSlice';
import { ComplaintFormSchemaType } from '../lib/validators';
import { useNavigate } from 'react-router-dom';

export const ComplaintIntakePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleFormSubmit = async (formData: ComplaintFormSchemaType) => {
    try {
      await dispatch(createComplaint(formData)).unwrap();
      dispatch(resetAIExtraction());
      navigate('/complaints');
    } catch (err) {
      console.error('Failed to create complaint:', err);
    }
  };

  const handleFormReset = () => {
    dispatch(resetAIExtraction());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Complaint Form (7 Columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <ComplaintForm onSubmit={handleFormSubmit} onReset={handleFormReset} />
        </div>

        {/* Right Column: AI Complaint Intake Assistant (5 Columns) */}
        <div className="lg:col-span-5 h-full">
          <AIAssistantDrawer />
        </div>

      </div>
    </div>
  );
};
