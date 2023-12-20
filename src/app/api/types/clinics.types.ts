export interface IclinicsList {
  _id: string;
  name: string;
  profilePictureUrl: string;
  license: string;
  trnDocuments: string[];
  location: Location;
  website?: string;
  isApproved: boolean;
  clinicAdminApproveStatus?: 'approved' | 'rejected' | 'pending';
}

export interface Location {
  type: string;
  coordinates: number[];
}
