import Navbar from "./components/Navbar"
import AppRoutes from "./routes/AppRoutes"

const App = () => {
  return (
    <div className="bg-amber-200">
      <Navbar />
      <AppRoutes />
    </div>
  )
}

export default App