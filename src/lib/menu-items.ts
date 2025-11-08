import {
  LayoutDashboard,
  ScanLine,
  PlusCircle,
  QrCode,
  History,
  type LucideIcon,
} from 'lucide-react';

export interface MenuItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const menuItems: MenuItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/scan', label: 'Scan', icon: ScanLine },
  { href: '/generate', label: 'Generate', icon: PlusCircle },
  { href: '/my-codes', label: 'My Codes', icon: QrCode },
  { href: '/history', label: 'History', icon: History },
];
