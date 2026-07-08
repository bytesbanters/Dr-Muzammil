"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { LogOut } from "@/components/icons";

export function SignOutButton() {
  return (
    <Button variant="ghost" size="icon" onClick={() => signOut({ callbackUrl: "/" })} title="Sign out">
      <LogOut className="size-4" />
    </Button>
  );
}
