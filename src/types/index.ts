export interface TraineeSession {
  id: string;
  name: string;
  reactionSpeed: number; // 0-100
  movementAccuracy: number; // 0-100
  stressLevel: number; // 0-100 (high is stressed)
  dresScore: number; // calculation of above
  status: 'active' | 'completed' | 'urgent';
  lastDetectedPulse: number; // mock pulse
  emotion: 'calm' | 'anxious' | 'focused' | 'alert';
}

export interface MetricPoint {
  time: string;
  value: number;
}
