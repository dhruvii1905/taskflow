import "./globals.css";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { TaskProvider } from "./context/TaskContext";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TaskFlow Dashboard",
  description: "Mini dashboard for managing tasks and team",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <TaskProvider>
          <Sidebar />
          <main className="flex-1 flex flex-col min-h-screen">
            <Navbar />
            <div className="p-6">{children}</div>
          </main>
        </TaskProvider>
      </body>
    </html>
  );
}
