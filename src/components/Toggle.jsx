
export default function Toggle() {
  return (
    <label className="relative flex items-center cursor-pointer w-11 h-6">
      
      {/* 2. Скрытый инпут (Движок) */}
      <input type="checkbox" className="sr-only peer" />

      {/* 3. Задний фон (Овал) */}
      <div className="absolute inset-0 bg-gray-300 rounded-full transition-colors duration-300 
                      peer-checked:bg-red-500">
      </div>

      {/* 4. Внутренний белый круг (Ползунок) */}
      <div className="absolute left-[2px] w-5 h-5 bg-white rounded-full transition-transform duration-300 
                      peer-checked:translate-x-5">
      </div>

    </label>
  )
}
