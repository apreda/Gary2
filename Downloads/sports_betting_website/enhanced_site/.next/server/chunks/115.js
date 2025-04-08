"use strict";
exports.id = 115;
exports.ids = [115];
exports.modules = {

/***/ 6115:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "as": () => (/* reexport */ wallet_WalletCard),
  "m$": () => (/* reexport */ wallet_WalletHistory),
  "nR": () => (/* reexport */ wallet_WalletStats)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
;// CONCATENATED MODULE: ./components/wallet/WalletCard.js


const WalletCard = ({ compact =false  })=>{
    // In a real implementation, this would come from a database or API
    const { 0: walletData , 1: setWalletData  } = (0,external_react_.useState)({
        startingBalance: 10000,
        currentBalance: 12500.75,
        unitValue: 1000,
        totalBets: 45,
        wonBets: 28,
        lostBets: 17,
        recentTransactions: [
            {
                id: 1,
                type: "win",
                amount: 1250,
                description: "Warriors ML (-180)",
                date: "Apr 07, 2025"
            },
            {
                id: 2,
                type: "win",
                amount: 950,
                description: "Celtics ML (-145)",
                date: "Apr 06, 2025"
            },
            {
                id: 3,
                type: "loss",
                amount: -1100,
                description: "Lakers +8.5 (-110)",
                date: "Apr 05, 2025"
            },
            {
                id: 4,
                type: "win",
                amount: 1320,
                description: "Yankees ML (-150)",
                date: "Apr 04, 2025"
            },
            {
                id: 5,
                type: "win",
                amount: 870,
                description: "Under 219.5 (-110)",
                date: "Apr 03, 2025"
            }, 
        ]
    });
    // Calculate performance metrics
    const winRate = (walletData.wonBets / walletData.totalBets * 100).toFixed(1);
    const roi = ((walletData.currentBalance - walletData.startingBalance) / walletData.startingBalance * 100).toFixed(1);
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    if (compact) {
        // Compact version for sidebar or floating widget
        return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
            className: "bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl p-4 shadow-xl",
            children: [
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "flex items-center justify-between mb-2",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                            className: "text-lg font-bold text-gray-300",
                            children: "Gary's Wallet"
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center",
                            children: /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                className: "w-4 h-4 text-green-400",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2",
                                    d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                            })
                        })
                    ]
                }),
                /*#__PURE__*/ jsx_runtime_.jsx("div", {
                    className: "text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent",
                    children: formatCurrency(walletData.currentBalance)
                }),
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "flex justify-between text-xs text-gray-400 mt-1",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                            children: [
                                "Win Rate: ",
                                winRate,
                                "%"
                            ]
                        }),
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                            children: [
                                "ROI: +",
                                roi,
                                "%"
                            ]
                        })
                    ]
                })
            ]
        });
    }
    // Full version for dedicated wallet page or section
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "flex items-center justify-between mb-2",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                                className: "text-2xl font-bold text-white",
                                children: "Gary's Wallet"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "bg-black/30 rounded-lg px-3 py-1 text-xs text-gray-300",
                                children: [
                                    "1 Unit = ",
                                    formatCurrency(walletData.unitValue)
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent",
                        children: formatCurrency(walletData.currentBalance)
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-sm text-gray-400 mt-1",
                        children: [
                            "Starting Balance: ",
                            formatCurrency(walletData.startingBalance)
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "grid grid-cols-3 gap-4 p-6 border-b border-gray-800",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Win Rate"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-white",
                                children: [
                                    winRate,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-xs text-gray-500",
                                children: [
                                    walletData.wonBets,
                                    " of ",
                                    walletData.totalBets,
                                    " bets"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "ROI"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-green-400",
                                children: [
                                    "+",
                                    roi,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-xs text-gray-500",
                                children: "Since inception"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Profit"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-white",
                                children: formatCurrency(walletData.currentBalance - walletData.startingBalance)
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-xs text-gray-500",
                                children: "Total earnings"
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "p-6",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-bold text-gray-300 mb-4",
                        children: "Recent Transactions"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "space-y-3",
                        children: walletData.recentTransactions.map((transaction)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "flex items-center justify-between p-3 bg-gray-800/50 rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                className: `w-10 h-10 rounded-full flex items-center justify-center mr-3 ${transaction.type === "win" ? "bg-green-900/50" : "bg-red-900/50"}`,
                                                children: transaction.type === "win" ? /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                                    className: "w-5 h-5 text-green-400",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    children: /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M5 10l7-7m0 0l7 7m-7-7v18"
                                                    })
                                                }) : /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                                    className: "w-5 h-5 text-red-400",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    children: /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M19 14l-7 7m0 0l-7-7m7 7V3"
                                                    })
                                                })
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                        className: "font-medium",
                                                        children: transaction.description
                                                    }),
                                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                        className: "text-xs text-gray-500",
                                                        children: transaction.date
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: `font-bold ${transaction.type === "win" ? "text-green-400" : "text-red-400"}`,
                                        children: [
                                            transaction.type === "win" ? "+" : "",
                                            formatCurrency(transaction.amount)
                                        ]
                                    })
                                ]
                            }, transaction.id))
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "mt-4 text-center",
                        children: /*#__PURE__*/ jsx_runtime_.jsx("button", {
                            className: "text-blue-400 text-sm hover:text-blue-300 transition-colors",
                            children: "View All Transactions →"
                        })
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const wallet_WalletCard = (WalletCard);

