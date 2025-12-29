
export type NavigationItem = 'dashboard' | 'schedule' | 'resources' | 'clients' | 'integrations' | 'contracts' | 'settings' | 'ai-assistant';

export interface Client {
  id: string;
  name: string;
  avatar: string;
  jobTitle: string;
  status: 'Active' | 'Offline';
  email: string;
  phone: string;
  tags: string[];
  address: string;
}

export interface Document {
  id: string;
  name: string;
  owner: {
    name: string;
    avatar: string;
  };
  date: string;
  size: string;
}

export interface Contract {
  id: string;
  name: string;
  recipient: string;
  avatar: string;
  dueDate: string;
}
