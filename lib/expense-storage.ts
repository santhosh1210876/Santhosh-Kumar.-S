export interface Expense {
  id: string
  amount: number
  category: "Food" | "Transport" | "Shopping" | "Room Rent" | "G Pay" | "Phone Pay" | "Cash" | "Other"
  description: string
  date: string
  createdAt: string
}

const STORAGE_KEY = "expense-tracker-data"

export const expenseStorage = {
  getExpenses(): Expense[] {
    if (typeof window === "undefined") return []

    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Error loading expenses:", error)
      return []
    }
  },

  saveExpenses(expenses: Expense[]): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
    } catch (error) {
      console.error("Error saving expenses:", error)
    }
  },

  addExpense(expense: Omit<Expense, "id" | "createdAt">): Expense {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }

    const expenses = this.getExpenses()
    expenses.push(newExpense)
    this.saveExpenses(expenses)

    return newExpense
  },

  deleteExpense(id: string): void {
    const expenses = this.getExpenses()
    const filteredExpenses = expenses.filter((expense) => expense.id !== id)
    this.saveExpenses(filteredExpenses)
  },

  getExpensesByCategory(): Record<string, number> {
    const expenses = this.getExpenses()
    const categoryTotals: Record<string, number> = {
      Food: 0,
      Transport: 0,
      Shopping: 0,
      "Room Rent": 0,
      "G Pay": 0,
      "Phone Pay": 0,
      Cash: 0,
      Other: 0,
    }

    expenses.forEach((expense) => {
      categoryTotals[expense.category] += expense.amount
    })

    return categoryTotals
  },

  getTotalExpenses(): number {
    const expenses = this.getExpenses()
    return expenses.reduce((total, expense) => total + expense.amount, 0)
  },
}
