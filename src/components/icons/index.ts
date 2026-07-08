export {
  Stethoscope,
  Calendar,
  CalendarDays,
  Clock,
  Mail,
  Phone,
  MapPin,
  Check,
  CheckCircle2,
  X,
  XCircle,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  User,
  Users,
  Shield,
  ShieldCheck,
  Menu,
  LogOut,
  LogIn,
  LayoutDashboard,
  Settings,
  FileText,
  MessageSquare,
  Star,
  Award,
  GraduationCap,
  Video,
  Ear,
  Activity,
  HeartPulse,
  Quote,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertTriangle,
  Info,
  Plus,
  Minus,
  Trash2,
  Pencil,
  Save,
  Search,
  Globe,
  BadgeCheck,
  ClipboardList,
  CalendarCheck2,
  CalendarX2,
  CalendarClock,
  Inbox,
  BarChart3,
  Image as ImageIcon,
  Upload,
  ExternalLink,
  Sparkles,
  Building2,
  ThumbsUp,
  Send,
  Eye,
  EyeOff,
  Filter,
  MoreHorizontal,
  RefreshCw,
  Bell,
  Copy,
  MonitorPlay,
} from "lucide-react";

export { Facebook, Instagram, Linkedin, Youtube, Twitter } from "./social";

import type { SVGProps } from "react";
import * as Lucide from "lucide-react";
import * as SocialIcons from "./social";

export type IconComponent = React.ComponentType<SVGProps<SVGSVGElement>>;

const ICON_MAP = { ...Lucide, ...SocialIcons } as unknown as Record<string, IconComponent>;

/** Looks up an icon by its exported name (e.g. from CMS-stored content),
 * falling back to a default icon if the name is missing or unrecognized. */
export function getIconByName(name: string | undefined, fallback: IconComponent): IconComponent {
  if (!name) return fallback;
  return ICON_MAP[name] || fallback;
}
