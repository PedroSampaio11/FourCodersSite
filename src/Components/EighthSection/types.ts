import { FeedbackCardType } from "../../constants/feedbacks"

export type CardProps = {
  feedback: FeedbackCardType;
  key: number;
  className?: string;
  dataAos?: string;
  dataAosDuration?: string;
  fix: boolean;
}