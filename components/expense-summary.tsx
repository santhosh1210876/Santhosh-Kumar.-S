"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { expenseStorage, type Expense } from "@/lib/expense-storage"
import { DollarSign, TrendingUp, Calendar, PieChart } from "lucide-react"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const categoryTotals = expenseStorage.getExpensesByCategory()

  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
    return expenseDate.getMonth() === thisMonth && expenseDate.getFullYear() === thisYear
  })
  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount)
  }

  const topCategory = Object.entries(categoryTotals).reduce((a, b) =>
    categoryTotals[a[0]] > categoryTotals[b[0]] ? a : b,
  )

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatCurrency(totalExpenses)}</div>
          <p className="text-xs text-muted-foreground">Across {expenses.length} transactions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Month</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatCurrency(monthlyTotal)}</div>
          <p className="text-xs text-muted-foreground">{monthlyExpenses.length} transactions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average per Day</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">
            {formatCurrency(expenses.length > 0 ? totalExpenses / Math.max(expenses.length, 1) : 0)}
          </div>
          <p className="text-xs text-muted-foreground">Based on all transactions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Top Category</CardTitle>
          <PieChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{topCategory[0]}</div>
          <p className="text-xs text-muted-foreground">{formatCurrency(topCategory[1])} spent</p>
        </CardContent>
      </Card>
    </div>
  )
}
