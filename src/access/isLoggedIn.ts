import { Access } from "payload";
import { User } from "../payload-types";

export const isLoggedIn: Access<{ req: { user?: User | null } }> = ({ req: { user } }: { req: { user?: User | null } }) => {
  // Return true if user is logged in, false if not
  return Boolean(user);
}