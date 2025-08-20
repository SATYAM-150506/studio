import { DiagnoseForm } from './diagnose-form';

export default function DiagnosePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">AI Disease Diagnosis</h1>
        <p className="text-muted-foreground mt-2">
          Upload a photo of your crop, and our AI will identify potential diseases and recommend treatments.
        </p>
      </div>
      <DiagnoseForm />
    </div>
  );
}
