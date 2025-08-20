import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tractor } from 'lucide-react';
import Image from 'next/image';

const equipment = [
  { name: 'Tractor', price: '₹2000/day', image: 'https://placehold.co/600x400.png', hint: 'tractor farming' },
  { name: 'Harvester', price: '₹5000/day', image: 'https://placehold.co/600x400.png', hint: 'harvester field' },
  { name: 'Plow', price: '₹1000/day', image: 'https://placehold.co/600x400.png', hint: 'plow soil' },
  { name: 'Seeder', price: '₹1500/day', image: 'https://placehold.co/600x400.png', hint: 'seeder machine' },
  { name: 'Sprayer', price: '₹1200/day', image: 'https://placehold.co/600x400.png', hint: 'farm sprayer' },
  { name: 'Rotavator', price: '₹1800/day', image: 'https://placehold.co/600x400.png', hint: 'rotavator farm' },
];

export default function RentPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Rent Farming Equipment</h1>
        <p className="text-muted-foreground mt-2">
          Browse and rent high-quality farming equipment from local owners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {equipment.map((item) => (
          <Card key={item.name} className="overflow-hidden">
            <div className="relative w-full h-48">
              <Image src={item.image} alt={item.name} data-ai-hint={item.hint} layout="fill" objectFit="cover" />
            </div>
            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
              <CardDescription className="font-bold text-primary text-lg">{item.price}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">
                <Tractor className="mr-2 h-4 w-4" />
                Rent Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
