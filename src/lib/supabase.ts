import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// TypeScript types matching our DB schema
export type CouncilMember = {
  id?: string;
  name: string;
  role: string;
  category: string;
  committee?: string;
  image?: string;
  college?: string;
  program?: string;
  created_at?: string;
  updated_at?: string;
};

export type Resolution = {
  id?: string;
  reso_number: string;
  title: string;
  author: string;
  status: 'Pending' | 'Under Review' | 'Approved';
  document_link?: string;
  created_at?: string;
  updated_at?: string;
};

export type FiscalConfig = {
  id?: string;
  fiscal_year: string;
  total_budget: number;
  created_at?: string;
};

export type AuditEvent = {
  id?: string;
  name: string;
  allocated_budget: number;
  actual_spent: number;
  status: 'Pending' | 'In Progress' | 'Liquidated';
  fund_source: 'Main' | 'Extra';
  created_at?: string;
};

export type ExtraIncome = {
  id?: string;
  source: string;
  amount: number;
  created_at?: string;
};

export type HelpdeskTicket = {
  id?: string;
  ticket_number: string;
  title: string;
  description?: string;
  urgency: 'General' | 'Urgent';
  state: 'New' | 'In Progress' | 'Resolved' | 'Closed';
  author: string;
  assigned_officer?: string;
  resolution_notes?: string;
  created_at?: string;
  updated_at?: string;
};
