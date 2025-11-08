import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { userQRCodes } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { PlusCircle, Users, Scan, Lock, Unlock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function MyCodesPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">
          My Generated Codes
        </h1>
        <Button size="sm" className="ml-auto gap-1 rounded-full asChild">
          <Link href="/generate">
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Create New</span>
          </Link>
        </Button>
      </div>

      {userQRCodes.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed shadow-sm">
          <div className="flex flex-col items-center gap-1 text-center">
            <h3 className="text-2xl font-bold tracking-tight">
              You have no QR codes
            </h3>
            <p className="text-sm text-muted-foreground">
              Generate a new QR code to get started.
            </p>
            <Button className="mt-4 rounded-full asChild">
              <Link href="/generate">Create New</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userQRCodes.map((code) => (
            <Card key={code.id} className="flex flex-col rounded-2xl">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{code.name}</CardTitle>
                  <Badge variant="outline" className="rounded-full">
                    {code.passwordProtected ? (
                      <Lock className="mr-1 h-3 w-3" />
                    ) : (
                      <Unlock className="mr-1 h-3 w-3" />
                    )}
                    {code.passwordProtected ? 'Protected' : 'Public'}
                  </Badge>
                </div>
                <CardDescription>Created on {code.createdAt}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col items-center justify-center gap-4">
                <Image
                  src={code.qrImageUrl}
                  alt={`QR Code for ${code.name}`}
                  width={150}
                  height={150}
                  className="rounded-lg"
                  data-ai-hint="qr code"
                />
                <div className="flex gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Scan className="h-4 w-4" />
                    <span>{code.scans} scans</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{code.uniqueUsers} users</span>
                  </div>
                </div>
              </CardContent>
              <div className="p-4 pt-0">
                <Button className="w-full rounded-full asChild">
                  <Link href={`/my-codes/${code.id}`}>View Analytics</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
