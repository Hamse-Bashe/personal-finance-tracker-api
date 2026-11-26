import { ClipboardCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const CardStatus = ({transaction = []}) => {

    // const getTaskStats = ()=> {
    //     const total = tasks.length;
    //     const pending = tasks.filter(task => task.status === 'pending').length;
    //     const inProgress = tasks.filter(task => task.status === 'in progress').length;
    //     const completed = tasks.filter(task => task.status === 'completed').length;

    //     const progressPercentage = inProgress/total * 100;
    //     // Math.round(progressPercentage)

    //     return {total, pending, inProgress, completed, progressPercentage}
    // }

    const getTransactionStats = () => {
      const total = transaction.length;
      const expense = transaction.filter(trans => trans.type === "expense").length;
      const income = transaction.filter(trans => trans.type === "income").length;
    }

    const stats = getTransactionStats()
    const progPer = Math.round(stats.progressPercentage)

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-card p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Total</p>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>

        <div className="bg-card p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Expense</p>
            <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
          </div>
          <p className="text-2xl font-bold text-yellow-600">{stats.expense}</p>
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
  )
}

export default CardStatus