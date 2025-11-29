"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  Wind,
  Send,
  Mic,
  MicOff,
  MapPin,
  History,
  Plus,
  Trash2,
  Moon,
  Settings,
  Globe,
  Loader2,
  Menu,
  X,
  MessageSquare,
  Sparkles,
  Heart,
  Shirt,
  Droplets,
  Dumbbell,
  Thermometer,
  Gauge,
  CloudSun,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Language = "en" | "ja"
type Theme = "light" | "dark"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  language: Language
}

interface ChatSession {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

const translations = {
  en: {
    title: "DayMate",
    subtitle: "Get personalized suggestions based on weather",
    placeholder: "Ask about weather, outfits, health tips...",
    voicePlaceholder: "Tap mic to speak...",
    send: "Send",
    listening: "Listening...",
    newChat: "New Chat",
    clearChat: "Clear Chat",
    clearAll: "Clear All",
    history: "Chat History",
    settings: "Settings",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    language: "Language",
    english: "English",
    japanese: "Japanese",
    currentLocation: "Use Current Location",
    enterLocation: "Enter location...",
    getWeather: "Get Weather",
    noHistory: "No chat history yet",
    welcome:
      "Welcome! I'm your Weather AI Assistant DayMate. Enter a location or use your current location to get started with personalized weather-based suggestions.",
    categories: {
      health: "Health Tips",
      skincare: "Skin Care",
      outfit: "Outfit Ideas",
      sports: "Sports & Activities",
    },
    quickActions: {
      health: "Give me health tips for today's weather",
      skincare: "What skincare routine should I follow today?",
      outfit: "Suggest an outfit for today's weather",
      sports: "What sports or activities are good for today?",
    },
    weatherLabels: {
      feelsLike: "Feels Like",
      humidity: "Humidity",
      wind: "Wind",
      pressure: "Pressure",
    },
  },
  ja: {
    title: "デイメイト",
    subtitle: "天気に基づいたパーソナライズされた提案",
    placeholder: "天気、服装、健康のヒントについて聞いてください...",
    voicePlaceholder: "マイクをタップして話す...",
    send: "送信",
    listening: "聞いています...",
    newChat: "新しいチャット",
    clearChat: "チャットをクリア",
    clearAll: "すべて削除",
    history: "チャット履歴",
    settings: "設定",
    theme: "テーマ",
    light: "ライト",
    dark: "ダーク",
    language: "言語",
    english: "英語",
    japanese: "日本語",
    currentLocation: "現在地を使用",
    enterLocation: "場所を入力...",
    getWeather: "天気を取得",
    noHistory: "チャット履歴はまだありません",
    welcome:
      "ようこそ！私は天気AIアシスタント「デイメイト」です。場所を入力するか、現在地を使用して、天気に基づいたパーソナライズされたおすすめをご利用ください。",
    categories: {
      health: "健康のヒント",
      skincare: "スキンケア",
      outfit: "服装のアイデア",
      sports: "スポーツ・活動",
    },
    quickActions: {
      health: "今日の天気に合った健康のヒントを教えて",
      skincare: "今日のスキンケアルーティンを教えて",
      outfit: "今日の天気に合った服装を提案して",
      sports: "今日の天気に適したスポーツや活動は何ですか？",
    },
    weatherLabels: {
      feelsLike: "体感温度",
      humidity: "湿度",
      wind: "風速",
      pressure: "気圧",
    },
  },
}

interface SuggestionCardProps {
  icon: React.ReactNode
  title: string
  content: string
  gradient: string
  iconBg: string
}

function SuggestionCard({ icon, title, content, gradient, iconBg }: SuggestionCardProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden border shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]",
        gradient,
      )}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", iconBg)}>{icon}</div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold mb-2">{title}</h4>
            <div className="text-sm leading-relaxed whitespace-pre-wrap">{content}</div>
          </div>
        </div>
      </div>
    </Card>
  )
}

