import { useState, useEffect } from 'react';

function App() {
  const [meta, setMeta] = useState({ teams: [], cities: [] });
  const [formData, setFormData] = useState({
    team1: '',
    team2: '',
    city: '',
    toss_winner_is_team1: 1,
    bat_first: 1,
    season: 2024
  });
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/meta')
      .then(res => res.json())
      .then(data => {
        setMeta(data);
        if (data.teams.length > 1) {
          setFormData(prev => ({
            ...prev,
            team1: data.teams[0],
            team2: data.teams[1],
            city: data.cities[0]
          }));
        }
      })
      .catch(err => console.error("Error fetching meta:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'season' ? parseInt(value) : value
    }));
  };

  const handleToggle = (name, val) => {
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const submitPrediction = async (e) => {
    e.preventDefault();
    if (formData.team1 === formData.team2) {
      setError("Team 1 and Team 2 must be different!");
      return;
    }
    setLoading(true);
    setError(null);
    setWinner(null);
    try {
      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) {
        throw new Error("Failed to fetch prediction");
      }
      const data = await res.json();
      setWinner(data.winner);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getSlogan = (winningTeam) => {
    const losingTeam = winningTeam === formData.team1 ? formData.team2 : formData.team1;
    let slogan = "";
    let emoji = "🏆";
    
    if (winningTeam === "Chennai Super Kings") {
      slogan = "Whistle Podu! 🦁💛";
      emoji = "🥳💛";
    } else if (winningTeam === "Mumbai Indians") {
      slogan = "Duniya Hila Denge Hum! 💙🌪️";
      emoji = "💙🏆";
    } else if (winningTeam === "Royal Challengers Bengaluru" || winningTeam === "Royal Challengers Bangalore") {
      slogan = "Ee Sala Cup Namde! ❤️🔥";
      emoji = "🔥🏏";
    } else if (winningTeam === "Kolkata Knight Riders") {
      slogan = "Korbo Lorbo Jeetbo Re! 💜💛";
      emoji = "💜✨";
    } else {
      slogan = "What a sensational victory! 🏏💥";
    }

    if (losingTeam === "Royal Challengers Bengaluru" || losingTeam === "Royal Challengers Bangalore") {
      slogan += " Lollipop time for RCB 🍭😂";
      emoji = "🍭🤣";
    }

    return { slogan, emoji };
  };

  return (
    <div className="min-h-screen bg-ipl-blue text-white font-sans p-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ipl-gold flex items-center justify-center gap-4">
            <span>🏆</span> IPL Winner Predictor
          </h1>
          <p className="text-gray-300 mt-2 text-lg">Predict the outcome of epic clashes!</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-ipl-light-blue p-8 rounded-2xl shadow-xl shadow-black/50 border border-ipl-blue">
            <form onSubmit={submitPrediction} className="space-y-6">
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ipl-gold mb-1">Team 1</label>
                  <select name="team1" value={formData.team1} onChange={handleChange} className="w-full bg-ipl-blue text-white p-3 rounded-lg border border-gray-600 focus:border-ipl-gold outline-none">
                    {meta.teams.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                
                <div className="flex justify-center my-[-10px] z-10 relative">
                  <span className="bg-ipl-gold text-ipl-blue font-bold px-3 py-1 rounded-full text-xs shadow-md">VS</span>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ipl-gold mb-1">Team 2</label>
                  <select name="team2" value={formData.team2} onChange={handleChange} className="w-full bg-ipl-blue text-white p-3 rounded-lg border border-gray-600 focus:border-ipl-gold outline-none">
                    {meta.teams.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ipl-gold mb-1">City</label>
                <select name="city" value={formData.city} onChange={handleChange} className="w-full bg-ipl-blue text-white p-3 rounded-lg border border-gray-600 focus:border-ipl-gold outline-none">
                  {meta.cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ipl-gold mb-2">Toss Winner</label>
                  <div className="flex rounded-lg overflow-hidden border border-gray-600">
                    <button type="button" onClick={() => handleToggle('toss_winner_is_team1', 1)} className={`flex-1 p-2 text-sm transition ${formData.toss_winner_is_team1 === 1 ? 'bg-ipl-gold text-ipl-blue font-bold' : 'bg-ipl-blue text-gray-300'}`}>Team 1</button>
                    <button type="button" onClick={() => handleToggle('toss_winner_is_team1', 0)} className={`flex-1 p-2 text-sm transition ${formData.toss_winner_is_team1 === 0 ? 'bg-ipl-gold text-ipl-blue font-bold' : 'bg-ipl-blue text-gray-300'}`}>Team 2</button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ipl-gold mb-2">Batting First</label>
                  <div className="flex rounded-lg overflow-hidden border border-gray-600">
                    <button type="button" onClick={() => handleToggle('bat_first', 1)} className={`flex-1 p-2 text-sm transition ${formData.bat_first === 1 ? 'bg-ipl-gold text-ipl-blue font-bold' : 'bg-ipl-blue text-gray-300'}`}>Team 1</button>
                    <button type="button" onClick={() => handleToggle('bat_first', 0)} className={`flex-1 p-2 text-sm transition ${formData.bat_first === 0 ? 'bg-ipl-gold text-ipl-blue font-bold' : 'bg-ipl-blue text-gray-300'}`}>Team 2</button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ipl-gold mb-1">Season</label>
                <input type="number" name="season" value={formData.season} onChange={handleChange} className="w-full bg-ipl-blue text-white p-3 rounded-lg border border-gray-600 focus:border-ipl-gold outline-none" min="2008" max="2030" />
              </div>

              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-ipl-gold to-yellow-500 hover:from-yellow-500 hover:to-ipl-light-gold text-ipl-blue font-bold text-lg py-4 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95 disabled:opacity-70">
                {loading ? 'Predicting...' : 'Predict Winner'}
              </button>
              {error && <p className="text-red-400 text-center text-sm">{error}</p>}
            </form>
          </div>

          <div className="flex items-center justify-center">
            {winner ? (
              <div className="bg-gradient-to-br from-ipl-light-blue to-ipl-blue p-8 rounded-3xl shadow-2xl shadow-black border-2 border-ipl-gold text-center transform transition-all w-full scale-105">
                <div className="text-6xl mb-4">{getSlogan(winner).emoji}</div>
                <h3 className="text-xl text-ipl-light-gold font-semibold mb-2">Predicted Winner</h3>
                <div className="text-3xl md:text-4xl font-extrabold text-white tracking-wide mb-4">
                  {winner}
                </div>
                <div className="text-lg font-medium text-gray-300 italic">
                  "{getSlogan(winner).slogan}"
                </div>
              </div>
            ) : (
              <div className="text-center p-8 border-2 border-dashed border-gray-600 rounded-3xl w-full text-gray-400">
                <div className="text-5xl mb-4 opacity-50">🏏</div>
                <p>Fill the form and hit predict to see the magic happen!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
