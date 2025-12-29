
import { Client, Document, Contract } from './types';

export const MOCK_CLIENTS: Client[] = [
  { id: '1', name: 'Sarah', avatar: 'https://picsum.photos/seed/sarah/32/32', jobTitle: 'Marketing Director', status: 'Active', email: 'sarah@brightwave.co', phone: '(415) 283-9921', tags: ['Marketing', 'SaaS'], address: 'Pine St, SF' },
  { id: '2', name: 'James', avatar: 'https://picsum.photos/seed/james/32/32', jobTitle: 'Sales Manager', status: 'Offline', email: 'james@gmail.com', phone: '(646) 555-7310', tags: ['Sales', 'Enterprise'], address: 'West 42nd St, NY' },
  { id: '3', name: 'Priya', avatar: 'https://picsum.photos/seed/priya/32/32', jobTitle: 'Product Manager', status: 'Active', email: 'priya@auroratech.io', phone: '(312) 449-2278', tags: ['Product', 'B2B'], address: 'Madison St, CHI' },
  { id: '4', name: 'Lucas', avatar: 'https://picsum.photos/seed/lucas/32/32', jobTitle: 'Account Executive', status: 'Offline', email: 'lucas@yahoo.com', phone: '(512) 930-4456', tags: ['Sales', 'Startup'], address: 'Austin, TX' },
  { id: '5', name: 'Emily', avatar: 'https://picsum.photos/seed/emily/32/32', jobTitle: 'Customer Success Lead', status: 'Active', email: 'emily@zencloud.com', phone: '(206) 902-1884', tags: ['Customer Success'], address: 'Seattle, WA' },
  { id: '6', name: 'Michael', avatar: 'https://picsum.photos/seed/michael/32/32', jobTitle: 'HR Coordinator', status: 'Active', email: 'michael@outlook.com', phone: '(617) 348-9922', tags: ['Technology', 'SaaS'], address: 'Massachusetts' },
];

export const MOCK_DOCUMENTS: Document[] = [
  { id: '1', name: 'Cold Call Scripts', owner: { name: 'Jeremy', avatar: 'https://picsum.photos/seed/jeremy/24/24' }, date: 'Today', size: '90mb' },
  { id: '2', name: 'Email Template', owner: { name: 'Samantha', avatar: 'https://picsum.photos/seed/samantha/24/24' }, date: 'Yesterday', size: '150kb' },
  { id: '3', name: 'Meeting Agenda', owner: { name: 'Alex', avatar: 'https://picsum.photos/seed/alex/24/24' }, date: '2 Days Ago', size: '2mb' },
  { id: '4', name: 'Project Proposal', owner: { name: 'Maya', avatar: 'https://picsum.photos/seed/maya/24/24' }, date: '4 Days Ago', size: '1.2mb' },
];

export const MOCK_CONTRACTS: Contract[] = [
  { id: '1', name: 'Growth Plan', recipient: 'James Walker', avatar: 'https://picsum.photos/seed/jwalker/24/24', dueDate: '2025-08-12' },
  { id: '2', name: 'Marketing Strategy', recipient: 'Sarah Chen', avatar: 'https://picsum.photos/seed/schen/24/24', dueDate: '2025-09-15' },
  { id: '3', name: 'Product Launch', recipient: 'Michael Johnson', avatar: 'https://picsum.photos/seed/mjohnson/24/24', dueDate: '2025-10-20' },
  { id: '4', name: 'User Research', recipient: 'Emily Davis', avatar: 'https://picsum.photos/seed/edavis/24/24', dueDate: '2025-11-05' },
  { id: '5', name: 'Budget Review', recipient: 'David Lee', avatar: 'https://picsum.photos/seed/dlee/24/24', dueDate: '2025-12-01' },
];

export const LEADS_DATA = [
  { name: 'Jan', new: 450, replied: 200 },
  { name: 'Feb', new: 680, replied: 480 },
  { name: 'Mar', new: 748, replied: 512 },
  { name: 'Apr', new: 500, replied: 420 },
  { name: 'May', new: 720, replied: 250 },
  { name: 'Jun', new: 460, replied: 460 },
];

export const CONTRACTS_TIMELINE_DATA = [
  { name: 'Jan', signed: 150, pending: 100 },
  { name: 'Feb', signed: 220, pending: 180 },
  { name: 'Mar', signed: 190, pending: 210 },
  { name: 'Apr', signed: 350, pending: 280 },
  { name: 'May', signed: 200, pending: 240 },
  { name: 'Jun', signed: 250, pending: 190 },
];
