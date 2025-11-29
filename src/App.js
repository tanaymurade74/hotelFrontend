import Hotels from "./Hotels"
import HotelByName from "./HotelByName"
import HotelForm from "./HotelForm";
function App() {
  return (
    <div className="App">
      <HotelForm/>
      <Hotels/>
      <HotelByName name = "Mountain View Guesthouse"/>


    </div>
  );
}

export default App;