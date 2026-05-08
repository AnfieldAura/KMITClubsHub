import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ArrowLeft, LogIn, Loader2, AlertCircle, ShieldCheck, GraduationCap, Users, UserRound } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { mockApi, roleLabels, UserRole } from "@/services/mockApi";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    rollNumber: "",
    password: "",
    userType: "member" as UserRole
  });

  const roleOptions = [
    { value: "admin" as UserRole, label: "Admin", icon: ShieldCheck, hint: "ADMIN001 / admin123" },
    { value: "faculty" as UserRole, label: "Faculty", icon: GraduationCap, hint: "FAC001-FAC004 / faculty123" },
    { value: "club_leader" as UserRole, label: "Leader", icon: Users, hint: "CLUB001-CLUB004 / leader123" },
    { value: "member" as UserRole, label: "Member", icon: UserRound, hint: "21K61A0501 / password123" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    if (!formData.rollNumber.trim()) {
      toast({ title: "Error", description: "Please enter your roll number", variant: "destructive" });
      return false;
    }
    if (!formData.password.trim()) {
      toast({ title: "Error", description: "Please enter your password", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await mockApi.login(formData.rollNumber, formData.password, formData.userType);

      if (response.success && response.data) {
        login(response.data.user);

        toast({
          title: "Login Successful",
          description: response.message,
        });

        navigate('/dashboard');
      } else {
        toast({
          title: "Login Failed",
          description: response.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Error",
        description: "Login failed. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-smooth"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <Card className="shadow-card">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-foreground mb-2">
              Login to KMIT Hub
            </CardTitle>
            <CardDescription className="text-lg">
              Choose your account type, then sign in with your ID and password
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Alert className="mb-4 border-blue-200 bg-blue-50">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-sm text-blue-800 ml-2">
                Selected demo: <strong>{roleLabels[formData.userType]}</strong> | {roleOptions.find((role) => role.value === formData.userType)?.hint}
              </AlertDescription>
            </Alert>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label>Account Type</Label>
                <ToggleGroup
                  type="single"
                  value={formData.userType}
                  onValueChange={(value) => value && handleInputChange("userType", value)}
                  className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {roleOptions.map((role) => {
                    const Icon = role.icon;
                    return (
                      <ToggleGroupItem
                        key={role.value}
                        value={role.value}
                        aria-label={role.label}
                        className="h-20 flex-col gap-1 border border-border data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                        disabled={isLoading}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="text-xs font-medium">{role.label}</span>
                      </ToggleGroupItem>
                    );
                  })}
                </ToggleGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rollNumber">ID / Email</Label>
                <Input
                  id="rollNumber"
                  type="text"
                  placeholder="e.g., ADMIN001 or 21K61A0501"
                  value={formData.rollNumber}
                  onChange={(e) => handleInputChange("rollNumber", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5 mr-2" />
                    Login
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground">
            New student?{" "}
            <Link to="/join" className="text-primary hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
