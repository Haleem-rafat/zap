import { ILocalizedText } from '../api-types';

export interface IUeserClinicOwner {
  address: any;
  _id: string;
  name: string;
  email: string;
  isApproved: boolean;
  userType: string;
  username: string;
  role: string;
  suspendedAt: any;
  createdAt: string;
  clinicsCount: number;
}

export interface IUeserDoctor {
  address: any;
  _id: string;
  doctorType: string;
  profilePictureUrl: string;
  name: string;
  email: string;
  role: string;
  isApproved: boolean;
  suspendedAt: any;
  userType: string;
  username: string;
  clinicsCount: number;
  assignedClinic?: IAssignedClinic;
  doctorUserAdminApproveStatus: string;
  doctorUserClinicApproveStatus: string;
  dhaLicenseDocuments: string[];
  createdAt: string;
  updatedAt: string;
  phoneNumber: string;
  dynamicLink: string;
  paymentMethod: paymentMethod;
  ownedClinics?: IOwnedClinic[];
  subscriptions?: ISubscriptions[];
}

export interface IAssignedClinic {
  _id: string;
  name: string;
  clinicOwner: IclinicOwner;
}

export interface IclinicOwner {
  _id: string;
  name: string;
  userType: string;
  username: string;
}

export interface IOwnedClinic {
  _id: string;
  clinicOwner: string;
  name: string;
  profilePictureUrl: string;
  license: string;
  trnDocuments: string[];
  location: Location;
  clinicAdminApproveStatus: string;
  isApproved: boolean;
  preAssignedDoctors: any[];
  deletedAt: any;
  suspendedAt: any;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface paymentMethod {
  discount: number;
  name: ILocalizedText;
  _id: string;
}

export interface ISubscriptions {
  _id: string;
  plan: Plan;
  startDate: string;
  expiryDate: string;
  status: string;
  cancellationReason?: string;
}

export interface Plan {
  _id: string;
  amount: number;
  currency: string;
  duration: number;
  durationUnit: string;
}
