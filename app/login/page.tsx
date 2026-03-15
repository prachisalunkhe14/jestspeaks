// "use client"

// import type React from "react"

// import { supabase } from "@/lib/supabase";

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import Link from "next/link"
// import Image from "next/image"
// import { ArrowLeft, Eye, EyeOff } from "lucide-react"
// import { useRouter } from "next/navigation"

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(false)
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const router = useRouter()

// // const handleLogin = async (e) => {
// //   e.preventDefault();

// //   try {
// //     const res = await fetch("http://localhost:4000/auth", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         email,
// //         password,
// //       }),
// //     });

// //     const data = await res.json();
// //     alert(data.message);
// //   } catch (err) {
// //     console.error("Error:", err);
// //   }
// // };

// // const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
// //   e.preventDefault();

// //   try {
// //     const res = await fetch("http://localhost:4000/auth", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         email,
// //         password,
// //       }),
// //     });

// //     const data = await res.json();
// //     alert(data.message);

// //     if (data.success) {
// //       router.push("/"); // ✅ redirect to home page
// //     }
// //   } catch (err) {
// //     console.error("Error:", err);
// //   }
// // };



// const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();

//   const { data, error } = await supabase
//     .from("users")
//     .select("*")
//     .eq("email", email)
//     .eq("password", password)
//     .single(); // get one record

//   if (error || !data) {
//     alert("Invalid email or password");
//   } else {
//     alert(`Welcome, ${data.fullname}!`);
//     router.push("/"); // redirect to home or detector page
//   }
// };

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         {/* Back to Home */}
//         <Link
//           href="/"
//           className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
//         >
//           <ArrowLeft className="mr-2 h-4 w-4" />
//           Back to Home
//         </Link>

//         <Card className="border-border">
//           <CardHeader className="text-center">
//             <div className="flex justify-center mb-1">
//               <Image
//                 src="/logo-isl.png"
//                 alt="JestSpeaks Logo"
//                 width={120}
//                 height={120}
//                 className="rounded-lg"
//               />
//             </div>
//             <CardTitle className="font-serif text-2xl">Welcome Back</CardTitle>
//             <CardDescription>Sign in to your JestSpeaks account to continue</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleLogin} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? (
//                       <EyeOff className="h-4 w-4 text-muted-foreground" />
//                     ) : (
//                       <Eye className="h-4 w-4 text-muted-foreground" />
//                     )}
//                   </Button>
//                 </div>
//               </div>
//               {/* <div className="flex items-center justify-between">
//                 <Link href="#" className="text-sm text-primary hover:underline">
//                   Forgot password?
//                 </Link>
//               </div> */}
//               <Button type="submit" className="w-full">
//                 Log In
//               </Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Don't have an account?{" "}
//                 <Link href="/signup" className="text-primary hover:underline">
//                   Sign up
//                 </Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }


//3rd code
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { supabase } from "@/lib/supabase";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import Link from "next/link";
// import Image from "next/image";
// import { ArrowLeft, Eye, EyeOff } from "lucide-react";

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();

//   const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     try {
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       });

//       if (error) {
//         alert("⚠️ " + error.message);
//       } else {
//         alert("Login successful!");
//         router.push("/"); // Redirect to home
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <Link
//           href="/"
//           className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
//         >
//           <ArrowLeft className="mr-2 h-4 w-4" />
//           Back to Home
//         </Link>

//         <Card className="border-border">
//           <CardHeader className="text-center">
//             <div className="flex justify-center mb-1">
//               <Image
//                 src="/logo-isl.png"
//                 alt="JestSpeaks Logo"
//                 width={120}
//                 height={120}
//                 className="rounded-lg"
//               />
//             </div>
//             <CardTitle className="font-serif text-2xl">Welcome Back</CardTitle>
//             <CardDescription>Sign in to your JestSpeaks account to continue</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleLogin} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
//                   </Button>
//                 </div>
//               </div>
//               <Button type="submit" className="w-full">Log In</Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Don't have an account?{" "}
//                 <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

//4th code
// "use client"; // ensure client component

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { supabase } from "@/lib/supabase";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import Link from "next/link";
// import Image from "next/image";
// import { ArrowLeft, Eye, EyeOff } from "lucide-react";

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();

//   const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     try {
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       });

//       if (error) {
//         alert("⚠️ " + error.message);
//       } else {
//         alert("Login successful!");
//         router.push("/"); // redirect to home
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <Link
//           href="/"
//           className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
//         >
//           <ArrowLeft className="mr-2 h-4 w-4" />
//           Back to Home
//         </Link>

//         <Card className="border-border">
//           <CardHeader className="text-center">
//             <div className="flex justify-center mb-1">
//               <Image
//                 src="/logo-isl.png"
//                 alt="JestSpeaks Logo"
//                 width={120}
//                 height={120}
//                 className="rounded-lg"
//               />
//             </div>
//             <CardTitle className="font-serif text-2xl">Welcome Back</CardTitle>
//             <CardDescription>Sign in to your JestSpeaks account to continue</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleLogin} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
//                   </Button>
//                 </div>
//               </div>
//               <Button type="submit" className="w-full">Log In</Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Don't have an account?{" "}
//                 <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


//FIREBASE CONFIG
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      router.push("/"); // Redirect to home
    } catch (err: any) {
      console.error("Login error:", err);
      alert("⚠️ " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <Card className="border-border">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-1">
              <Image src="/logo-isl.png" alt="JestSpeaks Logo" width={120} height={120} className="rounded-lg" />
            </div>
            <CardTitle className="font-serif text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to your JestSpeaks account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full">Log In</Button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account? <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}