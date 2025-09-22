export interface Notification {
  id: string;
  username: string;
  message: string;
  type: 'accepted' | 'rejected';
  isRead: boolean;
  date: string;
}