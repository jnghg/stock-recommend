import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import {
  Star,
  Target,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Plus,
  Eye,
  Info,
} from "lucide-react";

interface Recommendation {
  id: number;
  asset: string;
  name: string;
  sector: string;
  assetClass: string;
  riskLevel: string;
  expectedReturn: string;
  confidence: number;
  currentPrice: string;
  targetPrice: string;
  timeHorizon: string;
  reason: string;
  detailedAnalysis: string;
  pros: string[];
  cons: string[];
  analystRating: string;
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  onAddToWatchlist: (id: number) => void;
  onAddToPortfolio: (id: number) => void;
}

export function RecommendationCard({
  recommendation,
  onAddToWatchlist,
  onAddToPortfolio,
}: RecommendationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-accent";
    if (confidence >= 60) return "text-chart-4";
    return "text-destructive";
  };

  const getRatingColor = (rating: string) => {
    switch (rating.toLowerCase()) {
      case "buy":
        return "text-accent";
      case "hold":
        return "text-chart-4";
      case "sell":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl font-bold">
              {recommendation.asset}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {recommendation.name}
            </p>
            <Badge variant="outline" className="mt-2 text-xs">
              {recommendation.sector}
            </Badge>
          </div>
          <Badge
            variant={getRiskBadgeVariant(recommendation.riskLevel)}
            className="text-xs"
          >
            {recommendation.riskLevel} Risk
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center space-x-2 cursor-help">
                    <Target className="h-4 w-4 text-chart-3" />
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Expected annual return based on AI analysis</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <div>
              <p className="text-xs text-muted-foreground">Expected Return</p>
              <p className="text-lg font-semibold text-accent">
                {recommendation.expectedReturn}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center space-x-2 cursor-help">
                    <Star className="h-4 w-4 text-chart-4" />
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>AI confidence level in this recommendation</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <div>
              <p className="text-xs text-muted-foreground">AI Confidence</p>
              <p
                className={`text-lg font-semibold ${getConfidenceColor(recommendation.confidence)}`}
              >
                {recommendation.confidence}%
              </p>
            </div>
          </div>
        </div>

        {/* Price Information */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-4">
            <div>
              <p className="text-xs text-muted-foreground">Current</p>
              <p className="font-semibold">{recommendation.currentPrice}</p>
            </div>
            <TrendingUp className="h-4 w-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Target</p>
              <p className="font-semibold text-accent">
                {recommendation.targetPrice}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Time Horizon</p>
            <p className="text-sm font-medium">{recommendation.timeHorizon}</p>
          </div>
        </div>

        {/* Reason */}
        <div className="p-3 bg-card border rounded-lg">
          <p className="text-sm text-card-foreground">
            {recommendation.reason}
          </p>
        </div>

        {/* Expandable Detailed Analysis */}
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between bg-transparent"
            >
              <span>Detailed Analysis</span>
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 mt-4">
            <div>
              <h4 className="font-semibold mb-2">Analysis</h4>
              <p className="text-sm text-muted-foreground">
                {recommendation.detailedAnalysis}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2 text-accent">Pros</h4>
                <ul className="space-y-1">
                  {recommendation.pros.map((pro, index) => (
                    <li
                      key={index}
                      className="text-sm text-muted-foreground flex items-start"
                    >
                      <span className="text-accent mr-2">+</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-destructive">Cons</h4>
                <ul className="space-y-1">
                  {recommendation.cons.map((con, index) => (
                    <li
                      key={index}
                      className="text-sm text-muted-foreground flex items-start"
                    >
                      <span className="text-destructive mr-2">-</span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium">Analyst Rating</span>
              <Badge
                variant="outline"
                className={getRatingColor(recommendation.analystRating)}
              >
                {recommendation.analystRating}
              </Badge>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <Button
            className="flex-1"
            onClick={() => onAddToPortfolio(recommendation.id)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add to Portfolio
          </Button>
          <Button
            variant="outline"
            className="flex-1 bg-transparent"
            onClick={() => onAddToWatchlist(recommendation.id)}
          >
            <Eye className="h-4 w-4 mr-2" />
            Add to Watchlist
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
