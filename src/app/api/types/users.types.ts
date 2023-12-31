export interface IUeserClinicOwner {
  _id: string;
  name: string;
  email: string;
  isApproved: boolean;
  userType: string;
  username: string;
  role: string;
  suspendedAt: any;
  clinicsCount: number;
}

export interface IUeserDoctor {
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
}

export interface IAssignedClinic {
  _id: string;
  name: string;
}
