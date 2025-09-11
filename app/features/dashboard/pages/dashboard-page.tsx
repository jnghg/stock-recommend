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
import { Progress } from "~/components/ui/progress";
import { MockDatabase, type User, type VideoProject } from "~/lib/database";
import {
  Play,
  Plus,
  Video,
  Crown,
  Settings,
  LogOut,
  Sparkles,
  Clock,
  Download,
  MoreVertical,
  Eye,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";

export default function DashboardPage() {
  const [userProjects, setUserProjects] = useState<VideoProject[]>([]);
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(
    null
  );
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();
  const handleCreateNew = () => {
    console.log("create new");
  };

  const handleSignOut = async () => {
    console.log("sign out");
  };

  const handlePreview = (project: VideoProject) => {
    setSelectedProject(project);
    setIsPreviewOpen(true);
  };

  const handleDownload = (project: VideoProject) => {
    if (project.video_url) {
      alert("다운로드 기능은 실제 구현에서 제공됩니다.");
    }
  };

  const handleDelete = (projectId: string) => {
    if (confirm("정말로 이 프로젝트를 삭제하시겠습니까?")) {
      // In real implementation, this would call an API
      const updatedProjects = userProjects.filter((p) => p.id !== projectId);
      setUserProjects(updatedProjects);
    }
  };

  const getStatusBadge = (status: VideoProject["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="default">완료</Badge>;
      case "processing":
        return <Badge variant="secondary">처리중</Badge>;
      case "failed":
        return <Badge variant="destructive">실패</Badge>;
      default:
        return <Badge variant="outline">대기중</Badge>;
    }
  };

  const getStyleName = (styleId: string) => {
    const style = MockDatabase.getStylePresetById(styleId);
    return style?.name || "알 수 없는 스타일";
  };

  const usagePercentage = ((3 - (user?.video_credits || 0)) / 3) * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Play className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold">ShortForm AI</span>
            </div>

            <div className="flex items-center gap-4">
              <Badge
                variant={
                  user?.subscription_tier === "premium"
                    ? "default"
                    : "secondary"
                }
              >
                {user?.subscription_tier === "premium" ? (
                  <>
                    <Crown className="mr-1 h-3 w-3" />
                    프리미엄
                  </>
                ) : (
                  "무료"
                )}
              </Badge>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {user?.full_name.charAt(0)}
                        </span>
                      </div>
                      <span className="hidden sm:block">{user?.full_name}</span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    설정
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8">
          {/* Welcome Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-balance">
                안녕하세요, {user?.full_name}님!
              </h1>
              <p className="text-muted-foreground mt-1">
                오늘도 멋진 숏폼 영상을 만들어보세요.
              </p>
            </div>
            <Button
              onClick={handleCreateNew}
              size="lg"
              className="sm:w-auto"
              disabled={(user?.video_credits || 0) <= 0}
            >
              <Plus className="mr-2 h-4 w-4" />새 영상 만들기
              {(user?.video_credits || 0) <= 0 && " (크레딧 부족)"}
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  이번 달 사용량
                </CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {3 - (user?.video_credits || 0)}/3
                </div>
                <Progress value={usagePercentage} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  {user?.video_credits}개 남음
                  {user?.subscription_tier === "free" &&
                    " • 프리미엄으로 업그레이드하여 무제한 이용"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  총 제작 영상
                </CardTitle>
                <Sparkles className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {userProjects.length || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  완료:{" "}
                  {userProjects.filter((p) => p.status === "completed").length}
                  개
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  평균 제작 시간
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2분</div>
                <p className="text-xs text-muted-foreground mt-2">
                  AI 자동 생성으로 빠른 제작
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Projects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>내 프로젝트</CardTitle>
                  <CardDescription>
                    제작한 영상들을 관리하고 다운로드하세요.
                  </CardDescription>
                </div>
                {userProjects.length > 0 && (
                  <Button variant="outline" size="sm">
                    전체보기
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {userProjects.length === 0 ? (
                <div className="text-center py-12">
                  <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    아직 제작한 영상이 없습니다.
                  </p>
                  <Button
                    onClick={handleCreateNew}
                    disabled={(user?.video_credits || 0) <= 0}
                  >
                    첫 번째 영상 만들기
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userProjects.map((project) => (
                    <Card key={project.id} className="overflow-hidden">
                      <div className="aspect-video bg-muted relative">
                        <img
                          src={
                            project.thumbnail_url ||
                            "/placeholder.svg?height=200&width=300&query=video thumbnail"
                          }
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        {project.status === "processing" && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <div className="text-white text-sm">처리 중...</div>
                          </div>
                        )}
                        {project.status === "completed" && (
                          <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button
                              size="sm"
                              className="rounded-full"
                              onClick={() => handlePreview(project)}
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                        {project.has_watermark && (
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            ShortForm AI
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                              {getStatusBadge(project.status)}
                              {project.duration && project.duration > 0 && (
                                <span>{project.duration}초</span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {getStyleName(project.style_preset)}
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {project.status === "completed" && (
                                <>
                                  <DropdownMenuItem
                                    onClick={() => handlePreview(project)}
                                  >
                                    <Eye className="mr-2 h-4 w-4" />
                                    미리보기
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleDownload(project)}
                                  >
                                    <Download className="mr-2 h-4 w-4" />
                                    다운로드
                                  </DropdownMenuItem>
                                </>
                              )}
                              <DropdownMenuItem
                                onClick={() => handleDelete(project.id)}
                                className="text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                삭제
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Video Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProject?.title}</DialogTitle>
            <DialogDescription>
              {selectedProject && getStyleName(selectedProject.style_preset)} •{" "}
              {selectedProject?.duration}초
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                <img
                  src={
                    selectedProject.thumbnail_url ||
                    "/placeholder.svg?height=400&width=600&query=video preview"
                  }
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                {selectedProject.has_watermark && (
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    ShortForm AI
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="lg" className="rounded-full w-16 h-16">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">원본 텍스트</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedProject.input_text}
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => handleDownload(selectedProject)}
                  className="flex-1"
                >
                  <Download className="mr-2 h-4 w-4" />
                  다운로드
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  공유하기
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
