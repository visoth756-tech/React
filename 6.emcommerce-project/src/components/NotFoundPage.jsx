import { Header } from "./Header";

export function NotFoundPage() {
  return (
    <>
      <Header />
      <div className="flex flex-col items-center justify-center h-screen gap-2">
        <h1 className="text-3xl font-bold text-red-500">404 - Page not found</h1>
        <p className="text-red-500">The page you are looking for does not exist.</p>
      </div>
    </>
  );
}