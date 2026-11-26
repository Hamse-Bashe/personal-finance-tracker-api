import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import CardStatus from './CardStatus'

const DashboardWelcome = ({ transaction = [], onCreateTask, showCreateForm}) => {
  return (
    <Card className="border-0 shadow-sm bg-primary dark:from-blue-950 dark:to-indigo-950">
        <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-2">
                <div className="space-y-2 flex flex-col items-start">
                    <CardTitle className="text-2xl font-semibold text-accent">Welcome back!</CardTitle>
                        <CardDescription className="text-base text-accent">
                            Here's what's happening with your transactions today.
                        </CardDescription>
                </div>
                {/* TODO: Create task dialoge */}
                <Button
                    variant="secondary"
                    onClick={onCreateTask}
                >
                    <Plus/>Create New Transaction
                </Button>
            </div>
        </CardHeader>
        {/* <CardContent className={"p-6"}>
            <CardStatus
               transaction={transaction} 
            /> 
        </CardContent> */}
    </Card>
  )
}

export default DashboardWelcome