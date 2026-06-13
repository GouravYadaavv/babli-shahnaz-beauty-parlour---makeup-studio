/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceCategory = 'makeup' | 'hair' | 'skin';

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string; // e.g. "2 hours"
  category: ServiceCategory;
  description: string;
  popular?: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number; // 1 to 5
  date: string;
  text: string;
  tag?: string; // 'Bridal', 'Facial', 'Hair spas', etc.
  isVerified?: boolean;
}

export interface Transformation {
  id: string;
  title: string;
  clientName: string;
  description: string;
  beforeUrl: string;
  afterUrl: string;
  artist: string;
}

export interface ConsultationResponse {
  id: string;
  customerName: string;
  customerPhone: string;
  preferredDate: string;
  preferredTimeSlot: string;
  category: ServiceCategory;
  selectedServices: string[];
  totalPriceEstimate: number;
  notes?: string;
  timestamp: string;
}
