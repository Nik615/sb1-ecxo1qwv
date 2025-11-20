import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Property {
  id: string;
  name: string;
  slug: string;
  type: 'stanza' | 'casa_vacanza' | 'affitto_lungo_termine';
  description: string;
  max_guests: number;
  zone: string;
  surface_area: number | null;
  bedrooms: number;
  beds_detail: string;
  bathrooms: number;
  floor: number | null;
  elevator: boolean;
  amenities: string[];
  included_services: string[];
  image_urls: string[];
  minimum_stay: string;
}

export interface ContactRequest {
  full_name: string;
  email: string;
  phone: string;
  num_guests?: number;
  check_in_date?: string;
  check_out_date?: string;
  stay_type?: string;
  message: string;
  request_type?: string;
  property_id?: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  icon_name: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  order_index: number;
}

export const getProperties = async () => {
  const { data, error } = await supabase.from('properties').select('*');
  if (error) throw error;
  return data as Property[];
};

export const getPropertyBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data as Property | null;
};

export const getPropertiesByType = async (type: string) => {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('type', type);
  if (error) throw error;
  return data as Property[];
};

export const submitContactRequest = async (request: ContactRequest) => {
  const { error } = await supabase.from('contact_requests').insert([request]);
  if (error) throw error;
};

export const getServices = async () => {
  const { data, error } = await supabase.from('services').select('*');
  if (error) throw error;
  return data as Service[];
};

export const getServicesByCategory = async (category: string) => {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('category', category);
  if (error) throw error;
  return data as Service[];
};

export const getFAQs = async () => {
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .order('order_index', { ascending: true });
  if (error) throw error;
  return data as FAQ[];
};
