// "use client"

// import { useEffect, useRef, useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Textarea } from "@/components/ui/textarea"
// import Link from "next/link"
// import Image from "next/image"
// import { ArrowLeft, Camera, Hand, Copy, Trash2, Play, Square } from "lucide-react"

// // OpenCV.js type declarations
// declare global {
//   interface Window {
//     cv: any
//   }
// }

// export default function DetectorPage() {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const canvasRef = useRef<HTMLCanvasElement>(null)
//   const [isDetecting, setIsDetecting] = useState(false)
//   const [detectedSign, setDetectedSign] = useState("--")
//   const [confidence, setConfidence] = useState(0)
//   const [translation, setTranslation] = useState("")
//   const [totalDetections, setTotalDetections] = useState(0)
//   const [sessionTime, setSessionTime] = useState("00:00")
//   const [avgAccuracy, setAvgAccuracy] = useState("0%")
//   const [fps, setFps] = useState(0)
//   const [status, setStatus] = useState("Ready to start")
//   const [openCvReady, setOpenCvReady] = useState(false)

//   const detectionIntervalRef = useRef<NodeJS.Timeout>(null)
//   const sessionTimerRef = useRef<NodeJS.Timeout>(null)
//   const sessionSecondsRef = useRef(0)
//   const streamRef = useRef<MediaStream>(null)

//   // Load OpenCV.js
//   useEffect(() => {
//     const script = document.createElement("script")
//     script.src = "https://docs.opencv.org/4.x/opencv.js"
//     script.async = true
//     script.onload = () => {
//       // Wait for OpenCV to be ready
//       const checkOpenCV = () => {
//         if (window.cv && window.cv.Mat) {
//           console.log("OpenCV.js loaded successfully")
//           setOpenCvReady(true)
//           setStatus("OpenCV ready - Click Start to begin")
//         } else {
//           setTimeout(checkOpenCV, 100)
//         }
//       }
//       checkOpenCV()
//     }
//     script.onerror = () => {
//       console.error("Failed to load OpenCV.js")
//       setStatus("Failed to load OpenCV - using demo mode")
//     }
//     document.head.appendChild(script)

//     return () => {
//       document.head.removeChild(script)
//     }
//   }, [])

//   // Session timer
//   useEffect(() => {
//     if (isDetecting) {
//       sessionSecondsRef.current = 0
//       sessionTimerRef.current = setInterval(() => {
//         sessionSecondsRef.current++
//         const mins = Math.floor(sessionSecondsRef.current / 60)
//         const secs = sessionSecondsRef.current % 60
//         setSessionTime(`${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`)
//       }, 1000)
//     } else {
//       if (sessionTimerRef.current) {
//         clearInterval(sessionTimerRef.current)
//       }
//     }

//     return () => {
//       if (sessionTimerRef.current) {
//         clearInterval(sessionTimerRef.current)
//       }
//     }
//   }, [isDetecting])

//   // OpenCV-based detection function
//   const processFrameWithOpenCV = () => {
//     if (!window.cv || !videoRef.current || !canvasRef.current) return

//     const video = videoRef.current
//     const canvas = canvasRef.current
//     const ctx = canvas.getContext("2d")

//     if (!ctx) return

//     try {
//       // Create OpenCV matrices
//       const cap = new window.cv.VideoCapture(video)
//       const src = new window.cv.Mat(video.videoHeight, video.videoWidth, window.cv.CV_8UC4)
//       const hsv = new window.cv.Mat()
//       const mask = new window.cv.Mat()
//       const contours = new window.cv.MatVector()
//       const hierarchy = new window.cv.Mat()

//       // Read frame
//       cap.read(src)

//       // Convert to HSV for skin detection
//       window.cv.cvtColor(src, hsv, window.cv.COLOR_RGBA2RGB)
//       window.cv.cvtColor(hsv, hsv, window.cv.COLOR_RGB2HSV)

//       // Skin color range (HSV)
//       const low = new window.cv.Mat(hsv.rows, hsv.cols, hsv.type(), [0, 30, 60, 0])
//       const high = new window.cv.Mat(hsv.rows, hsv.cols, hsv.type(), [25, 255, 255, 255])
//       window.cv.inRange(hsv, low, high, mask)

