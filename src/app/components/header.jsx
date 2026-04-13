import { CiBellOn } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";

export default function Header() {
  return (
    <header className="w-full px-4 py-3 sticky top-0 bg-white z-50">
      <div className="max-w-screen-md mx-auto">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-semibold">
              Family & Friends
            </h1>
            <CiBellOn className="text-2xl" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F2968F]">
              <FaSearch className="text-sm text-white" />
            </div>

            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 outline-none text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
