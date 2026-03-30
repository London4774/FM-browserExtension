
export default function ExtensionsButton() {
  return (
    <div className="flex gap-3">
            {["All", "Active", "Inactive"].map((item) =>  (
                <button className="rounded-2xl px-5 py-2 bg-neutral0 shadow-sm hover:bg-red700 hover:text-white cursor-pointer">
                    {item}
                </button>
            ))}
    </div>
  )
}
