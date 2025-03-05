export default function Menu({ selectedRegression, setSelectedRegression }) {
    return (
      <nav className="bg-gray-800 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Project in Data intensive system</h1>
          {/* <div>
            <select
              value={selectedRegression}
              onChange={(e) => setSelectedRegression(e.target.value)}
              className="bg-gray-700 text-white p-2 rounded"
            >
              <option value="linear">Linear Regression</option>
              <option value="logistic">Logistic Regression</option>
            </select>
          </div> */}
        </div>
      </nav>
    )
  }
  
  