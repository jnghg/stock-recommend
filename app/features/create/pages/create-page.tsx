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
import { Textarea } from "~/components/ui/textarea";
import { Label } from "~/components/ui/label";
import { Badge } from "~/components/ui/badge";
import { MockDatabase } from "~/lib/database";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Crown,
  Play,
  Type,
  Palette,
} from "lucide-react";
import type { User } from "~/lib/database";

const steps = [
  { id: 1, title: "텍스트 입력", icon: Type },
  { id: 2, title: "스타일 선택", icon: Palette },
  { id: 3, title: "영상 생성", icon: Sparkles },
];

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [inputText, setInputText] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();

  const stylePresets = MockDatabase.getAllStylePresets();
  const freePresets = MockDatabase.getFreeStylePresets();
  const premiumPresets = MockDatabase.getPremiumStylePresets();

  const handleNext = () => {
    if (currentStep === 1 && inputText.trim()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && selectedStyle) {
      setCurrentStep(3);
      handleGenerate();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // This will be implemented in the next task
    setTimeout(() => {
      navigate(
        "/generate?text=" +
          encodeURIComponent(inputText) +
          "&style=" +
          selectedStyle
      );
    }, 1000);
  };

  const canUseStyle = (styleId: string) => {
    const style = stylePresets.find((s) => s.id === styleId);
    return !style?.is_premium || user?.subscription_tier === "premium";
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
                <Play className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-bold">새 영상 만들기</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary">{user?.video_credits}개 남음</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                      isActive
                        ? "border-blue-600 bg-blue-600 text-white"
                        : isCompleted
                          ? "border-green-600 bg-green-600 text-white"
                          : "border-gray-300 bg-white text-gray-400"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="ml-3">
                    <p
                      className={`text-sm font-medium ${isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-gray-400"}`}
                    >
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-4 ${isCompleted ? "bg-green-600" : "bg-gray-300"}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 1 && (
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  어떤 내용의 영상을 만들고 싶으신가요?
                </CardTitle>
                <CardDescription>
                  텍스트를 입력하면 AI가 자동으로 매력적인 숏폼 영상을
                  생성해드립니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="content">영상 내용</Label>
                  <Textarea
                    id="content"
                    placeholder="예: 오늘 새로 오픈한 카페에 다녀왔어요! 분위기도 좋고 커피도 정말 맛있었습니다. 특히 시그니처 라떼가 인상적이었어요. 다음에 또 가고 싶은 곳이에요."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[120px] resize-none"
                    maxLength={500}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>최소 20자 이상 입력해주세요</span>
                    <span>{inputText.length}/500</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                      💡 팁
                    </h4>
                    <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                      <li>• 구체적인 상황이나 감정을 포함해주세요</li>
                      <li>• 시간, 장소, 인물 등을 명시하면 더 좋아요</li>
                      <li>
                        • 너무 짧거나 긴 내용보다는 적당한 길이가 좋습니다
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
                      ✨ 예시
                    </h4>
                    <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                      <li>• 여행 후기나 맛집 리뷰</li>
                      <li>• 제품 언박싱이나 사용 후기</li>
                      <li>• 일상 이야기나 경험 공유</li>
                    </ul>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={handleNext}
                    disabled={inputText.trim().length < 20}
                    size="lg"
                  >
                    다음 단계
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  영상 스타일을 선택해주세요
                </CardTitle>
                <CardDescription>
                  내용에 맞는 스타일을 선택하면 더욱 매력적인 영상이 완성됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Free Styles */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">무료 스타일</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {freePresets.map((preset) => (
                      <Card
                        key={preset.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedStyle === preset.id
                            ? "ring-2 ring-blue-600 bg-blue-50 dark:bg-blue-950"
                            : ""
                        }`}
                        onClick={() => setSelectedStyle(preset.id)}
                      >
                        <div className="aspect-video bg-muted relative overflow-hidden">
                          <img
                            src={preset.thumbnail_url || "/placeholder.svg"}
                            alt={preset.name}
                            className="w-full h-full object-cover"
                          />
                          {selectedStyle === preset.id && (
                            <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                <ArrowRight className="h-4 w-4 text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h4 className="font-medium">{preset.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {preset.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Premium Styles */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Crown className="h-5 w-5 text-yellow-500" />
                    <h3 className="text-lg font-semibold">프리미엄 스타일</h3>
                    {user?.subscription_tier === "free" && (
                      <Badge
                        variant="outline"
                        className="text-yellow-600 border-yellow-600"
                      >
                        업그레이드 필요
                      </Badge>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {premiumPresets.map((preset) => {
                      const canUse = canUseStyle(preset.id);
                      return (
                        <Card
                          key={preset.id}
                          className={`transition-all ${
                            canUse
                              ? `cursor-pointer hover:shadow-md ${
                                  selectedStyle === preset.id
                                    ? "ring-2 ring-blue-600 bg-blue-50 dark:bg-blue-950"
                                    : ""
                                }`
                              : "opacity-60 cursor-not-allowed"
                          }`}
                          onClick={() => canUse && setSelectedStyle(preset.id)}
                        >
                          <div className="aspect-video bg-muted relative overflow-hidden">
                            <img
                              src={preset.thumbnail_url || "/placeholder.svg"}
                              alt={preset.name}
                              className="w-full h-full object-cover"
                            />
                            {!canUse && (
                              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                <Crown className="h-8 w-8 text-yellow-500" />
                              </div>
                            )}
                            {selectedStyle === preset.id && canUse && (
                              <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <ArrowRight className="h-4 w-4 text-white" />
                                </div>
                              </div>
                            )}
                          </div>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium">{preset.name}</h4>
                              <Crown className="h-4 w-4 text-yellow-500" />
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {preset.description}
                            </p>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    이전 단계
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!selectedStyle}
                    size="lg"
                  >
                    영상 생성하기
                    <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
