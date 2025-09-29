"use client";

import { Notification, NotificationGroup } from "@progress/kendo-react-notification";

export default function Notifications({ notifications, onRemoveNotification }) {
  return (
    <NotificationGroup
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 1000,
      }}
    >
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          type={notification.type}
          closable={true}
          onClose={() => onRemoveNotification(notification.id)}
        >
          <span>{notification.message}</span>
        </Notification>
      ))}
    </NotificationGroup>
  );
}
