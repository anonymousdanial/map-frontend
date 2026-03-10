import Frontend from "./map";

function App() {
  return (
    <div className="app">
      <header className="header">
        License Plate Camera Dashboard
      </header>

      <div className="content">
        <div className="mapPane">
          <Frontend />
        </div>

        <div className="infoPane">
          <p>Placeholder panel</p>
        </div>
      </div>
    </div>
  );
}

export default App;