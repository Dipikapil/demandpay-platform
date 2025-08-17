'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle, MessageSquare, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import Header from './ui/header';

export default function ThankYouPage() {
  const router = useRouter();
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');

  const navigateToHome = () => {
    router.push('/');
  };

  const handleShareFeedbackClick = () => {
    setShowFeedbackPopup(true);
  };

  const handleSubmitFeedback = () => {
    console.log('Feedback Submitted:', { rating, feedbackText });
    setShowFeedbackPopup(false);
    setRating(0); // Reset rating
    setFeedbackText(''); // Reset text
  };

  return (
    <motion.div
      className="relative flex h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header />
      <motion.div
        className="w-full max-w-lg space-y-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Animated Success Icon */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="relative">
            <div className="absolute inset-0 h-24 w-24 animate-pulse rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-30 blur-xl"></div>
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-2xl">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-100 bg-white shadow-lg">
              <MessageSquare className="h-4 w-4 text-blue-600" />
            </div>
            <Sparkles
              className="absolute -top-4 -left-4 h-6 w-6 animate-bounce text-yellow-400"
              style={{ animationDelay: '0.5s' }}
            />
            <Sparkles
              className="absolute -right-6 -bottom-2 h-4 w-4 animate-bounce text-pink-400"
              style={{ animationDelay: '1s' }}
            />
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <div className="space-y-3">
            <h1 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent">
              All Set!
            </h1>
            <p className="mx-auto max-w-md text-lg leading-relaxed text-slate-600">
              Thanks for chatting with our AI assistant! Your input helps us keep your payment
              process on track.
            </p>
          </div>

          {/* Action Buttons */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Button
              size="lg"
              className="transform bg-gradient-to-r from-blue-600 to-purple-600 font-normal text-white shadow-lg transition-all duration-200 hover:scale-105 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
              onClick={navigateToHome}
            >
              Go Home
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <div className="flex space-x-3">
              <Button variant="outline" size="lg" className="flex-1 font-normal hover:bg-slate-50">
                Pay Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1 font-normal hover:bg-slate-50"
                onClick={handleShareFeedbackClick}
              >
                Share Feedback
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.p
        className="absolute bottom-4 text-sm text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        Powered by Demandpay AI
      </motion.p>

      {/* Background Decorations */}
      <div className="absolute top-10 left-10 h-20 w-20 rounded-full bg-blue-200 opacity-30 blur-3xl"></div>
      <div className="absolute right-10 bottom-10 h-32 w-32 rounded-full bg-purple-200 opacity-30 blur-3xl"></div>
      <div className="absolute top-1/2 left-4 h-16 w-16 rounded-full bg-pink-200 opacity-20 blur-2xl"></div>

      {/* Feedback Dialog */}
      <AnimatePresence>
        {showFeedbackPopup && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowFeedbackPopup(false)} // Close on overlay click
            />
            <Dialog open={showFeedbackPopup} onOpenChange={setShowFeedbackPopup}>
              <DialogContent className="z-50 mx-auto w-full max-w-[90%] sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Share Your Feedback</DialogTitle>
                  <DialogDescription>
                    Help us improve by providing your rating and comments.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex items-center justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          'h-8 w-8 cursor-pointer transition-colors',
                          rating >= star
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-blue-100 stroke-blue-300'
                        )}
                        onClick={() => setRating(star)}
                      />
                    ))}
                  </div>
                  <Textarea
                    placeholder="Tell us more about your experience (optional)"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>
                <DialogFooter className="flex flex-wrap justify-end gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowFeedbackPopup(false)}
                    className="w-auto min-w-[100px] px-4 py-2 text-sm"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitFeedback}
                    disabled={rating === 0}
                    size="lg"
                    className="w-auto min-w-[100px] transform bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-normal text-white shadow-lg transition-all duration-200 hover:scale-105 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
                  >
                    Submit Feedback
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
