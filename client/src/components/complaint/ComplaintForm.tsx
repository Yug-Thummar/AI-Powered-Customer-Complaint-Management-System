import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { complaintFormSchema, ComplaintFormSchemaType } from '../../lib/validators';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { Calendar, Save, RotateCcw } from 'lucide-react';
import { useAppSelector } from '../../store';

interface ComplaintFormProps {
  onSubmit: (data: ComplaintFormSchemaType) => void;
  onReset: () => void;
}

export const ComplaintForm: React.FC<ComplaintFormProps> = ({ onSubmit, onReset }) => {
  const { extractedData } = useAppSelector((state) => state.aiAssistant);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ComplaintFormSchemaType>({
    resolver: zodResolver(complaintFormSchema),
    defaultValues: {
      complaint_source: '',
      customer_name: '',
      product_name: '',
      product_strength_grade: '',
      batch_number: '',
      mfg_date: '',
      exp_date: '',
      quantity_affected: '',
      complaint_type: '',
      complaint_date: new Date().toISOString().split('T')[0],
      detailed_description: '',
      initial_severity: 'Pending Triage',
      priority: 'Medium',
    },
  });

  // Auto populate form when AI extracts metadata
  useEffect(() => {
    if (extractedData) {
      if (extractedData.complaint_source) setValue('complaint_source', extractedData.complaint_source);
      if (extractedData.customer_name) setValue('customer_name', extractedData.customer_name);
      if (extractedData.product_name) setValue('product_name', extractedData.product_name);
      if (extractedData.product_strength_grade) setValue('product_strength_grade', extractedData.product_strength_grade);
      if (extractedData.batch_number) setValue('batch_number', extractedData.batch_number);
      if (extractedData.mfg_date) setValue('mfg_date', extractedData.mfg_date);
      if (extractedData.exp_date) setValue('exp_date', extractedData.exp_date);
      if (extractedData.quantity_affected) setValue('quantity_affected', extractedData.quantity_affected);
      if (extractedData.complaint_type) setValue('complaint_type', extractedData.complaint_type);
      if (extractedData.complaint_date) setValue('complaint_date', extractedData.complaint_date);
      if (extractedData.detailed_description) setValue('detailed_description', extractedData.detailed_description);
      if (extractedData.initial_severity) setValue('initial_severity', extractedData.initial_severity);
      if (extractedData.priority) setValue('priority', extractedData.priority);
    }
  }, [extractedData, setValue]);

  const handleResetForm = () => {
    reset();
    onReset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      
      {/* Form Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Log Customer Complaint</h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">API & FDF Quality Assurance Module</p>
        </div>
        <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200">
          Pending Triage
        </span>
      </div>

      {/* 1. ORIGIN & CUSTOMER DETAILS */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
          1. ORIGIN & CUSTOMER DETAILS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Complaint Source"
            placeholder="Awaiting AI extraction..."
            {...register('complaint_source')}
            error={errors.complaint_source?.message}
          />
          <Input
            label="Customer Name"
            placeholder="Awaiting AI extraction..."
            {...register('customer_name')}
            error={errors.customer_name?.message}
          />
        </div>
      </div>

      {/* 2. PRODUCT & BATCH IDENTIFICATION */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
          2. PRODUCT & BATCH IDENTIFICATION
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Product Name"
            placeholder="Awaiting AI extraction..."
            {...register('product_name')}
            error={errors.product_name?.message}
          />
          <Input
            label="Product Strength/Grade"
            placeholder="Awaiting AI extraction..."
            {...register('product_strength_grade')}
            error={errors.product_strength_grade?.message}
          />
          <Input
            label="Batch/Lot Number"
            placeholder="Awaiting AI extraction..."
            {...register('batch_number')}
            error={errors.batch_number?.message}
          />
          <Input
            type="date"
            label="Manufacturing Date"
            suffixIcon={<Calendar className="w-4 h-4" />}
            {...register('mfg_date')}
          />
          <Input
            type="date"
            label="Expiry Date"
            suffixIcon={<Calendar className="w-4 h-4" />}
            {...register('exp_date')}
          />
          <Input
            label="Quantity Affected"
            placeholder="Awaiting AI extraction..."
            suffixIcon={<span className="text-xs font-bold text-slate-400">kg / Units</span>}
            {...register('quantity_affected')}
          />
        </div>
      </div>

      {/* 3. COMPLAINT DETAILS */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
          3. COMPLAINT DETAILS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Complaint Type"
            placeholder="Awaiting AI extraction..."
            {...register('complaint_type')}
            error={errors.complaint_type?.message}
          />
          <Input
            type="date"
            label="Complaint Date"
            suffixIcon={<Calendar className="w-4 h-4" />}
            {...register('complaint_date')}
          />
        </div>
        <Textarea
          label="Detailed Complaint Description"
          rows={4}
          placeholder="Awaiting AI extraction..."
          {...register('detailed_description')}
          error={errors.detailed_description?.message}
        />
      </div>

      {/* 4. INITIAL ASSESSMENT & PRIORITY */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
          4. INITIAL ASSESSMENT & PRIORITY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Initial Severity"
            options={[
              { label: 'Pending Triage', value: 'Pending Triage' },
              { label: 'Critical', value: 'Critical' },
              { label: 'Major', value: 'Major' },
              { label: 'Minor', value: 'Minor' },
            ]}
            {...register('initial_severity')}
          />
          <Select
            label="Priority"
            options={[
              { label: 'High', value: 'High' },
              { label: 'Medium', value: 'Medium' },
              { label: 'Low', value: 'Low' },
            ]}
            {...register('priority')}
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <Button
          type="button"
          variant="outline"
          onClick={handleResetForm}
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Form
        </Button>

        <Button type="submit" variant="primary" className="gap-2 px-6">
          <Save className="w-4 h-4" />
          Save Complaint
        </Button>
      </div>

    </form>
  );
};
