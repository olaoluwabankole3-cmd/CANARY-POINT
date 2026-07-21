import CalendarHeader from "@/components/calendar/CalendarHeader";
import AgendaList from "@/components/calendar/AgendaList";

export default function CalendarPage() {
  return (
    <div className="mx-auto max-w-[820px]">
      <CalendarHeader />
      <AgendaList />
    </div>
  );
}
