import type { User } from "./auth";

export interface Gig {
    _id: string;          
    title: string;
    description: string;
    budget: number;
    ownerId:User;
  }