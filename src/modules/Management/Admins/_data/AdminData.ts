// Define a type for actions
export type PermissionAction = 'create' | 'read' | 'update' | 'delete' | 'selectRow';

// Define a type for a category with its available actions
export type PermissionCategory = {
  name: string;
  actions: PermissionAction[];
};

export const formFields = [
  {
    key: 'firstName',
    name: 'firstName',
    label: 'First name',
    placeholder: 'Enter first name',
    type: 'text',
  },
  {
    key: 'lastName',
    name: 'lastName',
    label: 'Last name',
    placeholder: 'Enter last name',
    type: 'text',
  },
  {
    key: 'email',
    name: 'email',
    label: 'Email',
    placeholder: 'Enter email',
    type: 'text',
  },
  {
    key: 'password',
    name: 'password',
    label: 'Password',
    placeholder: 'Enter password',
    type: 'password',
  },
];

export const permissions: PermissionCategory[] = [
  {
    name: 'admins',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'adminRoles',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'users',
    actions: ['read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'clinics',
    actions: ['read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'products',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'categories',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'orders',
    actions: ['read', 'update', 'selectRow'],
  },
  {
    name: 'events',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'guests',
    actions: ['read', 'selectRow'],
  },
  {
    name: 'paymentMethods',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'marketingService',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'marketingServiceCategories',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'cities',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'countries',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'plans',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
  {
    name: 'appVersions',
    actions: ['create', 'read', 'update', 'delete', 'selectRow'],
  },
];
