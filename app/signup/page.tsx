// "use client" //This tells Next.js → run this component in browser

// import type React from "react"

// import { supabase } from "@/lib/supabase";

// import { useState } from "react" //Stores form data,Updates UI when values change
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import Link from "next/link"
// import Image from "next/image"
// import { ArrowLeft, Eye, EyeOff } from "lucide-react"
// import { useRouter } from "next/navigation" //Used to change pages programmatically, redirect to login after signup

// export default function SignupPage() { // Main component for signup page, handles form state and submission
//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     agreeToTerms: false,
//   })
//   const router = useRouter()

//   // const handleSubmit = (e: React.FormEvent) => {
//   //   e.preventDefault()
//   //   // Simple validation - in real app, this would connect to authentication
//   //   if (
//   //     formData.name &&
//   //     formData.email &&
//   //     formData.password &&
//   //     formData.password === formData.confirmPassword &&
//   //     formData.agreeToTerms
//   //   ) {
//   //     router.push("/detector")
//   //   }
//   // }
// // const handleSubmit = async (e: React.FormEvent) => {
// //   e.preventDefault(); // sNormally form refreshes page → this stops it.

// //   try {
// //     const res = await fetch("http://localhost:4000/auth", { // awit = allows a program to start a long-running task (like fetching data from a file). and continue with other tasks before the first one finishes.
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         fullname: formData.name,
// //         email: formData.email,
// //         contact: "1234567890", // <-- you can later add a field for this
// //         password: formData.password,
// //       }),
// //     });

// //     const data = await res.json(); // waits for the response to be converted to JSON format before proceeding. This is necessary because the response from the server is typically in a raw format (like a stream of bytes), and we need to parse it into a usable JavaScript object before we can work with it.

// //     if (data.success) {
// //       alert("Signup successful!");
// //       router.push("/login"); // go to login page after signup
// //     } else {
// //       alert("⚠️ " + data.message);
// //     }
// //   } catch (err) {
// //     console.error("Error:", err);
// //     alert("Something went wrong");
// //   }
// // };



// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   // Simple validation
//   if (formData.password !== formData.confirmPassword) {
//     alert("Passwords do not match");
//     return;
//   }

//   try {
//     const { data, error } = await supabase
//       .from("users") // <-- your Supabase table name
//       .insert([
//         {
//           fullname: formData.name,
//           email: formData.email,
//           contact: "1234567890", // optional
//           password: formData.password, // in production, hash this
//         },
//       ]);

//     if (error) throw error;

//     alert("Signup successful!");
//     router.push("/login");
//   } catch (err: any) {
//     console.error("Error:", err.message);
//     alert("⚠️ " + err.message);
//   }
// };


//   const handleInputChange = (field: string, value: string | boolean) => { //Updates formData state when user types in input fields or checks the checkbox. It takes the field name and new value, and updates the corresponding property in formData while keeping the other properties unchanged.
//     setFormData((prev) => ({ ...prev, [field]: value })) // prev is the previous state of formData, ...prev copies all existing properties, and [field]: value updates the specific field that changed.x
//   }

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
//             <CardTitle className="font-serif text-2xl">Create Account</CardTitle>
//             <CardDescription>Join JestSpeaks to start using ISL detection</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Full Name</Label>
//                 <Input
//                   id="name"
//                   type="text"
//                   placeholder="Enter your full name"
//                   value={formData.name}
//                   onChange={(e) => handleInputChange("name", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={(e) => handleInputChange("email", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create a password"
//                     value={formData.password}
//                     onChange={(e) => handleInputChange("password", e.target.value)}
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
//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword">Confirm Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="confirmPassword"
//                     type={showConfirmPassword ? "text" : "password"}
//                     placeholder="Confirm your password"
//                     value={formData.confirmPassword}
//                     onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   >
//                     {showConfirmPassword ? (
//                       <EyeOff className="h-4 w-4 text-muted-foreground" />
//                     ) : (
//                       <Eye className="h-4 w-4 text-muted-foreground" />
//                     )}
//                   </Button>
//                 </div>
//               </div>
//               {/* <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="terms"
//                   checked={formData.agreeToTerms}
//                   onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
//                 />
//                 <Label htmlFor="terms" className="text-sm">
//                   I agree to the{" "}
//                   <Link href="#" className="text-primary hover:underline">
//                     Terms of Service
//                   </Link>{" "}
//                   and{" "}
//                   <Link href="#" className="text-primary hover:underline">
//                     Privacy Policy
//                   </Link>
//                 </Label>
//               </div> */}
//               <Button type="submit" className="w-full">
//                 Create Account
//               </Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Already have an account?{" "}
//                 <Link href="/login" className="text-primary hover:underline">
//                   Login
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

