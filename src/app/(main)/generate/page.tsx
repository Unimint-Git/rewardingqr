'use client';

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
import { useState } from 'react';
import QRCode from 'qrcode';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Star, UserPlus } from 'lucide-react';
import { styleQrCode } from '@/ai/flows/style-qr-code';
import { generateMarketingCopy } from '@/ai/flows/generate-marketing-copy';
import { AntiqueLoader } from '@/components/ui/antique-loader';

const formSchema = z
  .object({
    url: z.string().url({ message: 'Please enter a valid URL.' }),
    description: z
      .string()
      .min(10, {
        message: 'Description must be at least 10 characters.',
      })
      .max(200, {
        message: 'Description must not exceed 200 characters.',
      }),
    passwordEnabled: z.boolean().default(false),
    password: z.string().optional(),
    marketingCopy: z.string().optional(),
    aiStyleEnabled: z.boolean().default(false),
    aiStylePrompt: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.passwordEnabled && (!data.password || data.password.length < 4)) {
        return false;
      }
      return true;
    },
    {
      message: 'Password must be at least 4 characters long.',
      path: ['password'],
    }
  )
  .refine(
    (data) => {
      if (
        data.aiStyleEnabled &&
        (!data.aiStylePrompt || data.aiStylePrompt.length < 5)
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Style prompt must be at least 5 characters.',
      path: ['aiStylePrompt'],
    }
  );
  
export default function GeneratePage() {
  const qrPlaceholder = PlaceHolderImages.find(
    (p) => p.id === 'qr-code-placeholder'
  );
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);
  const [qrCodeDataUri, setQrCodeDataUri] = useState<string>(
    qrPlaceholder?.imageUrl || ''
  );
  const [isQrStyling, setIsQrStyling] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: '',
      description: '',
      passwordEnabled: false,
      password: '',
      marketingCopy: '',
      aiStyleEnabled: false,
      aiStylePrompt: '',
    },
  });

  const urlValue = form.watch('url');
  const aiStyleEnabled = form.watch('aiStyleEnabled');
  const aiStylePrompt = form.watch('aiStylePrompt');

  const generateQrCode = async (url: string) => {
    if (url) {
      try {
        const dataUri = await QRCode.toDataURL(url, {
          width: 200,
          margin: 2,
          errorCorrectionLevel: 'H',
        });
        setQrCodeDataUri(dataUri);
      } catch (err) {
        console.error(err);
      }
    } else {
      setQrCodeDataUri(qrPlaceholder?.imageUrl || '');
    }
  };

  const handleGenerateCopy = async () => {
    const contentDescription = form.getValues('description');
    if (!contentDescription || contentDescription.length < 10) {
      form.setError('description', {
        type: 'manual',
        message:
          'Please provide a more detailed description to generate marketing copy.',
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateMarketingCopy({ contentDescription });
      form.setValue('marketingCopy', result.marketingCopy);
      toast({
        title: 'AI Copy Generated!',
        description: 'The marketing copy has been added to the form.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with the AI generation.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    await generateQrCode(values.url);

    if (values.aiStyleEnabled) {
      if (!values.aiStylePrompt) {
        form.setError('aiStylePrompt', {
          type: 'manual',
          message: 'Please provide a style prompt.',
        });
        setIsSubmitting(false);
        return;
      }
      setShowPremiumDialog(true);
      // The rest of the logic is in handlePremiumSubmit
      return;
    }

    // Simulate API call for regular QR code
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log('Regular QR Code created with values:', values);
    console.log('QR Code Data URI:', qrCodeDataUri);
    toast({
      title: 'QR Code Created!',
      description: 'Your new QR code has been generated successfully.',
    });
    form.reset();
    setQrCodeDataUri(qrPlaceholder?.imageUrl || '');
    setIsSubmitting(false);
  };

  const handlePremiumSubmit = async () => {
    setShowPremiumDialog(false);
    setIsSubmitting(true);
    setIsQrStyling(true);
    const values = form.getValues();

    try {
       const basicQr = await QRCode.toDataURL(values.url, {
        width: 256,
        margin: 2,
        errorCorrectionLevel: 'H',
      });

      toast({
        title: 'Styling your QR code with AI...',
        description: 'This may take a moment. Please wait.',
      });

      const result = await styleQrCode({
        qrCodeDataUri: basicQr,
        stylePrompt: values.aiStylePrompt!,
      });
      setQrCodeDataUri(result.styledQrCodeDataUri);

      console.log('Simulating premium AI QR Code generation with:', values);
      toast({
        title: 'AI QR Code Created!',
        description: 'Your new styled QR code is ready.',
      });
      
      form.reset();
      // Keep showing the styled QR until a new URL is typed
    } catch(error) {
        console.error("AI Styling failed", error);
        toast({
            variant: "destructive",
            title: "AI Styling Failed",
            description: "There was an error generating the AI style. Please try again."
        })
    } finally {
      setIsSubmitting(false);
      setIsQrStyling(false);
    }
  };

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
              <GenerateQrForm
                form={form}
                onSubmit={onSubmit}
                onGenerateCopy={handleGenerateCopy}
                isGeneratingCopy={isGenerating}
                isSubmitting={isSubmitting}
                onUrlChange={generateQrCode}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent className="relative flex items-center justify-center">
              {qrCodeDataUri && (
                <Image
                  src={qrCodeDataUri}
                  alt="QR Code Preview"
                  width={200}
                  height={200}
                  className="rounded-lg"
                />
              )}
               {(isSubmitting && aiStyleEnabled) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-background/80 backdrop-blur-sm">
                  <AntiqueLoader className="h-8 w-8 text-primary" />
                  <p className="mt-2 text-sm text-muted-foreground">Styling with AI...</p>
                </div>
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
      <AlertDialog open={showPremiumDialog} onOpenChange={setShowPremiumDialog}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Premium Feature</AlertDialogTitle>
            <AlertDialogDescription>
              AI-styled QR codes are a premium feature.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4">
            <Button
              variant="default"
              className="w-full rounded-full"
              onClick={handlePremiumSubmit}
              disabled={isSubmitting}
              haptic="heavy"
            >
              {isSubmitting ? (
                <AntiqueLoader className="mr-2 h-4 w-4" />
              ) : (
                <Star className="mr-2 h-4 w-4" />
              )}
              Pay 1 Telegram Star
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or get it for free
                </span>
              </div>
            </div>
            <Button
              variant="secondary"
              className="w-full rounded-full"
              haptic="light"
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Refer a Friend
            </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button
                variant="ghost"
                className="w-full rounded-full"
                haptic="soft"
                onClick={() => setIsSubmitting(false)}
              >
                Cancel
              </Button>
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
