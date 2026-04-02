import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

interface StatusBadgeProps {
  /** The status text to display inside the badge */
  status: string;
  /** The color of the badge based on the status */
  color: 'green' | 'red' | 'yellow' | 'blue';
  /** Optional title for the card */
  title?: string;
}

/**
 * StatusBadge component to display a status with a colored badge.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns {JSX.Element} The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, color, title }) => {
  return (
    <Card>
      {title && <CardHeader>{title}</CardHeader>}
      <CardContent>
        <Badge color={color}>{status}</Badge>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;