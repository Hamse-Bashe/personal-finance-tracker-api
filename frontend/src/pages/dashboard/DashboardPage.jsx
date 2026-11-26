import { useState } from 'react'
import { DashboardHeader } from '../../components/dashboard/DashboardHeader'
import DashboardWelcome from '../../components/dashboard/DashboardWelcome'
import { useQuery } from '@tanstack/react-query'
import api from '../../lib/api/apiClient'
import { Loader } from 'lucide-react'
import TransactionForm from '../../components/transaction/TransactionForm'
import TransactionList from '../../components/transaction/TransactionList'

export const DashboardPage = () => {

  const [showCreateForm,setShowCreateForm] = useState(false)
  const [editingTask,setEditingTask] = useState(null)

  const handleFormClose = ()=> {
    setShowCreateForm(false)
    setEditingTask(null)
  }

  const handleCreateTaskClick = ()=>{
    setShowCreateForm(true)
  }

  const handleEditTask = (trans)=>{
    setEditingTask(trans);
    setShowCreateForm(true)
  }

  const handleTaskStatusChange = async (taskId, statusData)=>{
    // mutation to update task status
    // this function will be called when the status of a task is changed
  }


  const transactionQuery = useQuery({
    queryKey: ['transaction'],
    queryFn: async ()=> {
      const response = await api.get('/transaction');
      return response.data
    },
    retry: 1
  })

  if(transactionQuery.isLoading){
    return (
      <div className='flex h-screen justify-center items-center'>
        <Loader className='animate-spin'/>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-background'>
      {/* Header */}
      <DashboardHeader/>
      {/* Main section */}
      <main className='max-w-7xl mx-auto px-4 py-8 space-y-6 '>
        {/* Welcome section */}
        <DashboardWelcome
          showCreateForm={showCreateForm}
          onCreateTask={handleCreateTaskClick}
          tasks={transactionQuery.data}
        />
        {/* Tasks section */}
        <div>
          {/* <TaskList
            tasks={transactionQuery.data || []}
            isLoading={transactionQuery.isLoading}
            onEdit={handleEditTask}
            onStatusChange={handleTaskStatusChange}
          /> */}
          <TransactionList
            transaction={transactionQuery.data || []}
            isLoading={transactionQuery.isLoading}
            onEdit={handleEditTask}
            onStatusChange={handleTaskStatusChange}
          />
        </div>
      </main>

        {/* Tasks dialog form */}
        <TransactionForm
          transaction={editingTask}
          open={showCreateForm || !!editingTask}
          onOpenChange={handleFormClose}
        />
    </div>
  )
}
