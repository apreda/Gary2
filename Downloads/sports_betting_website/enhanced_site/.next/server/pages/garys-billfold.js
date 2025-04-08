"use strict";
(() => {
var exports = {};
exports.id = 245;
exports.ids = [245];
exports.modules = {

/***/ 6396:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GarysBillFoldPage)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_GaryAvatar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4260);
/* harmony import */ var _components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7456);
/* harmony import */ var _components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(9714);
/* harmony import */ var _components_billFold__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5478);







// Mock data for Gary's BillFold - this would come from the backend in production
const mockGaryBillFoldData = {
    initialBankroll: 10000,
    currentBankroll: 12450,
    totalBets: 87,
    wins: 52,
    losses: 35,
    roi: 24.5,
    winRate: 59.8,
    hotStreak: 6,
    transactions: [
        {
            id: "bet-001",
            date: "2025-04-08",
            type: "bet",
            description: "Lakers -4.5 vs Nuggets",
            amount: 1000,
            result: "win",
            profit: 910,
            garyComment: "Never doubt LeBron in a big game. That's a rookie mistake."
        },
        {
            id: "bet-002",
            date: "2025-04-08",
            type: "bet",
            description: "Celtics vs Bucks OVER 224.5",
            amount: 1000,
            result: "loss",
            profit: -1000,
            garyComment: "Sometimes the defense shows up. Can't win 'em all."
        },
        {
            id: "bet-003",
            date: "2025-04-08",
            type: "bet",
            description: "Yankees ML vs Red Sox",
            amount: 1500,
            result: "win",
            profit: 1200,
            garyComment: "Yankees in April? That's like taking candy from a baby."
        },
        {
            id: "bet-004",
            date: "2025-04-07",
            type: "bet",
            description: "Chiefs -3 vs Raiders",
            amount: 2000,
            result: "win",
            profit: 1820,
            garyComment: "Mahomes at home is the easiest money you'll ever make."
        },
        {
            id: "bet-005",
            date: "2025-04-07",
            type: "bet",
            description: "Dodgers vs Giants UNDER 8.5",
            amount: 1000,
            result: "loss",
            profit: -1000,
            garyComment: "Baseball unders are tricky. Pitchers have bad days too."
        },
        {
            id: "bet-006",
            date: "2025-04-06",
            type: "bet",
            description: "Warriors +2.5 vs Suns",
            amount: 1500,
            result: "win",
            profit: 1365,
            garyComment: "Curry in the clutch? That's why they call me Gary the Great."
        },
        {
            id: "bet-007",
            date: "2025-04-06",
            type: "bet",
            description: "Packers ML vs Bears",
            amount: 1000,
            result: "win",
            profit: 650,
            garyComment: "Packers over Bears is like taking candy from a baby."
        },
        {
            id: "bet-008",
            date: "2025-04-05",
            type: "bet",
            description: "Mavericks vs Pelicans OVER 228.5",
            amount: 1000,
            result: "loss",
            profit: -1000,
            garyComment: "Sometimes you zigged when you should've zagged."
        }
    ],
    sportPerformance: [
        {
            sport: "NBA",
            bets: 35,
            winRate: 62.9,
            profit: 1850
        },
        {
            sport: "NFL",
            bets: 22,
            winRate: 59.1,
            profit: 1470
        },
        {
            sport: "MLB",
            bets: 20,
            winRate: 55.0,
            profit: 850
        },
        {
            sport: "NHL",
            bets: 10,
            winRate: 60.0,
            profit: 580
        }
    ],
    betTypePerformance: [
        {
            type: "Spread",
            bets: 40,
            winRate: 60.0,
            profit: 1730
        },
        {
            type: "Moneyline",
            bets: 25,
            winRate: 64.0,
            profit: 1850
        },
        {
            type: "Total",
            bets: 22,
            winRate: 54.5,
            profit: 1170
        }
    ]
};
function GarysBillFoldPage() {
    const { 0: garyData , 1: setGaryData  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true);
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        // In a real implementation, this would fetch from the backend
        // For now, we'll use the mock data with a slight delay to simulate loading
        const fetchGaryData = async ()=>{
            try {
                setLoading(true);
                // Simulate API call
                await new Promise((resolve)=>setTimeout(resolve, 1000));
                setGaryData(mockGaryBillFoldData);
            } catch (err) {
                console.error("Error fetching Gary's BillFold data:", err);
                setError("Failed to load Gary's BillFold data. Please try again later.");
            } finally{
                setLoading(false);
            }
        };
        fetchGaryData();
    }, []);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "min-h-screen bg-black text-white",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)((next_head__WEBPACK_IMPORTED_MODULE_2___default()), {
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                        children: "Gary's BillFold - Gary A.I"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                        name: "description",
                        content: "Track Gary A.I's bankroll performance and betting history"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("link", {
                        rel: "icon",
                        href: "/favicon.ico"
                    })
                ]
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                className: "container mx-auto px-4 py-8",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "max-w-7xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "flex items-center mb-6",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_GaryAvatar__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Z, {
                                            size: "lg",
                                            withCigar: true,
                                            className: "mr-4"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                                                    className: "text-3xl md:text-4xl font-gary-heading text-gary-gold",
                                                    children: "GARY'S BILLFOLD"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "text-gary-gold/80 italic font-gary-quote",
                                                    children: '"If you\'re scared, go bet on tennis."'
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    className: "text-gray-400 mb-8",
                                    children: "Track Gary's bankroll performance, bet history, and unit values over time. Starting with $10,000, see how Gary's picks perform in real money terms."
                                })
                            ]
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "grid grid-cols-1 gap-8",
                            children: loading ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 200,
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "h-64 bg-gray-800/50 rounded-xl animate-pulse"
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 400,
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "h-64 bg-gray-800/50 rounded-xl animate-pulse"
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 600,
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "h-64 bg-gray-800/50 rounded-xl animate-pulse"
                                        })
                                    })
                                ]
                            }) : error ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                animation: "fade-in",
                                delay: 200,
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "bg-gary-red/10 border border-gary-red/40 rounded-xl p-6",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                            className: "text-xl font-gary-heading text-gary-red mb-2",
                                            children: "ERROR LOADING DATA"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                            className: "text-gray-300",
                                            children: error
                                        })
                                    ]
                                })
                            }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 200,
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "bg-gray-900 border border-gary-gold/20 rounded-xl p-6",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                                    children: "GARY'S BANKROLL"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-6 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gray-400 mb-1",
                                                                    children: "STARTING BANKROLL"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-3xl font-bold text-white mb-4",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                        prefix: "$",
                                                                        value: garyData.initialBankroll
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gray-400 mb-1",
                                                                    children: "CURRENT BANKROLL"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-4xl font-bold text-gary-gold mb-2",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                        prefix: "$",
                                                                        value: garyData.currentBankroll
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gary-gold/80",
                                                                    children: garyData.currentBankroll > garyData.initialBankroll ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                                                        className: "text-green-500",
                                                                        children: [
                                                                            "+$",
                                                                            garyData.currentBankroll - garyData.initialBankroll,
                                                                            " profit"
                                                                        ]
                                                                    }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                                                        className: "text-gary-red",
                                                                        children: [
                                                                            "-$",
                                                                            garyData.initialBankroll - garyData.currentBankroll,
                                                                            " loss"
                                                                        ]
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-6 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                    className: "grid grid-cols-2 gap-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-sm text-gray-400 mb-1",
                                                                                    children: "WIN RATE"
                                                                                }),
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-3xl font-bold text-white",
                                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                                        value: garyData.winRate,
                                                                                        suffix: "%"
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-sm text-gray-400 mb-1",
                                                                                    children: "ROI"
                                                                                }),
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-3xl font-bold text-white",
                                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                                        value: garyData.roi,
                                                                                        suffix: "%"
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-sm text-gray-400 mb-1",
                                                                                    children: "TOTAL BETS"
                                                                                }),
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-3xl font-bold text-white",
                                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                                        value: garyData.totalBets
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-sm text-gray-400 mb-1",
                                                                                    children: "HOT STREAK"
                                                                                }),
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-3xl font-bold text-gary-gold",
                                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                                                                        value: garyData.hotStreak,
                                                                                        suffix: " wins"
                                                                                    })
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "mt-4 pt-4 border-t border-gray-700",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                        className: "text-sm text-gary-gold/80 italic font-gary-quote",
                                                                        children: "\"I've been doing this since before you were born, kid. My gut's never wrong.\""
                                                                    })
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 400,
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "bg-gray-900 border border-gary-gold/20 rounded-xl p-6",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                                    children: "PERFORMANCE BY SPORT"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-4 gap-4",
                                                    children: garyData.sportPerformance.map((sport, index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-4 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-xl font-bold text-gary-gold mb-2",
                                                                    children: sport.sport
                                                                }),
                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                    className: "grid grid-cols-2 gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-xs text-gray-400",
                                                                                    children: "BETS"
                                                                                }),
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-lg font-bold text-white",
                                                                                    children: sport.bets
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-xs text-gray-400",
                                                                                    children: "WIN RATE"
                                                                                }),
                                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                                    className: "text-lg font-bold text-white",
                                                                                    children: [
                                                                                        sport.winRate,
                                                                                        "%"
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                            className: "col-span-2",
                                                                            children: [
                                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                                    className: "text-xs text-gray-400",
                                                                                    children: "PROFIT/LOSS"
                                                                                }),
                                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                                    className: `text-lg font-bold ${sport.profit >= 0 ? "text-green-500" : "text-gary-red"}`,
                                                                                    children: [
                                                                                        sport.profit >= 0 ? "+" : "",
                                                                                        sport.profit >= 0 ? "$" : "-$",
                                                                                        Math.abs(sport.profit)
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }, sport.sport))
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "mt-4 pt-4 border-t border-gray-700",
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "text-sm text-gary-gold/80 italic font-gary-quote",
                                                        children: garyData.sportPerformance[0].sport === "NBA" ? "Basketball is my bread and butter. I've forgotten more about the NBA than most people will ever know." : "I've got a system for every sport. Been perfecting it for decades."
                                                    })
                                                })
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 600,
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "bg-gray-900 border border-gary-gold/20 rounded-xl p-6",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                                    children: "RECENT BETS"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "overflow-x-auto",
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", {
                                                        className: "w-full",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("thead", {
                                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                                                    className: "text-left border-b border-gray-700",
                                                                    children: [
                                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                                            className: "pb-2 text-gray-400",
                                                                            children: "DATE"
                                                                        }),
                                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                                            className: "pb-2 text-gray-400",
                                                                            children: "BET"
                                                                        }),
                                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                                            className: "pb-2 text-gray-400",
                                                                            children: "AMOUNT"
                                                                        }),
                                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                                            className: "pb-2 text-gray-400",
                                                                            children: "RESULT"
                                                                        }),
                                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                                            className: "pb-2 text-gray-400",
                                                                            children: "PROFIT/LOSS"
                                                                        })
                                                                    ]
                                                                })
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("tbody", {
                                                                children: garyData.transactions.slice(0, 5).map((transaction)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                                                        className: "border-b border-gray-800",
                                                                        children: [
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                                                className: "py-3 text-sm",
                                                                                children: transaction.date
                                                                            }),
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                                                className: "py-3",
                                                                                children: transaction.description
                                                                            }),
                                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", {
                                                                                className: "py-3",
                                                                                children: [
                                                                                    "$",
                                                                                    transaction.amount
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                                                className: "py-3",
                                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                                    className: `px-2 py-1 rounded text-xs font-bold ${transaction.result === "win" ? "bg-green-900/30 text-green-500" : "bg-gary-red/30 text-gary-red"}`,
                                                                                    children: transaction.result.toUpperCase()
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", {
                                                                                className: `py-3 ${transaction.profit >= 0 ? "text-green-500" : "text-gary-red"}`,
                                                                                children: [
                                                                                    transaction.profit >= 0 ? "+" : "",
                                                                                    transaction.profit >= 0 ? "$" : "-$",
                                                                                    Math.abs(transaction.profit)
                                                                                ]
                                                                            })
                                                                        ]
                                                                    }, transaction.id))
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "mt-4 pt-4 border-t border-gray-700",
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "text-sm text-gary-gold/80 italic font-gary-quote",
                                                        children: [
                                                            '"',
                                                            garyData.transactions[0].garyComment,
                                                            '"'
                                                        ]
                                                    })
                                                })
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
                                        animation: "fade-in",
                                        delay: 800,
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "bg-gray-900 border border-gary-gold/20 rounded-xl p-6",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                                    children: "GARY'S BETTING STRATEGY"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-4 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-xl font-bold text-gary-gold mb-2",
                                                                    children: "Bankroll Management"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                                    className: "text-gray-300 mb-4",
                                                                    children: "Gary never bets more than 2% of his bankroll on a single play. This disciplined approach ensures long-term success."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gary-gold/80 italic",
                                                                    children: '"You don\'t go broke taking profits. You go broke chasing losses."'
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-4 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-xl font-bold text-gary-gold mb-2",
                                                                    children: "Value Betting"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                                    className: "text-gray-300 mb-4",
                                                                    children: "Gary doesn't bet on who will win, but on where the value lies compared to the odds. It's about the long game."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gary-gold/80 italic",
                                                                    children: '"I don\'t need to win every bet. I just need to win more than I lose."'
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "bg-gray-800/50 p-4 rounded-lg",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-xl font-bold text-gary-gold mb-2",
                                                                    children: "Gut Instinct"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                                    className: "text-gray-300 mb-4",
                                                                    children: "After 40 years of betting, Gary's gut is rarely wrong. He combines data with instinct for the perfect pick."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "text-sm text-gary-gold/80 italic",
                                                                    children: '"The numbers tell you what should happen. My gut tells you what will happen."'
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    })
                                ]
                            })
                        })
                    ]
                })
            })
        ]
    });
}


/***/ }),

/***/ 968:
/***/ ((module) => {

module.exports = require("next/head");

/***/ }),

/***/ 6689:
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ 997:
/***/ ((module) => {

module.exports = require("react/jsx-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [260,456,714,478], () => (__webpack_exec__(6396)));
module.exports = __webpack_exports__;

})();