"use client"

import LoginForm from "../_form/LoginForm"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogIn } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <LogIn className="size-6" />
          </div>

          <CardTitle className="text-2xl font-bold">Welcome to TixGo</CardTitle>

          <CardDescription>
            Sign in to continue to your account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="user@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>

                  <button
                    type="button"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>

              <Button className="w-full" type="submit">
                <LogIn className="mr-2 size-4" />
                Sign In
              </Button>
            </div>
          </LoginForm>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-primary hover:underline"
            >
              Register
            </Link>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <Link
              href="/login-organizer"
              className="font-medium text-primary hover:underline"
            >
              Login as organizer
            </Link>
            {" | "}
            <Link
              href="/register-organizer"
              className="font-medium text-primary hover:underline"
            >
              Register as organizer
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
