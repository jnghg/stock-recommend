import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";
import { Filter, RotateCcw, TrendingUp } from "lucide-react";

interface RecommendationsFilterProps {
  filters: {
    assetClass: string;
    riskLevel: string;
    sector: string;
    minConfidence: number;
  };
  onFiltersChange: (filters: any) => void;
}

export function RecommendationsFilter({
  filters,
  onFiltersChange,
}: RecommendationsFilterProps) {
  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const resetFilters = () => {
    onFiltersChange({
      assetClass: "all",
      riskLevel: "all",
      sector: "all",
      minConfidence: 0,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center space-x-2">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Asset Class Filter */}
        <div className="space-y-2">
          <Label htmlFor="asset-class">Asset Class</Label>
          <Select
            value={filters.assetClass}
            onValueChange={(value) => handleFilterChange("assetClass", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select asset class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assets</SelectItem>
              <SelectItem value="stocks">Stocks</SelectItem>
              <SelectItem value="etfs">ETFs</SelectItem>
              <SelectItem value="crypto">Cryptocurrency</SelectItem>
              <SelectItem value="bonds">Bonds</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Risk Level Filter */}
        <div className="space-y-2">
          <Label htmlFor="risk-level">Risk Level</Label>
          <Select
            value={filters.riskLevel}
            onValueChange={(value) => handleFilterChange("riskLevel", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select risk level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="low">Low Risk</SelectItem>
              <SelectItem value="medium">Medium Risk</SelectItem>
              <SelectItem value="high">High Risk</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sector Filter */}
        <div className="space-y-2">
          <Label htmlFor="sector">Sector</Label>
          <Select
            value={filters.sector}
            onValueChange={(value) => handleFilterChange("sector", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sectors</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="financial">Financial</SelectItem>
              <SelectItem value="energy">Energy</SelectItem>
              <SelectItem value="diversified">Diversified</SelectItem>
              <SelectItem value="innovation">Innovation</SelectItem>
              <SelectItem value="dividend">Dividend</SelectItem>
              <SelectItem value="cryptocurrency">Cryptocurrency</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* AI Confidence Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="confidence">Min AI Confidence</Label>
            <span className="text-sm text-muted-foreground">
              {filters.minConfidence}%
            </span>
          </div>
          <Slider
            value={[filters.minConfidence]}
            onValueChange={(value) =>
              handleFilterChange("minConfidence", value[0])
            }
            max={100}
            min={0}
            step={5}
            className="w-full"
          />
        </div>

        {/* Quick Filter Buttons */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Quick Filters</Label>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                handleFilterChange("riskLevel", "low");
                handleFilterChange("minConfidence", 80);
              }}
              className="justify-start"
            >
              <TrendingUp className="h-3 w-3 mr-2" />
              Conservative Picks
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                handleFilterChange("assetClass", "stocks");
                handleFilterChange("minConfidence", 85);
              }}
              className="justify-start"
            >
              High Confidence Stocks
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange("assetClass", "crypto")}
              className="justify-start"
            >
              Crypto Opportunities
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
