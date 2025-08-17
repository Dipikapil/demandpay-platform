'use client';

import * as React from 'react';
import type { MessageFormatter, ReceivedChatMessage } from '@livekit/components-react';
import { useCallStore } from '@/components/store/callStore';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useChatMessage } from './hooks/utils';

export interface ChatEntryProps extends React.HTMLAttributes<HTMLLIElement> {
  entry: ReceivedChatMessage;
  hideName?: boolean;
  hideTimestamp?: boolean;
  messageFormatter?: MessageFormatter;
}

export const ChatEntry = ({
  entry,
  messageFormatter,
  hideName,
  hideTimestamp,
  className,
  ...props
}: ChatEntryProps) => {
  const { message, hasBeenEdited, time, locale, name } = useChatMessage(entry, messageFormatter);
  const isUser = entry.from?.isLocal ?? false;
  const messageOrigin = isUser ? 'remote' : 'local';

  // Zustand functions
  const triggerSendMessage = useCallStore((state) => state.triggerSendMessage);
  const setShowPaymentButton = useCallStore((state) => state.setShowPaymentButton); // ✅ NEW

  // === Keyword alert logic ===
  const alertKeywords = ['paynow', 'pay here', 'pay your', 'pay your bill here'];
  const containsAlertKeyword = (text: string) =>
    alertKeywords.some((keyword) => text.toLowerCase().includes(keyword.toLowerCase()));

  const showAlert = !isUser && containsAlertKeyword(String(message));

  // === Popup logic ===
  const [showPaymentPopup, setShowPaymentPopup] = React.useState(false);

  const handleAlertClick = () => {
    setShowPaymentPopup(true);
  };

  // ✅ Add setShowPaymentButton here
  React.useEffect(() => {
    if (showAlert) {
      setShowPaymentPopup(true);
      setShowPaymentButton(true); // ✅ FIXED!
      triggerSendMessage();
    }
  }, [showAlert, setShowPaymentButton, triggerSendMessage]);

  return (
    <li
      data-lk-message-origin={messageOrigin}
      title={time.toLocaleTimeString(locale, { timeStyle: 'full' })}
      className={cn('group flex flex-col gap-0.5', className)}
      {...props}
    >
      {(!hideTimestamp || !hideName || hasBeenEdited) && (
        <span className="text-muted-foreground flex text-sm">
          {!hideName && <strong className="mt-2">{name}</strong>}
          {!hideTimestamp && (
            <span className="align-self-end ml-auto font-mono text-xs opacity-0 transition-opacity ease-linear group-hover:opacity-100">
              {hasBeenEdited && '*'}
              {time.toLocaleTimeString(locale, { timeStyle: 'short' })}
            </span>
          )}
        </span>
      )}

      {showAlert && (
        <div
          className="mb-1 ml-1 cursor-pointer text-xs font-semibold text-red-600 hover:underline"
          onClick={handleAlertClick}
        >
          click here to to pay
        </div>
      )}

      <Dialog open={showPaymentPopup} onOpenChange={setShowPaymentPopup}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-700">Secure Payment Required</DialogTitle>
            <DialogDescription>
              This message contains payment-related keywords. Please proceed with caution.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="mb-4 font-semibold text-red-700">
              Click &quot;Pay Now&quot; to be redirected to a secure payment portal.
            </p>
            <p className="text-sm text-gray-600">
              Ensure you are on a trusted website before entering any payment information.
            </p>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="button"
              onClick={() => {
                alert('Redirecting to payment portal...');
                setShowPaymentPopup(false);
              }}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              Pay Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <span
        className={cn(
          'max-w-[80%] rounded-[20px] border p-2',
          isUser ? 'bg-muted ml-auto' : 'mr-auto bg-blue-50 text-black'
        )}
      >
        {message}
      </span>
    </li>
  );
};
