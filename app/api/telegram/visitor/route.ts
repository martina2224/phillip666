import { NextRequest, NextResponse } from 'next/server'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_IDS = process.env.TELEGRAM_CHAT_ID?.split(',') || []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { location, ip, timezone, isp, device, screen, language, referrer, utcTime } = body

    const message = `🌐 New Visitor

📍 Location: ${location}
🌍 IP: ${ip}
⏰ Timezone: ${timezone}
🌐 ISP: ${isp}

📱 Device: ${device}
🖥️ Screen: ${screen}
🌍 Language: ${language}
🔗 Referrer: ${referrer}

🕒 UTC Time: ${utcTime}`

    // Send to all chat IDs
    console.log(`Sending visitor notification to ${TELEGRAM_CHAT_IDS.length} chat IDs:`, TELEGRAM_CHAT_IDS)
    
    for (const chatId of TELEGRAM_CHAT_IDS) {
      const trimmedChatId = chatId.trim() // Remove any whitespace
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: trimmedChatId,
          text: message,
          parse_mode: 'HTML'
        })
      })

      if (!response.ok) {
        console.error(`Failed to send to chat ${trimmedChatId}`)
      } else {
        console.log(`Successfully sent to chat ${trimmedChatId}`)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error sending visitor notification:', error)
    return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 })
  }
}
