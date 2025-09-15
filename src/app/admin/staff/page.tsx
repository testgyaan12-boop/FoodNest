'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, User, Phone, Mail } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { getStaff, deleteStaffMember } from '@/lib/data';
import { StaffMember } from '@/lib/types';
import { StaffForm } from '@/components/admin/StaffForm';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function StaffManagementPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setStaff(getStaff());
  }, []);

  const refreshStaff = () => {
    setStaff(getStaff());
  };

  const handleEdit = (member: StaffMember) => {
    setSelectedStaff(member);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setSelectedStaff(null);
    setIsFormOpen(true);
  };
  
  const handleDelete = (member: StaffMember) => {
    setSelectedStaff(member);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (selectedStaff) {
      deleteStaffMember(selectedStaff.id);
      refreshStaff();
      toast({
        title: 'Success',
        description: `Staff member "${selectedStaff.name}" has been deleted.`,
      });
    }
    setIsAlertOpen(false);
    setSelectedStaff(null);
  };

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4">
        <div className="flex items-center justify-between">
            <h1 className="font-headline text-3xl font-bold">Staff Management</h1>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Staff
            </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Staff Members</CardTitle>
            <CardDescription>Add, edit, or delete staff members.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Desktop Table */}
            <Table className="hidden md:table">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell className="font-medium">{member.name}</TableCell>
                    <TableCell><Badge variant="secondary">{member.role}</Badge></TableCell>
                    <TableCell>{member.phone}</TableCell>
                    <TableCell>{member.email}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onSelect={() => handleEdit(member)}>Edit</DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => handleDelete(member)} className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {/* Mobile Card List */}
             <div className="grid gap-4 md:hidden">
              {staff.map((member) => (
                <Card key={member.id} className="p-4">
                   <div className="flex justify-between items-start">
                        <div>
                            <div className="font-semibold flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground"/>{member.name}</div>
                            <div className="text-sm "><Badge variant="secondary">{member.role}</Badge></div>
                        </div>
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => handleEdit(member)}>Edit</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleDelete(member)} className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="text-sm text-muted-foreground mt-2 space-y-1">
                        <div className="flex items-center gap-2"><Phone className="h-4 w-4"/>{member.phone}</div>
                        <div className="flex items-center gap-2"><Mail className="h-4 w-4"/>{member.email}</div>
                    </div>
                </Card>
              ))}
            </div>


          </CardContent>
        </Card>
      </div>

      <StaffForm
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        staffMember={selectedStaff}
        onFinished={refreshStaff}
      />

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the staff member "{selectedStaff?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </main>
  );
}
