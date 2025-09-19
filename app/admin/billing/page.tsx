import { CreditCard, Download, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Payments</h1>
          <p className="text-muted-foreground">Manage association dues and payment records.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search payments..." className="pl-8 w-[200px] md:w-[300px]" />
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create Invoice
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$28,560</div>
            <p className="text-xs text-muted-foreground">+$3,200 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <Progress value={85} max={100} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$5,040</div>
            <p className="text-xs text-muted-foreground">15% of total dues</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Accounts</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">5% of homeowners</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="payments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="payments">Recent Payments</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="overdue">Overdue Accounts</TabsTrigger>
        </TabsList>
        <TabsContent value="payments" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>ID</div>
                <div>Resident</div>
                <div>Amount</div>
                <div>Type</div>
                <div>Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {payments.map((payment, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="text-sm">{payment.id}</div>
                  <div>{payment.resident}</div>
                  <div className="font-medium">${payment.amount}</div>
                  <div>{payment.type}</div>
                  <div className="text-sm text-muted-foreground">{payment.date}</div>
                  <div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Receipt
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="invoices" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>Invoice #</div>
                <div>Resident</div>
                <div>Amount</div>
                <div>Status</div>
                <div>Due Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {invoices.map((invoice, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="text-sm">{invoice.id}</div>
                  <div>{invoice.resident}</div>
                  <div className="font-medium">${invoice.amount}</div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        invoice.status === "Paid"
                          ? "bg-green-100 text-green-800"
                          : invoice.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">{invoice.dueDate}</div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      Send Reminder
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="overdue" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>Resident</div>
                <div>Outstanding</div>
                <div>Months Overdue</div>
                <div>Last Payment</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {overdueAccounts.map((account, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div>
                    <div className="font-medium">{account.resident}</div>
                    <div className="text-sm text-muted-foreground">{account.address}</div>
                  </div>
                  <div className="font-medium">${account.outstanding}</div>
                  <div>{account.monthsOverdue}</div>
                  <div className="text-sm">{account.lastPayment}</div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        account.monthsOverdue > 3
                          ? "bg-red-100 text-red-800"
                          : account.monthsOverdue > 1
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {account.monthsOverdue > 3 ? "Severely Overdue" : account.monthsOverdue > 1 ? "Overdue" : "Late"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      Send Notice
                    </Button>
                    <Button variant="ghost" size="sm">
                      View History
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

const payments = [
  {
    id: "PMT-2025-103",
    resident: "John Doe",
    amount: "120.00",
    type: "Association Dues",
    date: "April 20, 2025",
  },
  {
    id: "PMT-2025-102",
    resident: "Sarah Johnson",
    amount: "120.00",
    type: "Association Dues",
    date: "April 19, 2025",
  },
  {
    id: "PMT-2025-101",
    resident: "Michael Smith",
    amount: "75.00",
    type: "Maintenance Fee",
    date: "April 18, 2025",
  },
  {
    id: "PMT-2025-100",
    resident: "Emily Wilson",
    amount: "120.00",
    type: "Association Dues",
    date: "April 18, 2025",
  },
  {
    id: "PMT-2025-099",
    resident: "Robert Brown",
    amount: "250.00",
    type: "Clubhouse Rental",
    date: "April 17, 2025",
  },
]

const invoices = [
  {
    id: "INV-2025-042",
    resident: "John Doe",
    amount: "120.00",
    status: "Paid",
    dueDate: "April 30, 2025",
  },
  {
    id: "INV-2025-041",
    resident: "Sarah Johnson",
    amount: "120.00",
    status: "Paid",
    dueDate: "April 30, 2025",
  },
  {
    id: "INV-2025-040",
    resident: "Michael Smith",
    amount: "120.00",
    status: "Pending",
    dueDate: "April 30, 2025",
  },
  {
    id: "INV-2025-039",
    resident: "Emily Wilson",
    amount: "120.00",
    status: "Paid",
    dueDate: "April 30, 2025",
  },
  {
    id: "INV-2025-038",
    resident: "Robert Brown",
    amount: "120.00",
    status: "Overdue",
    dueDate: "March 30, 2025",
  },
]

const overdueAccounts = [
  {
    resident: "Robert Brown",
    address: "Block 4, Lot 7",
    outstanding: "360.00",
    monthsOverdue: 3,
    lastPayment: "January 30, 2025",
  },
  {
    resident: "Thomas Wilson",
    address: "Block 2, Lot 9",
    outstanding: "240.00",
    monthsOverdue: 2,
    lastPayment: "February 28, 2025",
  },
  {
    resident: "Jennifer Adams",
    address: "Block 5, Lot 3",
    outstanding: "480.00",
    monthsOverdue: 4,
    lastPayment: "December 30, 2024",
  },
  {
    resident: "Daniel Clark",
    address: "Block 3, Lot 15",
    outstanding: "120.00",
    monthsOverdue: 1,
    lastPayment: "March 30, 2025",
  },
  {
    resident: "Patricia Moore",
    address: "Block 1, Lot 22",
    outstanding: "600.00",
    monthsOverdue: 5,
    lastPayment: "November 30, 2024",
  },
]
