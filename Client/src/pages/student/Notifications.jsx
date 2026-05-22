import StudentLayout from "@/components/layout/StudentLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle, Clock, FileText, AlertCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
const initialNotifications = [
    {
        id: "1",
        type: "success",
        title: "Application Approved!",
        message: "Your application for 'Future Healthcare Leaders' scholarship has been approved. Congratulations!",
        time: "2 hours ago",
        read: false,
    },
    {
        id: "2",
        type: "info",
        title: "Application Under Review",
        message: "Your application for 'Tech Innovation Scholarship' is now being reviewed by the organization.",
        time: "1 day ago",
        read: false,
    },
    {
        id: "3",
        type: "deadline",
        title: "Deadline Reminder",
        message: "The deadline for 'Women in Engineering Scholarship' is in 7 days. Don't miss out!",
        time: "2 days ago",
        read: true,
    },
    {
        id: "4",
        type: "warning",
        title: "Document Required",
        message: "Please upload your transcript for the 'STEM Excellence Grant' application.",
        time: "3 days ago",
        read: true,
    },
    {
        id: "5",
        type: "info",
        title: "New Scholarship Match",
        message: "Based on your profile, you may be eligible for 'Global Business Scholarship'. Check it out!",
        time: "1 week ago",
        read: true,
    },
];
const getNotificationIcon = (type) => {
    switch (type) {
        case "success": return <CheckCircle className="w-5 h-5 text-scholarship-success"/>;
        case "info": return <FileText className="w-5 h-5 text-status-submitted"/>;
        case "warning": return <AlertCircle className="w-5 h-5 text-status-review"/>;
        case "deadline": return <Clock className="w-5 h-5 text-accent"/>;
    }
};
const StudentNotifications = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const unreadCount = notifications.filter(n => !n.read).length;
    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
        toast.success("All notifications marked as read");
    };
    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
        toast.success("Notification deleted");
    };
    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };
    return (<StudentLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Bell className="w-6 h-6 text-accent"/>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : "You're all caught up!"}
              </p>
            </div>
          </div>
          {unreadCount > 0 && (<Button variant="outline" onClick={markAllAsRead}>
              Mark all as read
            </Button>)}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.length === 0 ? (<Card>
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4"/>
                <h3 className="text-lg font-semibold text-foreground mb-2">No notifications</h3>
                <p className="text-muted-foreground">You're all caught up! Check back later for updates.</p>
              </CardContent>
            </Card>) : (notifications.map((notification) => (<Card key={notification.id} className={`transition-all hover:shadow-md cursor-pointer ${!notification.read ? 'border-accent/50 bg-accent/5' : ''}`} onClick={() => markAsRead(notification.id)}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </h3>
                        <div className="flex items-center gap-2 shrink-0">
                          {!notification.read && (<Badge variant="default" className="text-xs">New</Badge>)}
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => {
                e.stopPropagation();
                deleteNotification(notification.id);
            }}>
                            <Trash2 className="w-4 h-4 text-muted-foreground"/>
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>)))}
        </div>
      </div>
    </StudentLayout>);
};
export default StudentNotifications;
