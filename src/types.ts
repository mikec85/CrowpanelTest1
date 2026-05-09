export interface Device {
  id: string;
  name: string;
  type: 'light' | 'thermostat' | 'lock' | 'camera' | 'sensor';
  status: string;
  value?: number | boolean;
  room: string;
}

export type AlarmStatus = 'DISARMED' | 'ARMED_HOME' | 'ARMED_AWAY' | 'PENDING' | 'TRIGGERED';

export interface SmartSuggestion {
  id: string;
  text: string;
  type: 'energy' | 'security' | 'comfort';
  action?: string;
}
