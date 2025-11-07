import { Counter } from "./pages/Counter"

export const App = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center m-10">
        <h1 className="text-center text-6xl text-transparent bg-clip-text bg-linear-to-r from-cyan-300 to-blue-700">UN HERMOSO CONTADOR</h1>
        <Counter />
      </div>
    </div>
  )
}