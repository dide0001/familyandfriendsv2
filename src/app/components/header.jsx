import { CiBellOn } from "react-icons/ci";

export default function Header() {
  return (
    <header className="w-full px-4 py-3 sticky top-0 bg-white z-50">
      <div className="max-w-screen-md mx-auto">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <a
              href="/"
              className="text-lg font-semibold"
            >
              Family & Friends{" "}
            </a>

            <CiBellOn className="text-2xl" />
          </div>
        </div>
      </div>
    </header>
  );
}
