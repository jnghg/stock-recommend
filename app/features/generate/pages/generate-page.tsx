import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";
import { Badge } from "~/components/ui/badge";
import { MockDatabase } from "~/lib/database";
import {
  ArrowLeft,
  Download,
  Play,
  Share2,
  Sparkles,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";

export default function GeneratePage() {
  const [project, setProject] = useState<any>(null);
  const [progress, setProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const searchParams = useSearchParams();

  const text = searchParams[0].get("text");
  const styleId = searchParams[0].get("style");

  const startGeneration = async () => {
    console.log("startGeneration");
  };

  const pollProjectStatus = async (projectId: string, token: string) => {
    console.log("pollProjectStatus");
  };

  const generateTitleFromText = (text: string): string => {
    console.log("generateTitleFromText");
    return text;
  };

  const handleDownload = () => {
    console.log("handleDownload");
  };

  const handleShare = () => {
    console.log("handleShare");
  };

  const getStyleName = (styleId: string) => {
    const style = MockDatabase.getStylePresetById(styleId);
    return style?.name || "알 수 없는 스타일";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              대시보드
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold">AI 영상 생성</span>
            </div>
            <div />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {error ? (
            <Card className="border-red-200 bg-red-50 dark:bg-red-950">
              <CardHeader className="text-center">
                <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <CardTitle className="text-red-700 dark:text-red-300">
                  생성 실패
                </CardTitle>
                <CardDescription className="text-red-600 dark:text-red-400">
                  {error}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-4">
                  <Button onClick={() => navigate("/create")} variant="outline">
                    다시 시도하기
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : isGenerating ? (
            <Card>
              <CardHeader className="text-center">
                <Loader2 className="h-12 w-12 text-blue-500 mx-auto mb-4 animate-spin" />
                <CardTitle>AI가 영상을 생성하고 있습니다</CardTitle>
                <CardDescription>
                  잠시만 기다려주세요. 보통 1-2분 정도 소요됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>진행률</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">생성 정보</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>스타일:</span>
                      <Badge variant="secondary">
                        {getStyleName(styleId || "")}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>워터마크:</span>
                      <Badge variant={"default"}>{"포함"}</Badge>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    생성이 완료되면 자동으로 결과를 보여드립니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : project ? (
            <Card>
              <CardHeader className="text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <CardTitle>영상 생성 완료!</CardTitle>
                <CardDescription>
                  AI가 생성한 숏폼 영상을 확인해보세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Video Preview */}
                <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <Play className="h-16 w-16" />
                    </div>
                  )}
                  {project.has_watermark && (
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

                {/* Video Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">제목</p>
                    <p className="font-medium">{project.title}</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">길이</p>
                    <p className="font-medium">{project.duration}초</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button onClick={handleDownload} className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    다운로드
                  </Button>
                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="flex-1 bg-transparent"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    공유하기
                  </Button>
                </div>

                <div className="text-center">
                  <Button variant="outline" onClick={() => navigate("/create")}>
                    새 영상 만들기
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
