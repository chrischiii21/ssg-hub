/**
 * SSG Hub — Supabase API Service Layer
 * All database operations go through this file.
 * Import these functions anywhere in the project.
 */

import { supabase } from './supabase';
import type { CouncilMember, Resolution, FiscalConfig, AuditEvent, ExtraIncome, HelpdeskTicket } from './supabase';

// ============================================================
// COUNCIL MEMBERS
// ============================================================

export async function getCouncilMembers(): Promise<CouncilMember[]> {
  const { data, error } = await supabase
    .from('council_members')
    .select('*')
    .order('category')
    .order('name');
  if (error) { console.error('getCouncilMembers:', error); return []; }
  return data ?? [];
}

export async function updateCouncilMember(id: string, updates: Partial<CouncilMember>): Promise<boolean> {
  const { error } = await supabase
    .from('council_members')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) { console.error('updateCouncilMember:', error); return false; }
  return true;
}

export async function createCouncilMember(member: CouncilMember): Promise<CouncilMember | null> {
  const { data, error } = await supabase
    .from('council_members')
    .insert(member)
    .select()
    .single();
  if (error) { console.error('createCouncilMember:', error); return null; }
  return data;
}

export async function deleteCouncilMember(id: string): Promise<boolean> {
  const { error } = await supabase.from('council_members').delete().eq('id', id);
  if (error) { console.error('deleteCouncilMember:', error); return false; }
  return true;
}

// ============================================================
// RESOLUTIONS (LEGISLATIVE)
// ============================================================

export async function getResolutions(): Promise<Resolution[]> {
  const { data, error } = await supabase
    .from('resolutions')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) { console.error('getResolutions:', error); return []; }
  return data ?? [];
}

export async function createResolution(resolution: Resolution): Promise<Resolution | null> {
  const { data, error } = await supabase
    .from('resolutions')
    .insert(resolution)
    .select()
    .single();
  if (error) { console.error('createResolution:', error); return null; }
  return data;
}

export async function updateResolution(id: string, updates: Partial<Resolution>): Promise<boolean> {
  const { error } = await supabase
    .from('resolutions')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) { console.error('updateResolution:', error); return false; }
  return true;
}

export async function deleteResolution(id: string): Promise<boolean> {
  const { error } = await supabase.from('resolutions').delete().eq('id', id);
  if (error) { console.error('deleteResolution:', error); return false; }
  return true;
}

// ============================================================
// FISCAL CONFIG (AUDIT)
// ============================================================

export async function getFiscalConfig(): Promise<FiscalConfig | null> {
  const { data, error } = await supabase
    .from('fiscal_config')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  if (error) { return null; }
  return data;
}

export async function setFiscalBudget(fiscal_year: string, total_budget: number): Promise<boolean> {
  // Upsert the current fiscal year config
  const { error } = await supabase
    .from('fiscal_config')
    .upsert({ fiscal_year, total_budget }, { onConflict: 'fiscal_year' });
  if (error) { console.error('setFiscalBudget:', error); return false; }
  return true;
}

// ============================================================
// AUDIT EVENTS
// ============================================================

export async function getAuditEvents(): Promise<AuditEvent[]> {
  const { data, error } = await supabase
    .from('audit_events')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) { console.error('getAuditEvents:', error); return []; }
  return data ?? [];
}

export async function createAuditEvent(event: AuditEvent): Promise<AuditEvent | null> {
  const { data, error } = await supabase
    .from('audit_events')
    .insert(event)
    .select()
    .single();
  if (error) { console.error('createAuditEvent:', error); return null; }
  return data;
}

export async function updateAuditEvent(id: string, updates: Partial<AuditEvent>): Promise<boolean> {
  const { error } = await supabase.from('audit_events').update(updates).eq('id', id);
  if (error) { console.error('updateAuditEvent:', error); return false; }
  return true;
}

// ============================================================
// EXTRA INCOME (MERCH / LINKAGES)
// ============================================================

export async function getExtraIncome(): Promise<ExtraIncome[]> {
  const { data, error } = await supabase
    .from('extra_income')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) { console.error('getExtraIncome:', error); return []; }
  return data ?? [];
}

export async function addExtraIncome(entry: ExtraIncome): Promise<ExtraIncome | null> {
  const { data, error } = await supabase
    .from('extra_income')
    .insert(entry)
    .select()
    .single();
  if (error) { console.error('addExtraIncome:', error); return null; }
  return data;
}

// ============================================================
// HELPDESK TICKETS
// ============================================================

export async function getTickets(): Promise<HelpdeskTicket[]> {
  const { data, error } = await supabase
    .from('helpdesk_tickets')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) { console.error('getTickets:', error); return []; }
  return data ?? [];
}

export async function submitTicket(ticket: HelpdeskTicket): Promise<HelpdeskTicket | null> {
  const { data, error } = await supabase
    .from('helpdesk_tickets')
    .insert(ticket)
    .select()
    .single();
  if (error) { console.error('submitTicket:', error); return null; }
  return data;
}

export async function updateTicket(id: string, updates: Partial<HelpdeskTicket>): Promise<boolean> {
  const { error } = await supabase
    .from('helpdesk_tickets')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) { console.error('updateTicket:', error); return false; }
  return true;
}
