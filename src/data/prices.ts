export interface RepairPrice {
  model: string
  display: number | null
  akku: number | null
  ladebuchse: number | null
  kamera: number | null
  wasserschaden: number | null
  software: number | null
}

export interface DeviceBrand {
  brand: string
  logo: string
  devices: RepairPrice[]
}

export const priceData: DeviceBrand[] = [
  {
    brand: 'Apple iPhone',
    logo: '🍎',
    devices: [
      { model: 'iPhone 15 Pro Max', display: 349, akku: 89, ladebuchse: 79, kamera: 129, wasserschaden: 89, software: 29 },
      { model: 'iPhone 15 Pro', display: 319, akku: 89, ladebuchse: 79, kamera: 119, wasserschaden: 89, software: 29 },
      { model: 'iPhone 15', display: 249, akku: 79, ladebuchse: 69, kamera: 99, wasserschaden: 79, software: 29 },
      { model: 'iPhone 14 Pro Max', display: 329, akku: 79, ladebuchse: 69, kamera: 119, wasserschaden: 89, software: 29 },
      { model: 'iPhone 14 Pro', display: 299, akku: 79, ladebuchse: 69, kamera: 109, wasserschaden: 89, software: 29 },
      { model: 'iPhone 14', display: 229, akku: 69, ladebuchse: 59, kamera: 89, wasserschaden: 79, software: 29 },
      { model: 'iPhone 13 Pro Max', display: 289, akku: 69, ladebuchse: 59, kamera: 99, wasserschaden: 79, software: 29 },
      { model: 'iPhone 13 Pro', display: 269, akku: 69, ladebuchse: 59, kamera: 89, wasserschaden: 79, software: 29 },
      { model: 'iPhone 13', display: 199, akku: 59, ladebuchse: 49, kamera: 79, wasserschaden: 69, software: 29 },
      { model: 'iPhone 12 Pro Max', display: 249, akku: 59, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'iPhone 12 Pro', display: 229, akku: 59, ladebuchse: 49, kamera: 79, wasserschaden: 69, software: 29 },
      { model: 'iPhone 12', display: 179, akku: 49, ladebuchse: 39, kamera: 69, wasserschaden: 59, software: 29 },
      { model: 'iPhone 11 Pro Max', display: 219, akku: 49, ladebuchse: 39, kamera: 79, wasserschaden: 59, software: 29 },
      { model: 'iPhone 11', display: 149, akku: 49, ladebuchse: 39, kamera: 59, wasserschaden: 59, software: 29 },
      { model: 'iPhone SE (2022)', display: 129, akku: 49, ladebuchse: 39, kamera: 49, wasserschaden: 49, software: 29 },
    ],
  },
  {
    brand: 'Samsung Galaxy',
    logo: '📱',
    devices: [
      { model: 'Galaxy S24 Ultra', display: 369, akku: 89, ladebuchse: 69, kamera: 119, wasserschaden: 89, software: 29 },
      { model: 'Galaxy S24+', display: 299, akku: 79, ladebuchse: 59, kamera: 99, wasserschaden: 79, software: 29 },
      { model: 'Galaxy S24', display: 249, akku: 69, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'Galaxy S23 Ultra', display: 339, akku: 79, ladebuchse: 59, kamera: 109, wasserschaden: 79, software: 29 },
      { model: 'Galaxy S23+', display: 279, akku: 69, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'Galaxy S23', display: 229, akku: 59, ladebuchse: 49, kamera: 79, wasserschaden: 59, software: 29 },
      { model: 'Galaxy S22 Ultra', display: 299, akku: 69, ladebuchse: 49, kamera: 99, wasserschaden: 69, software: 29 },
      { model: 'Galaxy S22', display: 199, akku: 59, ladebuchse: 39, kamera: 69, wasserschaden: 59, software: 29 },
      { model: 'Galaxy A54', display: 149, akku: 49, ladebuchse: 39, kamera: 59, wasserschaden: 49, software: 29 },
      { model: 'Galaxy A34', display: 119, akku: 39, ladebuchse: 35, kamera: 49, wasserschaden: 49, software: 29 },
      { model: 'Galaxy A14', display: 89, akku: 39, ladebuchse: 35, kamera: 39, wasserschaden: 39, software: 29 },
    ],
  },
  {
    brand: 'Google Pixel',
    logo: '🔵',
    devices: [
      { model: 'Pixel 8 Pro', display: 279, akku: 79, ladebuchse: 59, kamera: 99, wasserschaden: 79, software: 29 },
      { model: 'Pixel 8', display: 229, akku: 69, ladebuchse: 49, kamera: 79, wasserschaden: 69, software: 29 },
      { model: 'Pixel 7 Pro', display: 249, akku: 69, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'Pixel 7', display: 199, akku: 59, ladebuchse: 39, kamera: 69, wasserschaden: 59, software: 29 },
      { model: 'Pixel 6a', display: 149, akku: 49, ladebuchse: 39, kamera: 59, wasserschaden: 49, software: 29 },
    ],
  },
  {
    brand: 'Huawei',
    logo: '🔴',
    devices: [
      { model: 'P60 Pro', display: 299, akku: 79, ladebuchse: 59, kamera: 109, wasserschaden: 79, software: 29 },
      { model: 'P50 Pro', display: 249, akku: 69, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'P40 Pro', display: 219, akku: 59, ladebuchse: 39, kamera: 79, wasserschaden: 59, software: 29 },
      { model: 'P30 Pro', display: 179, akku: 49, ladebuchse: 39, kamera: 69, wasserschaden: 49, software: 29 },
      { model: 'Mate 50 Pro', display: 279, akku: 79, ladebuchse: 59, kamera: 99, wasserschaden: 79, software: 29 },
    ],
  },
  {
    brand: 'Xiaomi',
    logo: '🟠',
    devices: [
      { model: 'Xiaomi 14 Pro', display: 249, akku: 69, ladebuchse: 49, kamera: 89, wasserschaden: 69, software: 29 },
      { model: 'Xiaomi 13 Pro', display: 219, akku: 59, ladebuchse: 39, kamera: 79, wasserschaden: 59, software: 29 },
      { model: 'Redmi Note 13 Pro', display: 129, akku: 39, ladebuchse: 35, kamera: 49, wasserschaden: 39, software: 29 },
      { model: 'Redmi Note 12', display: 99, akku: 35, ladebuchse: 29, kamera: 39, wasserschaden: 35, software: 25 },
      { model: 'Poco X5 Pro', display: 119, akku: 39, ladebuchse: 35, kamera: 49, wasserschaden: 39, software: 29 },
    ],
  },
]

export const repairTypes = [
  { key: 'display' as const, label: 'Display', icon: '📱' },
  { key: 'akku' as const, label: 'Akku', icon: '🔋' },
  { key: 'ladebuchse' as const, label: 'Ladebuchse', icon: '🔌' },
  { key: 'kamera' as const, label: 'Kamera', icon: '📷' },
  { key: 'wasserschaden' as const, label: 'Wasserschaden', icon: '💧' },
  { key: 'software' as const, label: 'Software', icon: '💻' },
]
