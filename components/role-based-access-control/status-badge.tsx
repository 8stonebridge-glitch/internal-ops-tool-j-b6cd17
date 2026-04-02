import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

interface StatusBadgeProps {
  /**
   * The role status to display.
   */
  status: 'Admin' | 'Editor' | 'Viewer';

  /**
   * Optional description for the role.
   */
  description?: string;
}

/**
 * StatusBadge component to display role-based access control status.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns {JSX.Element} The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, description }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Admin':
        return 'bg-red-500';
      case 'Editor':
        return 'bg-yellow-500';
      case 'Viewer':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card>
      <CardHeader>
        <Badge className={getStatusColor(status)}>
          {status}
        </Badge>
      </CardHeader>
      {description && (
        <CardContent>
          {description}
        </CardContent>
      )}
    </Card>
  );
};

export default StatusBadge;