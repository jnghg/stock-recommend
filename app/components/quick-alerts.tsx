import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown, AlertTriangle, Clock } from "lucide-react";

const alerts = [
  {
    id: 1,
    title: "AAPL Price Alert",
    asset: "Apple Inc.",
    type: "price",
    value: "$175.50",
    change: "+2.3%",
    isPositive: true,
    timestamp: "2 min ago",
    importance: "high",
  },
  {
    id: 2,
    title: "Volume Spike",
    asset: "Tesla Inc.",
    type: "volume",
    value: "15.2M",
    change: "+45%",
    isPositive: true,
    timestamp: "5 min ago",
    importance: "medium",
  },
  {
    id: 3,
    title: "Support Level Break",
    asset: "Bitcoin",
    type: "technical",
    value: "$42,100",
    change: "-1.8%",
    isPositive: false,
    timestamp: "12 min ago",
    importance: "high",
  },
  {
    id: 4,
    title: "Earnings Report",
    asset: "Microsoft",
    type: "news",
    value: "Beat EPS",
    change: "+0.8%",
    isPositive: true,
    timestamp: "1 hour ago",
    importance: "low",
  },
];

export function QuickAlerts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Quick Alerts</CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.slice(0, 4).map((alert) => (
          <div
            key={alert.id}
            className="flex items-start space-x-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="flex-shrink-0 mt-1">
              {alert.type === "price" &&
                (alert.isPositive ? (
                  <TrendingUp className="h-4 w-4 text-accent" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                ))}
              {alert.type === "volume" && (
                <AlertTriangle className="h-4 w-4 text-chart-4" />
              )}
              {alert.type === "technical" && (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              {alert.type === "news" && (
                <TrendingUp className="h-4 w-4 text-accent" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-card-foreground truncate">
                  {alert.title}
                </h4>
                <Badge
                  variant={
                    alert.importance === "high"
                      ? "destructive"
                      : alert.importance === "medium"
                        ? "default"
                        : "secondary"
                  }
                  className="ml-2 text-xs"
                >
                  {alert.importance}
                </Badge>
              </div>

              <p className="text-xs text-muted-foreground mt-1">
                {alert.asset}
              </p>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{alert.value}</span>
                  <span
                    className={`text-xs ${alert.isPositive ? "text-accent" : "text-destructive"}`}
                  >
                    {alert.change}
                  </span>
                </div>

                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
