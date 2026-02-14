'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart } from 'lucide-react';

const FormSchema = z.object({
  partnerName: z.string().min(2, {
    message: 'El nombre debe tener al menos 2 caracteres.',
  }),
});

export default function HomePageClient({ introduction }: { introduction: string }) {
  const router = useRouter();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      partnerName: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    router.push(`/quiz?partnerName=${data.partnerName}&q=0`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-2xl mx-auto overflow-hidden shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center p-8 bg-secondary/30">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Heart className="w-16 h-16 text-primary mx-auto mb-4" fill="currentColor" />
          </motion.div>
          <CardTitle className="font-headline text-4xl">Noche de Cita Sorpresa</CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            {introduction}
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="p-8 space-y-6">
              <FormField
                control={form.control}
                name="partnerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Para empezar, dime su nombre</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nombre de tu amor"
                        {...field}
                        className="text-center text-lg h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="p-8 pt-0">
              <Button type="submit" className="w-full text-lg h-14" size="lg">
                <Heart className="mr-2 h-5 w-5" />
                Comenzar Aventura
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </motion.div>
  );
}
