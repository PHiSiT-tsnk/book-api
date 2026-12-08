export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const MENU_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูกรอบไข่ดาว', shop: 'ครัวป้าแดง', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'เจ๊นกเส้นเล็ก', category: 'noodle', price: 45, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็นหวานน้อย', shop: 'บ้านชาชงสด', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 4, name: 'ข้าวซอยไก่', shop: 'ครัวล้านนา', category: 'noodle', price: 50, spicyLevel: 2 },
  { id: 5, name: 'ข้าวผัดอเมริกัน', shop: 'ครัวป้าแดง', category: 'rice', price: 60, spicyLevel: 0 },
  { id: 6, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 7, name: 'ต้มยำกุ้งน้ำข้นราดข้าว', shop: 'ครัวล้านนา', category: 'rice', price: 65, spicyLevel: 5 },
  { id: 8, name: 'บะหมี่หมูแดงเกี๊ยวกุ้ง', shop: 'เจ๊นกเส้นเล็ก', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 9, name: 'อเมริกาโน่เย็น', shop: 'บ้านชาชงสด', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 45, spicyLevel: 0 },
];