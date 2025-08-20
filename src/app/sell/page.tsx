import { SellForm } from './sell-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

const MarketPriceItem = ({ name, location, price, change, positive }: { name: string; location: string; price: string; change: string; positive: boolean }) => (
  <div className="flex justify-between items-center py-3 border-b last:border-0">
    <div>
      <h4 className="font-semibold">{name}</h4>
      <p className="text-sm text-muted-foreground">{location}</p>
    </div>
    <div className="text-right">
      <strong className="font-mono">{price}</strong>
      <Badge variant={positive ? 'default' : 'destructive'} className={`ml-2 ${positive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{change}</Badge>
    </div>
  </div>
);

const TipItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2">
    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
    <span className="text-sm text-muted-foreground">{children}</span>
  </li>
);

export default function SellPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">List Your Crop for Sale</h1>
        <p className="text-muted-foreground mt-2">
          Fill in the details below to connect with potential buyers directly from our platform.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <SellForm />
        </div>
        <aside className="space-y-8 sticky top-20">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Today's Market Prices</CardTitle>
            </CardHeader>
            <CardContent>
              <MarketPriceItem name="Wheat (per quintal)" location="Maharashtra average" price="₹2,150" change="+₹50 (2.4%)" positive={true} />
              <MarketPriceItem name="Rice (per quintal)" location="Maharashtra average" price="₹2,890" change="-₹30 (1.0%)" positive={false} />
              <MarketPriceItem name="Cotton (per quintal)" location="Maharashtra average" price="₹7,500" change="+₹120 (1.6%)" positive={true} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Tips for Better Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <TipItem>Upload high-quality, clear photos of your crops.</TipItem>
                <TipItem>Set competitive prices based on current market rates.</TipItem>
                <TipItem>Mention any organic or quality certifications you have.</TipItem>
                <TipItem>Be descriptive and provide all necessary details.</TipItem>
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