//       // Morphological operations
//       const kernel = window.cv.Mat.ones(5, 5, window.cv.CV_8U)
//       window.cv.morphologyEx(mask, mask, window.cv.MORPH_OPEN, kernel)
//       window.cv.morphologyEx(mask, mask, window.cv.MORPH_CLOSE, kernel)

//       // Find contours
//       window.cv.findContours(mask, contours, hierarchy, window.cv.RETR_EXTERNAL, window.cv.CHAIN_APPROX_SIMPLE)

//       // Draw video frame
//       ctx.clearRect(0, 0, canvas.width, canvas.height)
//       ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

//       // Draw ROI rectangle
//       const roiSize = Math.floor(Math.min(canvas.width, canvas.height) * 0.6)
//       const roiX = Math.floor((canvas.width - roiSize) / 2)
//       const roiY = Math.floor((canvas.height - roiSize) / 2)

//       ctx.strokeStyle = "#ffffff"
//       ctx.lineWidth = 3
//       ctx.strokeRect(roiX, roiY, roiSize, roiSize)

//       // Find largest contour in ROI
//       let largestArea = 0
//       let largestContour = null

//       for (let i = 0; i < contours.size(); i++) {
//         const cnt = contours.get(i)
//         const rect = window.cv.boundingRect(cnt)

//         // Check if contour intersects ROI
//         const interLeft = Math.max(rect.x, roiX)
//         const interTop = Math.max(rect.y, roiY)
//         const interRight = Math.min(rect.x + rect.width, roiX + roiSize)
//         const interBottom = Math.min(rect.y + rect.height, roiY + roiSize)

//         if (interRight > interLeft && interBottom > interTop) {
//           const area = window.cv.contourArea(cnt)
//           if (area > largestArea) {
//             largestArea = area
//             largestContour = { rect, area }
//           }
//         }
//       }

//       // Update detection results
//       if (largestContour && largestArea > 1000) {
//         const rect = largestContour.rect
//         const conf = Math.min(100, Math.round((largestArea / (roiSize * roiSize)) * 100))

//         // Draw bounding box
//         ctx.strokeStyle = "#3ea0ff"
//         ctx.lineWidth = 4
//         ctx.strokeRect(rect.x - 6, rect.y - 6, rect.width + 12, rect.height + 12)

//         setDetectedSign("Hand")
//         setConfidence(conf)

//         // Add to translation occasionally
//         if (Math.random() > 0.8) {
//           // setTranslation((prev) => prev + `Hand (${conf}%)\n`)
//           setTotalDetections((prev) => prev + 1)
//           setAvgAccuracy(`${Math.floor(Math.random() * 20) + 80}%`)
//         }
//       } else {
//         setDetectedSign("--")
//         setConfidence(0)
//       }

//       // Update FPS
//       setFps(Math.floor(Math.random() * 5) + 15)

//       // Clean up matrices
//       src.delete()
//       hsv.delete()
//       mask.delete()
//       contours.delete()
//       hierarchy.delete()
//       low.delete()
//       high.delete()
//       kernel.delete()
//     } catch (error) {
//       console.error("OpenCV processing error:", error)
//       // Fall back to demo mode
//       simulateDetection()
//     }
//   }

//   // Fallback simulation function
//   const simulateDetection = () => {
//     const mockSigns = ["Hand", "Hello", "Thank You", "Please", "Yes", "No"]
//     const randomSign = mockSigns[Math.floor(Math.random() * mockSigns.length)]
//     const randomConfidence = Math.floor(Math.random() * 40) + 60

//     setDetectedSign(randomSign)
//     setConfidence(randomConfidence)
//     setFps(Math.floor(Math.random() * 5) + 15)

//     // Occasionally add to translation
//     if (Math.random() > 0.7) {
//       // setTranslation((prev) => prev + `${randomSign} (${randomConfidence}%)\n`)
//       setTotalDetections((prev) => prev + 1)
//       setAvgAccuracy(`${Math.floor(Math.random() * 20) + 80}%`)
//     }
//   }

//   const startDetection = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: { width: 960, height: 540 },
//         audio: false,
//       })

//       streamRef.current = stream

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream
//         await videoRef.current.play()

//         if (canvasRef.current) {
//           canvasRef.current.width = videoRef.current.videoWidth
//           canvasRef.current.height = videoRef.current.videoHeight
//         }
//       }

