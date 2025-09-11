import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const portfolioData = [
  { name: "Stocks", value: 45, color: "hsl(var(--chart-1))" },
  { name: "ETFs", value: 30, color: "hsl(var(--chart-3))" },
  { name: "Crypto", value: 15, color: "hsl(var(--chart-4))" },
  { name: "Bonds", value: 10, color: "hsl(var(--chart-5))" },
];

export function PortfolioSummary() {
  const totalBalance = 125430.5;
  const dailyChange = 2340.25;
  const dailyChangePercent = 1.89;
  const isPositive = dailyChange > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">Portfolio Summary</CardTitle>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Daily
          </Button>
          <Button variant="ghost" size="sm">
            Weekly
          </Button>
          <Button variant="ghost" size="sm">
            Monthly
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Balance and Change */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <span className="text-3xl font-bold text-balance">
                $
                {totalBalance.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>

            <div
              className={`flex items-center space-x-2 ${isPositive ? "text-accent" : "text-destructive"}`}
            >
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="font-semibold">
                {isPositive ? "+" : ""}$
                {Math.abs(dailyChange).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </span>
              <span className="text-sm">
                ({isPositive ? "+" : ""}
                {dailyChangePercent}%)
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              Total portfolio value with today's changes
            </p>
          </div>

          {/* Asset Allocation Pie Chart */}
          <div className="h-52">
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">
              Asset Allocation
            </h4>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={portfolioData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {portfolioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value, entry) => (
                    <span className="text-xs text-muted-foreground">
                      {value} ({entry.payload?.value}%)
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
