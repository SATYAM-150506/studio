import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TestTubeDiagonal, ShoppingCart, Bot, Tractor, Users } from 'lucide-react';
import Image from 'next/image';

const services = [
  {
    title: 'Diagnose Diseases',
    description: 'AI-powered crop disease detection with instant results.',
    href: '/diagnose',
    icon: <TestTubeDiagonal className="w-8 h-8 text-white" />,
    className: 'bg-orange-500 hover:bg-orange-600',
  },
  {
    title: 'Sell Crops',
    description: 'Connect directly with buyers and get better prices.',
    href: '/sell',
    icon: <ShoppingCart className="w-8 h-8 text-primary" />,
    className: 'bg-accent hover:bg-yellow-500 text-accent-foreground',
  },
  {
    title: 'Get Recommendations',
    description: 'Smart crop suggestions based on your conditions.',
    href: '/recommend',
    icon: <Bot className="w-8 h-8 text-white" />,
    className: 'bg-stone-700 hover:bg-stone-800',
  },
  {
    title: 'Rent Equipment',
    description: 'Browse and rent farming equipment from local owners.',
    href: '/rent',
    icon: <Tractor className="w-8 h-8 text-white" />,
    className: 'bg-primary hover:bg-teal-800',
  },
  {
    title: 'Join Community',
    description: 'Connect with fellow farmers and share knowledge.',
    href: '/community',
    icon: <Users className="w-8 h-8 text-white" />,
    className: 'bg-teal-900 hover:bg-teal-950',
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="relative text-center text-white py-20 md:py-32 rounded-xl overflow-hidden">
        <Image
          src="https://placehold.co/1600x600.png"
          alt="Lush green farm background"
          data-ai-hint="farm background"
          layout="fill"
          objectFit="cover"
          className="z-0"
        />
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="container relative z-20">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4">Empowering Indian Farmers</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Rent equipment, diagnose crop diseases with AI, sell directly to buyers, and get smart farming
            recommendations
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-yellow-500 font-bold">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <section className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">What would you like to do today?</h2>
        <p className="text-muted-foreground text-lg mb-12">
          Choose from our comprehensive suite of farming tools and services
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link href={service.href} key={service.title}>
              <Card
                className={`text-white text-left flex flex-col justify-between h-full transition-transform transform hover:-translate-y-2 ${service.className}`}
              >
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle className="text-2xl font-bold font-headline">{service.title}</CardTitle>
                  <CardDescription className="text-white/80">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
