
export default function Header() {
  return (
    <header className="max-w-7xl m-auto bg-neutral0 flex justify-between items-center mt-5 p-2 rounded-xl shadow-sm">
        <img src="/images/logo.svg" alt="" />
        <button className="rounded-xl p-2 bg-neutral100 cursor-pointer">
            <img src="/images/icon-moon.svg" alt="" />
        </button>
    </header>
  )
}
