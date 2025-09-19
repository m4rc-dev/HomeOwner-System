import { CreditCard, Download, Receipt } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Manage your association dues and other payments.</p>
        </div>
        <Button size="sm">
          <CreditCard className="mr-2 h-4 w-4" />
          Make a Payment
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$120.00</div>
            <p className="text-xs text-muted-foreground">Due on April 30, 2025</p>
            <Progress value={0} max={100} className="h-2 mt-2" />
          </CardContent>
          <CardFooter>
            <Button className="w-full">Pay Now</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Year-to-Date</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$360.00</div>
            <p className="text-xs text-muted-foreground">Total paid in 2025</p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Download Statement
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payment Methods</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Saved payment methods</p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Manage Methods
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="history" className="space-y-4">
        <TabsList>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming Payments</TabsTrigger>
        </TabsList>
        <TabsContent value="history" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-5 font-medium">
                <div>Date</div>
                <div>Description</div>
                <div>Amount</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {paymentHistory.map((payment, index) => (
                <div key={index} className="grid grid-cols-5 p-4 items-center">
                  <div className="text-sm">{payment.date}</div>
                  <div>{payment.description}</div>
                  <div className="font-medium">${payment.amount}</div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        payment.status === "Paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </div>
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
        <TabsContent value="upcoming" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-4 font-medium">
                <div>Due Date</div>
                <div>Description</div>
                <div>Amount</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {upcomingPayments.map((payment, index) => (
                <div key={index} className="grid grid-cols-4 p-4 items-center">
                  <div className="text-sm">{payment.dueDate}</div>
                  <div>{payment.description}</div>
                  <div className="font-medium">${payment.amount}</div>
                  <div>
                    <Button size="sm">Pay Now</Button>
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

const paymentHistory = [
  {
    date: "March 30, 2025",
    description: "Association Dues - Q1",
    amount: "120.00",
    status: "Paid",
  },
  {
    date: "February 28, 2025",
    description: "Association Dues - February",
    amount: "120.00",
    status: "Paid",
  },
  {
    date: "January 30, 2025",
    description: "Association Dues - January",
    amount: "120.00",
    status: "Paid",
  },
  {
    date: "December 30, 2024",
    description: "Association Dues - December",
    amount: "120.00",
    status: "Paid",
  },
  {
    date: "November 30, 2024",
    description: "Association Dues - November",
    amount: "120.00",
    status: "Paid",
  },
]

const upcomingPayments = [
  {
    dueDate: "April 30, 2025",
    description: "Association Dues - April",
    amount: "120.00",
  },
  {
    dueDate: "May 30, 2025",
    description: "Association Dues - May",
    amount: "120.00",
  },
  {
    dueDate: "June 30, 2025",
    description: "Association Dues - June",
    amount: "120.00",
  },
]
