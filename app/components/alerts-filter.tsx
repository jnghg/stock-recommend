import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Calendar, Filter, RotateCcw } from "lucide-react";

interface AlertsFilterProps {
  filters: {
    assetType: string;
    importance: string;
    dateRange: string;
    showRead: boolean;
  };
  onFiltersChange: (filters: any) => void;
}

export function AlertsFilter({ filters, onFiltersChange }: AlertsFilterProps) {
  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const resetFilters = () => {
    onFiltersChange({
      assetType: "all",
      importance: "all",
      dateRange: "all",
      showRead: true,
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
        {/* Asset Type Filter */}
        <div className="space-y-2">
          <Label htmlFor="asset-type">Asset Type</Label>
          <Select
            value={filters.assetType}
            onValueChange={(value) => handleFilterChange("assetType", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select asset type" />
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

        {/* Importance Filter */}
        <div className="space-y-2">
          <Label htmlFor="importance">Alert Importance</Label>
          <Select
            value={filters.importance}
            onValueChange={(value) => handleFilterChange("importance", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select importance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Date Range Filter */}
        <div className="space-y-2">
          <Label htmlFor="date-range" className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Date Range</span>
          </Label>
          <Select
            value={filters.dateRange}
            onValueChange={(value) => handleFilterChange("dateRange", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Show Read Alerts Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="show-read" className="text-sm font-medium">
            Show Read Alerts
          </Label>
          <Switch
            id="show-read"
            checked={filters.showRead}
            onCheckedChange={(checked) =>
              handleFilterChange("showRead", checked)
            }
          />
        </div>

        {/* Quick Filter Buttons */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Quick Filters</Label>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange("importance", "high")}
              className="justify-start"
            >
              High Priority Only
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                handleFilterChange("showRead", false);
                handleFilterChange("dateRange", "today");
              }}
              className="justify-start"
            >
              Unread Today
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange("assetType", "crypto")}
              className="justify-start"
            >
              Crypto Alerts
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
