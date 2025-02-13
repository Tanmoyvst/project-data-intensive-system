export default function ResultsDisplay({ results }) {
    if (!results) {
      return <div>No results to display</div>
    }
  
    return (
      <div>
        <h2 className="text-lg font-semibold mb-2">Results:</h2>
        <pre className="bg-gray-100 p-4 rounded overflow-x-auto">{JSON.stringify(results, null, 2)}</pre>
      </div>
    )
  }
  
  