function WeatherCard({ weatherData, language }: { weatherData: any; language: Language }) {
  const t = translations[language]

  const getWeatherIcon = (condition?: string) => {
    if (!condition) return <Sun className="h-12 w-12 text-sky-300" />
    const c = condition.toLowerCase()
    if (c.includes("rain")) return <CloudRain className="h-12 w-12 text-blue-400" />
    if (c.includes("cloud")) return <Cloud className="h-12 w-12 text-gray-400" />
    if (c.includes("snow")) return <Snowflake className="h-12 w-12 text-cyan-300" />
    if (c.includes("wind")) return <Wind className="h-12 w-12 text-teal-400" />
    return <Sun className="h-12 w-12 text-sky-300" />
  }

  const getWeatherGradient = (condition?: string) => {
    if (!condition) return "from-sky-400 via-blue-400 to-cyan-500"
    const c = condition.toLowerCase()
    if (c.includes("rain")) return "from-blue-500 via-blue-600 to-indigo-600"
    if (c.includes("cloud")) return "from-slate-400 via-gray-500 to-slate-600"
    if (c.includes("snow")) return "from-cyan-300 via-blue-300 to-indigo-400"
    if (c.includes("wind")) return "from-teal-400 via-cyan-500 to-blue-500"
    return "from-sky-400 via-blue-400 to-cyan-500"
  }

  return (
    <div className="p-4">
      <Card
        className={cn(
          "mx-auto max-w-lg overflow-hidden border-0 shadow-xl",
          "bg-gradient-to-br",
          getWeatherGradient(weatherData.weather?.[0]?.main),
        )}
      >
        <div className="p-6 text-white">
          {/* Location and main weather */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="h-4 w-4 opacity-80" />
                <h3 className="text-xl font-bold">{weatherData.name}</h3>
              </div>
              <p className="text-white/80 capitalize text-sm">{weatherData.weather?.[0]?.description}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              {getWeatherIcon(weatherData.weather?.[0]?.main)}
            </div>
          </div>

          {/* Temperature */}
          <div className="text-center mb-6">
            <span className="text-7xl font-extralight tracking-tighter">{Math.round(weatherData.main?.temp)}</span>
            <span className="text-3xl font-light">°C</span>
          </div>

          {/* Weather details grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Thermometer className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-white/70">{t.weatherLabels.feelsLike}</p>
                <p className="font-semibold">{Math.round(weatherData.main?.feels_like)}°C</p>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Droplets className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-white/70">{t.weatherLabels.humidity}</p>
                <p className="font-semibold">{weatherData.main?.humidity}%</p>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Wind className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-white/70">{t.weatherLabels.wind}</p>
                <p className="font-semibold">{weatherData.wind?.speed} m/s</p>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Gauge className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-white/70">{t.weatherLabels.pressure}</p>
                <p className="font-semibold">{weatherData.main?.pressure} hPa</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

function parseAISuggestions(content: string, messageLanguage: Language) {
  const sections: { type: string; content: string }[] = []

  const patterns = [
    {
      type: "health",
      patterns: [
        /\*\*(?:1[.)]?\s*)?Health\s*Tips?\*\*/i,
        /\*\*(?:1[.)]?\s*)?健康(?:の)?(?:ヒント|アドバイス|のヒント)\*\*/i,
        /#{1,3}\s*(?:1[.)]?\s*)?Health/i,
        /#{1,3}\s*(?:1[.)]?\s*)?健康/i,
      ],
    },
    {
      type: "skincare",
      patterns: [
        /\*\*(?:2[.)]?\s*)?Skin\s*Care?\*\*/i,
        /\*\*(?:2[.)]?\s*)?スキンケア\*\*/i,
        /#{1,3}\s*(?:2[.)]?\s*)?Skin/i,
        /#{1,3}\s*(?:2[.)]?\s*)?スキンケア/i,
      ],
    },
    {
      type: "outfit",
      patterns: [
        /\*\*(?:3[.)]?\s*)?Outfit\s*(?:Recommendations?)?\*\*/i,
        /\*\*(?:3[.)]?\s*)?服装(?:の)?(?:推奨|アイデア|提案)?\*\*/i,
        /#{1,3}\s*(?:3[.)]?\s*)?Outfit/i,
        /#{1,3}\s*(?:3[.)]?\s*)?服装/i,
      ],
    },
    {
      type: "sports",
      patterns: [
        /\*\*(?:4[.)]?\s*)?Sports?\s*(?:&|and)?\s*(?:Activities|Outdoor)?\*\*/i,
        /\*\*(?:4[.)]?\s*)?スポーツ(?:・|／)?(?:活動|屋外活動)?\*\*/i,
        /#{1,3}\s*(?:4[.)]?\s*)?Sports/i,
        /#{1,3}\s*(?:4[.)]?\s*)?スポーツ/i,
      ],
    },
  ]

  const remainingContent = content
  const foundSections: { type: string; start: number; content: string }[] = []

  for (const { type, patterns: typePatterns } of patterns) {
    for (const pattern of typePatterns) {
      const match = remainingContent.match(pattern)
      if (match && match.index !== undefined) {
        foundSections.push({
          type,
          start: match.index,
          content: "",
        })
        break
      }
    }
  }

  foundSections.sort((a, b) => a.start - b.start)

  for (let i = 0; i < foundSections.length; i++) {
    const currentStart = foundSections[i].start
    const nextStart = i < foundSections.length - 1 ? foundSections[i + 1].start : content.length

    let sectionContent = content.slice(currentStart, nextStart)

    sectionContent = sectionContent.replace(/^.*?\n/, "").trim()
    sectionContent = sectionContent
      .replace(/^\*+\s*/gm, "• ")
      .replace(/^-\s*/gm, "• ")
      .replace(/\*\*/g, "")
      .replace(/^\d+\.\s*/gm, "")
      .trim()

    foundSections[i].content = sectionContent
  }

  return foundSections.filter((s) => s.content.length > 0)
}

