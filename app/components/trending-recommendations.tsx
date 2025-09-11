import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Star, Target } from "lucide-react";

const recommendations = [
  {
    id: 1,
    asset: "NVDA",
    name: "NVIDIA Corp",
    riskLevel: "Medium",
    expectedReturn: "12.5%",
    confidence: 87,
    reason: "Strong AI market growth",
  },
  {
    id: 2,
    asset: "VTI",
    name: "Vanguard Total Stock",
    riskLevel: "Low",
    expectedReturn: "8.2%",
    confidence: 92,
    reason: "Diversified market exposure",
  },
  {
    id: 3,
    asset: "ARKK",
    name: "ARK Innovation ETF",
    riskLevel: "High",
    expectedReturn: "18.7%",
    confidence: 73,
    reason: "Innovation sector recovery",
  },
];

export function TrendingRecommendations() {
  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "low":
        return "text-accent";
      case "medium":
        return "text-chart-4";
      case "high":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "low":
        return "default";
      case "medium":
        return "secondary";
      case "high":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">
          Trending Recommendations
        </CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-card-foreground">
                  {rec.asset}
                </h4>
                <p className="text-sm text-muted-foreground">{rec.name}</p>
              </div>
              <Badge
                variant={getRiskBadgeVariant(rec.riskLevel)}
                className="text-xs"
              >
                {rec.riskLevel} Risk
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-chart-3" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Expected Return
                  </p>
                  <p className="text-sm font-medium text-accent">
                    {rec.expectedReturn}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-chart-4" />
                <div>
                  <p className="text-xs text-muted-foreground">AI Confidence</p>
                  <p className="text-sm font-medium">{rec.confidence}%</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-3">{rec.reason}</p>

            <div className="flex space-x-2">
              <Button size="sm" className="flex-1">
                Add to Watchlist
              </Button>
              <Button size="sm" variant="outline">
                Details
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
