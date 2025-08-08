import { Access, FieldAccess } from 'payload'; // Adjusted import path
import { User } from '../payload-types'; // Ensure this path is correct

// Access control for admin users
export const isAdmin: Access<User> = ({ req }) => {
  const { user } = req;
  // Check if the user has an admin role
  return Boolean(user && user.roles?.includes('admin'));
};

// Field-level access control for admin users
export const isAdminFieldLevel: FieldAccess<{ id: string }, User> = ({ req: { user } }: { req: { user: User | null } }) => {
  // Check if the user has an admin role
  return Boolean(user?.roles?.includes('admin'));
};