import { Device } from './types';

export const INITIAL_DEVICES: Device[] = [
  { id: '1', name: 'Living Room Light', type: 'light', status: 'On', value: true, room: 'Living Room' },
  { id: '2', name: 'Kitchen Light', type: 'light', status: 'Off', value: false, room: 'Kitchen' },
  { id: '3', name: 'Main Thermostat', type: 'thermostat', status: 'Auto', value: 72, room: 'Hallway' },
  { id: '4', name: 'Front Door Lock', type: 'lock', status: 'Locked', value: true, room: 'Entry' },
  { id: '5', name: 'Garage Camera', type: 'camera', status: 'Online', room: 'Garage' },
  { id: '6', name: 'Backyard Camera', type: 'camera', status: 'Online', room: 'Backyard' },
  { id: '7', name: 'Humidity Sensor', type: 'sensor', status: 'OK', value: 45, room: 'Laundry' },
];

export const CAMERA_STREAMS = [
  { id: 'cam1', name: 'Front Porch', url: 'https://images.unsplash.com/photo-1558002038-103792e07a70?auto=format&fit=crop&q=80&w=800' },
  { id: 'cam2', name: 'Living Room', url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800' },
  { id: 'cam3', name: 'Backyard', url: 'https://images.unsplash.com/photo-1598901861036-7c09d57a9f73?auto=format&fit=crop&q=80&w=800' },
];
