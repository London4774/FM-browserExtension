import Toggle from "./Toggle"

export default function ExtensionsCard({item}) {
  return (
    <div className="bg-neutral0 rounded-xl shadow-sm p-3">

        <div className="flex flex-row items-start gap-3 max-w-xs h-fit p-2">
            <img src={item.logo} alt=""/>

            <div className="flex flex-col">
                <p className="font-bold mb-0.5">{item.name}</p>
                <p className="text-sm pb-5 text-gray-400">{item.description}</p>
            </div>

        </div>

        <div className="flex justify-between items-center">
            <button className="border border-gray-300 px-3 py-1.5 text-sm rounded-full">Remove</button>
            <Toggle />
        </div>
    </div>
  )
}
