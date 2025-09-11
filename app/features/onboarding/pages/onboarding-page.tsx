import { useState, useEffect } from "react";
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
import { Play, Sparkles, Zap, Crown, ArrowRight, Check } from "lucide-react";
import { type User } from "~/lib/database";

const onboardingSteps = [
  {
    title: "AI 숏폼 영상 제작에 오신 것을 환영합니다!",
    description:
      "텍스트만 입력하면 자동으로 매력적인 숏폼 영상을 생성해드립니다.",
    icon: <Sparkles className="h-8 w-8 text-blue-500" />,
    features: [
      "텍스트를 영상으로 자동 변환",
      "다양한 스타일 템플릿 제공",
      "AI 기반 자동 편집",
    ],
  },
  {
    title: "간단한 3단계로 영상 제작",
    description:
      "복잡한 편집 없이 누구나 쉽게 전문적인 영상을 만들 수 있습니다.",
    icon: <Zap className="h-8 w-8 text-green-500" />,
    features: [
      "1단계: 텍스트 입력",
      "2단계: 스타일 선택",
      "3단계: AI 자동 생성",
    ],
  },
  {
    title: "무료로 시작하세요",
    description: "무료 계정으로도 충분히 체험해보실 수 있습니다.",
    icon: <Crown className="h-8 w-8 text-purple-500" />,
    features: [
      "매월 3개 영상 무료 생성",
      "기본 스타일 템플릿 이용",
      "언제든 프리미엄 업그레이드 가능",
    ],
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/dashboard");
    }
  };

  const handleSkip = () => {
    navigate("/dashboard");
  };

  const step = onboardingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Play className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold">ShortForm AI</span>
          </div>
          <Button variant="ghost" onClick={handleSkip}>
            건너뛰기
          </Button>
        </div>

        {/* Progress */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            {onboardingSteps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-8 rounded-full transition-colors ${
                  index <= currentStep ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-6">
              <div className="flex justify-center mb-4">{step.icon}</div>
              <CardTitle className="text-2xl font-bold text-balance">
                {step.title}
              </CardTitle>
              <CardDescription className="text-lg text-balance">
                {step.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {step.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {currentStep === 0 && (
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    안녕하세요, <strong>{user?.full_name}</strong>님! 🎉
                  </p>
                  <Badge variant="secondary" className="mt-2">
                    {user?.subscription_tier === "premium"
                      ? "프리미엄"
                      : "무료"}{" "}
                    계정
                  </Badge>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1"
                  >
                    이전
                  </Button>
                )}
                <Button onClick={handleNext} className="flex-1">
                  {currentStep === onboardingSteps.length - 1 ? (
                    <>
                      시작하기
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    "다음"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
