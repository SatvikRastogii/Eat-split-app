import React from 'react';
import { Users, Plus, Trash2, Calculator } from 'lucide-react';

function DemoPage({
  participants,
  name,
  setName,
  contribution,
  setContribution,
  totalBill,
  setTotalBill,
  showResults,
  results,
  totalContributions,
  addParticipant,
  removeParticipant,
  handleCalculate,
  setShowResults
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto transform hover:scale-[1.01] transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 transform -skew-x-12"></div>
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Users className="w-8 h-8" />
                </div>
                <h1 className="text-4xl font-bold">Live Demo</h1>
              </div>
              <p className="text-blue-100 text-lg">Experience the bill splitting calculator in action</p>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-6 bg-gray-50 p-5 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Participant
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative group">
                  <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 bg-white hover:bg-gray-50"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                </div>
                <div className="flex-1 relative group">
                  <input
                    type="number"
                    placeholder="Amount paid"
                    value={contribution}
                    onChange={(e) => setContribution(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
                    step="0.01"
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 bg-white hover:bg-gray-50"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                </div>
                <button
                  onClick={addParticipant}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium flex items-center justify-center gap-2 group"
                >
                  <Plus className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                  Add
                </button>
              </div>
            </div>

            {participants.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Participants</h2>
                <div className="space-y-2">
                  {participants.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                          {p.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{p.name}</p>
                          <p className="text-sm text-gray-500">Paid: ${p.contribution.toFixed(2)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeParticipant(p.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Total Contributions: 
                    <span className="font-bold text-gray-800 ml-2">${totalContributions.toFixed(2)}</span>
                  </p>
                </div>
              </div>
            )}

            {participants.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Total Bill Amount
                </h2>
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="Enter total bill"
                    value={totalBill}
                    onChange={(e) => {
                      setTotalBill(e.target.value);
                      setShowResults(false);
                    }}
                    step="0.01"
                    min="0"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-lg"
                  />
                  <button
                    onClick={handleCalculate}
                    disabled={!totalBill || participants.length === 0}
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none group"
                  >
                    <Calculator className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                    Calculate
                  </button>
                </div>
              </div>
            )}

            {results && (
              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Split Results</h2>
                <div className="mb-4 p-4 bg-white rounded-lg shadow-sm">
                  <p className="text-sm text-gray-600">Equal share per person:</p>
                  <p className="text-2xl font-bold text-blue-600">${results[0].equalShare.toFixed(2)}</p>
                </div>
                
                <div className="space-y-3">
                  {results.map((r) => (
                    <div
                      key={r.id}
                      className={`p-4 rounded-lg ${
                        r.balance === 0
                          ? 'bg-gray-100 border-2 border-gray-300'
                          : r.owes
                          ? 'bg-red-50 border-2 border-red-200'
                          : 'bg-green-50 border-2 border-green-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                            r.balance === 0
                              ? 'bg-gray-400'
                              : r.owes
                              ? 'bg-red-500'
                              : 'bg-green-500'
                          }`}>
                            {r.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800">{r.name}</p>
                            <p className="text-sm text-gray-600">Paid: ${r.contribution.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {r.balance === 0 ? (
                            <p className="text-lg font-bold text-gray-600">All settled!</p>
                          ) : r.owes ? (
                            <>
                              <p className="text-sm text-gray-600">Owes</p>
                              <p className="text-2xl font-bold text-red-600">${r.amount.toFixed(2)}</p>
                            </>
                          ) : (
                            <>
                              <p className="text-sm text-gray-600">Gets back</p>
                              <p className="text-2xl font-bold text-green-600">${r.amount.toFixed(2)}</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {participants.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Add participants to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoPage;