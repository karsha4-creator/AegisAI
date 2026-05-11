import { Bell, Check, Trash2 } from 'lucide-react'

interface AppNotification {
  id: number
  notification_type: string
  title: string
  message: string
  is_read: boolean
  created_at: string
}

const DUMMY_NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    notification_type: 'system_classified',
    title: 'AI system classified',
    message: 'CV Screening AI was classified as High Risk under the EU AI Act.',
    is_read: false,
    created_at: '2026-05-11T10:30:00Z',
  },
  {
    id: 2,
    notification_type: 'document_generated',
    title: 'Document generated',
    message: 'Technical Documentation for CV Screening AI is ready to review.',
    is_read: true,
    created_at: '2026-05-11T09:15:00Z',
  },
  {
    id: 3,
    notification_type: 'compliance_alert',
    title: 'Compliance alert',
    message: 'Your compliance review deadline is approaching.',
    is_read: false,
    created_at: '2026-05-11T08:00:00Z',
  },
]

export default function Notifications() {
  const notifications = DUMMY_NOTIFICATIONS

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Notifications
          </h1>

          <p className="text-gray-600">
            Your recent compliance and system events
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-100">
          <Check className="w-4 h-4" />
          Mark all read
        </button>
      </div>

      {/* Empty State */}
      {notifications.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Bell className="w-16 h-16 mx-auto mb-4 text-gray-300" />

          <h3 className="text-lg font-medium text-gray-900">
            No notifications
          </h3>

          <p className="text-gray-500 mt-1">
            You're all caught up.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start gap-4 p-4 rounded-xl border ${
                notification.is_read
                  ? 'bg-white border-gray-200'
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              {/* Read / unread dot */}
              <div
                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  notification.is_read
                    ? 'bg-gray-300'
                    : 'bg-blue-600'
                }`}
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  {notification.title}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {notification.message}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  {new Date(notification.created_at).toLocaleString()}
                </p>
              </div>

              {/* Delete button */}
              <button className="p-1 rounded text-gray-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
