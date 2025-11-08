import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { GenerateQrForm } from '@/components/qr/generate-qr-form';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GeneratePage() {
  const qrPlaceholder = PlaceHolderImages.find(
    (p) => p.id === 'qr-code-placeholder'
  );

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Generate QR Code</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Create New QR Code</CardTitle>
              <CardDescription>
                Fill in the details to create your custom QR code. Earn points
                when others scan it.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GenerateQrForm />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              {qrPlaceholder && (
                <Image
                  src={qrPlaceholder.imageUrl}
                  alt={qrPlaceholder.description}
                  width={200}
                  height={200}
                  data-ai-hint={qrPlaceholder.imageHint}
                  className="rounded-lg"
                />
              )}
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-accent bg-accent/50">
            <CardHeader>
              <CardTitle>Pro Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-accent-foreground/80">
                Use our AI to generate compelling marketing copy for your QR
                code. A great description encourages more scans!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