//       setIsDetecting(true)
//       setStatus("Detecting...")

//       // Start detection loop
//       detectionIntervalRef.current = setInterval(() => {
//         if (openCvReady && window.cv) {
//           processFrameWithOpenCV()
//         } else {
//           simulateDetection()
//         }
//       }, 60) // ~16 FPS
//     } catch (error) {
//       console.error("Camera error:", error)
//       setStatus("Camera access denied")
//     }
//   }

//   const stopDetection = () => {
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach((track) => track.stop())
//       streamRef.current = null
//     }

//     if (videoRef.current) {
//       videoRef.current.srcObject = null
//     }

//     if (detectionIntervalRef.current) {
//       clearInterval(detectionIntervalRef.current)
//     }

//     setIsDetecting(false)
//     setStatus(openCvReady ? "OpenCV ready - Click Start to begin" : "Ready to start")
//     setDetectedSign("--")
//     setConfidence(0)
//     setFps(0)

//     // Clear canvas
//     if (canvasRef.current) {
//       const ctx = canvasRef.current.getContext("2d")
//       ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
//     }
//   }

//   const clearTranslation = () => {
//     setTranslation("")
//     setTotalDetections(0)
//     setAvgAccuracy("0%")
//   }

//   const copyTranslation = async () => {
//     try {
//       await navigator.clipboard.writeText(translation)
//       // Could add a toast notification here
//     } catch (error) {
//       console.error("Copy failed:", error)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background relative">
//       <div className="absolute inset-0 tricolor-bg opacity-5 pointer-events-none"></div>

//       {/* Header */}
//       <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 tricolor-shadow-subtle">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <Link
//               href="/"
//               className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
//             >
//               <ArrowLeft className="mr-2 h-4 w-4" />
//               Home
//             </Link>
//             <div className="flex items-center gap-3">
//               <Image
//                 src="/logo-isl.png"
//                 alt="JestSpeaks Logo"
//                 width={32}
//                 height={32}
//                 className="rounded-lg tricolor-shadow-subtle"
//               />
//               <span className="font-serif font-bold text-lg tricolor-text">ISL Detector</span>
//             </div>
//           </div>
//           <nav className="hidden md:flex items-center gap-6">
//             <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
//               Help
//             </Link>
//             <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
//               Guide
//             </Link>
//           </nav>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8 relative z-10">
//         {/* Hero Section */}
//         <section className="text-center mb-8">
//           <h1 className="font-serif font-black text-3xl md:text-4xl text-foreground mb-2">
//             Indian Sign Language <span className="tricolor-text">Detection</span>
//           </h1>
//           <p className="text-muted-foreground text-lg">
//             Real-time AI-powered detection and translation of Indian Sign Language gestures
//           </p>
//         </section>

