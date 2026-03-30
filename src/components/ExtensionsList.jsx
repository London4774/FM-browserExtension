import ExtensionsButton from "./ExtensionsButton";
import ExtensionsCard from "./ExtensionsCard";
import data from "../data.json";

export default function ExtensionsList() {
  return (
    <div className="max-w-7xl m-auto mt-12">
        <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Extensions List</h1>
                <ExtensionsButton />
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">
            {data.map((item, key) => (
                <ExtensionsCard key={key} item={item}/>
            ))}
        </div>
        
    </div>
  )
}