// export default function SignupPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     agreeToTerms: false,
//   });
//   const router = useRouter();

//   const handleInputChange = (field: string, value: string | boolean) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };
// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   if (formData.password !== formData.confirmPassword) {
//     alert("⚠️ Passwords do not match!");
//     return;
//   }

//   try {
//     // Only pass the credentials object
//     const { data, error } = await supabase.auth.signUp({
//       email: formData.email,
//       password: formData.password,
//     });

//     if (error) {
//       console.error("Signup error:", error.message);
//       alert("⚠️ " + error.message);
//     } else {
//       alert("Signup successful! You can now log in.");
//       router.push("/login"); // manually redirect after signup
//     }
//   } catch (err) {
//     console.error("Unexpected error:", err);
//     alert("Something went wrong");
//   }
// };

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
//             <CardTitle className="font-serif text-2xl">Create Account</CardTitle>
//             <CardDescription>Join JestSpeaks to start using ISL detection</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Full Name</Label>
//                 <Input
//                   id="name"
//                   type="text"
//                   placeholder="Enter your full name"
//                   value={formData.name}
//                   onChange={(e) => handleInputChange("name", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={(e) => handleInputChange("email", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create a password"
//                     value={formData.password}
//                     onChange={(e) => handleInputChange("password", e.target.value)}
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
//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword">Confirm Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="confirmPassword"
//                     type={showConfirmPassword ? "text" : "password"}
//                     placeholder="Confirm your password"
//                     value={formData.confirmPassword}
//                     onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   >
//                     {showConfirmPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
//                   </Button>
//                 </div>
//               </div>
//               <Button type="submit" className="w-full">Create Account</Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Already have an account?{" "}
//                 <Link href="/login" className="text-primary hover:underline">Login</Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

// //4th code
// "use client"; // Make sure it's a client component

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

// export default function SignupPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const router = useRouter();

//   const handleInputChange = (field: string, value: string | boolean) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("⚠️ Passwords do not match!");
//       return;
//     }

//     try {
//       // DEV MODE: skip email verification to avoid rate-limit
//       const { data, error } = await supabase.auth.signUp(
//         {
//           email: formData.email,
//           password: formData.password,
//         },
//         { redirectTo: "/" } // optional, dev mode redirect
//       );

//       if (error) {
//         console.error("Signup error:", error.message);
//         alert("⚠️ " + error.message);
//       } else {
//         alert("Signup successful! You can now log in.");
//         router.push("/login");
//       }
//     } catch (err) {
//       console.error("Unexpected error:", err);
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
//             <CardTitle className="font-serif text-2xl">Create Account</CardTitle>
//             <CardDescription>Join JestSpeaks to start using ISL detection</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Full Name</Label>
//                 <Input
//                   id="name"
//                   type="text"
//                   placeholder="Enter your full name"
//                   value={formData.name}
//                   onChange={(e) => handleInputChange("name", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={(e) => handleInputChange("email", e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create a password"
//                     value={formData.password}
//                     onChange={(e) => handleInputChange("password", e.target.value)}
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
//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword">Confirm Password</Label>
//                 <div className="relative">
//                   <Input
//                     id="confirmPassword"
//                     type={showConfirmPassword ? "text" : "password"}
//                     placeholder="Confirm your password"
//                     value={formData.confirmPassword}
//                     onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
//                     required
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   >
//                     {showConfirmPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
//                   </Button>
//                 </div>
//               </div>
//               <Button type="submit" className="w-full">Create Account</Button>
//             </form>
//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Already have an account?{" "}
//                 <Link href="/login" className="text-primary hover:underline">Login</Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


// FIREBASE DATABSE CODE:
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set } from "firebase/database";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const router = useRouter();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("⚠️ Passwords do not match!");
      return;
    }

    try {
      // 1️⃣ Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email.trim(), formData.password);
      const user = userCredential.user;

      // 2️⃣ Save extra info in Firestore
      await set(ref(db, "users/" + user.uid), {
  fullName: formData.name,
  email: formData.email,
  createdAt: new Date().toISOString(),
});

      alert("Signup successful! You can now log in.");
      router.push("/login");
    } //catch (err: any) {
    //   console.error("Signup error:", err);
    //   alert("⚠️ " + err.message);
    // }
    catch (err: any) {
  if (err.code === "auth/email-already-in-use") {
    alert("⚠️ This email is already registered. Please login instead.");
  } else {
    alert("Signup failed: " + err.message);
  }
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
            <CardTitle className="font-serif text-2xl">Create Account</CardTitle>
            <CardDescription>Join JestSpeaks to start using ISL detection</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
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
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full">Create Account</Button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="text-primary hover:underline">Login</Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}