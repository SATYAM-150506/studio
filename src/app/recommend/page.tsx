import { RecommendForm } from './recommend-form';

export default function RecommendPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">AI Crop Recommendation</h1>
        <p className="text-muted-foreground mt-2">
          Tell us about your farm, and our AI will suggest the best crops for your conditions.
        </p>
      </div>
      <RecommendForm />
    </div>
  );
}
