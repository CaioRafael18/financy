import {
  BaggageClaim,
  BookOpen,
  BriefcaseBusiness,
  CarFront,
  Dumbbell,
  ForkKnife,
  Gift,
  HeartPulse,
  Home,
  type LucideIcon,
  Mailbox,
  PawPrint,
  PiggyBank,
  ReceiptText,
  ShoppingCart,
  Tag,
  Ticket,
  ToolCase,
} from 'lucide-react'

const LEGACY_COLOR_MAP: Record<string, string> = {
  green: '#4DAE67',
  blue: '#4B6DE6',
  purple: '#7E3CE1',
  pink: '#C63D7A',
  red: '#C73B30',
  orange: '#D86A12',
  yellow: '#C89310',
}

export const CATEGORY_ICON_OPTIONS = [
  { id: 'briefcase', Icon: BriefcaseBusiness },
  { id: 'car', Icon: CarFront },
  { id: 'heart', Icon: HeartPulse },
  { id: 'piggy-bank', Icon: PiggyBank },
  { id: 'shopping-cart', Icon: ShoppingCart },
  { id: 'ticket', Icon: Ticket },
  { id: 'tool-case', Icon: ToolCase },
  { id: 'fork-knife', Icon: ForkKnife },
  { id: 'paw', Icon: PawPrint },
  { id: 'home', Icon: Home },
  { id: 'gift', Icon: Gift },
  { id: 'dumbbell', Icon: Dumbbell },
  { id: 'book', Icon: BookOpen },
  { id: 'baggage', Icon: BaggageClaim },
  { id: 'mailbox', Icon: Mailbox },
  { id: 'receipt', Icon: ReceiptText },
] as const

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = CATEGORY_ICON_OPTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item.Icon
    return acc
  },
  {} as Record<string, LucideIcon>,
)

function expandHex(hex: string): string {
  if (hex.length !== 4) return hex
  const [, r, g, b] = hex
  return `#${r}${r}${g}${g}${b}${b}`
}

function isHexColor(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)
}

export function normalizeCategoryColor(color?: string | null): string {
  if (!color) return ''
  if (isHexColor(color)) return expandHex(color.toLowerCase())

  const legacy = LEGACY_COLOR_MAP[color.toLowerCase()]
  return legacy ?? ''
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = expandHex(hex)
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16),
  }
}

export function withAlpha(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(normalizeCategoryColor(hex))
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function getCategoryPalette(color?: string | null): {
  solid: string
  soft: string
} {
  const solid = normalizeCategoryColor(color)
  return {
    solid,
    soft: withAlpha(solid, 0.2),
  }
}

export function getCategoryIcon(icon?: string | null): LucideIcon {
  if (!icon) return Tag
  return CATEGORY_ICON_MAP[icon] ?? Tag
}
