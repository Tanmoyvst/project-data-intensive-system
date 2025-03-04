export default function SelectionList({ options, selectedOption, setSelectedOption }) {
    return (
      <div>
        {/* <h2 className="text-lg font-semibold mb-2">Select an option:</h2> */}
        <select
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    )
  }
  
  