import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  LogOut,
  Package,
  RefreshCw,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { OrderStatus } from "../backend.d";
import {
  useAdminListOrders,
  useAdminUpdateOrderStatus,
} from "../hooks/useOrders";
import type { Order } from "../types";

const STATUS_OPTIONS = [
  { value: "all", label: "All Orders" },
  { value: OrderStatus.pending, label: "Pending" },
  { value: OrderStatus.ready, label: "Ready" },
  { value: OrderStatus.delivered, label: "Delivered" },
];

const STATUS_CONFIG: Record<
  OrderStatus,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    className: string;
  }
> = {
  [OrderStatus.pending]: {
    label: "Pending",
    icon: Clock,
    className: "bg-secondary/10 text-secondary border-secondary/30",
  },
  [OrderStatus.ready]: {
    label: "Ready",
    icon: Package,
    className: "bg-primary/10 text-primary border-primary/30",
  },
  [OrderStatus.delivered]: {
    label: "Delivered",
    icon: CheckCircle2,
    className: "bg-accent/10 text-accent-foreground border-accent/30",
  },
};

function OrderRow({
  order,
  token,
  isExpanded,
  onToggle,
}: {
  order: Order;
  token: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const updateStatus = useAdminUpdateOrderStatus();
  const config = STATUS_CONFIG[order.status];
  const colSpan = 6;

  const handleStatusChange = async (newStatus: string) => {
    if (newStatus === order.status) return;
    try {
      await updateStatus.mutateAsync({
        token,
        id: order.id,
        newStatus: newStatus as OrderStatus,
      });
      toast.success(`Order #${order.orderNumber} updated to ${newStatus}`);
    } catch {
      toast.error("Failed to update order status.");
    }
  };

  const total =
    order.items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0) /
    100;

  return (
    <>
      <motion.tr
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={`border-b border-border transition-smooth cursor-pointer ${isExpanded ? "bg-muted/20" : "hover:bg-muted/20"}`}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onToggle();
        }}
        data-ocid={`admin-order-row-${order.id}`}
      >
        <td className="p-4 w-8">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 text-muted-foreground"
            aria-label={isExpanded ? "Collapse order" : "Expand order"}
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            data-ocid={`admin-order-expand-${order.id}`}
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        </td>
        <td className="p-4">
          <p className="font-mono text-sm font-bold text-foreground">
            #{order.orderNumber}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {new Date(Number(order.createdAt) / 1_000_000).toLocaleDateString()}
          </p>
        </td>
        <td className="p-4">
          <p className="text-sm font-medium text-foreground">
            {order.customerName}
          </p>
          <p className="text-xs text-muted-foreground">{order.phone}</p>
        </td>
        <td className="p-4">
          <p className="text-sm text-foreground truncate max-w-36">
            {order.deliveryLocation}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <Truck className="w-3 h-3 text-muted-foreground flex-shrink-0" />
            <p className="text-xs text-muted-foreground">
              {order.deliveryEstimate}
            </p>
          </div>
        </td>
        <td className="p-4 text-right">
          <p className="text-sm font-semibold text-foreground">
            ${total.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground">
            {order.items.length} item{order.items.length !== 1 ? "s" : ""}
          </p>
        </td>
        <td
          className="p-4"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <Select
            value={order.status}
            onValueChange={handleStatusChange}
            disabled={updateStatus.isPending}
          >
            <SelectTrigger
              className="w-36 h-8 text-xs"
              data-ocid={`admin-order-status-select-${order.id}`}
            >
              <SelectValue>
                <Badge
                  className={`${config.className} border text-xs px-2 py-0.5`}
                >
                  <config.icon className="w-3 h-3 mr-1 inline" />
                  {config.label}
                </Badge>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(STATUS_CONFIG).map(([val, cfg]) => (
                <SelectItem key={val} value={val} className="text-xs">
                  <cfg.icon className="w-3 h-3 mr-1.5 inline" />
                  {cfg.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </td>
      </motion.tr>

      <AnimatePresence>
        {isExpanded && (
          <motion.tr
            key={`${order.id}-expanded`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <td
              colSpan={colSpan}
              className="px-6 pb-4 bg-muted/10 border-b border-border"
            >
              <div className="pt-2 pb-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Order Items
                </p>
                <div className="space-y-1.5">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${idx}`}
                      className="flex items-center justify-between text-sm py-1.5 px-3 bg-card rounded-lg border border-border"
                    >
                      <span className="font-medium text-foreground">
                        {item.productName}
                      </span>
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <span>×{Number(item.quantity)}</span>
                        <span className="font-semibold text-foreground w-16 text-right">
                          ₹{Number(item.price).toFixed(0)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                {order.specialInstructions && (
                  <p className="text-xs text-muted-foreground mt-2 italic pl-1">
                    Note: {order.specialInstructions}
                  </p>
                )}
                <div className="flex justify-end mt-2 pr-1">
                  <p className="text-sm font-bold text-foreground">
                    Total: ₹
                    {order.items
                      .reduce(
                        (s, i) => s + Number(i.price) * Number(i.quantity),
                        0,
                      )
                      .toFixed(0)}
                  </p>
                </div>
              </div>
            </td>
          </motion.tr>
        )}
      </AnimatePresence>
    </>
  );
}

export default function AdminOrders() {
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token") ?? "";
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const {
    data: orders = [],
    isLoading,
    refetch,
  } = useAdminListOrders(
    token,
    statusFilter !== "all" ? (statusFilter as OrderStatus) : null,
    null,
    searchQuery.trim() || null,
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate({ to: "/admin" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container px-4 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="font-display font-bold text-foreground">
              Hue<span className="text-primary">&</span>Bae
            </span>
            <span className="text-muted-foreground text-sm ml-1">/ Admin</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-foreground"
            data-ocid="admin-logout-btn"
          >
            <LogOut className="w-4 h-4 mr-1.5" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container px-4 md:px-8 py-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Order Management
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              View and manage all customer orders
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            data-ocid="admin-refresh-btn"
          >
            <RefreshCw className="w-4 h-4 mr-1.5" />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {STATUS_OPTIONS.filter((s) => s.value !== "all").map((s) => {
            const count = orders.filter((o) => o.status === s.value).length;
            const cfg = STATUS_CONFIG[s.value as OrderStatus];
            return (
              <div
                key={s.value}
                className="bg-card rounded-xl border border-border p-4"
                data-ocid={`admin-stat-${s.value}`}
              >
                <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                <p className="font-display font-bold text-2xl text-foreground">
                  {count}
                </p>
                <Badge className={`${cfg.className} border text-xs mt-1`}>
                  {s.label}
                </Badge>
              </div>
            );
          })}
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Orders</p>
            <p className="font-display font-bold text-2xl text-foreground">
              {orders.length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <div
            className="relative flex-1 min-w-48"
            data-ocid="admin-search-input"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by customer name or order #..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={setStatusFilter}
            data-ocid="admin-status-filter"
          >
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {["s0", "s1", "s2", "s3", "s4"].map((k) => (
                <Skeleton key={k} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center" data-ocid="admin-orders-empty">
              <Package className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
              <h3 className="font-display font-semibold text-foreground mb-1">
                No orders found
              </h3>
              <p className="text-sm text-muted-foreground">
                Orders will appear here as customers place them.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" data-ocid="admin-orders-table">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="p-4 w-8" />
                    <th className="p-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Order
                    </th>
                    <th className="p-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Customer
                    </th>
                    <th className="p-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Delivery
                    </th>
                    <th className="p-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Amount
                    </th>
                    <th className="p-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <OrderRow
                      key={order.id.toString()}
                      order={order}
                      token={token}
                      isExpanded={expandedIds.has(order.id.toString())}
                      onToggle={() => toggleExpand(order.id.toString())}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
