import { type LucideIcon } from "lucide-react"
type Label =
    { title?: string } & ({ label: string; icon?: LucideIcon }
        | { label?: string; icon: LucideIcon });

type ButtonItem = {
    type: "button";
    onClick: () => void;

};

type LinkItem = {
    type: "link";
    href: string;
    isExternal?: boolean;
};

type GroupItem = {
    type: "group";
    navItems: NavigationMenuItem[];
};

export type NavigationMenuItem =
    Label & (ButtonItem
        | LinkItem
        | GroupItem);