function FormattedAIResponse({ content, messageLanguage }: { content: string; messageLanguage: Language }) {
  const sections = parseAISuggestions(content, messageLanguage)

  if (sections.length === 0) {
    return <div className="whitespace-pre-wrap text-sm leading-relaxed">{content}</div>
  }

  const sectionConfig = {
    health: {
      icon: <Heart className="h-5 w-5 text-white" />,
      title: messageLanguage === "ja" ? "健康のヒント" : "Health Tips",
      gradient: "bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-900 dark:text-rose-50 dark:border-rose-800",
      iconBg: "bg-gradient-to-br from-rose-500 to-red-500",
    },
    skincare: {
      icon: <Droplets className="h-5 w-5 text-white" />,
      title: messageLanguage === "ja" ? "スキンケア" : "Skin Care",
      gradient: "bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-900 dark:text-sky-50 dark:border-sky-800",
      iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    },
    outfit: {
      icon: <Shirt className="h-5 w-5 text-white" />,
      title: messageLanguage === "ja" ? "服装の提案" : "Outfit Recommendations",
      gradient:
        "bg-violet-50 text-violet-900 border-violet-200 dark:bg-violet-900 dark:text-violet-50 dark:border-violet-800",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    },
    sports: {
      icon: <Dumbbell className="h-5 w-5 text-white" />,
      title: messageLanguage === "ja" ? "スポーツ・活動" : "Sports & Activities",
      gradient:
        "bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-50 dark:border-emerald-800",
      iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    },
  }

  return (
    <div className="space-y-3 w-full">
      {sections.map((section, index) => {
        const config = sectionConfig[section.type as keyof typeof sectionConfig]
        if (!config) return null

        return (
          <SuggestionCard
            key={index}
            icon={config.icon}
            title={config.title}
            content={section.content}
            gradient={config.gradient}
            iconBg={config.iconBg}
          />
        )
      })}
    </div>
  )
}

