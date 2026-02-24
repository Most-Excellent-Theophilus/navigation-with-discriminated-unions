import { type LucideIcon } from "lucide-react"
type Label = { title?: string } &
    ({ label: string; icon?: LucideIcon }
        | { label?: string; icon: LucideIcon });

type ButtonItem = {
    type: "button";
    onClick: () => void;

} & Label;

type LinkItem = {
    type: "link";
    href: string;
    isExternal?: boolean;
} & Label;

type GroupItem = {
    type: "group";
    navItems: NavigationMenuItem[];
} & Label;

export type NavigationMenuItem =
    | ButtonItem
    | LinkItem
    | GroupItem;