export interface SchoolDto {
  id: string;
  name: string;
  region: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSchoolDto {
  name: string;
  region: string;
}
