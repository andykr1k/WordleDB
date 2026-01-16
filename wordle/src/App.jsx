import { useState, useEffect, useMemo } from 'react'
import './App.css'

function App() {
  const [words, setWords] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/db.txt')
      .then(response => response.text())
      .then(text => {
        const wordList = text
          .split('\n')
          .map(line => line.trim())
          .filter(line => line.length > 0)
        setWords(wordList)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading words:', error)
        setLoading(false)
      })
  }, [])

  const filteredWords = useMemo(() => {
    if (!searchQuery.trim()) {
      return words
    }
    const query = searchQuery.toLowerCase()
    return words.filter(word => 
      word.toLowerCase().includes(query)
    )
  }, [words, searchQuery])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-slate-100 mb-3 tracking-tight">
            Wordle Database
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            {words.length} words • {filteredWords.length} {searchQuery ? 'found' : 'total'}
          </p>
        </div>

        <div className="mb-8">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search words..."
            className="w-full px-6 py-4 text-lg rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-slate-400 dark:focus:border-slate-500 transition-colors shadow-sm"
            autoFocus
          />
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 dark:border-slate-100"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 p-4">
                {filteredWords.map((word, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 text-center font-mono text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-default"
                  >
                    {word}
                  </div>
                ))}
              </div>
              {filteredWords.length === 0 && (
                <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                  No words found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
