import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import {
  Users,
  Video,
  DollarSign,
  Activity,
  Crown,
  UserCheck,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  MoreVertical,
  Shield,
  ArrowLeft,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [userAnalytics, setUserAnalytics] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const navigate = useNavigate();

  const handleUpdateSubscription = (
    userId: string,
    tier: "free" | "premium"
  ) => {
    console.log(userId, tier);
  };

  const handleDeleteUser = (userId: string, userName: string) => {
    console.log(userId, userName);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getActivityIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "processing":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                대시보드
              </Button>
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-red-600" />
                <span className="text-xl font-bold">관리자 패널</span>
              </div>
            </div>

            <Badge variant="destructive">
              <Shield className="mr-1 h-3 w-3" />
              관리자
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 사용자</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(stats?.totalUsers as number) || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  활성 사용자: {stats?.activeUsers || 0}명
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 영상</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stats?.totalVideos || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  완료: {stats?.completedVideos || 0}개
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 수익</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${stats?.totalRevenue || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  프리미엄 사용자: {stats?.premiumUsers || 0}명
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  시스템 상태
                </CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">정상</div>
                <p className="text-xs text-muted-foreground">
                  처리 중: {stats?.processingVideos || 0}개
                </p>
              </CardContent>
            </Card>
          </div>

          {/* User Management */}
          <Card>
            <CardHeader>
              <CardTitle>사용자 관리</CardTitle>
              <CardDescription>
                등록된 사용자들의 정보와 활동을 관리합니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>사용자</TableHead>
                    <TableHead>구독</TableHead>
                    <TableHead>영상 수</TableHead>
                    <TableHead>수익</TableHead>
                    <TableHead>마지막 활동</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userAnalytics.map((analytics) => (
                    <TableRow key={analytics.user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {analytics.user.full_name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {analytics.user.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            analytics.user.subscription_tier === "premium"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {analytics.user.subscription_tier === "premium" ? (
                            <>
                              <Crown className="mr-1 h-3 w-3" />
                              프리미엄
                            </>
                          ) : (
                            "무료"
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>{analytics.videoCount}개</TableCell>
                      <TableCell>${analytics.totalRevenue}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(analytics.lastActivity)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() =>
                                handleUpdateSubscription(
                                  analytics.user.id,
                                  analytics.user.subscription_tier === "premium"
                                    ? "free"
                                    : "premium"
                                )
                              }
                            >
                              {analytics.user.subscription_tier ===
                              "premium" ? (
                                <>
                                  <UserCheck className="mr-2 h-4 w-4" />
                                  무료로 변경
                                </>
                              ) : (
                                <>
                                  <Crown className="mr-2 h-4 w-4" />
                                  프리미엄으로 변경
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() =>
                                handleDeleteUser(
                                  analytics.user.id,
                                  analytics.user.full_name
                                )
                              }
                              className="text-destructive"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              사용자 삭제
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>최근 활동</CardTitle>
              <CardDescription>
                사용자들의 최근 영상 생성 활동을 확인합니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg"
                  >
                    {getActivityIcon(activity.status)}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.user}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.description}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDate(activity.timestamp)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>영상 생성 상태</CardTitle>
                <CardDescription>
                  현재 시스템의 영상 생성 상태를 모니터링합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">완료된 영상</span>
                  </div>
                  <span className="font-medium">
                    {stats?.completedVideos || 0}개
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">처리 중인 영상</span>
                  </div>
                  <span className="font-medium">
                    {stats?.processingVideos || 0}개
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span className="text-sm">실패한 영상</span>
                  </div>
                  <span className="font-medium">
                    {stats?.failedVideos || 0}개
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>구독 현황</CardTitle>
                <CardDescription>
                  사용자들의 구독 티어 분포를 확인합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Crown className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">프리미엄 사용자</span>
                  </div>
                  <span className="font-medium">
                    {stats?.premiumUsers || 0}명
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">무료 사용자</span>
                  </div>
                  <span className="font-medium">{stats?.freeUsers || 0}명</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">전환율</span>
                  </div>
                  <span className="font-medium">
                    {stats?.totalUsers
                      ? Math.round(
                          ((stats?.premiumUsers || 0) / stats.totalUsers) * 100
                        )
                      : 0}
                    %
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
