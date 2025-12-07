import { useApp, Request } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Plus, FileText, Star, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PatientDashboard() {
  const { currentUser, requests, addRequest, rateDoctor } = useApp();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  
  // Form State
  const [title, setTitle] = useState("");
  const [type, setType] = useState("X-Ray");
  const [description, setDescription] = useState("");
  
  // Rating State
  const [ratingValue, setRatingValue] = useState(5);
  const [ratingComment, setRatingComment] = useState("");

  const myRequests = requests.filter(r => r.patientId === currentUser?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRequest({
      title,
      type: type as any,
      description,
      rating: undefined,
      doctorId: undefined,
      report: undefined
    });
    setOpen(false);
    resetForm();
    toast({
      title: "Request Submitted",
      description: "Your radiology results have been posted for review.",
    });
  };

  const resetForm = () => {
    setTitle("");
    setType("X-Ray");
    setDescription("");
  };

  const handleRating = () => {
    if (selectedRequest) {
      rateDoctor(selectedRequest.id, ratingValue, ratingComment);
      setRatingOpen(false);
      setRatingComment(""); // Reset comment
      toast({
        title: "Doctor Rated",
        description: "Thank you for your feedback!",
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">My Health Records</h1>
          <p className="text-muted-foreground mt-1">Manage your radiology requests and view reports.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Post Radiology Results</DialogTitle>
              <DialogDescription>
                Upload your images and details for a specialist to review.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title / Concern</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. Persistent headache" 
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Scan Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="X-Ray">X-Ray</SelectItem>
                    <SelectItem value="MRI">MRI</SelectItem>
                    <SelectItem value="CT Scan">CT Scan</SelectItem>
                    <SelectItem value="Ultrasound">Ultrasound</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description & History</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe your symptoms and history..." 
                  className="min-h-[100px]"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Attachments</Label>
                <div className="border-2 border-dashed border-input hover:border-primary/50 transition-colors rounded-lg p-8 text-center cursor-pointer bg-muted/20">
                   <div className="flex flex-col items-center gap-2">
                     <FileText className="w-8 h-8 text-muted-foreground" />
                     <span className="text-sm text-muted-foreground">Click to upload DICOM or Image files</span>
                   </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full">Post Request</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {myRequests.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium">No requests yet</h3>
              <p className="text-muted-foreground max-w-sm mt-2">
                Post your first radiology result to get a professional review from our specialists.
              </p>
            </CardContent>
          </Card>
        ) : (
          myRequests.map((req) => (
            <Card key={req.id} className="overflow-hidden transition-all hover:shadow-md border-l-4" style={{ 
              borderLeftColor: req.status === 'completed' ? 'var(--color-primary)' : 
                               req.status === 'accepted' ? 'var(--color-chart-5)' : 'var(--color-muted)' 
            }}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="font-normal">{req.type}</Badge>
                      <span className="text-xs text-muted-foreground">{req.createdAt}</span>
                    </div>
                    <CardTitle className="text-lg">{req.title}</CardTitle>
                  </div>
                  <StatusBadge status={req.status} />
                </div>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{req.description}</p>
                
                {req.report && (
                   <div className="mt-4 p-4 bg-secondary/50 rounded-lg border border-secondary">
                     <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="font-semibold text-sm text-primary-foreground/90">Doctor's Report</span>
                     </div>
                     <p className="text-sm text-foreground/80">{req.report}</p>
                   </div>
                )}
                
                {req.ratingComment && (
                  <div className="mt-3 p-3 bg-yellow-50/50 rounded-lg border border-yellow-100 text-sm">
                    <p className="font-medium text-yellow-700 text-xs mb-1">Your Feedback:</p>
                    <p className="text-muted-foreground italic">"{req.ratingComment}"</p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="pt-3 border-t bg-muted/30 flex justify-between items-center">
                 <div className="flex items-center gap-2">
                    {req.doctorName ? (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Reviewer:</span>
                        <span className="font-medium">{req.doctorName}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground italic">Waiting for specialist...</span>
                    )}
                 </div>

                 {req.status === 'completed' && !req.rating && (
                   <Button size="sm" variant="outline" className="gap-2" onClick={() => {
                     setSelectedRequest(req);
                     setRatingOpen(true);
                   }}>
                     <Star className="w-3 h-3" />
                     Rate Doctor
                   </Button>
                 )}
                 
                 {req.rating && (
                   <div className="flex items-center gap-1 text-yellow-500">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className={`w-3 h-3 ${i < req.rating! ? 'fill-current' : 'text-muted-foreground/30'}`} />
                     ))}
                   </div>
                 )}
              </CardFooter>
            </Card>
          ))
        )}
      </div>

      <Dialog open={ratingOpen} onOpenChange={setRatingOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rate Dr. {selectedRequest?.doctorName}</DialogTitle>
            <DialogDescription>How helpful was the review provided?</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-4 gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`transition-transform hover:scale-110 focus:outline-none`}
                onClick={() => setRatingValue(star)}
              >
                <Star 
                  className={`w-8 h-8 ${ratingValue >= star ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`} 
                />
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="comment">Additional Comments</Label>
            <Textarea 
              id="comment"
              placeholder="Share your experience (optional)..."
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button onClick={handleRating}>Submit Rating</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'completed') {
    return <Badge className="bg-primary hover:bg-primary/90 text-white gap-1"><CheckCircle2 className="w-3 h-3" /> Completed</Badge>;
  }
  if (status === 'accepted') {
    return <Badge variant="secondary" className="gap-1 text-yellow-700 bg-yellow-100 border-yellow-200"><Clock className="w-3 h-3" /> In Review</Badge>;
  }
  return <Badge variant="outline" className="gap-1 text-muted-foreground"><AlertCircle className="w-3 h-3" /> Pending</Badge>;
}
