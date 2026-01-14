
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from '@google/genai';

// --- Inlined Icon Components ---
const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  strokeWidth: 1.5,
  stroke: "currentColor"
};

const PlusIcon = (props) => (
  React.createElement("svg", { ...svgProps, ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })
  )
);

const TrashIcon = (props) => (
  React.createElement("svg", { ...svgProps, ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.036-2.134H8.73c-1.126 0-2.036.954-2.036 2.134v.916m7.5 0a48.667 48.667 0 00-7.5 0" })
  )
);

const CalculatorIcon = (props) => (
  React.createElement("svg", { ...svgProps, ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5A2.25 2.25 0 0118.75 19.5H5.25A2.25 2.25 0 013 17.25V6.75z" }),
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75h6m-6 3h6m-3.75-6.75h.008v.008H9.75v-.008zm3.75 0h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm-3.75 0h.008v.008H9.75v-.008z" })
  )
);

const BeakerIcon = (props) => (
  React.createElement("svg", { ...svgProps, ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9.75 3.104v5.714a2.25 2.25 0 01-.21 1.042l-1.5 2.25a.375.375 0 00.318.594h10.284a.375.375 0 00.318-.594l-1.5-2.25a2.25 2.25 0 01-.21-1.042V3.104M12 18.75v-5.25m0 0h-2.25m2.25 0h2.25" })
  )
);

const ClipboardPlusIcon = (props) => (
    React.createElement("svg", { ...svgProps, ...props },
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" })
    )
);

const InboxStackIcon = (props) => (
    React.createElement("svg", { ...svgProps, ...props },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" })
    )
);

const SparklesIcon = (props) => (
  React.createElement("svg", { ...svgProps, ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 01-1.423-1.423L13.125 18.5l1.188-.648a2.25 2.25 0 011.423-1.423L16.25 15.25l.648 1.188a2.25 2.25 0 011.423 1.423l1.188.648-1.188.648a2.25 2.25 0 01-1.423 1.423z" })
  )
);
// --- End Inlined Icon Components ---


// --- Main App Component ---
const App = () => {
    // Calculator state
    const [polyols, setPolyols] = useState([{ id: 1, name: '', oh: '', weight: '' }]);
    const [isocyanates, setIsocyanates] = useState([{ id: 1, name: '', nco: '' }]);
    const [ncoOhIndex, setNcoOhIndex] = useState('1.05');
    const [polyolTotalWeightInput, setPolyolTotalWeightInput] = useState('');
    
    // Library state
    const [polyolLibrary, setPolyolLibrary] = useState([]);
    const [isocyanateLibrary, setIsocyanateLibrary] = useState([]);
    const [newPolyol, setNewPolyol] = useState({ name: '', oh: '' });
    const [newIsocyanate, setNewIsocyanate] = useState({ name: '', nco: '' });
    
    // AI state
    const [analysisResult, setAnalysisResult] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisError, setAnalysisError] = useState(null);
    const [askAiQuestion, setAskAiQuestion] = useState('');
    const [suggestionResult, setSuggestionResult] = useState('');
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [suggestionError, setSuggestionError] = useState(null);

    const FORMULA_CONSTANT = 0.075;

    // Load libraries from localStorage on mount
    useEffect(() => {
        try {
            const storedPolyols = localStorage.getItem('polyolLibrary');
            if (storedPolyols) setPolyolLibrary(JSON.parse(storedPolyols));
            
            const storedIsocyanates = localStorage.getItem('isocyanateLibrary');
            if (storedIsocyanates) setIsocyanateLibrary(JSON.parse(storedIsocyanates));
        } catch (error) {
            console.error("Failed to parse library from localStorage", error);
        }
    }, []);

    // Save libraries to localStorage on change
    useEffect(() => {
        localStorage.setItem('polyolLibrary', JSON.stringify(polyolLibrary));
    }, [polyolLibrary]);

    useEffect(() => {
        localStorage.setItem('isocyanateLibrary', JSON.stringify(isocyanateLibrary));
    }, [isocyanateLibrary]);

    // Library handlers
    const handleAddPolyolToLibrary = () => {
        if (newPolyol.name && newPolyol.oh) {
            setPolyolLibrary([...polyolLibrary, { ...newPolyol, id: Date.now() }]);
            setNewPolyol({ name: '', oh: '' });
        }
    };

    const handleRemovePolyolFromLibrary = (id) => {
        setPolyolLibrary(polyolLibrary.filter(p => p.id !== id));
    };

    const handleUsePolyolFromLibrary = (polyol) => {
        const firstPolyol = polyols[0];
        // If there's only one row and it's effectively empty (no name and no OH value),
        // overwrite it. Otherwise, add a new row.
        if (polyols.length === 1 && !firstPolyol.name && !firstPolyol.oh) {
            setPolyols([{ id: firstPolyol.id, name: polyol.name, oh: polyol.oh, weight: '' }]);
        } else {
            setPolyols([...polyols, { id: Date.now(), name: polyol.name, oh: polyol.oh, weight: '' }]);
        }
    };

    const handleAddIsocyanateToLibrary = () => {
        if (newIsocyanate.name && newIsocyanate.nco) {
            setIsocyanateLibrary([...isocyanateLibrary, { ...newIsocyanate, id: Date.now() }]);
            setNewIsocyanate({ name: '', nco: '' });
        }
    };

    const handleRemoveIsocyanateFromLibrary = (id) => {
        setIsocyanateLibrary(isocyanateLibrary.filter(i => i.id !== id));
    };

    const handleUseIsocyanateFromLibrary = (iso) => {
        setIsocyanates([{ id: 1, name: iso.name, nco: iso.nco }]);
    };

    // Calculator handlers
    const handlePolyolChange = useCallback((id, field, value) => {
        setPolyols(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
    }, []);

    const addPolyol = useCallback(() => {
        setPolyols(prev => [...prev, { id: Date.now(), name: '', oh: '', weight: '' }]);
    }, []);

    const removePolyol = useCallback((id) => {
        setPolyols(prev => prev.filter(p => p.id !== id));
    }, []);

    const handleIsocyanateChange = useCallback((id, field, value) => {
        setIsocyanates(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i));
    }, []);
    
    // Calculations
    const mixedOh = useMemo(() => {
        const totalWeight = parseFloat(polyolTotalWeightInput) || 0;
        if (totalWeight === 0) return 0;

        return polyols.reduce((acc, p) => {
            const ohVal = parseFloat(p.oh) || 0;
            const weight = parseFloat(p.weight) || 0;
            const percentage = (weight / totalWeight) * 100;
            return acc + (ohVal * (percentage / 100));
        }, 0);
    }, [polyols, polyolTotalWeightInput]);

    const mixedNco = useMemo(() => {
        return parseFloat(isocyanates[0]?.nco || '0');
    }, [isocyanates]);

    const calculateRatioForIndex = useCallback((index) => {
        const denominator = mixedOh * FORMULA_CONSTANT * index;
        if (denominator === 0 || mixedNco === 0) return 0;
        return mixedNco / denominator;
    }, [mixedOh, mixedNco, FORMULA_CONSTANT]);
    
    const polyolToHardenerRatio = useMemo(() => calculateRatioForIndex(parseFloat(ncoOhIndex) || 0), [ncoOhIndex, calculateRatioForIndex]);
    
    const ratioAnalysis = useMemo(() => {
        if (mixedOh <= 0 || mixedNco <= 0) {
            return [];
        }
        const analysis = [];
        for (let ratio = 1; ratio <= 20; ratio++) {
            const index = mixedNco / (ratio * mixedOh * FORMULA_CONSTANT);
            analysis.push({
                ratio: ratio,
                index: index.toFixed(3)
            });
        }
        return analysis;
    }, [mixedOh, mixedNco, FORMULA_CONSTANT]);

    const highlightedRatio = Math.round(polyolToHardenerRatio);
    
    // AI Analysis
    const generateAnalysis = useCallback(async (currentMixedOh, currentMixedNco, currentIndex) => {
        if (!process.env.API_KEY) {
            setAnalysisError("API Key is not configured.");
            return;
        }
        setIsAnalyzing(true);
        setAnalysisError(null);
        setAnalysisResult('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `
            請扮演一位資深的聚氨酯(PU)塗料化學家，並使用繁體中文分析以下配方：
            - 混合後的樹脂 OH 值 (Mixed OH Value): ${currentMixedOh.toFixed(2)}
            - 硬化劑 NCO 百分比 (Isocyanate NCO %): ${currentMixedNco.toFixed(2)}
            - 目標 NCO/OH Index: ${currentIndex.toFixed(2)}
            請根據以上數據，提供一份詳細的專業分析報告，內容需包含以下幾點：
            1.  **對塗層總體性能的影響**：根據目前的 NCO/OH Index，預測最終塗層的可能特性（例如：硬度、柔韌性、耐化性、光澤度）。判斷此配方是偏向硬或偏向軟的特性？
            2.  **硬化劑過量的影響 (高 Index)**：詳細解釋若 NCO/OH Index 顯著過高，會對塗層產生什麼影響？
            3.  **硬化劑不足的影響 (低 Index)**：詳細解釋若 NCO/OH Index 顯著過低，會對塗層產生什麼影響？
            4.  **綜合建議**：總結此配方的特性，並根據目標 Index 值給出客觀的建議。
            請以條理分明、專家口吻的方式呈現，並使用標題來區分各個分析要點。
            `;

            const response = await ai.models.generateContent({
              model: 'gemini-3-flash-preview',
              contents: prompt,
            });
            
            setAnalysisResult(response.text || '');

        } catch (error) {
            console.error("Error generating analysis:", error);
            setAnalysisError("無法生成分析報告，請稍後再試。");
        } finally {
            setIsAnalyzing(false);
        }
    }, []);

    useEffect(() => {
        const handler = setTimeout(() => {
            const index = parseFloat(ncoOhIndex);
            if (mixedOh > 0 && mixedNco > 0 && index > 0) {
                generateAnalysis(mixedOh, mixedNco, index);
            }
        }, 1500);

        return () => clearTimeout(handler);
    }, [mixedOh, mixedNco, ncoOhIndex, generateAnalysis]);

    const handleGenerateSuggestion = useCallback(async () => {
        if (!askAiQuestion.trim() || !process.env.API_KEY) {
            setSuggestionError("API Key is not configured or question is empty.");
            return;
        }
        setIsSuggesting(true);
        setSuggestionError(null);
        setSuggestionResult('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
             const polyolsWithWeights = polyols.map(p => `${p.name || '未命名樹脂'} (OH: ${p.oh || 'N/A'}, 重量: ${p.weight || 'N/A'})`).join(', ');
            
            const prompt = `
            請扮演一位資深的聚氨酯(PU)塗料化學家，並使用繁體中文，根據使用者目前的配方和提出的問題，提供具體的調整建議。
            **目前的配方參數：**
            - 混合後的樹脂 OH 值 (Mixed OH Value): ${mixedOh.toFixed(2)}
            - 硬化劑 NCO 百分比 (Isocyanate NCO %): ${mixedNco.toFixed(2)}
            - 目標 NCO/OH Index: ${parseFloat(ncoOhIndex).toFixed(2)}
            - 樹脂列表: ${polyolsWithWeights}
            - 硬化劑: ${isocyanates[0]?.name || '未命名硬化劑'} (NCO: ${isocyanates[0]?.nco || 'N/A'})
            **使用者遇到的問題：** "${askAiQuestion}"
            **你的任務：**
            1.  首先，簡要分析為什麼目前的配方可能會導致使用者提出的問題。
            2.  然後，提供 **1-3 個具體、可操作的調整建議**。
            3.  請以鼓勵和指導的專家口吻回答。
            `;

            const response = await ai.models.generateContent({
              model: 'gemini-3-pro-preview',
              contents: prompt,
            });
            
            setSuggestionResult(response.text || '');

        } catch (error) {
            console.error("Error generating suggestion:", error);
            setSuggestionError("無法生成建議，請稍後再試。");
        } finally {
            setIsSuggesting(false);
        }
    }, [askAiQuestion, mixedOh, mixedNco, ncoOhIndex, polyols, isocyanates]);

    const commonInputClass = "w-full p-2 border rounded-md text-sm focus:ring-1 focus:outline-none";

    const renderLibrary = (title, items, newItem, setNewItem, onAdd, onRemove, onUse, fields) => (
        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
            React.createElement("h3", { className: "text-xl font-semibold text-slate-700 mb-4 border-b pb-2" }, title),
            React.createElement("div", { className: "flex gap-2 mb-4" },
                React.createElement("input", { type: "text", placeholder: "品名", value: newItem[fields[0]], onChange: e => setNewItem({ ...newItem, [fields[0]]: e.target.value }), className: `${commonInputClass} focus:ring-sky-400` }),
                React.createElement("input", { type: "number", placeholder: fields[1], value: newItem[fields[2]], onChange: e => setNewItem({ ...newItem, [fields[2]]: e.target.value }), className: `${commonInputClass} w-28 focus:ring-sky-400` }),
                React.createElement("button", { onClick: onAdd, className: "bg-sky-500 text-white p-2 rounded-md hover:bg-sky-600 transition" }, React.createElement(PlusIcon, { className: "w-5 h-5" }))
            ),
            React.createElement("div", { className: "space-y-2 max-h-48 overflow-y-auto" },
                items.length > 0 ? items.map(item => (
                    React.createElement("div", { key: item.id, className: "flex items-center justify-between p-2 bg-slate-50 rounded-md" },
                        React.createElement("div", { className: "flex-1" },
                            React.createElement("span", { className: "font-medium text-slate-800" }, item[fields[0]]),
                            React.createElement("span", { className: "text-xs text-slate-500 ml-2" }, `${fields[1]}: ${item[fields[2]]}`)
                        ),
                        React.createElement("div", { className: "flex items-center gap-1" },
                            React.createElement("button", { onClick: () => onUse(item), title: "填入", className: "p-1.5 text-green-600 hover:bg-green-100 rounded-full transition" }, React.createElement(ClipboardPlusIcon, { className: "w-5 h-5" })),
                            React.createElement("button", { onClick: () => onRemove(item.id), title: "刪除", className: "p-1.5 text-red-500 hover:bg-red-100 rounded-full transition" }, React.createElement(TrashIcon, { className: "w-5 h-5" }))
                        )
                    )
                )) : React.createElement("p", { className: "text-sm text-slate-400 text-center py-4" }, "資料庫是空的")
            )
        )
    );
    
    return (
        React.createElement("div", { className: "container mx-auto p-4 sm:p-6 lg:p-8 font-sans" },
            React.createElement("header", { className: "mb-8" },
                 React.createElement("div", { className: "relative flex justify-center items-center" },
                    React.createElement("div", { className: "text-center" },
                        React.createElement("h1", { className: "text-4xl font-bold text-slate-800" }, "貴美塗料-PU懶人計算器"),
                        React.createElement("p", { className: "text-slate-500 mt-2" }, "GMF-Gourmet PU Formulation Calculator")
                    )
                )
            ),
            
            React.createElement("div", { className: "space-y-8" },
                 // Material Library Section
                React.createElement("div", { className: "bg-slate-100 p-6 rounded-xl shadow-inner" },
                    React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                        React.createElement(InboxStackIcon, { className: "w-6 h-6 mr-2 text-sky-600" }),
                        "常用原料庫"
                    ),
                    React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" },
                        renderLibrary("樹脂庫 (Polyol)", polyolLibrary, newPolyol, setNewPolyol, handleAddPolyolToLibrary, handleRemovePolyolFromLibrary, handleUsePolyolFromLibrary, ['name', 'OH 值', 'oh']),
                        renderLibrary("硬化劑庫 (Isocyanate)", isocyanateLibrary, newIsocyanate, setNewIsocyanate, handleAddIsocyanateToLibrary, handleRemoveIsocyanateFromLibrary, handleUseIsocyanateFromLibrary, ['name', 'NCO %', 'nco'])
                    )
                ),

                React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8" },
                    React.createElement("div", { className: "lg:col-span-2 space-y-8" },
                        // Polyol Section
                        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
                            React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                                React.createElement(BeakerIcon, { className: "w-6 h-6 mr-2 text-blue-500" }),
                                " 樹脂 (Polyol)"
                            ),
                            React.createElement("div", { className: "overflow-x-auto" },
                                React.createElement("table", { className: "w-full text-sm" },
                                    React.createElement("thead", { className: "text-xs text-slate-600 uppercase bg-slate-100 rounded-t-lg" },
                                        React.createElement("tr", null,
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "#"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "品名"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "重量"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "重量百分比 (%)"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "OH 值"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "OH 貢獻值"),
                                            React.createElement("th", { className: "px-4 py-3 text-right" }, "操作")
                                        )
                                    ),
                                    React.createElement("tbody", null,
                                        polyols.map((p, index) => {
                                            const totalWeight = parseFloat(polyolTotalWeightInput) || 0;
                                            const percentage = totalWeight > 0 ? ((parseFloat(p.weight) || 0) / totalWeight) * 100 : 0;
                                            const ohContribution = (parseFloat(p.oh) || 0) * (percentage / 100);
                                            return (
                                                React.createElement("tr", { key: p.id, className: "border-b last:border-b-0" },
                                                    React.createElement("td", { className: "px-4 py-2 font-medium text-slate-600" }, index + 1),
                                                    React.createElement("td", { className: "px-4 py-2" },
                                                        React.createElement("input", { type: "text", value: p.name, onChange: e => handlePolyolChange(p.id, 'name', e.target.value), placeholder: "e.g., Polyester-223", className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 transition" })
                                                    ),
                                                    React.createElement("td", { className: "px-4 py-2" },
                                                        React.createElement("input", { type: "number", value: p.weight, onChange: e => handlePolyolChange(p.id, 'weight', e.target.value), placeholder: "e.g., 100", className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 transition" })
                                                    ),
                                                    React.createElement("td", { className: "px-4 py-2" },
                                                        React.createElement("input", { type: "text", readOnly: true, value: percentage.toFixed(2), className: "w-full p-2 border-0 bg-slate-100 rounded-md text-slate-600 focus:outline-none" })
                                                    ),
                                                    React.createElement("td", { className: "px-4 py-2" },
                                                        React.createElement("input", { type: "number", value: p.oh, onChange: e => handlePolyolChange(p.id, 'oh', e.target.value), placeholder: "e.g., 56", className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 transition" })
                                                    ),
                                                    React.createElement("td", { className: "px-4 py-2" },
                                                        React.createElement("input", { type: "text", readOnly: true, value: ohContribution.toFixed(3), className: "w-full p-2 border-0 bg-slate-100 rounded-md text-slate-600 focus:outline-none" })
                                                    ),
                                                    React.createElement("td", { className: "px-4 py-2 text-right" },
                                                        polyols.length > 1 && (
                                                            React.createElement("button", { onClick: () => removePolyol(p.id), className: "p-2 text-red-500 hover:bg-red-100 rounded-full transition" },
                                                                React.createElement(TrashIcon, { className: "w-5 h-5" })
                                                            )
                                                        )
                                                    )
                                                )
                                            )
                                        })
                                    ),
                                    React.createElement("tfoot", null,
                                        React.createElement("tr", { className: "border-t-2 bg-slate-50" },
                                            React.createElement("td", { colSpan: "2", className: "px-4 py-2 text-right font-medium text-slate-700 align-middle" }, "配方總重:"),
                                            React.createElement("td", { className: "px-4 py-2 align-middle" },
                                                 React.createElement("input", {
                                                    type: "number",
                                                    value: polyolTotalWeightInput,
                                                    onChange: (e) => setPolyolTotalWeightInput(e.target.value),
                                                    placeholder: "請輸入總重",
                                                    className: "w-full p-2 border rounded-md transition font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                                })
                                            ),
                                            React.createElement("td", { colSpan: "4" })
                                        )
                                    )
                                )
                            ),
                            React.createElement("div", { className: "mt-4 flex" },
                                React.createElement("button", { onClick: addPolyol, className: "flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition shadow" },
                                    React.createElement(PlusIcon, { className: "w-5 h-5" }),
                                    "新增樹脂"
                                )
                            )
                        ),

                        // Isocyanate Section
                        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
                             React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                                React.createElement(BeakerIcon, { className: "w-6 h-6 mr-2 text-indigo-500" }),
                                " 硬化劑 (Isocyanate)"
                            ),
                            React.createElement("div", { className: "overflow-x-auto" },
                                 React.createElement("table", { className: "w-full text-sm" },
                                    React.createElement("thead", { className: "text-xs text-slate-600 uppercase bg-slate-100 rounded-t-lg" },
                                        React.createElement("tr", null,
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "#"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "品名"),
                                            React.createElement("th", { className: "px-4 py-3 text-left" }, "NCO %")
                                        )
                                    ),
                                    React.createElement("tbody", null,
                                        isocyanates.map((iso) => (
                                            React.createElement("tr", { key: iso.id, className: "border-b last:border-b-0" },
                                                React.createElement("td", { className: "px-4 py-2 font-medium text-slate-600" }, "1"),
                                                React.createElement("td", { className: "px-4 py-2" },
                                                    React.createElement("input", { type: "text", value: iso.name, onChange: e => handleIsocyanateChange(iso.id, 'name', e.target.value), placeholder: "e.g., MDI-100", className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-400 transition" })
                                                ),
                                                React.createElement("td", { className: "px-4 py-2" },
                                                    React.createElement("input", { type: "number", value: iso.nco, onChange: e => handleIsocyanateChange(iso.id, 'nco', e.target.value), placeholder: "e.g., 31.5", className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-400 transition" })
                                                )
                                            )
                                        ))
                                    )
                                )
                            )
                        ),

                        // Recommended Ratio Section
                        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
                            React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                               React.createElement(CalculatorIcon, { className: "w-6 h-6 mr-2 text-green-500" }),
                               "建議配比"
                            ),
                            React.createElement("div", { className: "space-y-4 mb-4" },
                                React.createElement("div", null,
                                    React.createElement("label", { className: "block text-sm font-medium text-slate-600 mb-1" }, "目標 NCO/OH Index"),
                                    React.createElement("input", { type: "number", step: "0.01", value: ncoOhIndex, onChange: e => setNcoOhIndex(e.target.value), className: "w-full p-2 border rounded-md focus:ring-2 focus:ring-green-400 transition" })
                                )
                            ),
                            React.createElement("div", { className: "bg-green-100 p-4 rounded-lg mt-2 text-center" },
                                React.createElement("span", { className: "font-semibold text-green-800 block mb-1" }, "主劑 : 硬化劑 比例"),
                                React.createElement("div", { className: "font-bold text-3xl text-green-800 flex items-center justify-center gap-2" },
                                   React.createElement("span", null, polyolToHardenerRatio.toFixed(2)),
                                   React.createElement("span", null, ":"),
                                   React.createElement("span", null, "1")
                                )
                            )
                        )
                    ),

                    React.createElement("div", { className: "space-y-8" },
                        // Formulation Index Analysis
                        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
                            React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                                "配方指標分析"
                            ),
                            React.createElement("div", { className: "space-y-3" },
                                 React.createElement("div", { className: "flex justify-between items-center bg-slate-100 p-3 rounded-lg" },
                                     React.createElement("span", { className: "text-slate-600" }, "混合 OH 值:"),
                                     React.createElement("span", { className: "font-bold text-lg text-slate-800" }, mixedOh.toFixed(3))
                                 ),
                                 React.createElement("div", { className: "flex justify-between items-center bg-slate-100 p-3 rounded-lg" },
                                     React.createElement("span", { className: "text-slate-600" }, "硬化劑 NCO %:"),
                                     React.createElement("span", { className: "font-bold text-lg text-slate-800" }, mixedNco.toFixed(3))
                                 ),
                                  React.createElement("div", { className: "flex justify-between items-center bg-slate-100 p-3 rounded-lg" },
                                     React.createElement("span", { className: "text-slate-600" }, "計算常數 (Constant):"),
                                     React.createElement("span", { className: "font-bold text-lg text-slate-800" }, FORMULA_CONSTANT)
                                 )
                            ),
                            React.createElement("div", { className: "mt-4 border-t pt-4" },
                                 React.createElement("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 text-sm" },
                                    React.createElement("div", { className: "font-semibold text-slate-600 pb-2 border-b" }, "主劑 : 硬化劑"),
                                    React.createElement("div", { className: "font-semibold text-slate-600 text-right pb-2 border-b" }, "NCO/OH Index"),
                                    ratioAnalysis.map(item => {
                                        const isHighlighted = highlightedRatio === item.ratio;
                                        return (
                                        React.createElement(React.Fragment, { key: item.ratio },
                                            React.createElement("div", { className: `p-1 rounded-l-md ${isHighlighted ? 'bg-green-200 text-green-900 font-bold' : 'text-slate-600'}` },
                                                item.ratio, " : 1"
                                            ),
                                            React.createElement("div", { className: `text-right p-1 rounded-r-md ${isHighlighted ? 'bg-green-200 text-green-900 font-bold' : 'text-slate-800'}` },
                                                item.index
                                            )
                                        )
                                    )})
                                )
                            )
                        )
                    )
                ),

                // AI Analysis Section
                React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-lg" },
                    React.createElement("h2", { className: "text-2xl font-semibold text-slate-700 mb-4 border-b pb-2 flex items-center" },
                        React.createElement(SparklesIcon, { className: "w-6 h-6 mr-2 text-purple-500" }),
                        "配方分析與建議 (AI-Powered)"
                    ),
                    isAnalyzing && (
                         React.createElement("div", { className: "flex items-center justify-center p-4" },
                            React.createElement("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" }),
                            React.createElement("p", { className: "ml-3 text-slate-600" }, "正在為您生成專業分析報告...")
                        )
                    ),
                    analysisError && (
                        React.createElement("div", { className: "p-4 bg-red-100 text-red-700 rounded-lg" },
                            analysisError
                        )
                    ),
                    analysisResult && (
                        React.createElement("div", { className: "prose prose-slate max-w-none text-slate-800 whitespace-pre-wrap" },
                           analysisResult
                        )
                    ),

                    // AI Formulation Advisor
                    React.createElement("div", { className: "mt-8 border-t-2 border-slate-200 pt-6" },
                         React.createElement("h3", { className: "text-xl font-semibold text-slate-700 mb-3 flex items-center" },
                            React.createElement(SparklesIcon, { className: "w-5 h-5 mr-2 text-cyan-500" }),
                            "AI 配方顧問"
                        ),
                        React.createElement("p", { className: "text-sm text-slate-500 mb-4" },
                            "對於目前的配方有特定問題嗎？例如硬度不足、活化期太短等，都可以在這裡提問。"
                        ),
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("textarea", {
                                value: askAiQuestion,
                                onChange: e => setAskAiQuestion(e.target.value),
                                placeholder: "請在此輸入您的問題，例如：如何提高此配方的硬度？",
                                className: "w-full p-3 border rounded-md focus:ring-2 focus:ring-cyan-400 transition text-sm",
                                rows: 3
                            }),
                             React.createElement("button", { 
                                onClick: handleGenerateSuggestion,
                                disabled: isSuggesting || !askAiQuestion.trim(),
                                className: "flex items-center justify-center gap-2 bg-cyan-500 text-white px-5 py-2.5 rounded-md hover:bg-cyan-600 transition shadow disabled:bg-slate-400 disabled:cursor-not-allowed"
                            },
                                isSuggesting ? (
                                    React.createElement(React.Fragment, null,
                                        React.createElement("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white" }),
                                        React.createElement("span", null, "正在生成建議...")
                                    )
                                ) : (
                                    React.createElement(React.Fragment, null,
                                        React.createElement(SparklesIcon, { className: "w-5 h-5" }),
                                        React.createElement("span", null, "獲取建議")
                                    )
                                )
                            )
                        ),
                         suggestionError && (
                            React.createElement("div", { className: "mt-4 p-4 bg-red-100 text-red-700 rounded-lg" },
                                suggestionError
                            )
                        ),
                        suggestionResult && (
                            React.createElement("div", { className: "mt-4 p-4 border rounded-lg bg-slate-50" },
                                React.createElement("div", { className: "prose prose-slate max-w-none text-slate-800 whitespace-pre-wrap" },
                                    suggestionResult
                                )
                            )
                        )
                    )
                )
            ),
             React.createElement("footer", { className: "text-center mt-12 text-sm text-slate-400" },
                React.createElement("p", null, "© ", new Date().getFullYear(), " 貴美塗料-PU懶人計算器. For professional use.")
            )
        )
    );
};

// --- Rendering Logic ---
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  React.createElement(React.StrictMode, null, React.createElement(App, null))
);