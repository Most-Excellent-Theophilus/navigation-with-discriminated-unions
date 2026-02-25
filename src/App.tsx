

import { NavigationMenuBar } from "./navigation-feature/MenuBar"
import { NAV_DATA } from "./navigation-feature/navigation-data"




function App() {



  return (
    <div className="w-full h-screen flex justify-center  mt-20">

      <NavigationMenuBar
        items={NAV_DATA}
      />
    </div>
  )
}

export default App
