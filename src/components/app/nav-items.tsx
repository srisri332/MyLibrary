import {
  BookIcon,
  HomeIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon
} from "@/components/ui/icons";

export const navItems = [
  {
    href: "/",
    label: "Dashboard",
    icon: HomeIcon
  },
  {
    href: "/library",
    label: "Library",
    icon: BookIcon
  },
  {
    href: "/search",
    label: "Search",
    icon: SearchIcon
  },
  {
    href: "/add/manual",
    label: "Add",
    icon: PlusIcon
  },
  {
    href: "/settings",
    label: "Settings",
    icon: SettingsIcon
  }
] as const;
