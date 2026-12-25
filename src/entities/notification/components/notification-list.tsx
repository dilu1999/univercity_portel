"use client";

import { Bell } from "lucide-react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { formatDateTime } from "@/src/shared/utils";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../hooks/use-notifications";

export function NotificationList() {
  const { data = [] } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          <CardTitle>Notifications</CardTitle>
        </div>
        <Button
          variant="ghost"
          size="xs"
          onClick={() => markAllRead.mutate()}
        >
          Mark all read
        </Button>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {data.map((n) => (
          <div
            key={n.id}
            onClick={() => !n.isRead && markRead.mutate(n.id)}
            className={`cursor-pointer rounded-lg border p-3 transition-colors ${
              n.isRead
                ? "border-border bg-card"
                : "border-primary/25 bg-primary/5"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-foreground">{n.title}</p>
              <Badge variant="outline">{n.category}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{n.message}</p>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {formatDateTime(n.createdAt)}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
