'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UploadCloud, PlusCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const sellFormSchema = z.object({
  cropType: z.string().min(2, { message: 'Crop type must be at least 2 characters.' }),
  variety: z.string().optional(),
  quantity: z.preprocess((a) => parseInt(z.string().parse(a), 10), z.number().positive({ message: 'Quantity must be positive.' })),
  qualityGrade: z.string().optional(),
  expectedPrice: z.preprocess((a) => parseInt(z.string().parse(a), 10), z.number().positive({ message: 'Price must be positive.' })),
  harvestDate: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type SellFormValues = z.infer<typeof sellFormSchema>;

export function SellForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<SellFormValues>({
    resolver: zodResolver(sellFormSchema),
    defaultValues: {
      cropType: '',
      variety: '',
      additionalInfo: '',
    },
  });

  function onSubmit(data: SellFormValues) {
    setIsSubmitting(true);
    console.log(data);

    setTimeout(() => {
      toast({
        title: 'Success!',
        description: 'Your crop has been listed successfully.',
        action: (
          <div className="p-1">
            <CheckCircle className="h-6 w-6 text-green-500" />
          </div>
        ),
      });
      form.reset();
      setIsSubmitting(false);
    }, 1000);
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <FormField control={form.control} name="cropType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Crop Type *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Wheat" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="variety" render={({ field }) => (
                <FormItem>
                  <FormLabel>Variety</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Basmati, BT Cotton" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <FormField control={form.control} name="quantity" render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity (Quintals) *</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter quantity" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="qualityGrade" render={({ field }) => (
                <FormItem>
                  <FormLabel>Quality Grade</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Grade" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="A">Grade A (Premium)</SelectItem>
                      <SelectItem value="B">Grade B (Standard)</SelectItem>
                      <SelectItem value="C">Grade C (Fair)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <FormField control={form.control} name="expectedPrice" render={({ field }) => (
                <FormItem>
                  <FormLabel>Expected Price (₹/Quintal) *</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter your price" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="harvestDate" render={({ field }) => (
                <FormItem>
                  <FormLabel>Harvest Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            
            <FormItem>
              <FormLabel>Crop Photos</FormLabel>
              <FormControl>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <UploadCloud className="w-12 h-12" />
                    <p className="font-semibold">Click to upload or drag and drop</p>
                    <p className="text-sm">Up to 5 photos</p>
                  </div>
                </div>
              </FormControl>
            </FormItem>

            <FormField control={form.control} name="additionalInfo" render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Information</FormLabel>
                <FormControl>
                  <Textarea placeholder="Add any details about your crop, like 'organically grown' or 'ready for immediate pickup'." rows={4} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              <PlusCircle className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Listing...' : 'List My Crop'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
