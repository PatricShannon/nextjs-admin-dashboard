"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Tv,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  Gauge,
  ShoppingCart,
  LayoutGrid,
  File,
  Grid2x2,
  Landmark,
  LockKeyhole,
  CircleUserRound,
  ChartNoAxesCombined,
  TriangleAlert,
  Code,
  Droplet
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Jhon Deo",
    email: "m@example.com",
    avatar: "https://github.com/evilrabbit.png",
  },
  teams: [
    {
     name: "Pulse UI",
      logo: GalleryVerticalEnd,
      plan: "React Admin",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: Gauge,
      isActive: true,
      items: [
        {
          title: "Analytics",
          url: "dashboard/analytics",
        },
        {
          title: "CRM",
          url: "dashboard/crm",
        },
        {
          title: "eCommerce",
          url: "dashboard/eCommerce",
        },
      ],
    },
    {
      title: "eCommerce",
      url: "#",
      icon: ShoppingCart,
      items: [
        {
          title: "Product List",
          url: "eCommerce/product-list",
        },
        {
          title: "Product Grid",
          url: "eCommerce/product-grid",
        },
        {
          title: "Add Product",
          url: "eCommerce/add-product",
        },
        {
          title: "Categories",
          url: "eCommerce/categories",
        },
        {
          title: "Order List",
          url: "eCommerce/order-list",
        },
        {
          title: "Order Details",
          url: "eCommerce/order-details",
        },
        {
          title: "Customer List",
          url: "eCommerce/customer-list",
        },
        {
          title: "Customer Details",
          url: "eCommerce/customer-details",
        },
        {
          title: "Invoice",
          url: "eCommerce/invoice",
        },
        
      ],
    },
    {
      title: "Widgets",
      url: "#",
      icon: Tv,
      items: [
        {
          title: "Data Widgets",
          url: "widgets/data",
        },
        {
          title: "Statistics Widgets",
          url: "widgets/statistics",
        },
      ],
    },
    {
      title: "Applications",
      url: "#",
      icon: LayoutGrid,
      items: [
        {
          title: "Chatbox",
          url: "app/chatbox",
        },
         {
          title: "Calendar",
          url: "app/calendar",
        },
         {
          title: "File Manager",
          url: "app/file-manager",
        },
         {
          title: "Invoice Card",
          url: "app/invoice-card",
        },
      ],
    },
    {
      title: "Components",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Alerts",
          url: "components/alerts",
        },
        {
          title: "Accordion",
          url: "components/accordion",
        },
        {
          title: "Sooner",
          url: "components/sooner",
        },
        {
          title: "Badges",
          url: "components/badges",
        },
        {
          title: "Buttons",
          url: "components/buttons",
        },
        {
          title: "Cards",
          url: "components/cards",
        },
        {
          title: "List Groups",
          url: "components/list-groups",
        },
        {
          title: "Carousels",
          url: "components/carousels",
        },
        {
          title: "Media Object",
          url: "components/media-object",
        },
        {
          title: "Navbars",
          url: "components/navbars",
        },
        {
          title: "Progress",
          url: "components/progress",
        },
        {
          title: "Spinners",
          url: "components/spinners",
        },
      ],
    },
    {
      title: "Forms",
      url: "#",
      icon: File,
      items: [
        {
          title: "Basic Inputs",
          url: "forms/basic-inputs",
        },
        {
          title: "Input Groups",
          url: "forms/input-groups",
        },
        {
          title: "Radio & Checkboxes",
          url: "forms/radio-checkboxes",
        },
        {
          title: "Form Layouts",
          url: "forms/form-layouts",
        },
        {
          title: "Form Wizard",
          url: "forms/form-wizard",
        },
        {
          title: "Text Editor",
          url: "forms/text-editor",
        },
        {
          title: "File Upload",
          url: "forms/file-upload",
        },
        {
          title: "Date Pickers",
          url: "forms/date-pickers",
        },
        {
          title: "Select",
          url: "forms/select",
        },
        {
          title: "Form Repeat",
          url: "forms/form-repeat",
        },
      ],
    },
    {
      title: "Tables",
      url: "#",
      icon: Grid2x2,
      items: [
        {
          title: "Basic Tables",
          url: "tables/basic-tables",
        },
        {
          title: "Data Tables",
          url: "tables/data-tables",
        },
        {
          title: "Advanced Tables",
          url: "tables/advanced-tables",
        },
      ],
     },
     {
      title: "Icons",
      url: "#",
      icon: Droplet,
      items: [
        {
          title: "Boxicons",
          url: "icons/boxicons",
        },
         {
          title: "Bootstrap",
          url: "icons/bootstrap",
        },
         {
          title: "Lucide",
          url: "icons/lucide",
        },
      ],
     },
     {
      title: "Pricing",
      url: "pricing/pricing-tables",
      icon: Landmark,
    },
    {
      title: "Authentication",
      url: "#",
      icon: LockKeyhole,
      items: [
        {
          title: "Basic",
          url: "#",
          items: [
            {
              title: "Login",
              url: "auth/basic/login",
            },
            {
              title: "Register",
              url: "auth/basic/register",
            },
            {
              title: "Verify Email",
              url: "auth/basic/verify-email",
            },
            {
              title: "Forgot Password",
              url: "auth/basic/forgot-password",
            },
            {
              title: "New Password",
              url: "auth/basic/reset-password",
            },
            {
              title: "Reset Success",
              url: "auth/basic/password-reset-success",
            },
          ],
        },
        {
          title: "Cover",
          url: "#",
          items: [
            {
              title: "Login",
              url: "auth/cover/login",
            },
            {
              title: "Register",
              url: "auth/cover/register",
            },
            {
              title: "Verify Email",
              url: "auth/cover/verify-email",
            },
            {
              title: "Forgot Password",
              url: "auth/cover/forgot-password",
            },
            {
              title: "New Password",
              url: "auth/cover/new-password",
            },
            {
              title: "Reset Success",
              url: "auth/cover/password-reset-success",
            },
          ],
        },
      ],
    },
     {
      title: "Accounts",
      url: "#",
      icon: CircleUserRound,
      items: [
        {
          title: "Profile",
          url: "account/profile",
        },
        {
          title: "Edit Profile",
          url: "account/edit-profile",
        },
        {
          title: "Password Setting",
          url: "account/password-setting",
        },
        {
          title: "Noitifications",
          url: "account/notifications",
        },
      ],
    },
     {
      title: "Charts",
      url: "#",
      icon: ChartNoAxesCombined,
      items: [
        {
          title: "ReCharts",
          url: "charts/recharts",
        },
        {
          title: "Apex Charts",
          url: "charts/apex-charts",
        },
      ],
    },
    {
      title: "Documentation",
      url: "docs",
      icon: Code,
    },
     {
      title: "FAQ",
      url: "faq",
      icon: BookOpen,
    },
     {
      title: "Error Pages",
      url: "#",
      icon: TriangleAlert,
      items: [
        {
          title: "404 Not Found",
          url: "error/error-404",
        },
        {
          title: "500 Server Error",
          url: "error/error-500",
        },
        {
          title: "coming soon",
          url: "error/coming-soon",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon"
     {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