export default function WeatherChatbot() {
  const [theme, setTheme] = useState<Theme>("light")
  const [language, setLanguage] = useState<Language>("en")
  const [location, setLocation] = useState("")
  const [weatherData, setWeatherData] = useState<any>(null)
  const [isLoadingWeather, setIsLoadingWeather] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([])
  const [currentSessionId, setCurrentSessionId] = useState<string>("")
  const [showSidebar, setShowSidebar] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const recognitionRef = useRef<any>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const t = translations[language]

  useEffect(() => {
    const savedTheme = localStorage.getItem("weather-chat-theme") as Theme
    const savedLanguage = localStorage.getItem("weather-chat-language") as Language
    const savedSessions = localStorage.getItem("weather-chat-sessions")

    if (savedTheme) setTheme(savedTheme)
    if (savedLanguage) setLanguage(savedLanguage)
    if (savedSessions) {
      try {
        setChatSessions(JSON.parse(savedSessions))
      } catch (e) {
        console.error("Failed to parse chat sessions")
      }
    }

    if (!currentSessionId) {
      createNewSession()
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("weather-chat-theme", theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem("weather-chat-language", language)
  }, [language])

  useEffect(() => {
    if (chatSessions.length > 0) {
      localStorage.setItem("weather-chat-sessions", JSON.stringify(chatSessions))
    }
  }, [chatSessions])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: language === "en" ? "New Chat" : "新しいチャット",
      messages: [],
      createdAt: new Date(),
    }
    setChatSessions((prev) => [newSession, ...prev])
    setCurrentSessionId(newSession.id)
    setMessages([])
    setWeatherData(null)
  }

  const clearCurrentChat = () => {
    setMessages([])
    // Update the session to clear its messages
    setChatSessions((prev) =>
      prev.map((session) =>
        session.id === currentSessionId
          ? { ...session, messages: [], title: language === "en" ? "New Chat" : "新しいチャット" }
          : session,
      ),
    )
  }

  const clearAllChats = () => {
    setChatSessions([])
    setCurrentSessionId("")
    setMessages([])
    setWeatherData(null)
  }

  const loadSession = (session: ChatSession) => {
    setCurrentSessionId(session.id)
    setMessages(session.messages)
    setShowSidebar(false)
  }

  const getWeatherContext = useCallback(() => {
    if (!weatherData) return ""
    return language === "en"
      ? `Current weather in ${weatherData.name}: ${weatherData.weather[0].description}, temperature ${Math.round(weatherData.main.temp)}°C, feels like ${Math.round(weatherData.main.feels_like)}°C, humidity ${weatherData.main.humidity}%, wind ${weatherData.wind.speed} m/s.`
      : `${weatherData.name}の現在の天気：${weatherData.weather[0].description}、気温${Math.round(weatherData.main.temp)}°C、体感温度${Math.round(weatherData.main.feels_like)}°C、湿度${weatherData.main.humidity}%、風速${weatherData.wind.speed}m/s。`
  }, [weatherData, language])

  const sendMessageToAI = useCallback(
    async (userMessage: string) => {
      const currentLanguage = language

      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        content: userMessage,
        language: currentLanguage,
      }

      setMessages((prev) => [...prev, userMsg])
      setIsLoading(true)

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...messages, userMsg].map((m) => ({
              role: m.role,
              content: m.content,
            })),
            language: currentLanguage,
            weatherContext: getWeatherContext(),
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to get response")
        }

        const reader = response.body?.getReader()
        if (!reader) throw new Error("No reader")

        const decoder = new TextDecoder()
        let assistantContent = ""
        const assistantId = (Date.now() + 1).toString()

        setMessages((prev) => [...prev, { id: assistantId, role: "assistant", content: "", language: currentLanguage }])

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split("\n").filter((line) => line.trim())

          for (const line of lines) {
            if (line.startsWith("0:")) {
              try {
                const text = JSON.parse(line.slice(2))
                assistantContent += text
                setMessages((prev) => prev.map((m) => (m.id === assistantId ? { ...m, content: assistantContent } : m)))
              } catch (e) {
                // Ignore parse errors
              }
            }
          }
        }

        setChatSessions((prev) =>
          prev.map((session) =>
            session.id === currentSessionId
              ? {
                  ...session,
                  messages: [
                    ...session.messages,
                    userMsg,
                    {
                      id: assistantId,
                      role: "assistant" as const,
                      content: assistantContent,
                      language: currentLanguage,
                    },
                  ],
                  title:
                    session.messages.length === 0
                      ? userMessage.slice(0, 30) + (userMessage.length > 30 ? "..." : "")
                      : session.title,
                }
              : session,
          ),
        )
      } catch (error) {
        console.error("Error sending message:", error)
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content:
              language === "en"
                ? "Sorry, I encountered an error. Please try again."
                : "申し訳ありませんが、エラーが発生しました。もう一度お試しください。",
            language: language,
          },
        ])
      } finally {
        setIsLoading(false)
      }
    },
    [messages, language, getWeatherContext, currentSessionId],
  )

  const getCurrentLocation = () => {
    setIsLoadingWeather(true)
    if (!navigator.geolocation) {
      alert(
        language === "en"
          ? "Geolocation is not supported by this browser."
          : "このブラウザでは位置情報がサポートされていません。",
      )
      setIsLoadingWeather(false)
      return
    }

    let bestPosition: GeolocationPosition | null = null
    let watchId: number | null = null
    let timeoutId: NodeJS.Timeout | null = null

    const cleanup = () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId)
      }
    }

    const processPosition = async (position: GeolocationPosition) => {
      const { latitude, longitude, accuracy } = position.coords
      console.log("[v0] GPS coordinates:", latitude, longitude)
      console.log("[v0] GPS accuracy (meters):", accuracy)

      cleanup()

      // If accuracy is still poor after GPS attempt, warn user
      if (accuracy > 1000) {
        const confirmUse = window.confirm(
          language === "en"
            ? `Location accuracy is ${Math.round(accuracy)}m. This might be IP-based location. For precise GPS location:\n\n1. Enable GPS/Location Services on your device\n2. Allow "Precise Location" in browser permissions\n3. Try outdoors for better GPS signal\n\nUse this location anyway?`
            : `位置精度は${Math.round(accuracy)}mです。IP基盤の位置情報の可能性があります。正確なGPS位置情報を取得するには：\n\n1. デバイスのGPS/位置情報サービスを有効にする\n2. ブラウザで「正確な位置情報」を許可する\n3. より良いGPS信号のために屋外で試す\n\nこの位置情報を使用しますか？`,
        )
        if (!confirmUse) {
          setIsLoadingWeather(false)
          return
        }
      }

      await fetchWeather(undefined, latitude, longitude)
    }

    // Use watchPosition to get improving accuracy over time
    watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { accuracy } = position.coords
        console.log("[v0] Received position with accuracy:", accuracy, "meters")

        // Keep the most accurate position
        if (!bestPosition || accuracy < bestPosition.coords.accuracy) {
          bestPosition = position
          console.log("[v0] New best accuracy:", accuracy, "meters")
        }

        // If we get good GPS accuracy (under 100m), use it immediately
        if (accuracy < 100) {
          console.log("[v0] Got precise GPS location!")
          processPosition(position)
        }
      },
      (error) => {
        console.error("[v0] Geolocation error:", error)
        cleanup()

        let errorMessage = language === "en" ? "Could not get your location. " : "位置情報を取得できませんでした。"

        if (error.code === error.PERMISSION_DENIED) {
          errorMessage +=
            language === "en"
              ? "Please allow location access in your browser settings and enable 'Precise Location'."
              : "ブラウザの設定で位置情報へのアクセスを許可し、「正確な位置情報」を有効にしてください。"
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage +=
            language === "en"
              ? "GPS is unavailable. Please enable Location Services on your device."
              : "GPSが利用できません。デバイスの位置情報サービスを有効にしてください。"
        } else if (error.code === error.TIMEOUT) {
          errorMessage +=
            language === "en"
              ? "GPS timed out. Please try outdoors or enable device GPS."
              : "GPSがタイムアウトしました。屋外で試すか、デバイスのGPSを有効にしてください。"
        }

        alert(errorMessage)
        setIsLoadingWeather(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 60000, // 60 second timeout for GPS
        maximumAge: 0,
      },
    )

    // After 10 seconds, use the best position we have
    timeoutId = setTimeout(() => {
      console.log("[v0] GPS timeout - using best available position")
      if (bestPosition) {
        processPosition(bestPosition)
      } else {
        cleanup()
        alert(
          language === "en"
            ? "Could not get GPS location. Please ensure:\n\n1. GPS/Location Services is enabled on your device\n2. Browser has permission for 'Precise Location'\n3. You are in an area with GPS signal"
            : "GPS位置情報を取得できませんでした。以下を確認してください：\n\n1. デバイスのGPS/位置情報サービスが有効\n2. ブラウザに「正確な位置情報」の権限がある\n3. GPS信号のある場所にいる",
        )
        setIsLoadingWeather(false)
      }
    }, 10000)
  }

  const fetchWeather = async (city?: string, lat?: number, lon?: number) => {
    setIsLoadingWeather(true)
    try {
      const params = new URLSearchParams()
      if (city) params.append("city", city)
      if (lat !== undefined) params.append("lat", lat.toString())
      if (lon !== undefined) params.append("lon", lon.toString())
      params.append("lang", language)

      const response = await fetch(`/api/weather?${params}`)
      const data = await response.json()

      if (data.error) {
        console.error("Weather API error:", data.error)
        return
      }

      setWeatherData(data)
      setLocation(data.name)
    } catch (error) {
      console.error("Failed to fetch weather:", error)
    } finally {
      setIsLoadingWeather(false)
    }
  }

  const startVoiceRecognition = useCallback(() => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert(
        language === "en"
          ? "Speech recognition not supported in this browser"
          : "このブラウザでは音声認識がサポートされていません",
      )
      return
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.continuous = true
    recognitionRef.current.interimResults = true
    recognitionRef.current.lang = language === "ja" ? "ja-JP" : "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
    }

    recognitionRef.current.onresult = (event: any) => {
      let finalTranscript = ""
      let interimTranscript = ""

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          finalTranscript += result[0].transcript + " "
        } else {
          interimTranscript += result[0].transcript
        }
      }

      setInputValue((finalTranscript + interimTranscript).trim())
    }

    recognitionRef.current.onerror = (event: any) => {
      if (event.error === "no-speech" || event.error === "aborted") {
        setIsListening(false)
        return
      }
      if (event.error === "not-allowed") {
        alert(
          language === "en"
            ? "Microphone access denied. Please allow microphone access."
            : "マイクへのアクセスが拒否されました。マイクへのアクセスを許可してください。",
        )
      }
      setIsListening(false)
    }

    recognitionRef.current.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current.start()
  }, [language])

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const handleSendMessage = () => {
    if (!inputValue.trim() || isLoading) return
    sendMessageToAI(inputValue)
    setInputValue("")
  }

  const handleQuickAction = (action: keyof typeof t.quickActions) => {
    if (isLoading) return
    sendMessageToAI(t.quickActions[action])
  }

  const quickActionButtons = [
    { key: "health" as const, icon: Heart, color: "text-red-500" },
    { key: "skincare" as const, icon: Droplets, color: "text-blue-500" },
    { key: "outfit" as const, icon: Shirt, color: "text-purple-500" },
    { key: "sports" as const, icon: Dumbbell, color: "text-green-500" },
  ]

  return (
    <div className={cn("min-h-screen bg-background text-foreground transition-colors duration-300")}>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setShowSidebar(!showSidebar)}>
              {showSidebar ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-2">
                <CloudSun className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">{t.title}</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">{t.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCurrentChat}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{t.clearChat}</span>
              </Button>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("en")}>
                  <span className={cn(language === "en" && "font-semibold")}>EN {t.english}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ja")}>
                  <span className={cn(language === "ja" && "font-semibold")}>JP {t.japanese}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={createNewSession}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.newChat}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={clearCurrentChat}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  {t.clearChat}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={clearAllChats}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  {t.clearAll}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowSidebar(true)}>
                  <History className="mr-2 h-4 w-4" />
                  {t.history}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        <aside
          className={cn(
            "fixed inset-y-16 left-0 z-40 w-72 transform border-r border-border bg-background transition-transform duration-300 md:relative md:inset-y-0 md:translate-x-0",
            showSidebar ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-full flex-col">
            <div className="border-b border-border p-4">
              <Button className="w-full" onClick={createNewSession}>
                <Plus className="mr-2 h-4 w-4" />
                {t.newChat}
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">{t.history}</h3>
                {chatSessions.length > 0 && (
                  <button
                    onClick={() => {
                      setChatSessions([])
                      localStorage.removeItem("weather-chat-sessions")
                      createNewSession()
                    }}
                    className="flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-destructive/20 hover:text-destructive transition-colors"
                    title={t.clearAll}
                  >
                    <Trash2 className="h-3 w-3" />
                    {t.clearAll}
                  </button>
                )}
              </div>
              {chatSessions.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t.noHistory}</p>
              ) : (
                <div className="space-y-2">
                  {chatSessions.map((session) => (
                    <div
                      key={session.id}
                      className={cn(
                        "group flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent",
                        currentSessionId === session.id && "bg-accent",
                      )}
                    >
                      <button onClick={() => loadSession(session)} className="flex flex-1 items-center gap-2 text-left">
                        <MessageSquare className="h-4 w-4 shrink-0" />
                        <span className="truncate">{session.title}</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          const updated = chatSessions.filter((s) => s.id !== session.id)
                          setChatSessions(updated)
                          localStorage.setItem("weather-chat-sessions", JSON.stringify(updated))
                          if (currentSessionId === session.id) {
                            createNewSession()
                          }
                        }}
                        className="p-1.5 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-all"
                        title={language === "ja" ? "削除" : "Delete"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </aside>

        {showSidebar && (
          <div
            className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
            onClick={() => setShowSidebar(false)}
          />
        )}

        <main className="flex flex-1 flex-col">
          <div className="border-b border-border bg-muted/30 p-3">
            <div className="mx-auto max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-1 min-w-[200px] gap-2">
                  <Input
                    placeholder={t.enterLocation}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && fetchWeather(location)}
                    className="flex-1"
                  />
                  <Button onClick={() => fetchWeather(location)} disabled={isLoadingWeather || !location} size="sm">
                    {isLoadingWeather ? <Loader2 className="h-4 w-4 animate-spin" /> : t.getWeather}
                  </Button>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-transparent"
                  onClick={getCurrentLocation}
                  disabled={isLoadingWeather}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  {t.currentLocation}
                </Button>
              </div>
            </div>
          </div>

          {weatherData && <WeatherCard weatherData={weatherData} language={language} />}

          <ScrollArea ref={scrollRef} className="flex-1 p-4">
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-4">
                    <CloudSun className="h-8 w-8 text-white" />
                  </div>
                  <p className="max-w-md text-muted-foreground">{t.welcome}</p>
                </div>
              )}

              {messages.map((message) => (
                <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
                  {message.role === "user" ? (
                    <div className="max-w-[85%] rounded-2xl bg-primary px-4 py-3 text-primary-foreground shadow-md">
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
                    </div>
                  ) : (
                    <div className="w-full max-w-full">
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <FormattedAIResponse content={message.content} messageLanguage={message.language || "en"} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <Card className="bg-muted/50 border-0 shadow-md">
                      <div className="flex items-center gap-3 px-4 py-3">
                        <div className="flex gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {language === "en" ? "Generating suggestions..." : "提案を生成中..."}
                        </span>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {weatherData && (
            <div className="border-t border-border bg-muted/30 p-3">
              <div className="mx-auto max-w-2xl">
                <div className="flex flex-wrap justify-center gap-2">
                  {quickActionButtons.map(({ key, icon: Icon, color }) => (
                    <Button
                      key={key}
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-background"
                      onClick={() => handleQuickAction(key)}
                      disabled={isLoading}
                    >
                      <Icon className={cn("h-4 w-4", color)} />
                      {t.categories[key]}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-border bg-background p-4">
            <div className="mx-auto flex max-w-2xl gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder={isListening ? t.listening : t.placeholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                  disabled={isLoading || isListening}
                  className="pr-12"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2",
                    isListening && "bg-red-100 dark:bg-red-900/30",
                  )}
                  onClick={isListening ? stopVoiceRecognition : startVoiceRecognition}
                  disabled={isLoading}
                >
                  {isListening ? (
                    <MicOff className="h-4 w-4 text-red-500 animate-pulse" />
                  ) : (
                    <Mic className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-2">
              {language === "en"
                ? `Voice: ${language === "en" ? "English" : "Japanese"} | Tap mic to speak`
                : `音声: ${language === "ja" ? "日本語" : "英語"} | マイクをタップして話す`}
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
