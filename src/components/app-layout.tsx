'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Home, TestTubeDiagonal, ShoppingCart, Bot, Settings, LogOut, Tractor, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Home', icon: <Home /> },
  { href: '/diagnose', label: 'Diagnose', icon: <TestTubeDiagonal /> },
  { href: '/sell', label: 'Sell', icon: <ShoppingCart /> },
  { href: '/recommend', label: 'Recommend', icon: <Bot /> },
  { href: '/rent', label: 'Rent', icon: <Tractor /> },
  { href: '/community', label: 'Community', icon: <Users /> },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-headline text-sidebar-primary">🌱 AgriVision</h1>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton asChild isActive={pathname === link.href}>
                  <Link href={link.href}>
                    {link.icon}
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" />
              <AvatarFallback>AV</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-semibold">User</p>
              <p className="text-xs text-muted-foreground">user@agrivision.com</p>
            </div>
            <Button variant="ghost" size="icon">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur md:justify-end">
          <Link href="/" className="flex items-center gap-2 md:hidden">
            <h1 className="text-xl font-bold font-headline text-primary">🌱 AgriVision</h1>
          </Link>
          <SidebarTrigger className="md:hidden" />
          <div className="hidden items-center gap-4 md:flex">
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
