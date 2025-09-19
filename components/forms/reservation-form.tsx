"use client"
import { CalendarIcon, Check, ChevronsUpDown, Clock } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form"

const facilities = [
  { label: "Clubhouse", value: "clubhouse" },
  { label: "Function Hall", value: "function-hall" },
  { label: "Swimming Pool", value: "swimming-pool" },
  { label: "Basketball Court", value: "basketball-court" },
  { label: "Tennis Court", value: "tennis-court" },
  { label: "Gym", value: "gym" },
]

const timeSlots = [
  { label: "8:00 AM - 10:00 AM", value: "8-10" },
  { label: "10:00 AM - 12:00 PM", value: "10-12" },
  { label: "12:00 PM - 2:00 PM", value: "12-14" },
  { label: "2:00 PM - 4:00 PM", value: "14-16" },
  { label: "4:00 PM - 6:00 PM", value: "16-18" },
  { label: "6:00 PM - 8:00 PM", value: "18-20" },
  { label: "8:00 PM - 10:00 PM", value: "20-22" },
]

export function ReservationForm({ onSubmit, onCancel }: { onSubmit: () => void; onCancel: () => void }) {
  const form = useForm({
    defaultValues: {
      facility: "",
      date: new Date(),
      timeSlot: "",
      purpose: "",
      attendees: "",
      notes: "",
    },
  })

  const handleSubmit = form.handleSubmit((data) => {
    console.log("Form submitted:", data)
    // Here you would typically send the data to your API
    onSubmit()
  })

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField
          control={form.control}
          name="facility"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Facility</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn("justify-between", !field.value && "text-muted-foreground")}
                    >
                      {field.value
                        ? facilities.find((facility) => facility.value === field.value)?.label
                        : "Select facility"}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="p-0">
                  <Command>
                    <CommandInput placeholder="Search facility..." />
                    <CommandList>
                      <CommandEmpty>No facility found.</CommandEmpty>
                      <CommandGroup>
                        {facilities.map((facility) => (
                          <CommandItem
                            value={facility.label}
                            key={facility.value}
                            onSelect={() => {
                              form.setValue("facility", facility.value)
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                facility.value === field.value ? "opacity-100" : "opacity-0",
                              )}
                            />
                            {facility.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                      >
                        {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="timeSlot"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Time Slot</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("justify-between", !field.value && "text-muted-foreground")}
                      >
                        {field.value ? timeSlots.find((slot) => slot.value === field.value)?.label : "Select time slot"}
                        <Clock className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <Command>
                      <CommandInput placeholder="Search time slot..." />
                      <CommandList>
                        <CommandEmpty>No time slot found.</CommandEmpty>
                        <CommandGroup>
                          {timeSlots.map((slot) => (
                            <CommandItem
                              value={slot.label}
                              key={slot.value}
                              onSelect={() => {
                                form.setValue("timeSlot", slot.value)
                              }}
                            >
                              <Check
                                className={cn("mr-2 h-4 w-4", slot.value === field.value ? "opacity-100" : "opacity-0")}
                              />
                              {slot.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="purpose"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Purpose</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Birthday Party, Meeting" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="attendees"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Attendees</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 25" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes</FormLabel>
              <FormControl>
                <Textarea placeholder="Any special requirements or information" className="min-h-[100px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
            Create Reservation
          </Button>
        </div>
      </form>
    </Form>
  )
}
