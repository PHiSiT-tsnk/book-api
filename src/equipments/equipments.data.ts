export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const EQUIPMENTS_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
export const EQUIPMENTS_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 800, year: 2566 },
  { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 1200, year: 2567 },
  { id: 3, name: 'Ultrasonic Sensor HC-SR04', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 500, year: 2565 },
  { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'repair', pricePerDay: 900, year: 2566 },
  { id: 6, name: 'Dell Latitude 5440', type: 'laptop', status: 'available', pricePerDay: 650, year: 2566 },
  { id: 7, name: 'DHT22 Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 40, year: 2563 },
  { id: 8, name: 'BenQ TH585 Gaming Projector', type: 'projector', status: 'borrowed', pricePerDay: 600, year: 2565 },
  { id: 9, name: 'ASUS ROG Zephyrus G14', type: 'laptop', status: 'available', pricePerDay: 1100, year: 2568 },
  { id: 10, name: 'LiDAR Rangefinder Sensor', type: 'sensor', status: 'repair', pricePerDay: 350, year: 2567 },
];