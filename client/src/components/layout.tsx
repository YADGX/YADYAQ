import React from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  LogOut, 
  User, 
  FileText, 
  ShieldCheck, 
  Menu
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useApp();
  const [location] = useLocation();

  // If on home page or auth page, render full width without sidebar/header constraints if needed
  // For now, we keep the header consistent across all pages except maybe auth
  const isAuthPage = location === '/auth';

  if (isAuthPage) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-card sticky top-0 z-50/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-foreground">YaqeenMed</span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/">
                <span className={`hover:text-primary transition-colors cursor-pointer ${location === '/' ? 'text-primary' : ''}`}>Home</span>
              </Link>
              
              {currentUser?.role === 'patient' && (
                <Link href="/patient-dashboard">
                  <span className={`hover:text-primary transition-colors cursor-pointer ${location === '/patient-dashboard' ? 'text-primary' : ''}`}>Dashboard</span>
                </Link>
              )}
              {currentUser?.role === 'doctor' && (
                <Link href="/doctor-dashboard">
                  <span className={`hover:text-primary transition-colors cursor-pointer ${location === '/doctor-dashboard' ? 'text-primary' : ''}`}>Workspace</span>
                </Link>
              )}
              {currentUser?.role === 'admin' && (
                <Link href="/admin-dashboard">
                  <span className={`hover:text-primary transition-colors cursor-pointer ${location === '/admin-dashboard' ? 'text-primary' : ''}`}>Admin Panel</span>
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-2">
              {currentUser ? (
                <>
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{currentUser.role}</p>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <User className="w-5 h-5 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive cursor-pointer">
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Link href="/auth">
                  <Button>Login / Sign Up</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
      
      <footer className="border-t py-6 bg-card mt-auto">
         <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} YaqeenMed Platform. All rights reserved.
         </div>
      </footer>
    </div>
  );
}
