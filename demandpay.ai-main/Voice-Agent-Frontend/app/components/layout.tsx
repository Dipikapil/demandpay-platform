'use client';

import * as React from 'react';
import { Room } from 'livekit-client';
import { RoomContext } from '@livekit/components-react';
import { toastAlert } from '@/components/alert-toast';
import useConnectionDetails from '@/hooks/useConnectionDetails';

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  const { connectionDetails } = useConnectionDetails();

  const room = React.useMemo(() => new Room(), []);

  React.useEffect(() => {
    if (room.state === 'disconnected' && connectionDetails) {
      Promise.all([
        room.localParticipant.setMicrophoneEnabled(true, undefined, {
          preConnectBuffer: true,
        }),
        room.connect(connectionDetails.serverUrl, connectionDetails.participantToken),
      ]).catch((error) => {
        toastAlert({
          title: 'There was an error connecting to the agent',
          description: `${error.name}: ${error.message}`,
        });
      });
    }
    return () => {
      room.disconnect();
    };
  }, [room, connectionDetails]);

  return (
    <div className="mx-auto min-h-svh max-w-3xl space-y-8 px-4 py-8">
      <RoomContext.Provider value={room}>
        <main className="flex w-full flex-1 flex-col items-stretch gap-8">{children}</main>
      </RoomContext.Provider>
    </div>
  );
}
