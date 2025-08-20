'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { diagnoseCropDisease, type DiagnoseCropDiseaseOutput } from '@/ai/flows/diagnose-crop-disease';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { UploadCloud, Lightbulb, Shield, Syringe, Sparkles, Loader2, AlertCircle, TestTubeDiagonal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export function DiagnoseForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [language, setLanguage] = useState('english');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnoseCropDiseaseOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResult(null);
      setError(null);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      const base64 = await toBase64(file);
      setImageBase64(base64);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!imageBase64) {
      setError('Please upload an image first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const diagnosisResult = await diagnoseCropDisease({
        photoDataUri: imageBase64,
        language: language,
      });
      setResult(diagnosisResult);
    } catch (e) {
      setError('An error occurred during analysis. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">1. Upload a Photo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
            onClick={triggerFileSelect}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) {
                handleFileChange({ target: { files: [file] } } as any);
              }
            }}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              hidden
              accept="image/*"
            />
            {imagePreview ? (
              <div className="relative w-full h-64">
                <Image src={imagePreview} alt="Uploaded crop" layout="fill" objectFit="contain" className="rounded-md" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <UploadCloud className="w-12 h-12" />
                <p className="font-semibold">Click to upload or drag and drop</p>
                <p className="text-sm">PNG, JPG, or WEBP</p>
              </div>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="language" className="font-medium text-sm">
              2. Select Language
            </label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue placeholder="Select language for results" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="hindi">Hindi (हिंदी)</SelectItem>
                <SelectItem value="marathi">Marathi (मराठी)</SelectItem>
                <SelectItem value="tamil">Tamil (தமிழ்)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleAnalyzeClick} disabled={!imageBase64 || isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Analyze with AI
          </Button>
        </CardContent>
      </Card>
      
      <Card className="sticky top-20">
        <CardHeader>
          <CardTitle className="font-headline">Diagnosis Results</CardTitle>
        </CardHeader>
        <CardContent className="min-h-[400px] flex flex-col justify-center items-center">
          {isLoading && (
            <div className="text-center text-muted-foreground animate-pulse">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
              <p className="font-semibold">Analyzing with AI...</p>
              <p className="text-sm">Please wait a moment.</p>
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
            <div className="w-full space-y-4 text-left">
              <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold font-headline text-primary">{result.disease}</h3>
                  <Badge variant={result.confidence > 0.8 ? "default" : "secondary"} className="bg-primary/20 text-primary hover:bg-primary/30">
                    Confidence: {(result.confidence * 100).toFixed(0)}%
                  </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Description</h4>
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Syringe className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Treatment</h4>
                    <p className="text-sm text-muted-foreground">{result.treatment}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Prevention</h4>
                    <p className="text-sm text-muted-foreground">{result.prevention}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {!isLoading && !error && !result && (
            <div className="text-center text-muted-foreground">
              <TestTubeDiagonal className="w-12 h-12 mx-auto mb-4" />
              <p className="font-semibold">Results will appear here</p>
              <p className="text-sm">Upload an image and click "Analyze" to begin.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