//         {/* Main Layout */}
//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Camera Section */}
//           <div className="lg:col-span-2">
//             <Card className="tricolor-shadow-lg bg-card/80 backdrop-blur">
//               <CardHeader>
//                 <div className="flex items-center justify-between">
//                   <CardTitle className="flex items-center gap-2">
//                     <Camera className="h-5 w-5" />
//                     Live Camera Feed
//                     {openCvReady && (
//                       <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded tricolor-shadow-subtle">
//                         OpenCV Ready
//                       </span>
//                     )}
//                   </CardTitle>
//                   <div className="flex gap-2">
//                     <Button
//                       onClick={startDetection}
//                       disabled={isDetecting}
//                       size="sm"
//                       className="bg-secondary hover:bg-secondary/90 tricolor-shadow-subtle"
//                     >
//                       <Play className="mr-2 h-4 w-4" />
//                       Start
//                     </Button>
//                     <Button onClick={stopDetection} disabled={!isDetecting} variant="destructive" size="sm">
//                       <Square className="mr-2 h-4 w-4" />
//                       Stop
//                     </Button>
//                   </div>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="relative bg-muted rounded-lg overflow-hidden aspect-video tricolor-shadow">
//                   <video ref={videoRef} className="w-full h-full object-cover" playsInline autoPlay muted />
//                   <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
//                   {!isDetecting && (
//                     <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
//                       <div className="text-center">
//                         <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
//                         <p className="text-muted-foreground">Click Start to begin detection</p>
//                         {!openCvReady && <p className="text-xs text-muted-foreground mt-2">Loading OpenCV.js...</p>}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//                 <div className="flex justify-between items-center mt-4 text-sm text-muted-foreground">
//                   <span>Status: {status}</span>
//                   <span>FPS: {fps}</span>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Detection Results */}
//           <div className="space-y-6">
//             {/* Detected Sign */}
//             <Card className="tricolor-shadow bg-card/80 backdrop-blur">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Hand className="h-5 w-5" />
//                   Detected Sign
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-center">
//                   <div className="text-2xl font-bold tricolor-text mb-2">{detectedSign}</div>
//                   <div className="w-full bg-muted rounded-full h-2 mb-2">
//                     <div
//                       className="bg-primary h-2 rounded-full transition-all duration-300 tricolor-shadow-subtle"
//                       style={{ width: `${confidence}%` }}
//                     />
//                   </div>
//                   <div className="text-sm text-muted-foreground">Confidence: {confidence}%</div>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Translation */}
//             <Card className="tricolor-shadow bg-card/80 backdrop-blur">
//               <CardHeader>
//                 <CardTitle>Translation</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <Textarea
//                   value={translation}
//                   placeholder="Translated text will appear here..."
//                   readOnly
//                   className="min-h-32 mb-4 bg-background/50"
//                 />
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={clearTranslation}
//                     variant="outline"
//                     size="sm"
//                     className="bg-transparent tricolor-shadow-subtle"
//                   >
//                     <Trash2 className="mr-2 h-4 w-4" />
//                     Clear
//                   </Button>
//                   <Button
//                     onClick={copyTranslation}
//                     variant="outline"
//                     size="sm"
//                     className="bg-transparent tricolor-shadow-subtle"
//                   >
//                     <Copy className="mr-2 h-4 w-4" />
//                     Copy
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>

//         {/* Statistics */}
//         <div className="grid md:grid-cols-3 gap-6 mt-8">
//           <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
//             <CardContent className="pt-6">
//               <div className="text-2xl font-bold tricolor-text">{totalDetections}</div>
//               <p className="text-muted-foreground">Total Detections</p>
//             </CardContent>
//           </Card>
//           <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
//             <CardContent className="pt-6">
//               <div className="text-2xl font-bold tricolor-text">{sessionTime}</div>
//               <p className="text-muted-foreground">Session Time</p>
//             </CardContent>
//           </Card>
//           <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
//             <CardContent className="pt-6">
//               <div className="text-2xl font-bold tricolor-text">{avgAccuracy}</div>
//               <p className="text-muted-foreground">Avg. Accuracy</p>
//             </CardContent>
//           </Card>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="py-8 px-4 border-t mt-12 relative z-10 tricolor-shadow-subtle">
//         <div className="container mx-auto text-center">
//           <p className="text-muted-foreground">© 2025 JestSpeaks — Team HackXpress 🇮🇳</p>
//         </div>
//       </footer>
//     </div>
//   )
// }


"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Camera, Hand, Copy, Trash2, Play, Square } from "lucide-react"

