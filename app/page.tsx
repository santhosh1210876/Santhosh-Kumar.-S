"use client"

import { useState, useEffect } from "react"
import { AddExpenseForm } from "@/components/add-expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { expenseStorage, type Expense } from "@/lib/expense-storage"
import { Wallet } from "lucide-react"

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load expenses from localStorage on component mount
    const loadedExpenses = expenseStorage.getExpenses()
    setExpenses(loadedExpenses)
    setIsLoading(false)
  }, [])

  const handleExpenseAdded = (newExpense: Expense) => {
    setExpenses((prev) => [...prev, newExpense])
  }

  const handleExpenseDeleted = (deletedId: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== deletedId))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Wallet className="h-12 w-12 text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your expenses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Wallet className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Expense Tracker</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Keep track of your daily expenses and manage your budget effectively
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8">
          <ExpenseSummary expenses={expenses} />
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Add Expense Form */}
          <div className="lg:col-span-1">
            <AddExpenseForm onExpenseAdded={handleExpenseAdded} />
          </div>

          {/* Expense List */}
          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses} onExpenseDeleted={handleExpenseDeleted} />
          </div>
        </div>
      </div>
    </div>
  )
}
