import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/api/apiClient";
import useAuthStore from "../../lib/store/authStore";
import { extractErrorMessages } from "../../util/errorUtil";
import { Loader } from "lucide-react";

const TRANSACTION_TYPE = [
    { value: 'expense', label: 'Expense' },
    { value: 'income', label: 'Income' }
];

const TRANSACTION_CATEGORY = [
    { value: 'housing', label: 'Housing' },
    { value: 'food', label: 'Food' },
    { value: 'salary', label: 'Salary' },
    { value: 'business', label: 'Business' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'other', label: 'Other' }
];

const TransactionForm = ({transaction, open, onOpenChange}) => {

    const [formValues,setFormValues] = useState({
            title: "",
            amount: 0,
            type: "expense",
            category: "other",
            date:""
    })

    const queryClient = useQueryClient()

    const handleCancel = ()=> {
        onOpenChange?.(false)
    }



    const handleTypeChange = (value)=>{

        setFormValues({
            ...formValues,
            type: value
        })
    }

    const handleCategoryChange = (value)=>{

        setFormValues({
            ...formValues,
            category: value
        })
    }

    const handleInputChange = (e)=>{
        const {name,value} = e.target;

        setFormValues({
            ...formValues,
            [name]: value
        })
    }

    // create task mutation
    const createTransactionMutation = useMutation({
        mutationFn: async(transactionData)=>{
            const response = await api.post("/transaction", transactionData);
            return response.data;
        },
        onSuccess: (data)=>{
            queryClient.invalidateQueries({queryKey: ["transaction"]});
            toast.add({
                type: "success",
                description: "Transaction created successfully.",
            });
            onOpenChange?.(false)
            setFormValues({
                title: "",
                amount: 0,
                type: "expense",
                category: "other",
                date:""
            });
        },
        onError: (error)=>{
            console.error("Creating transaction error: ", error);
            toast.add({
                type: "error",
                description: `Error creating transaction: ${extractErrorMessages(error)}`,
            });
            setValidationError(extractErrorMessages(error));
        }
    })

    // update task mutation
    const updateTransactionMutation = useMutation({
        mutationFn: async(transactionData)=>{
            const response = await api.put(`/transaction/${transaction._id}`, transactionData);
            return response.data;
        },
        onSuccess: (data)=>{
            queryClient.invalidateQueries({queryKey: ["transaction"]});
            toast.add({
                type: "success",
                description: "Transaction updated successfully.",
            });
            onOpenChange?.(false)
            setFormValues({
                title: "",
                amount: 0,
                type: "expense",
                category: "other",
                date:""
            });
        },
        onError: (error)=>{
            console.error("updating transaction error: ", error);
            toast.add({
                type: "error",
                description: `Error updating transaction: ${extractErrorMessages(error)}`,
            });
            setValidationError(extractErrorMessages(error));
        }
    })

    const [validationError,setValidationError] = useState(null)

    const handleSubmit = (e)=> {
        e.preventDefault();

        if(!formValues.title){
            setValidationError("transaction title is required")
            return
        }

        const transactionData = {

            title: formValues.title.trim(),
            amount: formValues.amount,
            type: formValues.type,
            category: formValues.category,
            date:formValues.date ? new Date(formValues.date).toISOString() : null
        }

        if(transaction){
            updateTransactionMutation.mutate(transactionData);
        }else{
          // create transaction mutation
            createTransactionMutation.mutate(transactionData)  
        }

        


    }

    useEffect(()=>{
        if(transaction){
            setFormValues({
                title: transaction.title || '',
                amount: transaction.amount || '',
                type: transaction.type || 'expense',
                category: transaction.category || 'other',
                date: transaction.date ? new Date(transaction.date).toISOString().split('T')[0] : ''
            })
        }else{
            setFormValues({
                title: "",
                amount: 0,
                type: "expense",
                category: "other",
                date:""
            })
        }
    },[transaction,open])

    const displayError = validationError ||
        extractErrorMessages(createTransactionMutation.error);

    const isLoading = createTransactionMutation.isPending || updateTransactionMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Create New Transaction
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Fill in the details below to create a new transaction.
          </DialogDescription>
        </DialogHeader>
        {/* Inputs */}
        <form className="space-y-6" onSubmit={handleSubmit}>
            {displayError && (
                        <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                            {displayError}
                        </div>
            )}

                    <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            value={formValues.title}
                            onChange={handleInputChange}
                            placeholder="Enter transaction title"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount *</Label>
                        <Input
                            id="amount"
                            name="amount"
                            type="number"
                            value={formValues.amount}
                            onChange={handleInputChange}
                            placeholder="Enter transaction amount"
                            required
                        />
                    </div>

                    
                    <div className="space-y-2">
                        <Select
                            value={formValues.type}
                            onValueChange={handleTypeChange}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                {TRANSACTION_TYPE.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                        {type.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    {/* TODO:  */}
                    <div className="space-y-2">
                        <Select
                            value={formValues.category}
                            onValueChange={handleCategoryChange}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                {TRANSACTION_CATEGORY.map((category) => (
                                    <SelectItem key={category.value} value={category.value}>
                                        {category.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>


                    <div className="space-y-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            name="date"
                            type="date"
                            value={formValues.date}
                            onChange={handleInputChange}
                        />
                    </div>

                    <DialogFooter className="flex justify-end space-x-2">

                        <Button type="button" variant="outline" onClick={handleCancel}>
                            Cancel
                        </Button>


                        {/* <Button type="submit">Create Task</Button> */}
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader size="sm" />
                                    {transaction ? 'Updating...' : 'Creating...'}
                                </span>
                            ) : (
                                transaction ? 'Update Transaction' : 'Create Transaction'
                            )}
                        </Button>

                    </DialogFooter>

                </form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionForm;
