'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { generateMarketingCopy } from '@/ai/flows/generate-marketing-copy';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Wand2, Loader2, Star, UserPlus } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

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

export function GenerateQrForm() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);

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

  const aiStyleEnabled = form.watch('aiStyleEnabled');

  async function handleGenerateCopy() {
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
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (values.aiStyleEnabled) {
      setShowPremiumDialog(true);
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log(values);
    toast({
      title: 'QR Code Created!',
      description: 'Your new QR code has been generated successfully.',
    });
    form.reset();
    setIsSubmitting(false);
  }

  async function handlePremiumSubmit() {
    setShowPremiumDialog(false);
    setIsSubmitting(true);
    const values = form.getValues();
    
    // Here you would integrate with Telegram Stars or your payment provider.
    // For now, we'll just simulate the AI call after a delay.
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Simulating premium AI QR Code generation with:', values);

    // In a real implementation you would:
    // 1. Generate the basic QR code.
    // 2. Call the `styleQrCode` flow with the QR code image and style prompt.
    // 3. Display the result.
    
    toast({
      title: 'AI QR Code Created!',
      description: 'Your new styled QR code is ready.',
    });
    
    form.reset();
    setIsSubmitting(false);
  }


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://example.com"
                  {...field}
                  className="rounded-full"
                />
              </FormControl>
              <FormDescription>
                This is the URL your QR code will point to.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Brief Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., A link to my personal portfolio website showcasing my projects."
                  className="resize-none rounded-2xl"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Describe the content of the URL. This will be used for AI
                marketing copy generation.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="marketingCopy"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>AI Marketing Copy</FormLabel>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateCopy}
                  disabled={isGenerating}
                  className="rounded-full"
                  haptic="soft"
                >
                  {isGenerating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generate with AI
                </Button>
              </div>
              <FormControl>
                <Textarea
                  placeholder="e.g., 'Unlock exclusive content! Scan now to see my latest work.'"
                  className="resize-none rounded-2xl bg-muted/50"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                This text will be shown to users to encourage them to scan your
                code.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="aiStyleEnabled"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-2xl border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">AI QR Code Stylist</FormLabel>
                <FormDescription>
                  Generate an artistic QR code using AI. This is a premium feature.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />

        {aiStyleEnabled && (
          <FormField
            control={form.control}
            name="aiStylePrompt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>AI Style Prompt</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., 'Made of jungle vines', 'futuristic neon city'"
                    {...field}
                    className="rounded-full"
                  />
                </FormControl>
                <FormDescription>
                  Describe the visual style you want for your QR code.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}


        <FormField
          control={form.control}
          name="passwordEnabled"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-2xl border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Password Protection</FormLabel>
                <FormDescription>
                  Require a password to access the content after scanning.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        {form.watch('passwordEnabled') && (
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    {...field}
                    className="rounded-full"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full"
          disabled={isSubmitting}
          haptic="heavy"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {aiStyleEnabled ? 'Generate AI QR Code' : 'Create QR Code'}
        </Button>
      </form>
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
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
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
                <span className="bg-background px-2 text-muted-foreground">
                  Or get it for free
                </span>
              </div>
            </div>
             <Button variant="secondary" className="w-full rounded-full" haptic="light">
                <UserPlus className="mr-2 h-4 w-4" />
                Refer a Friend
              </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button variant="ghost" className="w-full rounded-full" haptic="soft">Cancel</Button>
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Form>
  );
}
