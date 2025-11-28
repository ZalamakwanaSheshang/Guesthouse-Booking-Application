// Define the two possible user roles for type safety
export type UserRole = 'Admin' | 'User' | 'Guest';

// Interface for data coming from the login form
export interface IUserCredentials {
  username: string;
  password: string;
}

// Interface for the authenticated user (what we save)
export interface IAuthUser {
  username: string;
  password: string;
  role: UserRole;
  token: string; //static token for now
}
