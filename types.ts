
export interface UserProfile {
  id: string;
  name: string;
  uniqueId: string;
  batteryLevel: number;
  dangerZoneActive: boolean;
  emotion: string;
  latitude: number;
  longitude: number;
  timestamp: number;
  role: 'parent' | 'admin' | 'child';
  phone?: string;
  email?: string;
}

export interface Alert {
  id: string;
  childId?: string;
  childName?: string;
  userName?: string; // From JSON
  phone?: string;    // From JSON
  emotion: string;
  threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  confidence: number;
  locationName: string;
  latitude: number;
  longitude: number;
  audioUrl?: string;
  status: 'ACTIVE' | 'RESOLVED';
  timestamp: number;
}

export interface HistoryItem {
  id: string;
  emotion: string;
  status: string;
  audioUrl?: string; // Optional in JSON
  latitude: number;
  longitude: number;
  timestamp: number;
}

export enum Emotion {
  HAPPY = 'Happy',
  NEUTRAL = 'Neutral',
  SAD = 'Sad',
  FEAR = 'Fear',
  PANIC = 'Panic',
  VOICE_SOS = 'Voice SOS',
  DISTRESS_FALLBACK = 'Distress (Auto-Fallback)'
}
