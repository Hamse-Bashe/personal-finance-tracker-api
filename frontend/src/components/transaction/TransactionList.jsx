import { ClipboardCheck, Search } from "lucide-react";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import TransactionCard from "./TransactionCard";


const TransactionList = ({ transaction, isLoading, onEdit, onStatusChange }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransaction = transaction.filter(trans=>{
    const matchesTitle = trans.title.toLowerCase().includes(searchTerm.toLowerCase()) || (trans.category && trans.category.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesTitle;
  })

    const getTransactionStats = () => {

        const AllTransactionByType = {
            expense: transaction.filter(trans => trans.type === 'expense').length,
            income: transaction.filter(trans => trans.type === 'income').length
        }

        const categorizedTransaction = {
            all: filteredTransaction,
            expense: filteredTransaction.filter(trans => trans.type === 'expense'),
            income: filteredTransaction.filter(trans => trans.type === 'income')
        }

        const stats = {
            total: transaction.length,
            expense: AllTransactionByType.expense,
            income: AllTransactionByType.income
        }

        const total = transaction.length;

        return { stats, categorizedTransaction };
    }


    const { stats, categorizedTransaction, total } = getTransactionStats();

  // Task grid component
  const TransactionGrid = ({ transaction, emptyMessage }) => {
    if (transaction.length == 0) {
      return (
        <div className="text-center py-12">
          <div className="mx-auto max-w-md">
            <ClipboardCheck className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-sm font-medium text-foreground">
              No transaction found
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{emptyMessage}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {
          transaction.map(trans => (
            <TransactionCard
              key={trans._id}
              trans={trans}
              onEdit={onEdit}
              onStatusChange={onStatusChange}
              isLoading={isLoading}
            />
          ))
        }
      </div>
    )
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-card p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">All</p>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>

        <div className="bg-card p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Expenses</p>
            <div className="h-2 w-2 rounded-full bg-destructive"></div>
          </div>
          <p className="text-2xl font-bold text-destructive">{stats.expense}</p>
        </div>

        <div className="bg-card p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Income
            </p>
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.income}</p>
        </div>
      </div>

      {/* search input */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2  h-4 w-4 text-muted-foreground transform -translate-y-1/2" />

          <Input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="tasks" className="w-full">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="all">
            All
            <Badge variant="secondary">{stats.total}</Badge>
          </TabsTrigger>
          <TabsTrigger value="expense">
            Expense
            <Badge variant="secondary">{stats.expense}</Badge>
          </TabsTrigger>
          <TabsTrigger value="income">
            Income
            <Badge variant="secondary">{stats.income}</Badge>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <TransactionGrid
            transaction={categorizedTransaction.all}
            emptyMessage={"No transaction found"}
          />
        </TabsContent>
        <TabsContent value="expense">
          {/* <TaskGrid
            tasks={categorizedTasks.pending}
            emptyMessage={"No pending tasks found"}
          /> */}
          <TransactionGrid
            transaction={categorizedTransaction.expense}
            emptyMessage={"No transaction found"}
          />
        </TabsContent>
        <TabsContent value="income">
          {/* <TaskGrid
            tasks={categorizedTasks.inProgress}
            emptyMessage={"No in progress tasks found"}
          /> */}
          <TransactionGrid
            transaction={categorizedTransaction.income}
            emptyMessage={"No transaction found"}
          />
        </TabsContent>
        {/* <TabsContent value="completed">
          <TaskGrid
            tasks={categorizedTasks.completed}
            emptyMessage={"No completed tasks found"}
          />
        </TabsContent> */}
      </Tabs>
    </div>
  );
};

export default TransactionList;
