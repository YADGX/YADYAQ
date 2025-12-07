import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, ShieldCheck, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { users, approveDoctor, rejectDoctor } = useApp();
  const { toast } = useToast();

  const pendingDoctors = users.filter(u => u.role === 'doctor' && !u.approved);
  const activeDoctors = users.filter(u => u.role === 'doctor' && u.approved);

  const handleApprove = (id: string, name: string) => {
    approveDoctor(id);
    toast({
      title: "Doctor Approved",
      description: `${name} has been granted access to the platform.`,
    });
  };

  const handleReject = (id: string, name: string) => {
    rejectDoctor(id);
    toast({
      variant: "destructive",
      title: "Application Rejected",
      description: `${name}'s application has been rejected.`,
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 container mx-auto px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
        <p className="text-muted-foreground mt-1">Manage platform users and specialist verifications.</p>
      </div>

      <div className="grid gap-8">
        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
               <ShieldCheck className="w-5 h-5 text-yellow-600" />
               Pending Approvals
             </CardTitle>
             <CardDescription>New specialists waiting for verification</CardDescription>
          </CardHeader>
          <CardContent>
             {pendingDoctors.length === 0 ? (
               <p className="text-sm text-muted-foreground italic">No pending applications.</p>
             ) : (
               <Table>
                 <TableHeader>
                   <TableRow>
                     <TableHead>Details</TableHead>
                     <TableHead>Specialty</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {pendingDoctors.map((doc) => (
                     <TableRow key={doc.id}>
                       <TableCell>
                         <div className="font-medium">{doc.name}</div>
                         <div className="text-xs text-muted-foreground">ID: {doc.scfhsId || 'N/A'} | Exp: {doc.experience || 'N/A'}</div>
                       </TableCell>
                       <TableCell>{doc.specialty}</TableCell>
                       <TableCell>
                         <Badge variant="outline" className="text-yellow-600 border-yellow-200 bg-yellow-50">Pending</Badge>
                       </TableCell>
                       <TableCell className="text-right">
                         <div className="flex justify-end gap-2">
                           <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10" onClick={() => handleReject(doc.id, doc.name)}>Reject</Button>
                           <Button size="sm" onClick={() => handleApprove(doc.id, doc.name)}>Approve</Button>
                         </div>
                       </TableCell>
                     </TableRow>
                   ))}
                 </TableBody>
               </Table>
             )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
               <User className="w-5 h-5 text-primary" />
               Active Specialists
             </CardTitle>
             <CardDescription>Verified doctors currently on the platform</CardDescription>
          </CardHeader>
          <CardContent>
               <Table>
                 <TableHeader>
                   <TableRow>
                     <TableHead>Name</TableHead>
                     <TableHead>Specialty</TableHead>
                     <TableHead>Rating</TableHead>
                     <TableHead>Reviews</TableHead>
                     <TableHead>Status</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {activeDoctors.map((doc) => (
                     <TableRow key={doc.id}>
                       <TableCell className="font-medium">{doc.name}</TableCell>
                       <TableCell>{doc.specialty}</TableCell>
                       <TableCell className="text-yellow-600 font-bold">{doc.rating} ★</TableCell>
                       <TableCell>{doc.reviewCount}</TableCell>
                       <TableCell>
                         <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Verified</Badge>
                       </TableCell>
                     </TableRow>
                   ))}
                 </TableBody>
               </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