;// CONCATENATED MODULE: ./components/wallet/WalletHistory.js


const WalletHistory = ()=>{
    // In a real implementation, this would come from a database or API
    const { 0: transactions , 1: setTransactions  } = (0,external_react_.useState)([
        {
            id: 1,
            type: "win",
            amount: 950,
            description: "Celtics ML (-145)",
            date: "Apr 06, 2025",
            sport: "NBA"
        },
        {
            id: 2,
            type: "loss",
            amount: -1100,
            description: "Lakers +8.5 (-110)",
            date: "Apr 05, 2025",
            sport: "NBA"
        },
        {
            id: 3,
            type: "win",
            amount: 1320,
            description: "Yankees ML (-150)",
            date: "Apr 04, 2025",
            sport: "MLB"
        },
        {
            id: 4,
            type: "win",
            amount: 870,
            description: "Under 219.5 (-110)",
            date: "Apr 03, 2025",
            sport: "NBA"
        },
        {
            id: 5,
            type: "loss",
            amount: -550,
            description: "Warriors -6 (-110)",
            date: "Apr 02, 2025",
            sport: "NBA"
        },
        {
            id: 6,
            type: "win",
            amount: 1050,
            description: "Rangers ML (-175)",
            date: "Apr 01, 2025",
            sport: "NHL"
        },
        {
            id: 7,
            type: "loss",
            amount: -880,
            description: "Islanders +1.5 (-165)",
            date: "Mar 31, 2025",
            sport: "NHL"
        },
        {
            id: 8,
            type: "win",
            amount: 760,
            description: "Over 8.5 (-110)",
            date: "Mar 30, 2025",
            sport: "MLB"
        },
        {
            id: 9,
            type: "win",
            amount: 1200,
            description: "Stephen Curry Over 4.5 Threes (-135)",
            date: "Mar 29, 2025",
            sport: "NBA"
        },
        {
            id: 10,
            type: "loss",
            amount: -1000,
            description: "Fourth Quarter Highest Scoring (+180)",
            date: "Mar 28, 2025",
            sport: "NBA"
        },
        {
            id: 11,
            type: "win",
            amount: 920,
            description: "Knicks +3 (-110)",
            date: "Mar 27, 2025",
            sport: "NBA"
        },
        {
            id: 12,
            type: "loss",
            amount: -770,
            description: "Red Sox +1.5 (-155)",
            date: "Mar 26, 2025",
            sport: "MLB"
        }, 
    ]);
    const { 0: filter , 1: setFilter  } = (0,external_react_.useState)("all");
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    // Filter transactions based on selected filter
    const filteredTransactions = filter === "all" ? transactions : filter === "wins" ? transactions.filter((t)=>t.type === "win") : transactions.filter((t)=>t.type === "loss");
    // Calculate totals
    const totalWins = transactions.filter((t)=>t.type === "win").reduce((sum, t)=>sum + t.amount, 0);
    const totalLosses = transactions.filter((t)=>t.type === "loss").reduce((sum, t)=>sum + t.amount, 0);
    const netProfit = totalWins + totalLosses;
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                        className: "text-2xl font-bold text-white mb-2",
                        children: "Transaction History"
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "flex space-x-2",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("button", {
                                className: `px-4 py-2 text-sm font-medium rounded-md transition-all ${filter === "all" ? "bg-white/20 text-white" : "text-gray-300 hover:text-white"}`,
                                onClick: ()=>setFilter("all"),
                                children: "All Transactions"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("button", {
                                className: `px-4 py-2 text-sm font-medium rounded-md transition-all ${filter === "wins" ? "bg-green-500/20 text-green-400" : "text-gray-300 hover:text-white"}`,
                                onClick: ()=>setFilter("wins"),
                                children: "Wins"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("button", {
                                className: `px-4 py-2 text-sm font-medium rounded-md transition-all ${filter === "losses" ? "bg-red-500/20 text-red-400" : "text-gray-300 hover:text-white"}`,
                                onClick: ()=>setFilter("losses"),
                                children: "Losses"
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "grid grid-cols-3 gap-4 p-6 border-b border-gray-800",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Total Wins"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-green-400",
                                children: formatCurrency(totalWins)
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Total Losses"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-red-400",
                                children: formatCurrency(totalLosses)
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Net Profit"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: `text-2xl font-bold ${netProfit >= 0 ? "text-green-400" : "text-red-400"}`,
                                children: formatCurrency(netProfit)
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "p-6",
                children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                    className: "space-y-3",
                    children: filteredTransactions.length > 0 ? filteredTransactions.map((transaction)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                            className: "flex items-center justify-between p-3 bg-gray-800/50 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                            className: `w-10 h-10 rounded-full flex items-center justify-center mr-3 ${transaction.type === "win" ? "bg-green-900/50" : "bg-red-900/50"}`,
                                            children: transaction.type === "win" ? /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                                className: "w-5 h-5 text-green-400",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M5 10l7-7m0 0l7 7m-7-7v18"
                                                })
                                            }) : /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                                className: "w-5 h-5 text-red-400",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M19 14l-7 7m0 0l-7-7m7 7V3"
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                            children: [
                                                /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                    className: "font-medium",
                                                    children: transaction.description
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "flex items-center text-xs text-gray-500",
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                            children: transaction.date
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                            className: "mx-2",
                                                            children: "•"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                            className: "bg-gray-700 px-2 py-0.5 rounded",
                                                            children: transaction.sport
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                    className: `font-bold ${transaction.type === "win" ? "text-green-400" : "text-red-400"}`,
                                    children: [
                                        transaction.type === "win" ? "+" : "",
                                        formatCurrency(transaction.amount)
                                    ]
                                })
                            ]
                        }, transaction.id)) : /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "text-center py-8 text-gray-500",
                        children: "No transactions found matching your filter."
                    })
                })
            })
        ]
    });
};
/* harmony default export */ const wallet_WalletHistory = (WalletHistory);

