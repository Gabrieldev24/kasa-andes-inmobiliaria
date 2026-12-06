import {
  Building2,
  CalendarCheck,
  Compass,
  FileCheck2,
  Gem,
  Handshake,
  HeartHandshake,
  Home,
  KeyRound,
  Leaf,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { IconName } from '@/types'

const ICONS: Record<IconName, LucideIcon> = {
  Building2,
  CalendarCheck,
  Compass,
  FileCheck2,
  Gem,
  Handshake,
  HeartHandshake,
  Home,
  KeyRound,
  Leaf,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
}

interface IconProps {
  name: IconName
  className?: string
  strokeWidth?: number
}

export default function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: IconProps) {
  const Component = ICONS[name]

  return (
    <Component
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  )
}
