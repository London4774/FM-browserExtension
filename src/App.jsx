import Header from "./components/Header"
import ExtensionsList from "./components/ExtensionsList"

function App() {

  return (
    <div className="max-w-360 h-screen m-auto">
    <Header />

    <main>
      <ExtensionsList />
    </main>

    <footer className="p-5 text-center">
      <p>Created by London4774</p>
    </footer>

    </div>
  )
}

export default App
