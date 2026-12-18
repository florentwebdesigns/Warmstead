import Link from "next/link";
import { HearthMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80vh] flex-col items-start justify-center pt-[var(--header-h)]">
      <HearthMark className="h-14 w-auto" />
      <h1 className="display mt-8 text-[clamp(2.8rem,2rem+3vw,5rem)]">This room is empty.</h1>
      <p className="lede mt-5 max-w-md text-walnut">The page you were looking for has moved or no longer exists.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-solid">
          Go to the home page
        </Link>
        <Link href="/collections/all" className="btn btn-line">
          Shop all
        </Link>
      </div>
    </div>
  );
}
