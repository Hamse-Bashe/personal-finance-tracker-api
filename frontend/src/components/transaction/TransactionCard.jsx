import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, Edit2, Loader, MoreVertical, Trash } from "lucide-react";
import { useState } from "react";
import api from "../../lib/api/apiClient";

const TYPE_CONFIG = {
  expense: {
    variant: "destructive",
    label: "Expense",
    color: "text-red-600",
  },
  income: {
    variant: "default",
    label: "Income",
    color: "text-green-600",
  }
};

const TransactionCard = ({
  trans,
  isLoading = false,
  onEdit,
  onStatusChange
}) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const typeConfig = TYPE_CONFIG[trans.type] || TYPE_CONFIG["expense"];

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };


  const date = formatDate(trans.date);

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (transId) => {
      const response = await api.delete(`/transaction/${transId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["transaction"]);
      // toast.add("Task deleted successfully",{op})
      toast.add({
        type: "success",
        description: "Transaction deleted successfully.",
      });
    },
    onError: (error) => {
      toast.add({
        type: "error",
        description: `Error deleting transaction: ${error.message}`,
      });
      console.log("Error deleting transaction: ", error);
    },
  });

  const handleDeleteTransaction = async () => {
    try {
      await deleteMutation.mutateAsync(trans._id);
      setShowDeleteDialog(false);
    } catch (error) {
      // toast.error(`Error deleting task: ${error.message}`)
      setShowDeleteDialog(false);
      toast.add({
        type: "error",
        description: `Error confirming delete: ${error.message}`,
      });
      console.log("Error deleting transaction: ", error);
    }
  };

  return (
    <>
      <Card className="w-full transition-shadow hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg leading-tight capitalize">
              {trans?.title}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={typeConfig.variant} className="shrink-0">
                {typeConfig.label}
              </Badge>
              {/* Dropdown menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    // disabled={isLoading}
                    className="h-8 w-8 p-0"
                  >
                    <span className="sr-only">Open menu</span>
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                  onClick={() => onEdit(trans)}
                  >
                    <Edit2 className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setShowDeleteDialog(true)}>
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        {/* card content */}
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              {/* description */}
              {trans.amount && (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Amount: <span className="text-card-foreground font-semibold">{trans.amount}$</span> 
                </p>
              )}
            </div>
            <div>
              {/* description */}
              {trans.category && (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Category: <span className="text-foreground font-semibold capitalize">{trans.category}</span>
                </p>
              )}
            </div>
          </div>
          
          {/* date */}

          {date && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Date:</span>
              <Badge
                variant={"outline"}
                className="text-xs"
              >
                {date}
              </Badge>
            </div>
          )}

          {/* Simple status indicator */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
            <span>Created: {formatDate(trans.createdAt)}</span>
            <span className={typeConfig.color}>{typeConfig.label}</span>
          </div>
        </CardContent>
      </Card>

      {/* Delete confirmation dialoge */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              transaction "{trans.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTransaction}>
              {deleteMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <Loader />
                  Deleting...
                </span>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default TransactionCard;
