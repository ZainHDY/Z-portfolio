import './room.css';
import RoomClient from './RoomClient';
import { buildRoomHtml } from './scene';
import type { RoomData } from '@/lib/room';

/** Server component: the whole room is rendered into the HTML, so crawlers and no-JS visitors get the same content. */
export default function Room({ data }: { data: RoomData }) {
  return (
    <>
      <div
        className="room-root"
        data-lang={data.locale}
        data-theme="light"
        dir="ltr"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: buildRoomHtml(data) }}
      />
      <RoomClient locale={data.locale} nb={data.nb} />
    </>
  );
}
