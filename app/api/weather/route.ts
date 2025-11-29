import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get("city")
  const lat = searchParams.get("lat")
  const lon = searchParams.get("lon")
  const lang = searchParams.get("lang") || "en"

  const apiKey = process.env.OPENWEATHERMAP_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "OpenWeatherMap API key not configured" }, { status: 500 })
  }

  try {
    let url: string
    let cityName = city

    if (lat && lon) {
      try {
        const geoUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
        const geoResponse = await fetch(geoUrl)
        const geoData = await geoResponse.json()

        if (geoData && geoData.length > 0) {
          cityName = geoData[0].name
          console.log("[v0] Server reverse geocoding - detected city:", cityName)
        }
      } catch (geoError) {
        console.error("[v0] Server reverse geocoding failed:", geoError)
      }

      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=${lang}`
    } else if (city) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=${lang}`
    } else {
      return NextResponse.json({ error: "City or coordinates required" }, { status: 400 })
    }

    const response = await fetch(url)
    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message || "Failed to fetch weather data" }, { status: response.status })
    }

    if (cityName && lat && lon) {
      data.name = cityName
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}
