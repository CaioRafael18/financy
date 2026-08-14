export const CATEGORY_COLORS = [
  { key: 'green', label: 'Verde', bg: 'bg-[#E0FAE9]', text: 'text-[#15803D]' },
  { key: 'blue', label: 'Azul', bg: 'bg-[#DBEAFE]', text: 'text-[#1D4ED8]' },
  { key: 'purple', label: 'Roxo', bg: 'bg-[#F3E8FF]', text: 'text-[#7E22CE]' },
  { key: 'pink', label: 'Rosa', bg: 'bg-[#FCE7F3]', text: 'text-[#BE185D]' },
  { key: 'orange', label: 'Laranja', bg: 'bg-[#FFEDD5]', text: 'text-[#C2410C]' },
  { key: 'yellow', label: 'Amarelo', bg: 'bg-[#F7F3CA]', text: 'text-[#A16207]' },
  { key: 'red', label: 'Vermelho', bg: 'bg-[#FEE2E2]', text: 'text-[#B91C1C]' },
  { key: 'gray', label: 'Cinza', bg: 'bg-[#E5E7EB]', text: 'text-[#374151]' },
] as const

export const colorClasses = (key: string) =>
  CATEGORY_COLORS.find((c) => c.key === key) ?? CATEGORY_COLORS[7]
