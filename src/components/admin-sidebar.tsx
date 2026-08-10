"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { 
  LayoutDashboard, 
  Settings, 
  Home, 
  Users, 
  QrCode, 
  Gift, 
  FileDown,
  Menu,
  LogOut
} from "lucide-react";

import { logoutAction } from "@/actions/auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Pengaturan", href: "/admin/settings", icon: Settings },
  { name: "Data KK", href: "/admin/households", icon: Home },
  { name: "Data Peserta", href: "/admin/participants", icon: Users },
  { name: "Check-in", href: "/admin/checkin", icon: QrCode },
  { name: "Doorprize", href: "/admin/doorprize", icon: Gift },
  { name: "Export", href: "/admin/export", icon: FileDown },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logoutAction();
    router.push("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white text-zinc-950">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-red-600 tracking-tight">Admin Panel</h2>
        <p className="text-sm text-muted-foreground mt-1">HUT RI 81</p>
      </div>
      <Separator />
      
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} onClick={() => setOpen(false)}>
                <span
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                    isActive 
                      ? "bg-red-50 text-red-600" 
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <Separator />
      <div className="p-4">
        <Button 
          variant="outline" 
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
      <div className="p-4 pt-0 text-center text-xs text-muted-foreground">
        <a href="https://zandev.id" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
          Powered by Zandev
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b bg-white z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-red-600">Admin Panel</span>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-[250px]">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex fixed top-0 left-0 bottom-0 w-[250px] border-r bg-white z-40">
        <SidebarContent />
      </div>
    </>
  );
}
