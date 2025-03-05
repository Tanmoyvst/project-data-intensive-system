"use client"

import { useState, useEffect } from "react"
import Menu from "./components/Menu"
import FileUploader from "./components/FileUploader"
import SelectionList from "./components/SelectionList"
import ResultsDisplay from "./components/ResultsDisplay"
import Footer from "./components/Footer"
import InputField from "./components/InputField"

function App() {
  const [selectedRegression, setSelectedRegression] = useState("linear")
  const [file, setFile] = useState(null)
  const [selectionOptions, setSelectionOptions] = useState([])
  const [regressionOptions, setRegressionOptions] = useState([])
  const [selectedOption, setSelectedOption] = useState("")
  const [selectedRegressiondOption, setSelectedRegressionOption] = useState("")
  const [featuresEntered, setFeaturesEntered] = useState("")
  const [results, setResults] = useState(null)

  useEffect(() => {
    fetchSelectionOptions()
    fetchRegressionOptions()
  }, [])

  const fetchRegressionOptions = async () => {
    try {
      // Replace with your actual API endpoint
      const response = await fetch(`/api/options?type=${selectedRegression}`)
      const data = await response.json()
      setRegressionOptions(data)
    } catch (error) {
      console.error("Failed to fetch options:", error)
      // Add some sample options for testing
      setRegressionOptions([
        { value: "linear", label: "Linear regression" },
        { value: "classifier", label: "Classifiers(nb )" },
        { value: "crossValidation", label: "Cross validation" },
        { value: "treeBasedApproach", label: "Tree based approach" },
      ])
    }
  }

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
        { value: "rSquare", label: "R Square Value" },
        { value: "accuracy", label: "Accuracy" },
      ])
    }
  }

  const handleFileUpload = (uploadedFile) => {
    setFile(uploadedFile)
  }

  // const handleSubmit = async () => {
  //   if (!selectedOption) {
  //     alert("Please upload a file and select an option")
  //     return
  //   }
  //   let features = featuresEntered.split(",").map(Number);
  //   console.log(features);
  //   if (features.some(isNaN)) {
  //         alert("Please enter valid numerical values.");
  //         return;
  // }

  //   const formData = new FormData()
  //   //formData.append("file", file)
  //   formData.append("option", selectedOption)
  //   formData.append("regressionType", selectedRegression)
  //   formData.append("features",features);


  //   try {
  //     // Replace with your actual API endpoint
  //     const response = await fetch("http://127.0.0.1:5001/predict", {
  //       method: "POST",
  //       body: formData,
  //     })

  //     const data = await response.json()
  //     setResults(data)
  //   } catch (error) {
  //     console.error("Failed to analyze:", error)
  //     // Add some sample results for testing
  //     setResults({
  //       status: "success",
  //       message: "Analysis complete",
  //       data: {
  //         coefficient: 0.856,
  //         intercept: 2.345,
  //         r_squared: 0.789,
  //       },
  //     })
  //   }
  // }

  const handleSubmit = async () => {
    if (!selectedOption) {
      alert("Please upload a file and select an option");
      return;
    }
    
    let features = featuresEntered.split(",").map(Number);
    if (features.some(isNaN)) {
      alert("Please enter valid numerical values.");
      return;
    }
  
    const requestData = {
      option: selectedOption,
      regressionType: selectedRegression,
      features: features
    };
  
    try {
      const response = await fetch("http://127.0.0.1:5001/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });
  
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Failed to analyze:", error);
      // Add some sample results for testing
      setResults({
        status: "success",
        message: "Analysis complete",
        data: {
          coefficient: 0.856,
          intercept: 2.345,
          r_squared: 0.789,
        },
      });
    }
  };
  

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Menu selectedRegression={selectedRegression} setSelectedRegression={setSelectedRegression} />
      <main className="flex-grow container py-8">
        <div className="space-y-8">
        <h2 className="text-lg font-semibold mb-2">Enter Features (comma-separated):</h2>
        <InputField
          featuresEntered={featuresEntered}
          setFeaturesEntered={setFeaturesEntered}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-2">Select the regression:</h2>
            <SelectionList
                options={regressionOptions}
                selectedOption={selectedRegressiondOption}
                setSelectedOption={setSelectedRegressionOption}
              />
              <h2 className="text-lg font-semibold mb-2">Select an option:</h2>
              <SelectionList
                options={selectionOptions}
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
              />
              <FileUploader onFileUpload={handleFileUpload} />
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

