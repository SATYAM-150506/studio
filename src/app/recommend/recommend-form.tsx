'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { indianStates, districtsByState, plantingMonths } from '@/lib/locations';
import { recommendCrops, type RecommendCropsOutput } from '@/ai/flows/recommend-crops';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Leaf, DollarSign, BrainCircuit, Bot, Loader2, AlertCircle } from 'lucide-react';

const formSchema = z.object({
  state: z.string().min(1, 'Please select a state.'),
  district: z.string().min(1, 'Please select a district.'),
  soilType: z.string().min(1, 'Please select a soil type.'),
  farmSize: z.string().min(1, 'Farm size is required.'),
  plantingMonth: z.string().min(1, 'Please select a planting month.'),
});

type FormValues = z.infer<typeof formSchema>;

export function RecommendForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecommendCropsOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: '',
      district: '',
      soilType: '',
      farmSize: '',
      plantingMonth: '',
    },
  });

  const selectedState = form.watch('state');

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const recommendations = await recommendCrops(data);
      setResult(recommendations);
    } catch (e) {
      setError('An error occurred while getting recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Tell Us About Your Farm</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>District *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedState}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select District" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {districtsByState[selectedState]?.map((district) => (
                            <SelectItem key={district} value={district}>
                              {district}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="soilType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soil Type *</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-4"
                      >
                        {['Clay', 'Sandy', 'Loamy', 'Black'].map((soil) => (
                          <FormItem key={soil}>
                            <RadioGroupItem value={soil} id={`soil-${soil}`} className="peer sr-only" />
                            <FormLabel
                              htmlFor={`soil-${soil}`}
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                              {soil} Soil
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="farmSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Farm Size (Acres) *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 5" {...field} type="number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="plantingMonth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Planting Month *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Month" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {plantingMonths.map((month) => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Bot className="mr-2 h-4 w-4" />
                )}
                Get Recommendations
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="sticky top-20">
        <CardHeader>
          <CardTitle className="font-headline">Recommended Crops</CardTitle>
        </CardHeader>
        <CardContent className="min-h-[400px] flex flex-col justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground animate-pulse">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="font-semibold">Generating recommendations...</p>
              <p className="text-sm">Our AI is finding the best crops for you.</p>
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {result && !isLoading && (
            <div className="space-y-6">
              {result.cropRecommendations.map((crop, index) => (
                <Card key={index} className="bg-background">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-primary">
                      <Leaf className="w-6 h-6" />
                      <span>{crop.cropName}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <BrainCircuit className="w-5 h-5 mt-1 text-accent flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Why it's a match</h4>
                        <p className="text-sm text-muted-foreground">{crop.reasoning}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <DollarSign className="w-5 h-5 mt-1 text-accent flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Market Potential</h4>
                        <p className="text-sm text-muted-foreground">{crop.marketPotential}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          {!isLoading && !error && !result && (
            <div className="text-center text-muted-foreground">
              <Bot className="w-12 h-12 mx-auto mb-4" />
              <p className="font-semibold">Recommendations will appear here</p>
              <p className="text-sm">Fill out the form to get personalized suggestions.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
