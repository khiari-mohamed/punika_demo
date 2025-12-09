import React, { useState, useRef, useEffect } from "react";
import data from "./punikaData.json";

export default function App() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const findBestMatch = (question) => {
    const q = question.toLowerCase().trim();
    
    const keywords = {
      "3 projets": ["3 projet", "trois projet", "3 idées", "trois idées"],
      "3 projets détaillés": ["3 projets détaillé", "trois projets détaillé", "détaillé", "description détaillée"],
      "solarsmart": ["solarsmart", "solar smart", "énergie solaire", "panneau solaire"],
      "medinasmart": ["medinasmart", "medina smart", "transport", "trafic", "mobilité"],
      "cultura": ["cultura", "culture", "patrimoine", "culturel"],
      "avantages solarsmart": ["avantage solar", "bénéfice solar"],
      "avantages medinasmart": ["avantage medina", "avantage transport", "bénéfice transport"],
      "avantages cultura": ["avantage cultura", "avantage culture", "bénéfice cultura"],
      "fonctionnement solarsmart": ["comment fonctionne solar", "fonctionnement solar", "marche solar"],
      "fonctionnement medinasmart": ["comment fonctionne medina", "fonctionnement transport", "marche transport"],
      "fonctionnement cultura": ["comment fonctionne cultura", "fonctionnement cultura", "marche cultura"],
      "projets financiers": ["projet financier", "projet finance", "fintech"],
      "projets financiers détaillés": ["projet financier détaillé", "finance détaillé"],
      "bonjour": ["bonjour", "salut", "hello", "hi"],
      "qui es-tu": ["qui es-tu", "qui êtes-vous", "c'est quoi punika", "présente-toi"],
      "capacités": ["capacité", "que peux-tu faire", "qu'est-ce que tu peux faire", "compétence"]
    };

    for (const [key, patterns] of Object.entries(keywords)) {
      if (patterns.some(pattern => q.includes(pattern))) {
        return key;
      }
    }

    return "default";
  };

  const handleAsk = () => {
    if (!input.trim()) return;

    const userQuestion = input;
    setChat([...chat, { type: "user", text: userQuestion }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const matchKey = findBestMatch(userQuestion);
      let answer = data.responses[matchKey] || data.responses["default"];
      answer = answer.replace(/\*\*/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      
      setChat(prev => [...prev, { type: "ai", text: answer }]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAsk();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-950 via-black to-purple-950">
      <div className="flex-none border-b border-gray-800/50 backdrop-blur-sm bg-black/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <h1 className="text-2xl sm:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600">
            Punika AI
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Le premier modèle d'IA tunisien</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          {chat.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-4">
                <img src="/logoulytech.png" alt="Punika AI" className="w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain" />
                <h2 className="text-xl sm:text-2xl font-medium text-gray-300">Comment puis-je vous aider ?</h2>
                <p className="text-sm sm:text-base text-gray-500">Posez-moi vos questions sur les projets innovants</p>
              </div>
            </div>
          )}
          
          <div className="space-y-6 sm:space-y-8">
            {chat.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] sm:max-w-[75%] ${msg.type === "user" ? "" : "w-full"}`}>
                  <div className={`rounded-2xl px-4 sm:px-6 py-3 sm:py-4 ${
                    msg.type === "user" 
                      ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-900/30" 
                      : "bg-gray-900/50 text-gray-100 border border-gray-800/50 backdrop-blur-sm"
                  }`}>
                    <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">{msg.text}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-900/50 border border-gray-800/50 backdrop-blur-sm rounded-2xl px-6 py-4">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full animate-bounce" style={{animationDelay: "0.15s"}}></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full animate-bounce" style={{animationDelay: "0.3s"}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div ref={chatEndRef} />
        </div>
      </div>

      <div className="flex-none border-t border-gray-800/50 backdrop-blur-sm bg-black/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex gap-2 sm:gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Envoyez un message à Punika AI..."
              className="flex-1 bg-gray-900/80 text-white border border-gray-700/50 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 placeholder-gray-500 backdrop-blur-sm transition-all"
            />
            <button
              onClick={handleAsk}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-5 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm sm:text-base shadow-lg shadow-purple-900/30 flex-shrink-0"
            >
              <span className="hidden sm:inline">Envoyer</span>
              <span className="sm:hidden">↑</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
