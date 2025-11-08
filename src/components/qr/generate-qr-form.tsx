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
import { Wand2, Loader2 } from 'lucide-react';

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
  );

export function GenerateQrForm() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: '',
      description: '',
      passwordEnabled: false,
      password: '',
      marketingCopy: '',
    },
  });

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
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create QR Code
        </Button>
      </form>
    </Form>
  );
}
