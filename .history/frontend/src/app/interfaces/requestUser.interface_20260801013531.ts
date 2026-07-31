import { Role } from "better-auth/client";

export interface IRequestUser{
    userId: string;
    role: Role;
    email; string;
}