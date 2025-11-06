import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CalendarProvider from "./calendar/contexts/CalendarContext.jsx";

const events = await getEvents();
const users = await getUsers();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CalendarProvider users={users} events={events}>
      <App />
    </CalendarProvider>
  </StrictMode>
);
