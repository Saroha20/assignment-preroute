export interface Question {
  type: 'mcq';

  question: string;

  option1: string;
  option2: string;
  option3: string;
  option4: string;

  correct_option:
    | 'option1'
    | 'option2'
    | 'option3'
    | 'option4';

  subject: string;

  test_id: string;

  explanation?: string;

  difficulty?: string;

  topic?: string;

  sub_topic?: string;

  media_url?: string;
}

export interface BulkCreateQuestionsPayload {
  questions: Question[];
}