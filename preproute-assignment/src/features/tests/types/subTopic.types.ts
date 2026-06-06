// src/features/tests/types/subTopic.types.ts

export interface SubTopic {
  id: string;
  topic_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface GetSubTopicsResponse {
  status: string;
  message: string;
  data: SubTopic[];
}