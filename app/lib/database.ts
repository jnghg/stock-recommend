export interface User {
  id: string
  email: string
  full_name: string
  subscription_tier: "free" | "premium"
  video_credits: number
  created_at: string
  updated_at: string
}

export interface VideoProject {
  id: string
  user_id: string
  title: string
  input_text: string
  style_preset: string
  status: "pending" | "processing" | "completed" | "failed"
  video_url?: string
  thumbnail_url?: string
  duration?: number
  has_watermark: boolean
  created_at: string
  updated_at: string
}

export interface StylePreset {
  id: string
  name: string
  description: string
  thumbnail_url: string
  is_premium: boolean
  created_at: string
}

export interface PaymentTransaction {
  id: string
  user_id: string
  amount: number
  currency: string
  status: "pending" | "completed" | "failed" | "refunded"
  payment_method?: string
  transaction_id?: string
  created_at: string
}

// Mock database functions (will be replaced with Supabase later)
export class MockDatabase {
  private static users: User[] = [
    {
      id: "1",
      email: "demo@example.com",
      full_name: "데모 사용자",
      subscription_tier: "free",
      video_credits: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      email: "demo2@example.com",
      full_name: "데모 사용자 2",
      subscription_tier: "premium",
      video_credits: 10,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  private static videoProjects: VideoProject[] = []

  private static stylePresets: StylePreset[] = [
    {
      id: "1",
      name: "모던 미니멀",
      description: "깔끔하고 현대적인 스타일의 영상. 심플한 디자인과 부드러운 전환 효과가 특징입니다.",
      thumbnail_url: "/modern-minimal-video-style.jpg",
      is_premium: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      name: "비즈니스 프로",
      description: "전문적이고 신뢰감 있는 비즈니스 스타일. 기업 프레젠테이션에 적합합니다.",
      thumbnail_url: "/professional-business-video-style.jpg",
      is_premium: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      name: "캐주얼 브이로그",
      description: "친근하고 편안한 일상 브이로그 스타일. 개인적인 이야기나 일상 공유에 완벽합니다.",
      thumbnail_url: "/casual-vlog-video-style.jpg",
      is_premium: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "4",
      name: "다이나믹 액션",
      description: "역동적이고 에너지 넘치는 액션 스타일. 스포츠나 액티비티 영상에 최적화되어 있습니다.",
      thumbnail_url: "/dynamic-action-video-style.jpg",
      is_premium: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "5",
      name: "엘레간트 럭셔리",
      description: "고급스럽고 우아한 프리미엄 스타일. 럭셔리 브랜드나 고급 제품 소개에 적합합니다.",
      thumbnail_url: "/elegant-luxury-video-style.jpg",
      is_premium: true,
      created_at: new Date().toISOString(),
    },
    {
      id: "6",
      name: "크리에이티브 아트",
      description: "창의적이고 예술적인 아트 스타일. 독특한 시각적 효과와 아티스틱한 표현이 특징입니다.",
      thumbnail_url: "/creative-artistic-video-style.jpg",
      is_premium: true,
      created_at: new Date().toISOString(),
    },
  ]

  private static paymentTransactions: PaymentTransaction[] = []

  // User methods
  public static getUserById(id: string): User | undefined {
    return this.users.find((user) => user.id === id)
  }

  public static getAllUsers(): User[] {
    return this.users
  }

  // VideoProject methods
  public static getVideoProjectById(id: string): VideoProject | undefined {
    return this.videoProjects.find((project) => project.id === id)
  }

  public static getAllVideoProjects(): VideoProject[] {
    return this.videoProjects
  }

  public static getVideoProjectsByUserId(userId: string): VideoProject[] {
    return this.videoProjects.filter((project) => project.user_id === userId)
  }

  public static addVideoProject(project: VideoProject): void {
    this.videoProjects.push(project)
  }

  // StylePreset methods
  public static getStylePresetById(id: string): StylePreset | undefined {
    return this.stylePresets.find((preset) => preset.id === id)
  }

  public static getAllStylePresets(): StylePreset[] {
    return this.stylePresets
  }

  public static getFreeStylePresets(): StylePreset[] {
    return this.stylePresets.filter((preset) => !preset.is_premium)
  }

  public static getPremiumStylePresets(): StylePreset[] {
    return this.stylePresets.filter((preset) => preset.is_premium)
  }

  // PaymentTransaction methods
  public static getPaymentTransactionById(id: string): PaymentTransaction | undefined {
    return this.paymentTransactions.find((transaction) => transaction.id === id)
  }

  public static getAllPaymentTransactions(): PaymentTransaction[] {
    return this.paymentTransactions
  }
}
