import EventsSlider from "../components/Events/EventsSlider";

const videos = [
  { id: "DatkwQSwgLo", url: "https://www.youtube.com/watch?v=DatkwQSwgLo" },
  { id: "ysz5S6PUM-U", url: "https://www.youtube.com/watch?v=ysz5S6PUM-U" },
  { id: "kXYiU_JCYtU", url: "https://www.youtube.com/watch?v=kXYiU_JCYtU" },
  { id: "3JZ_D3ELwOQ", url: "https://www.youtube.com/watch?v=3JZ_D3ELwOQ" }
];

export default function EventsPage() {
  return <EventsSlider videos={videos} />;
}