;// CONCATENATED MODULE: ./components/wallet/WalletStats.js


const WalletStats = ()=>{
    // In a real implementation, this would come from a database or API
    const walletStats = {
        startingBalance: 10000,
        currentBalance: 11567.50,
        unitValue: 1000,
        totalBets: 42,
        wonBets: 25,
        lostBets: 17,
        pushBets: 0,
        profitByMonth: [
            {
                month: "Jan",
                profit: 450
            },
            {
                month: "Feb",
                profit: -320
            },
            {
                month: "Mar",
                profit: 890
            },
            {
                month: "Apr",
                profit: 547.50
            }, 
        ],
        profitBySport: [
            {
                sport: "NBA",
                profit: 780,
                bets: 18
            },
            {
                sport: "MLB",
                profit: 420,
                bets: 12
            },
            {
                sport: "NHL",
                profit: 170,
                bets: 8
            },
            {
                sport: "NFL",
                profit: 197.50,
                bets: 4
            }, 
        ],
        betTypePerformance: [
            {
                type: "Spread",
                winRate: 62.5,
                profit: 680
            },
            {
                type: "Moneyline",
                winRate: 58.3,
                profit: 520
            },
            {
                type: "Over/Under",
                winRate: 55.0,
                profit: 230
            },
            {
                type: "Player Props",
                winRate: 66.7,
                profit: 420
            },
            {
                type: "Game Props",
                winRate: 40.0,
                profit: -282.50
            }, 
        ]
    };
    // Calculate performance metrics
    const winRate = (walletStats.wonBets / walletStats.totalBets * 100).toFixed(1);
    const roi = ((walletStats.currentBalance - walletStats.startingBalance) / walletStats.startingBalance * 100).toFixed(1);
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                        className: "text-2xl font-bold text-white mb-2",
                        children: "Wallet Performance"
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gray-400",
                                        children: "Current Balance"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(walletStats.currentBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gray-400",
                                        children: "Starting Balance"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(walletStats.startingBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gray-400",
                                        children: "Total Profit"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-green-400",
                                        children: formatCurrency(walletStats.currentBalance - walletStats.startingBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gray-400",
                                        children: "Unit Value"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(walletStats.unitValue)
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "grid grid-cols-3 gap-4 p-6 border-b border-gray-800",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Win Rate"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-white",
                                children: [
                                    winRate,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-xs text-gray-500",
                                children: [
                                    walletStats.wonBets,
                                    " of ",
                                    walletStats.totalBets,
                                    " bets"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "ROI"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-green-400",
                                children: [
                                    "+",
                                    roi,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-xs text-gray-500",
                                children: "Since inception"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gray-400 text-sm mb-1",
                                children: "Average Bet Size"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-white",
                                children: formatCurrency(walletStats.unitValue * walletStats.totalBets / walletStats.totalBets)
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-xs text-gray-500",
                                children: "Per wager"
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "p-6 border-b border-gray-800",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-bold text-gray-300 mb-4",
                        children: "Performance by Sport"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "space-y-4",
                        children: walletStats.profitBySport.map((sport, index)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "flex justify-between mb-1",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                className: "text-gray-300",
                                                children: sport.sport
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                className: sport.profit >= 0 ? "text-green-400" : "text-red-400",
                                                children: formatCurrency(sport.profit)
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "w-full bg-gray-700 rounded-full h-2.5",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                            className: `h-2.5 rounded-full ${sport.profit >= 0 ? "bg-green-500" : "bg-red-500"}`,
                                            style: {
                                                width: `${Math.min(Math.abs(sport.profit) / 10, 100)}%`
                                            }
                                        })
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "text-xs text-gray-500 mt-1",
                                        children: [
                                            sport.bets,
                                            " bets"
                                        ]
                                    })
                                ]
                            }, index))
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "p-6",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-bold text-gray-300 mb-4",
                        children: "Bet Type Performance"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "overflow-x-auto",
                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("table", {
                            className: "min-w-full",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx("thead", {
                                    children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("tr", {
                                        className: "text-gray-400 text-sm",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-left pb-3",
                                                children: "Bet Type"
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-right pb-3",
                                                children: "Win Rate"
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-right pb-3",
                                                children: "Profit/Loss"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("tbody", {
                                    className: "divide-y divide-gray-800",
                                    children: walletStats.betTypePerformance.map((betType, index)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("tr", {
                                            className: "text-gray-300",
                                            children: [
                                                /*#__PURE__*/ jsx_runtime_.jsx("td", {
                                                    className: "py-3",
                                                    children: betType.type
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("td", {
                                                    className: "text-right py-3",
                                                    children: [
                                                        betType.winRate,
                                                        "%"
                                                    ]
                                                }),
                                                /*#__PURE__*/ jsx_runtime_.jsx("td", {
                                                    className: `text-right py-3 ${betType.profit >= 0 ? "text-green-400" : "text-red-400"}`,
                                                    children: formatCurrency(betType.profit)
                                                })
                                            ]
                                        }, index))
                                })
                            ]
                        })
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const wallet_WalletStats = (WalletStats);

;// CONCATENATED MODULE: ./components/wallet/index.js






/***/ })

};
;