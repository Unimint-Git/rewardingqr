'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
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
import { useEffect } from 'react';
import { Wand2 } from 'lucide-react';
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
import { AntiqueLoader } from '../ui/antique-loader';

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

type GenerateQrFormValues = z.infer<typeof formSchema>;

interface GenerateQrFormProps {
  form: UseFormReturn<GenerateQrFormValues>;
  onSubmit: (values: GenerateQrFormValues) => void;
  onGenerateCopy: () => void;
  isGeneratingCopy: boolean;
  isSubmitting: boolean;
  onUrlChange: (url: string) => void;
}

export function GenerateQrForm({
  form,
  onSubmit,
  onGenerateCopy,
  isGeneratingCopy,
  isSubmitting,
  onUrlChange,
}: GenerateQrFormProps) {
  const aiStyleEnabled = form.watch('aiStyleEnabled');
  const url = form.watch('url');

  useEffect(() => {
    const debounce = setTimeout(() => {
      onUrlChange(url);
    }, 300);

    return () => clearTimeout(debounce);
  }, [url, onUrlChange]);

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
                This is the URL your QR code will point to. The preview will
                update automatically.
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
                  onClick={onGenerateCopy}
                  disabled={isGeneratingCopy}
                  className="rounded-full"
                  haptic="soft"
                >
                  {isGeneratingCopy ? (
                    <AntiqueLoader className="mr-2 h-4 w-4" />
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
          {isSubmitting && <AntiqueLoader className="mr-2 h-4 w-4" />}
          {aiStyleEnabled ? 'Generate AI QR Code' : 'Create QR Code'}
        </Button>
      </form>
    </Form>
  );
}
