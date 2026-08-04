// lib/user-context.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

// Mock user - using your name
const MOCK_USER: User = {
  id: 'user-001',
  name: 'Taoufik Loudiyi',
  email: 'taoufik@loudiyi.com',
  role: 'admin',
};

export function getCurrentUser(): User {
  return MOCK_USER;
}