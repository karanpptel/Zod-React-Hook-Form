// Define the form data type
export interface Address {
  city: string;
  state: string;
}

export interface Hobby {
  name: string;
  years: number;
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: "male" | "female" | "other" | "";
  address: Address;
  hobbies: Hobby[];
  startDate: Date;
  subscribe: boolean;
  referral: string;
}