"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { expenseStorage, type Expense } from "@/lib/expense-storage"
import { Trash2, Receipt } from "lucide-react"

interface ExpenseListProps {
  expenses: Expense[]
  onExpenseDeleted: (id: string) => void
}

const categoryColors = {
  Food: "bg-chart-1 text-white",
  Transport: "bg-chart-2 text-white",
  Shopping: "bg-chart-3 text-white",
  "Room Rent": "bg-chart-5 text-white",
  "G Pay": "bg-green-600 text-white",
  "Phone Pay": "bg-purple-600 text-white",
  Cash: "bg-yellow-600 text-white",
  Other: "bg-chart-4 text-white",
}

export function ExpenseList({ expenses, onExpenseDeleted }: ExpenseListProps) {
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const handleDelete = (id: string) => {
    expenseStorage.deleteExpense(id)
    onExpenseDeleted(id)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  if (expenses.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground text-center">No expenses yet. Add your first expense to get started!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Receipt className="h-5 w-5" />
          Recent Expenses ({expenses.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <Badge className={categoryColors[expense.category]}>{expense.category}</Badge>
                  <span className="text-sm text-muted-foreground">{formatDate(expense.date)}</span>
                </div>
                <p className="font-medium text-foreground truncate">{expense.description}</p>
              </div>

              <div className="flex items-center gap-3 ml-4">
                <span className="font-bold text-lg text-primary">{formatCurrency(expense.amount)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(expense.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
