import { useEffect, useState } from "react"
import axios from "axios"

function App() {
  const [menu, setMenu] = useState([])

  const fetchMenu = () => {
    axios
      .get("http://localhost:4000/menu")
      .then(res => setMenu(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchMenu()
  }, [])

  const toggleAvailability = async (id) => {
    try {
      await axios.patch(
        `http://localhost:4000/menu/${id}/availability`
      )
      fetchMenu() // refresh data after update
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Menu Items</h2>

      {menu.length === 0 && <p>No items found</p>}

      {menu.map(item => (
        <div key={item._id} style={{ marginBottom: "10px" }}>
          <strong>{item.name}</strong> – ₹{item.price}  
          <span>
            {" "}
            ({item.isAvailable ? "Available" : "Unavailable"})
          </span>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => toggleAvailability(item._id)}
          >
            Toggle
          </button>
        </div>
      ))}
    </div>
  )
}

export default App
