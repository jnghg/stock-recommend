import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Check,
  X,
  Bookmark,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface Alert {
  id: number;
  title: string;
  asset: string;
  ticker: string;
  type: string;
  value: string;
  change: string;
  isPositive: boolean;
  timestamp: string;
  importance: string;
  isRead: boolean;
  description: string;
}

interface AlertCardProps {
  alert: Alert;
  onAction: (alertId: number, action: "read" | "dismiss" | "save") => void;
}

export function AlertCard({ alert, onAction }: AlertCardProps) {
  const getAlertIcon = () => {
    switch (alert.type) {
      case "price":
        return alert.isPositive ? (
          <TrendingUp className="h-5 w-5 text-accent" />
        ) : (
          <TrendingDown className="h-5 w-5 text-destructive" />
        );
      case "volume":
        return <AlertTriangle className="h-5 w-5 text-chart-4" />;
      case "technical":
        return <TrendingDown className="h-5 w-5 text-destructive" />;
      case "news":
        return <TrendingUp className="h-5 w-5 text-accent" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getImportanceBadgeVariant = (importance: string) => {
    switch (importance) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "outline";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 60) {
      return `${diffInMinutes} min ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} hour${Math.floor(diffInMinutes / 60) > 1 ? "s" : ""} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <Card
      className={`transition-all hover:shadow-md ${alert.isRead ? "opacity-75" : "border-l-4 border-l-primary"}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Alert Icon */}
          <div className="flex-shrink-0 mt-1">{getAlertIcon()}</div>

          {/* Alert Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {alert.title}
                  </h3>
                  {!alert.isRead && (
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {alert.asset} ({alert.ticker})
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <Badge
                  variant={getImportanceBadgeVariant(alert.importance)}
                  className="text-xs"
                >
                  {alert.importance}
                </Badge>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{formatTimestamp(alert.timestamp)}</span>
                </div>
              </div>
            </div>

            {/* Alert Values */}
            <div className="flex items-center space-x-4 mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-semibold">{alert.value}</span>
                <span
                  className={`text-sm font-medium ${alert.isPositive ? "text-accent" : "text-destructive"}`}
                >
                  {alert.change}
                </span>
              </div>
            </div>

            {/* Alert Description */}
            <p className="text-sm text-muted-foreground mb-4">
              {alert.description}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              {!alert.isRead && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onAction(alert.id, "read")}
                  className="flex items-center space-x-1"
                >
                  <Check className="h-3 w-3" />
                  <span>Mark as Read</span>
                </Button>
              )}

              <Button
                size="sm"
                variant="outline"
                onClick={() => onAction(alert.id, "save")}
                className="flex items-center space-x-1"
              >
                <Bookmark className="h-3 w-3" />
                <span>Save for Later</span>
              </Button>

              <Button
                size="sm"
                variant="ghost"
                onClick={() => onAction(alert.id, "dismiss")}
                className="flex items-center space-x-1 text-muted-foreground hover:text-destructive"
              >
                <X className="h-3 w-3" />
                <span>Dismiss</span>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
