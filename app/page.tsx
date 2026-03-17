 

"use client"

//import { Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import React, { useState } from "react"

import {
  Users,
  Zap,
  Shield,
  Globe,
  BookOpen,
  Video,
} from "lucide-react"

import Link from "next/link"
import Image from "next/image"

import { useRef } from "react";

const videoRef = useRef(null);
const streamRef = useRef(null);

// export default function LandingPage() {
//   const [status, setStatus] = useState("")

//   const handleStart = async (id: number) => {
//     try {
//       const res = await fetch(`http://localhost:5000/start_camera/${id}`)
//       const data = await res.json()
//       setStatus(data.status)
//     } catch {
//       setStatus("Failed to start camera")
//     }
//   }

//   const handleStop = async (id: number) => {
//     try {
//       const res = await fetch(`http://localhost:5000/stop_camera/${id}`)
//       const data = await res.json()
//       setStatus(data.status)
//     } catch {
//       setStatus("Failed to stop camera")
//     }
//   }
export default function LandingPage() {
  const [status, setStatus] = useState("")

//  const handleStart = async (id: number) => {
//   try {
//     const res = await fetch(`https://ps1418-isl-sign-detector.hf.space/start_camera/${id}`)
//     const data = await res.json()
//     setStatus(data.status)
//   } catch {
//     setStatus("Failed to start camera")
//   }
// }
const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });

    streamRef.current = stream;

    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    }

    setStatus("Camera Started ✅");
  } catch (err) {
    console.error("Camera error:", err);
    setStatus("Failed to start camera ❌");
  }
};

// const handleStop = async (id: number) => {
//   try {
//     const res = await fetch(`https://ps1418-isl-sign-detector.hf.space/stop_camera/${id}`)
//     const data = await res.json()
//     setStatus(data.status)
//   } catch {
//     setStatus("Failed to stop camera")
//   }
// }
const video = document.querySelector("video")

const stopCamera = () => {
  try {
    const video = document.querySelector("video")

    if (video && video.srcObject) {
      const stream = video.srcObject

      // Stop all tracks (this actually turns off camera)
      stream.getTracks().forEach((track) => track.stop())

      // Remove stream from video
      video.srcObject = null
    }

    console.log("Camera stopped")
  } catch (err) {
    console.error("Stop camera error:", err)
  }
}
  // ⭐ ADD THIS FUNCTION HERE
  const predictSign = async (imageData: string) => {
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: imageData,
        }),
      })

      const data = await response.json()
      console.log("Prediction:", data)
    } catch (error) {
      console.error("Prediction error:", error)
    }
  }
  return (
    <div className="min-h-screen bg-background">

      {/* Header */}

      <header className="border-b tricolor-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col items-center md:flex-row md:justify-between">

          <div className="flex items-center gap-3">
            <Image
              src="/logo-isl.png"
              alt="JestSpeaks Logo"
              width={40}
              height={40}
              className="rounded-lg tricolor-shadow"
            />
            <span className="font-serif font-bold text-xl tricolor-text">
              JestSpeaks
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 mt-3 md:mt-0">
  <Link href="#features" className="text-muted-foreground hover:text-primary">
    Features
  </Link>

  <Link href="#demo" className="text-muted-foreground hover:text-primary">
    Demo
  </Link>

  <Link href="/guide" className="text-muted-foreground hover:text-primary">
    Guide
  </Link>

  <Link href="#about" className="text-muted-foreground hover:text-primary">
    About
  </Link>

  <Link href="/login">
    <Button variant="outline" size="sm" className="tricolor-border bg-transparent">
      Login
    </Button>
  </Link>
</nav>

        </div>
      </header>

      {/* Hero */}

      <section className="py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 tricolor-bg opacity-5"></div>

        <div className="max-w-4xl mx-auto relative z-10">

          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full border tricolor-border">
            <span className="text-primary font-medium">Proudly Made in India</span>
          </div>

          <h1 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl mb-6">
            Bridge Communication with
            <span className="tricolor-text animate-pulse"> Indian Sign Language</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Revolutionary Machine Learning - driven detection and translation of Indian Sign Language gestures. Making communication
              accessible for everyone, everywhere.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            <div className="flex gap-4">
              <Button size="lg" className="tricolor-shadow-lg" onClick={() => handleStart(1)}>
                Start Detection
              </Button>

              <Button size="lg" className="tricolor-shadow-lg" onClick={() => handleStop(1)}>
                Stop Detection
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-6xl mx-auto">

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div>
              <div className="text-3xl font-bold tricolor-text">2.7M+</div>
              <p className="text-muted-foreground">Deaf & Hard of Hearing in India</p>
            </div>

            <div>
              <div className="text-3xl font-bold tricolor-text">80.2%</div>
              <p className="text-muted-foreground">Detection Accuracy</p>
            </div>

            <div>
              <div className="text-3xl font-bold tricolor-text">Real-time</div>
              <p className="text-muted-foreground">Translation Speed</p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}

      <section id="features" className="py-20 px-4">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl">
              Powerful Features for <span className="tricolor-text">Everyone</span>
            </h2>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology makes sign language detection accurate, fast, and accessible to all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <Card className="p-6 tricolor-border">
              <CardContent className="p-0">
                <Zap className="h-6 w-6 text-primary mb-3"/>
                <h3 className="font-bold text-xl">Real-time Detection</h3>
                 <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology makes sign language detection accurate, fast, and accessible to all.
            </p>
              </CardContent>
            </Card>

            <Card className="p-6 tricolor-border">
              <CardContent className="p-0">
                <Users className="h-6 w-6 text-accent mb-3"/>
                <h3 className="font-bold text-xl">Community Driven</h3>
                <p className="text-muted-foreground">
                  Built with input from the deaf and hard-of-hearing community to ensure authenticity and accuracy.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 tricolor-border">
              <CardContent className="p-0">
                <Shield className="h-6 w-6 text-primary mb-3"/>
                <h3 className="font-bold text-xl">Privacy First</h3>
                <p className="text-muted-foreground">
                  Your video data is processed locally in your browser. No personal data is stored or transmitted.
                </p>
              </CardContent>
            </Card>

            <div className="col-span-1 md:col-span-3 flex justify-center">
              <Card className="p-6 tricolor-border w-full max-w-3xl">
                <CardContent className="p-0">
                  <Globe className="h-6 w-6 text-secondary mb-3"/>
                  <h3 className="font-bold text-xl">Accessible Design</h3>
                  <p className="text-muted-foreground">
                  Designed with accessibility in mind, featuring high contrast, clear typography, and intuitive
                  navigation.
                </p>

                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Demo */}

      