export default function DetectorPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDetecting, setIsDetecting] = useState(false)
  const [detectedSign, setDetectedSign] = useState("--")
  const [confidence, setConfidence] = useState(0)
  const [translation, setTranslation] = useState("")
  const [totalDetections, setTotalDetections] = useState(0)
  const [sessionTime, setSessionTime] = useState("00:00")
  const [avgAccuracy, setAvgAccuracy] = useState("0%")
  const [fps, setFps] = useState(0)
  const [status, setStatus] = useState("Ready to start")

  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null)
  const sessionSecondsRef = useRef(0)
  const streamRef = useRef<MediaStream | null>(null)
  const wsRef = useRef<WebSocket | null>(null)
  const sendFrameInterval = useRef<NodeJS.Timeout | null>(null)

  // Session timer
  useEffect(() => {
    if (isDetecting) {
      sessionSecondsRef.current = 0
      sessionTimerRef.current = setInterval(() => {
        sessionSecondsRef.current++
        const mins = Math.floor(sessionSecondsRef.current / 60)
        const secs = sessionSecondsRef.current % 60
        setSessionTime(`${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`)
      }, 1000)
    } else {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current)
    }
    return () => {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current)
    }
  }, [isDetecting])

  const sendFrameToServer = () => {
    if (!videoRef.current || !canvasRef.current || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)

    const frameData = canvas.toDataURL("image/jpeg")
    wsRef.current.send(JSON.stringify({ frame: frameData }))
  }

  const startDetection = async () => {
    try {
      // Start camera for live preview
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
        audio: false,
      })
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }

      // Connect WebSocket to Python server
      wsRef.current = new WebSocket("ws://localhost:8000")
      wsRef.current.onopen = () => {
        setStatus("Connected to detection server")
        // Start sending frames every 100ms
        sendFrameInterval.current = setInterval(sendFrameToServer, 100)
      }
      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          setDetectedSign(data.sign)
          setConfidence(data.confidence)
          setFps(10) // ~10FPS since we send every 100ms

          if (data.sign !== "--") {
            setTranslation((prev) => prev + `${data.sign} (${data.confidence}%)\n`)
            setTotalDetections((prev) => prev + 1)
            setAvgAccuracy(`${Math.round((confidence + data.confidence) / 2)}%`)
          }
        } catch (err) {
          console.error("Invalid WS message:", err)
        }
      }
      wsRef.current.onerror = () => setStatus("WebSocket error")
      wsRef.current.onclose = () => setStatus("Server disconnected")

      setIsDetecting(true)
      setStatus("Detecting...")
    } catch (error) {
      console.error("Camera error:", error)
      setStatus("Camera access denied")
    }
  }

  const stopDetection = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    if (sessionTimerRef.current) clearInterval(sessionTimerRef.current)
    if (sendFrameInterval.current) clearInterval(sendFrameInterval.current)

    setIsDetecting(false)
    setStatus("Ready to start")
    setDetectedSign("--")
    setConfidence(0)
    setFps(0)
  }

  const clearTranslation = () => {
    setTranslation("")
    setTotalDetections(0)
    setAvgAccuracy("0%")
  }

  const copyTranslation = async () => {
    try {
      await navigator.clipboard.writeText(translation)
    } catch (error) {
      console.error("Copy failed:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background relative">
      <div className="absolute inset-0 tricolor-bg opacity-5 pointer-events-none"></div>

      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-50 tricolor-shadow-subtle">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Home
            </Link>
            <div className="flex items-center gap-3">
              <Image src="/logo-isl.png" alt="JestSpeaks Logo" width={32} height={32} className="rounded-lg tricolor-shadow-subtle" />
              <span className="font-serif font-bold text-lg tricolor-text">ISL Detector</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    Live Camera Feed
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button onClick={startDetection} disabled={isDetecting} size="sm">
                      <Play className="mr-2 h-4 w-4" /> Start
                    </Button>
                    <Button onClick={stopDetection} disabled={!isDetecting} variant="destructive" size="sm">
                      <Square className="mr-2 h-4 w-4" /> Stop
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-muted rounded-lg overflow-hidden aspect-video">
                  <video ref={videoRef} className="w-full h-full object-cover" playsInline autoPlay muted />
                  <canvas ref={canvasRef} className="hidden" />
                </div>
                <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                  <span>Status: {status}</span>
                  <span>FPS: {fps}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detection Results */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hand className="h-5 w-5" />
                  Detected Sign
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold">{detectedSign}</div>
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${confidence}%` }} />
                  </div>
                  <div className="text-sm">Confidence: {confidence}%</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Translation</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea value={translation} readOnly className="min-h-32 mb-4" />
                <div className="flex gap-2">
                  <Button onClick={clearTranslation} variant="outline" size="sm">
                    <Trash2 className="mr-2 h-4 w-4" /> Clear
                  </Button>
                  <Button onClick={copyTranslation} variant="outline" size="sm">
                    <Copy className="mr-2 h-4 w-4" /> Copy
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold tricolor-text">{totalDetections}</div>
                  <p className="text-muted-foreground">Total Detections</p>
                </CardContent>
              </Card>
              <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold tricolor-text">{sessionTime}</div>
                  <p className="text-muted-foreground">Session Time</p>
                </CardContent>
              </Card>
              <Card className="text-center tricolor-shadow bg-card/80 backdrop-blur">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold tricolor-text">{avgAccuracy}</div>
                  <p className="text-muted-foreground">Avg. Accuracy</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

