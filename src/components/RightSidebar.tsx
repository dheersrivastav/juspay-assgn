import React from 'react';
import { 
  Bug, 
  User, 
  Bell, 
  Rocket, 
  FileText, 
  Trash2 
} from 'lucide-react';
import { notifications, activities, contacts } from '../data/mockData';

const RightSidebar: React.FC = () => {
  const getIcon = (iconName: string) => {
    const icons = {
      bug: Bug,
      user: User,
      bell: Bell,
      rocket: Rocket,
      document: FileText,
      trash: Trash2
    };
    const Icon = icons[iconName as keyof typeof icons] || Bell;
    return <Icon className="w-4 h-4" />;
  };

  return (
    <div className="w-80 bg-card border-l border-border p-6 space-y-8 overflow-y-auto">
      {/* Notifications */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Notifications</h3>
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                {getIcon(notification.icon)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activities */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Activities</h3>
        <div className="space-y-3">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-white">
                  {activity.user.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contacts */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Contacts</h3>
        <div className="space-y-3">
          {contacts.map((contact) => (
            <div key={contact.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-white">
                  {contact.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span className="text-sm font-medium text-foreground">{contact.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
