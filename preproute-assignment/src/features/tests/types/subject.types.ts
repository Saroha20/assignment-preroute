export interface Subject {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface GetSubjectsResponse {
  status: string;
  message: string;
  data: Subject[];
}