<section id="demo" className="py-16 sm:py-20 px-4 bg-muted/20">
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-12 sm:mb-16">
      <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
        Experience <span className="tricolor-text">JestSpeaks</span> in Action
      </h2>

      <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
        See how our AI technology transforms sign language communication in real-time.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

      <div className="space-y-6">

        <div className="flex items-start gap-4">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 tricolor-shadow">
            <Video className="h-4 w-4 text-white" />
          </div>

          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg mb-2">
              Live Camera Detection
            </h3>

            <p className="text-sm sm:text-base text-muted-foreground">
              Point your camera and watch as JestSpeaks instantly recognizes and translates ISL gestures with
              incredible accuracy.
            </p>
          </div>
        </div>


        <div className="flex items-start gap-4">
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 tricolor-shadow">
            <BookOpen className="h-4 w-4 text-white" />
          </div>

          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg mb-2">
              Interactive Learning
            </h3>

            <p className="text-sm sm:text-base text-muted-foreground">
              Learn ISL with our comprehensive gesture library, complete with visual guides and practice modes.
            </p>
          </div>
        </div>


        {/* Camera Buttons */}

        <div className="flex flex-wrap gap-4 pt-2">
          {/* <Button
            size="lg"
            className="tricolor-shadow-lg w-full sm:w-auto"
            onClick={() => handleStart(2)}
          >
            Start Detection
          </Button> */}
          <Button onClick={startCamera}>
  Start Detection
</Button>

          <Button onClick={stopCamera}>
  Stop Detection
</Button>
        </div>

      </div>


      {/* Video Section */}

      <div className="relative w-full">
        <div className="aspect-video bg-muted rounded-lg overflow-hidden tricolor-border tricolor-shadow-lg">

          {/* <video
            className="w-full h-full object-cover"
            controls
            autoPlay
            loop
            muted
          >
            <source src="/VD/project video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video> */}
          <video
  ref={videoRef}
  className="w-full h-full object-cover"
  autoPlay
  playsInline
  muted
/>

        </div>
      </div>

    </div>

  </div>
</section>



      {/* About */}

      <section id="about" className="py-20 px-4 bg-muted/20">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">
            Empowering Communication Through <span className="tricolor-text">Technology</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8">
            JestSpeaks was created by Team HackXpress to bridge communication barriers.
          </p>

          <div className="flex justify-center gap-4">
            <Button size="lg" className="tricolor-shadow-lg" onClick={() => handleStart(3)}>
              Start Detection
            </Button>

            <Button size="lg" className="tricolor-shadow-lg" onClick={() => handleStop(3)}>
              Stop Detection
            </Button>
          </div>

        </div>

      </section>

      <p className="text-lg font-semibold text-center mt-6">{status}</p>

      {/* Footer */}

      <footer className="py-12 px-4 border-t tricolor-border">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">

          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Image
              src="/logo-isl.png"
              alt="JestSpeaks Logo"
              width={50}
              height={50}
              className="rounded-lg tricolor-shadow"
            />
            <span className="font-serif font-bold text-lg tricolor-text">
              JestSpeaks
            </span>
          </div>

          <p className="text-muted-foreground text-center md:text-right">
            © 2025 JestSpeaks — Team HackXpress
          </p>

        </div>

      </footer>

    </div>
  )
}


