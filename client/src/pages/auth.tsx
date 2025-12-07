import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { Activity, UserRound, Shield, Stethoscope } from "lucide-react";
import heroVideo from "@assets/generated_videos/radiology_scan_visualization_with_blue_tint_and_subtle_motion.mp4";

export default function AuthPage() {
  const { login, registerDoctor } = useApp();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("patient");
  
  // Doctor Auth State
  const [isDoctorRegistering, setIsDoctorRegistering] = useState(false);
  const [docName, setDocName] = useState("");
  const [docEmail, setDocEmail] = useState("");
  const [docPassword, setDocPassword] = useState("");
  const [docSpecialty, setDocSpecialty] = useState("");
  const [docExperience, setDocExperience] = useState("");
  const [docScfhsId, setDocScfhsId] = useState("");

  const handlePatientLogin = () => {
    login('patient', 'John Doe');
    setLocation('/patient-dashboard');
  };

  const handleDoctorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login for existing doctor
    login('doctor', 'Dr. Sarah Smith');
    setLocation('/doctor-dashboard');
  };

  const handleDoctorRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if(docName && docSpecialty && docScfhsId) {
      registerDoctor({
        name: docName, 
        specialty: docSpecialty,
        experience: docExperience,
        scfhsId: docScfhsId
      });
      // After register, you are logged in as that doctor (pending approval)
      setLocation('/doctor-dashboard');
    }
  };

  const handleAdminLogin = () => {
    login('admin', 'Admin User');
    setLocation('/admin-dashboard');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative overflow-hidden bg-black">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-12 z-20 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">YaqeenMed</h1>
          </div>
          <p className="text-lg text-white/80 max-w-md leading-relaxed">
            Confidence in every diagnosis. The secure platform connecting patients with top-tier specialists for rapid, accurate radiology reviews.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 bg-background relative pt-24 lg:pt-6">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p className="text-muted-foreground mt-2">Select your portal to continue</p>
          </div>

          <Tabs defaultValue="patient" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 h-12 p-1 bg-muted/50">
              <TabsTrigger value="patient" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm font-medium rounded-md transition-all">
                Patient
              </TabsTrigger>
              <TabsTrigger value="doctor" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm font-medium rounded-md transition-all">
                Specialist
              </TabsTrigger>
              <TabsTrigger value="admin" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm text-sm font-medium rounded-md transition-all">
                Admin
              </TabsTrigger>
            </TabsList>

            {/* PATIENT TAB */}
            <TabsContent value="patient" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0 space-y-4">
                  <div className="p-6 border rounded-xl bg-card/50 hover:bg-card hover:border-primary/20 transition-all group cursor-pointer" onClick={handlePatientLogin}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <UserRound className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Patient Portal</h3>
                        <p className="text-sm text-muted-foreground">Access your results and history</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full h-11 text-base" onClick={handlePatientLogin}>
                    Enter as Patient (Demo)
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* DOCTOR TAB */}
            <TabsContent value="doctor" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0">
                  
                  {!isDoctorRegistering ? (
                    // LOGIN FORM
                    <div className="space-y-6">
                      <form onSubmit={handleDoctorLogin} className="space-y-4">
                        <div className="space-y-2">
                           <Label>Email or Username</Label>
                           <Input placeholder="doctor@hospital.com" required />
                        </div>
                        <div className="space-y-2">
                           <Label>Password</Label>
                           <Input type="password" placeholder="••••••••" required />
                        </div>
                        <Button type="submit" className="w-full h-11">Login</Button>
                      </form>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">New Specialist?</span>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full" onClick={() => setIsDoctorRegistering(true)}>
                        Create Professional Account
                      </Button>
                    </div>
                  ) : (
                    // REGISTER FORM
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setIsDoctorRegistering(false)}>←</Button>
                        <h3 className="font-semibold">Specialist Registration</h3>
                      </div>
                      
                      <form onSubmit={handleDoctorRegister} className="space-y-4">
                        <div className="space-y-2">
                           <Label>Full Name</Label>
                           <Input 
                              placeholder="Dr. Jane Doe" 
                              value={docName} 
                              onChange={e => setDocName(e.target.value)}
                              required 
                           />
                        </div>
                        <div className="space-y-2">
                           <Label>Email</Label>
                           <Input 
                              type="email" 
                              placeholder="doctor@example.com" 
                              value={docEmail}
                              onChange={e => setDocEmail(e.target.value)}
                              required 
                           />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <Label>Specialty</Label>
                             <Select value={docSpecialty} onValueChange={setDocSpecialty} required>
                               <SelectTrigger>
                                 <SelectValue placeholder="Select" />
                               </SelectTrigger>
                               <SelectContent>
                                 <SelectItem value="Radiologist">Radiologist</SelectItem>
                                 <SelectItem value="Neurologist">Neurologist</SelectItem>
                                 <SelectItem value="Orthopedic">Orthopedic</SelectItem>
                                 <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                               </SelectContent>
                             </Select>
                          </div>
                          <div className="space-y-2">
                             <Label>Experience</Label>
                             <Select value={docExperience} onValueChange={setDocExperience} required>
                               <SelectTrigger>
                                 <SelectValue placeholder="Years" />
                               </SelectTrigger>
                               <SelectContent>
                                 <SelectItem value="1-3">1-3 Years</SelectItem>
                                 <SelectItem value="3-5">3-5 Years</SelectItem>
                                 <SelectItem value="5-10">5-10 Years</SelectItem>
                                 <SelectItem value="10+">10+ Years</SelectItem>
                               </SelectContent>
                             </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                           <Label>SCFHS ID</Label>
                           <Input 
                              placeholder="License Number" 
                              value={docScfhsId}
                              onChange={e => setDocScfhsId(e.target.value)}
                              required 
                           />
                        </div>

                        <div className="space-y-2">
                           <Label>Password</Label>
                           <Input 
                              type="password" 
                              placeholder="Create a password" 
                              value={docPassword}
                              onChange={e => setDocPassword(e.target.value)}
                              required 
                           />
                        </div>

                        <Button type="submit" className="w-full h-11">Submit Application</Button>
                      </form>
                    </div>
                  )}

                </CardContent>
              </Card>
            </TabsContent>

            {/* ADMIN TAB */}
            <TabsContent value="admin" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0 space-y-4">
                  <div className="p-6 border rounded-xl bg-card/50 hover:bg-card hover:border-primary/20 transition-all group cursor-pointer" onClick={handleAdminLogin}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center group-hover:bg-destructive group-hover:text-white transition-colors">
                        <Shield className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Admin Console</h3>
                        <p className="text-sm text-muted-foreground">Manage approvals and platform</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full h-11 text-base" variant="destructive" onClick={handleAdminLogin}>
                    Enter as Admin (Demo)
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <p className="text-center text-sm text-muted-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
