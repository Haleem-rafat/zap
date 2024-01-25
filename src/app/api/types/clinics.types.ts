export interface IclinicsList {
  totalClinicDoctors: number;
  _id: string;
  name: string;
  profilePictureUrl: string;
  license: string;
  trnDocuments: string[];
  location: Location;
  website?: string;
  address: Address;
  isApproved: boolean;
  clinicOwner?: clinicOwner;

  clinicAdminApproveStatus?: 'approved' | 'rejected' | 'pending';
}
export interface Address {
  emirate: string;
  _id: string;
  location: Location;
  street: string;
}

export interface Location {
  type: string;
  coordinates: number[];
}

export interface clinicOwner {
  _id: string;
  name: string;
  userType: string;
  username: string;
}
