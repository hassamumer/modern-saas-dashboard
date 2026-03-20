"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ComponentsShowcasePage() {
  const [progress, setProgress] = useState(46);

  return (
    <TooltipProvider>
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-10 md:px-6">
        <div>
          <h1 className="text-3xl font-semibold">Component Showcase</h1>
          <p className="text-muted-foreground">Reusable UI primitives with variants and accessibility-friendly patterns.</p>
        </div>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Card><CardHeader><CardTitle>Buttons</CardTitle><CardDescription>Primary, secondary, outline, and ghost.</CardDescription></CardHeader><CardContent className="flex flex-wrap gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button></CardContent></Card>
          <Card><CardHeader><CardTitle>Inputs</CardTitle></CardHeader><CardContent className="space-y-3"><Input placeholder="Name" /><Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger><SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="editor">Editor</SelectItem></SelectContent></Select><Textarea placeholder="Message" /></CardContent></Card>
          <Card><CardHeader><CardTitle>Feedback</CardTitle></CardHeader><CardContent className="space-y-3"><Alert variant="success"><AlertTitle>Saved</AlertTitle><AlertDescription>Your settings were updated.</AlertDescription></Alert><Progress value={progress} /><Button variant="outline" size="sm" onClick={() => setProgress((v) => Math.min(100, v + 10))}>Increase progress</Button></CardContent></Card>
        </section>
        <section className="grid gap-4 md:grid-cols-2">
          <Card><CardHeader><CardTitle>Dialogs, dropdowns, tooltips</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center gap-3"><Dialog><DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Invite teammate</DialogTitle><DialogDescription>Share access to this workspace.</DialogDescription></DialogHeader><Input placeholder="teammate@company.com" /></DialogContent></Dialog><DropdownMenu><DropdownMenuTrigger asChild><Button variant="secondary">Open menu</Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename project</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem></DropdownMenuContent></DropdownMenu><Tooltip><TooltipTrigger asChild><Button variant="ghost">Hover me</Button></TooltipTrigger><TooltipContent>Keyboard shortcut: K</TooltipContent></Tooltip></CardContent></Card>
          <Card><CardHeader><CardTitle>Badges, avatars, skeleton</CardTitle></CardHeader><CardContent className="space-y-3"><div className="flex flex-wrap items-center gap-2"><Badge>Default</Badge><Badge variant="success">Success</Badge><Badge variant="warning">Warning</Badge><Badge variant="danger">Danger</Badge></div><Avatar><AvatarFallback>DS</AvatarFallback></Avatar><Skeleton className="h-8 w-full" /></CardContent><CardFooter><Button size="sm" onClick={() => toast.success("Toast notification example")}>Show toast</Button></CardFooter></Card>
        </section>
        <Card><CardHeader><CardTitle>Tabs</CardTitle></CardHeader><CardContent><Tabs defaultValue="tokens" className="w-full"><TabsList><TabsTrigger value="tokens">Tokens</TabsTrigger><TabsTrigger value="patterns">Patterns</TabsTrigger><TabsTrigger value="a11y">A11y</TabsTrigger></TabsList><TabsContent value="tokens" className="pt-4 text-sm text-muted-foreground">Semantic colors, spacing, shadows, and radii are based on CSS variables.</TabsContent><TabsContent value="patterns" className="pt-4 text-sm text-muted-foreground">Layouts are composable shells for dashboard, auth, and full-width use cases.</TabsContent><TabsContent value="a11y" className="pt-4 text-sm text-muted-foreground">Focus rings, keyboard navigation support, and ARIA-friendly base primitives.</TabsContent></Tabs></CardContent></Card>
      </main>
    </TooltipProvider>
  );
}
