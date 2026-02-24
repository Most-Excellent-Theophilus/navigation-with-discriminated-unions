"use client";


import {
    Menubar,
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarItem,
    MenubarSub,
    MenubarSubTrigger,
    MenubarSubContent,
    MenubarLabel,

} from "@/components/ui/menubar";


import type { NavigationMenuItem as NavItem } from "@/navigation-feature/navigation.types";

type Props = {
    items: NavItem[];
};

export function NavigationMenuBar({ items }: Props) {
    return (
        <Menubar>
            {items.map((item, index) => (
                <TopLevelItem key={index} item={item} />
            ))}
        </Menubar>
    );
}

function TopLevelItem({ item }: { item: NavItem }) {
    const Icon = item.icon;

    const LabelContent = (
        <span className="flex items-center gap-2" title={item.title}>
            {Icon && <Icon className="h-4 w-4" />}
            {item.label}
        </span>
    );

    if (item.type === "group") {
        return (
            <MenubarMenu>
                <MenubarTrigger>{LabelContent}</MenubarTrigger>
                <MenubarContent>
                    {item.navItems.map((child, i) => (
                        <RenderSubItem key={i} item={child} />
                    ))}
                </MenubarContent>
            </MenubarMenu>
        );
    }

    return (
        <MenubarMenu>
            <MenubarLabel>
                {item.type === "link" ? (
                    <a href={item.href}>{LabelContent}</a>
                ) : (
                    <button onClick={item.onClick}>{LabelContent}</button>
                )}
            {/* <Separator orientation="vertical" /> */}
            </MenubarLabel>
        </MenubarMenu>
    );
}

function RenderSubItem({ item }: { item: NavItem }) {
    const Icon = item.icon;

    const LabelContent = (
        <span className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4" />}
            {item.label}
        </span>
    );

    if (item.type === "group") {
        return (
            <MenubarSub>
                <MenubarSubTrigger>{LabelContent}</MenubarSubTrigger>
                <MenubarSubContent>
                    {item.navItems.map((child, i) => (
                        <RenderSubItem key={i} item={child} />
                    ))}
                </MenubarSubContent>
            </MenubarSub>
        );
    }

    if (item.type === "link") {
        return (
            <MenubarItem asChild>
                <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                >
                    {LabelContent}
                </a>
            </MenubarItem>
        );
    }

    return (
        <MenubarItem onClick={item.onClick}>
            {LabelContent}
        </MenubarItem>
    );
}