import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Lock, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAdminLogin } from "../hooks/useOrders";

export default function AdminLogin() {
  const navigate = useNavigate();
  const adminLogin = useAdminLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await adminLogin.mutateAsync({ username, password });
      if (result.__kind__ === "ok") {
        localStorage.setItem("admin_token", result.ok);
        navigate({ to: "/admin/orders" });
      } else {
        toast.error("Invalid credentials. Please try again.");
      }
    } catch {
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-accent" />
            <span className="font-display font-bold text-2xl text-foreground">
              Hue<span className="text-primary">&</span>Bae
            </span>
          </div>
          <h1 className="font-display font-bold text-xl text-foreground mb-1">
            Admin Portal
          </h1>
          <p className="text-sm text-muted-foreground">
            Sign in to manage orders
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 shadow-card">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 mx-auto mb-6">
            <Lock className="w-5 h-5 text-primary" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                data-ocid="admin-username-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                data-ocid="admin-password-input"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold"
              disabled={adminLogin.isPending}
              data-ocid="admin-login-btn"
            >
              {adminLogin.isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
