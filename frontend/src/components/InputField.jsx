export default function InputField({featuresEntered,setFeaturesEntered}) {
    return (
      <div>
        {/* <h2 className="text-lg font-semibold mb-2">Select an option:</h2> */}
        <input
            value={featuresEntered}
            onChange={(e) => setFeaturesEntered(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
    )
  }
  
  