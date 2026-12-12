import { TicketDetail } from "@/components/tickets/ticket-detail";

// The dashboard shell reads `usePathname()`, which is unknown for this dynamic
// segment at build time — allow the route to block instead of failing.
export const instant = false;

export default async function TicketDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TicketDetail ticketId={id} />;
}
