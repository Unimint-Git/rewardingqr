import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScanLine, Video } from 'lucide-react';

export default function ScanPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Scan QR Code</h1>
      </div>
      <Card className="mx-auto w-full max-w-2xl rounded-2xl">
        <CardHeader>
          <CardTitle>QR Code Scanner</CardTitle>
          <CardDescription>
            Position the QR code within the frame to scan it.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex aspect-square flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed bg-muted/50">
            <Video className="h-24 w-24 text-muted-foreground" />
            <p className="text-muted-foreground">
              Camera view will appear here
            </p>
          </div>
          <Button size="lg" className="mt-6 w-full rounded-full">
            <ScanLine className="mr-2 h-5 w-5" />
            Start Scanning
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
