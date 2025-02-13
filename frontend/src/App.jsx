"use client"

import { useState, useEffect } from "react"
import Menu from "./components/Menu"
import FileUploader from "./components/FileUploader"
import SelectionList from "./components/SelectionList"
import ResultsDisplay from "./components/ResultsDisplay"
import Footer from "./components/Footer"

function App() {
  const [selectedRegression, setSelectedRegression] = useState("linear")
  const [file, setFile] = useState(null)
  const [selectionOptions, setSelectionOptions] = useState([])
  const [selectedOption, setSelectedOption] = useState("")
  const [results, setResults] = useState(null)

  useEffect(() => {
    fetchSelectionOptions()
  }, [])

  const fetchSelectionOptions = async () => {
    try {
      // Replace with your actual API endpoint
      const response = await fetch(`/api/options?type=${selectedRegression}`)
      const data = await response.json()
      setSelectionOptions(data)
    } catch (error) {
      console.error("Failed to fetch options:", error)
      // Add some sample options for testing
      setSelectionOptions([
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" },
      ])
    }
  }

  const handleFileUpload = (uploadedFile) => {
    setFile(uploadedFile)
  }

  const handleSubmit = async () => {
    if (!file || !selectedOption) {
      alert("Please upload a file and select an option")
      return
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("option", selectedOption)
    formData.append("regressionType", selectedRegression)

    try {
      // Replace with your actual API endpoint
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error("Failed to analyze:", error)
      // Add some sample results for testing
      setResults({
        status: "success",
        message: "Analysis complete",
        data: {
          coefficient: 0.856,
          intercept: 2.345,
          r_squared: 0.789,
        },
      })
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Menu selectedRegression={selectedRegression} setSelectedRegression={setSelectedRegression} />
      <main className="flex-grow container py-8">
        <div className="space-y-8">
          <FileUploader onFileUpload={handleFileUpload} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <SelectionList
                options={selectionOptions}
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
              />
              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md shadow-sm transition-colors duration-150 ease-in-out"
              >
                Analyze
              </button>
            </div>
            <ResultsDisplay results={results} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App

