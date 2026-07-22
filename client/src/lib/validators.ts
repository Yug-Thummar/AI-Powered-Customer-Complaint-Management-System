import { z } from 'zod';

export const complaintFormSchema = z.object({
  complaint_source: z.string().min(1, "Complaint Source is required"),
  customer_name: z.string().min(1, "Customer Name is required"),
  product_name: z.string().min(1, "Product Name is required"),
  product_strength_grade: z.string().min(1, "Product Strength/Grade is required"),
  batch_number: z.string().min(1, "Batch/Lot Number is required"),
  mfg_date: z.string().optional(),
  exp_date: z.string().optional(),
  quantity_affected: z.string().optional(),
  complaint_type: z.string().min(1, "Complaint Type is required"),
  complaint_date: z.string().optional(),
  detailed_description: z.string().min(10, "Detailed description must be at least 10 characters"),
  initial_severity: z.string().default("Pending Triage"),
  priority: z.string().default("Medium"),
});

export type ComplaintFormSchemaType = z.infer<typeof complaintFormSchema>;
