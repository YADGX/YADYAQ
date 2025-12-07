import { useApp, Request } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { CheckCircle2, FileText, User, Calendar, Activity, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function DoctorDashboard() {
  const { currentUser, requests, acceptRequest, submitReport } = useApp();
  const { toast } = useToast();
  const [reviewOpen, setReviewOpen] = useState(false);
  const [activeRequest, setActiveRequest] = useState<Request | null>(null);
  const [reportText, setReportText] = useState("");

  if (!currentUser?.approved) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
          <Activity className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold">Account Pending Approval</h1>
        <p className="text-muted-foreground max-w-md">
          Your account is currently being reviewed by our administrators. 
          You will gain access to the request pool once verified.
        </p>
      </div>
    );
  }

  // Requests available to pick up (pending and no doctor assigned)
  const availableRequests = requests.filter(r => r.status === 'pending');
  
  // Requests currently assigned to this doctor and NOT completed
  const myActiveRequests = requests.filter(r => r.doctorId === currentUser.id && r.status === 'accepted');

  // Completed history
  const myHistory = requests.filter(r => r.doctorId === currentUser.id && r.status === 'completed');

  const handleAccept = (id: string) => {
    if (myActiveRequests.length > 0) {
      toast({
        variant: "destructive",
        title: "Limit Reached",
        description: "You can only handle one active request at a time.",
      });
      return;
    }
    acceptRequest(id);
    toast({
      title: "Request Accepted",
      description: "You can now review the details and submit your report.",
    });
  };

  const openReview = (req: Request) => {
    setActiveRequest(req);
    setReviewOpen(true);
  };

  const handleSubmitReport = () => {
    if (activeRequest && reportText) {
      submitReport(activeRequest.id, reportText);
      setReviewOpen(false);
      setReportText("");
      setActiveRequest(null);
      toast({
        title: "Report Submitted",
        description: "The patient has been notified.",
      });
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      {/* Left Column: Available Requests Pool */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Available Requests</h2>
          <Badge variant="outline" className="text-muted-foreground">{availableRequests.length} pending</Badge>
        </div>

        <div className="grid gap-4">
          {availableRequests.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed">
              <p className="text-muted-foreground">No pending requests available at the moment.</p>
            </div>
          ) : (
            availableRequests.map((req) => (
              <Card key={req.id} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{req.type}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                           <Calendar className="w-3 h-3" /> {req.createdAt}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{req.title}</CardTitle>
                    </div>
                    <Button size="sm" onClick={() => handleAccept(req.id)}>Accept Request</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{req.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    Patient ID: {req.patientId.substring(0, 8)}...
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Right Column: Active Task & Stats */}
      <div className="space-y-8">
        <div className="space-y-4">
           <h2 className="text-lg font-semibold">Current Task</h2>
           {myActiveRequests.length > 0 ? (
             myActiveRequests.map(req => (
               <Card key={req.id} className="border-primary shadow-md bg-primary/5">
                 <CardHeader>
                   <CardTitle className="text-base text-primary">{req.title}</CardTitle>
                   <CardDescription>Patient: {req.patientName}</CardDescription>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   <div className="p-3 bg-background rounded-md border text-sm">
                      <p className="font-medium mb-1">Description:</p>
                      {req.description}
                   </div>
                   <Button className="w-full" onClick={() => openReview(req)}>
                     <FileText className="w-4 h-4 mr-2" />
                     Write Report
                   </Button>
                 </CardContent>
               </Card>
             ))
           ) : (
             <div className="p-6 border rounded-xl bg-muted/20 text-center">
               <div className="w-12 h-12 rounded-full bg-muted mx-auto flex items-center justify-center mb-3">
                 <CheckCircle2 className="w-6 h-6 text-muted-foreground" />
               </div>
               <h3 className="font-medium text-foreground">All caught up</h3>
               <p className="text-sm text-muted-foreground mt-1">Accept a request from the pool to get started.</p>
             </div>
           )}
        </div>

        <div className="space-y-4">
           <h2 className="text-lg font-semibold">Completed History</h2>
           <ScrollArea className="h-[300px] w-full rounded-md border p-4">
             {myHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No completed reviews yet.</p>
             ) : (
                <div className="space-y-4">
                  {myHistory.map(req => (
                    <div key={req.id} className="flex items-start justify-between pb-4 border-b last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium text-sm">{req.title}</p>
                        <p className="text-xs text-muted-foreground">{req.createdAt}</p>
                      </div>
                      {req.rating && (
                        <div className="flex items-center text-yellow-500 text-xs font-bold">
                          <span className="mr-1">{req.rating}</span> ★
                        </div>
                      )}
                    </div>
                  ))}
                </div>
             )}
           </ScrollArea>
        </div>
      </div>

      <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Write Medical Report</DialogTitle>
            <DialogDescription>
              Reviewing: {activeRequest?.title} ({activeRequest?.type})
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-4">
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <h4 className="font-medium text-sm">Patient Description</h4>
              <p className="text-sm text-muted-foreground">{activeRequest?.description}</p>
              <div className="h-32 bg-background border border-dashed rounded flex items-center justify-center text-muted-foreground text-sm mt-4">
                [ DICOM Viewer Mockup - Image Placeholder ]
              </div>
            </div>

            <div className="space-y-2">
               <Label>Clinical Findings & Recommendations</Label>
               <Textarea 
                 className="min-h-[200px] font-mono text-sm" 
                 placeholder="Enter detailed findings..."
                 value={reportText}
                 onChange={e => setReportText(e.target.value)}
               />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setReviewOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitReport}>Submit Final Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
