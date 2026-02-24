
import {
    Rocket, Globe, BarChart3, Settings, Search, Bell,
    Layers, Cpu, Database, ShieldCheck,
    Users, Building2, Briefcase, Award, Target,
    BookOpen, FileText, Video, Headphones, HelpCircle,
    TrendingUp, DollarSign, CreditCard, Receipt, PieChart, Activity,
    Star, Sparkles, Wand2, Pen,
    Github,
    Flag,
    Send, Archive,
    Play, Music, Mic,
    Plus,
    Zap, Boxes, Gauge, FlaskConical,
    PlugZap, Microscope, HeartPulse, TreePine, ScanLine, Lightbulb,
    Siren, MonitorDot, ShieldAlert, BrainCircuit,
    Home,
} from "lucide-react";
import type { NavigationMenuItem } from "./navigation.types";

export const NAV_DATA = [

    // Link Item Label and Icon
    {
        type: "link",
        title: 'Link Item Label and Icon',
        icon: Home,
        label: "Home",
        href: "#home",
    },

    // Link Item Icon Only
    {
        type: "link",
        icon: Search,
        title: 'Link Item Icon Only',
        href: "##search",
    },

    // Link Item Label Only
    {
        type: "link",
        title: 'Link Item Label Only',
        label: "Dashboard",
        href: "##dashboard",
    },
    // GroupItem label and  icon  5 items, deeply nested
    {
        type: "group",
        label: "Platform",
        title: ' GroupItem label and  icon  5 items, deeply nested',
        icon: Layers,
        navItems: [

            { type: "link", label: "Overview", icon: Gauge, href: "##overview" },
            { type: "link", label: "Edge Network", icon: Globe, href: "##edge" },
            { type: "button", label: "Quick Deploy", icon: Rocket, onClick: () => alert("ButtonItem: Quick Deploy") },
            { type: "link", title: "beta", icon: FlaskConical, href: "##labs" },
            {
                type: "group",
                label: "Compute",
                icon: Cpu,
                navItems: [
                    { type: "link", label: "Virtual Machines", icon: Database, href: "##vms" },
                    { type: "link", label: "Containers", icon: Boxes, href: "##containers" },
                    { type: "link", label: "Serverless", icon: Zap, href: "##serverless" },

                    { type: "button", icon: Plus, onClick: () => alert("ButtonItem: icon-only — spin up") },

                    {
                        type: "group",
                        title: "advanced",
                        label: "GPU Clusters",
                        icon: BrainCircuit,
                        navItems: [
                            { type: "link", label: "A100 Nodes", icon: Cpu, href: "##a100" },
                            { type: "link", label: "H100 Nodes", icon: Cpu, href: "##h100" },
                            { type: "link", title: "preview", label: "TPU Fleet", icon: Microscope, href: "##tpu" },
                            { type: "button", label: "Reserve Capacity", icon: ScanLine, onClick: () => alert("ButtonItem L3: Reserve Capacity") },

                            {
                                type: "group",
                                title: "pricing",
                                icon: DollarSign,
                                navItems: [
                                    { type: "link", label: "On-Demand", icon: CreditCard, href: "##ondemand" },
                                    { type: "link", label: "Reserved", icon: Archive, href: "##reserved" },
                                    { type: "link", label: "Spot Fleet", icon: Zap, href: "##spot", isExternal: true },
                                    { type: "button", label: "Estimate Cost", icon: Receipt, onClick: () => alert("ButtonItem L4: Cost Estimator") },
                                    { type: "link", title: "docs", label: "Pricing Guide", icon: BookOpen, href: "##pricing-guide", isExternal: true },
                                ],
                            },
                        ],
                    },
                ],
            },

            { type: "link", label: "Storage", href: "##storage" },
        ],
    },

    // GroupItem  label only  
    {
        type: "group",
        label: "Solutions",
        title: 'GroupItem label only',
        navItems: [
            { type: "link", label: "Enterprise", icon: Building2, href: "##enterprise" },
            { type: "link", label: "Startups", icon: Rocket, href: "##startups" },
            { type: "link", label: "Agencies", icon: Briefcase, href: "##agencies" },
            { type: "button", label: "Book a Demo", icon: Video, onClick: () => alert("ButtonItem: Book Demo") },
            {
                type: "group",
                label: "By Industry",
                icon: Target,
                navItems: [
                    { type: "link", label: "Finance", icon: DollarSign, href: "##finance" },
                    { type: "link", label: "Healthcare", icon: HeartPulse, href: "##health" },
                    { type: "link", label: "Climate", icon: TreePine, href: "##climate" },
                    { type: "link", title: "regulated", label: "Government", icon: Flag, href: "##gov" },
                    {
                        type: "group",
                        title: "compliance",
                        label: "Certifications",
                        icon: Award,
                        navItems: [
                            { type: "link", title: "certified", label: "SOC 2 Type II", icon: ShieldCheck, href: "##soc2", isExternal: true },
                            { type: "link", label: "ISO 27001", icon: ShieldAlert, href: "##iso", isExternal: true },
                            { type: "link", label: "HIPAA", icon: HeartPulse, href: "##hipaa", isExternal: true },
                            { type: "link", label: "GDPR", icon: Globe, href: "##gdpr", isExternal: true },
                            { type: "button", label: "Download Reports", icon: Archive, onClick: () => alert("ButtonItem L3: Download Reports") },
                        ],
                    },
                ],
            },
            { type: "link", title: "featured", label: "Case Studies", icon: TrendingUp, href: "##cases", isExternal: true },
        ],
    },

    // ButtonItem icon only
    { type: "button", title: 'ButtonItem icon only', icon: Bell, onClick: () => alert("ButtonItem: icon-only — Notifications") },



    //  ButtonItem label and icon
    { title: "ButtonItem label and icon", type: "button", label: "New Project", icon: Plus, onClick: () => alert("ButtonItem: New Project") },


    {
        type: "group",
        title: "GroupItem  label , icon and title  more than 5 items, deeply nested",
        label: "Observability",
        icon: MonitorDot,
        navItems: [
            { type: "link", label: "Metrics", icon: BarChart3, href: "##metrics" },
            { type: "link", label: "Logs", icon: FileText, href: "##logs" },
            { type: "link", label: "Traces", icon: Activity, href: "##traces" },
            { type: "link", title: "new", label: "Alerts", icon: Siren, href: "##alerts" },
            {
                type: "group",
                label: "Integrations",
                icon: PlugZap,
                navItems: [
                    { type: "link", label: "Datadog", icon: MonitorDot, href: "##datadog", isExternal: true },
                    { type: "link", label: "Grafana", icon: BarChart3, href: "##grafana", isExternal: true },
                    { type: "link", label: "Prometheus", icon: Database, href: "##prometheus", isExternal: true },
                    { type: "button", label: "Connect Source", icon: PlugZap, onClick: () => alert("ButtonItem L2: Connect Source") },
                    {
                        type: "group",
                        title: "apm",
                        label: "Profiling",
                        icon: Gauge,
                        navItems: [
                            { type: "link", label: "CPU Profiles", icon: Cpu, href: "##cpu-prof" },
                            { type: "link", label: "Memory Heaps", icon: Database, href: "##heap" },
                            { type: "link", title: "beta", label: "Flame Graphs", icon: Activity, href: "##flame" },
                            { type: "button", label: "Start Session", icon: Play, onClick: () => alert("ButtonItem L3: Start Profiling") },
                            { type: "link", label: "Profiling Docs", icon: BookOpen, href: "##prof-docs", isExternal: true },
                        ],
                    },
                ],
            },
            { type: "link", label: "SLA Dashboard", icon: Award, href: "##sla" },
        ],
    },


    {
        type: "link",
        title: "marketplace",
        label: "Integrations",
        icon: Globe,
        href: "#https://marketplace.example.com",
        isExternal: true,
    },


    {
        type: "group",
        icon: PieChart,
        navItems: [
            { type: "link", label: "Revenue", icon: TrendingUp, href: "##revenue" },
            { type: "link", label: "Usage Reports", icon: Activity, href: "##usage" },
            { type: "button", label: "Export CSV", icon: Archive, onClick: () => alert("ButtonItem in icon-only Group") },
            {
                type: "group",
                label: "Billing",
                icon: CreditCard,
                navItems: [
                    { type: "link", label: "Invoices", icon: Receipt, href: "##invoices" },
                    { type: "link", label: "Payment Methods", icon: CreditCard, href: "##payment" },
                    { type: "link", label: "Cost Allocation", icon: DollarSign, href: "##costs" },
                    { type: "button", title: "recommended", label: "Upgrade Plan", icon: Star, onClick: () => alert("ButtonItem L2: Upgrade") },
                    { type: "link", title: "docs", label: "Billing Guide", icon: FileText, href: "##billing-docs", isExternal: true },
                ],
            },
            { type: "link", title: "live", icon: HeartPulse, href: "##system-health" },
            { type: "link", label: "Forecasting", icon: Lightbulb, href: "##forecast" },
        ],
    },


    {
        type: "button",
        title: "cta",
        label: "Upgrade",
        icon: Sparkles,
        onClick: () => alert("ButtonItem label+icon+title: Upgrade"),
    },


    {
        type: "group",
        label: "Resources",
        icon: BookOpen,
        navItems: [
            { type: "link", label: "Documentation", icon: FileText, href: "##docs" },
            { type: "link", label: "Blog", icon: Pen, href: "##blog", isExternal: true },
            { type: "link", label: "Community", icon: Users, href: "##community", isExternal: true },
            { type: "link", title: "new", label: "Podcast", icon: Mic, href: "##podcast", isExternal: true },
            {
                type: "group",
                label: "Learning",
                icon: Sparkles,
                navItems: [
                    { type: "link", label: "Video Courses", icon: Video, href: "##courses" },
                    { type: "link", label: "Workshops", icon: Headphones, href: "##workshops" },
                    { type: "link", label: "Certifications", icon: Award, href: "##certs" },
                    { type: "button", icon: Music, onClick: () => alert("ButtonItem L2: icon-only — playlist") },
                    {
                        type: "group",
                        title: "hands-on",
                        label: "Tutorials",
                        icon: Wand2,
                        navItems: [
                            { type: "link", label: "Getting Started", icon: Play, href: "##start" },
                            { type: "link", label: "Advanced Patterns", icon: Layers, href: "##advanced" },
                            { type: "link", title: "video", label: "Series", icon: Video, href: "##series", isExternal: true },
                            { type: "button", label: "Request a Topic", icon: Send, onClick: () => alert("ButtonItem L3: Request Topic") },
                            { type: "link", label: "Example Repos", icon: Github, href: "##examples", isExternal: true },
                        ],
                    },
                ],
            },
            { type: "link", label: "Support Center", icon: HelpCircle, href: "##support" },
        ],
    },


    { type: "button", label: "Contact", onClick: () => alert("ButtonItem: label-only — Contact") },


    {
        type: "link",
        title: "settings",
        icon: Settings,
        href: "##settings",
    },
] satisfies NavigationMenuItem[];
