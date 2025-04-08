"use strict";
exports.id = 478;
exports.ids = [478];
exports.modules = {

/***/ 5478:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "uc": () => (/* reexport */ billFold_BillFoldCard),
  "TV": () => (/* reexport */ billFold_BillFoldHistory),
  "fw": () => (/* reexport */ billFold_BillFoldStats)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
// EXTERNAL MODULE: ./components/GaryAvatar.js
var GaryAvatar = __webpack_require__(4260);
;// CONCATENATED MODULE: ./components/billFold/BillFoldCard.js



const BillFoldCard = ({ compact =false  })=>{
    // In a real implementation, this would come from a database or API
    const { 0: billFoldData , 1: setBillFoldData  } = (0,external_react_.useState)({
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
                date: "Apr 07, 2025",
                garyComment: "Knew Curry would show up tonight. Easy money."
            },
            {
                id: 2,
                type: "win",
                amount: 950,
                description: "Celtics ML (-145)",
                date: "Apr 06, 2025",
                garyComment: "Boston at home? That's printing money, kid."
            },
            {
                id: 3,
                type: "loss",
                amount: -1100,
                description: "Lakers +8.5 (-110)",
                date: "Apr 05, 2025",
                garyComment: "Refs had money on this one. We'll get 'em next time."
            },
            {
                id: 4,
                type: "win",
                amount: 1320,
                description: "Yankees ML (-150)",
                date: "Apr 04, 2025",
                garyComment: "Pinstripes in April. Like taking candy from a baby."
            },
            {
                id: 5,
                type: "win",
                amount: 870,
                description: "Under 219.5 (-110)",
                date: "Apr 03, 2025",
                garyComment: "Defense wins championships... and my bets."
            }, 
        ],
        garyMotto: "If you're scared, go bet on tennis."
    });
    // Calculate performance metrics
    const winRate = (billFoldData.wonBets / billFoldData.totalBets * 100).toFixed(1);
    const roi = ((billFoldData.currentBalance - billFoldData.startingBalance) / billFoldData.startingBalance * 100).toFixed(1);
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    // Gary's commentary based on performance
    const getGaryCommentary = ()=>{
        if (roi > 20) return "I've been printing money faster than the Fed.";
        if (roi > 10) return "My bookie ain't happy with me lately.";
        if (roi > 0) return "We're up, but I'm just getting warmed up.";
        if (roi > -10) return "Minor setback for a major comeback.";
        return "Even DiMaggio had slumps. We're due for a heater.";
    };
    if (compact) {
        // Compact version for sidebar or floating widget
        return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
            className: "gary-card p-4 shadow-xl",
            children: [
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "flex items-center justify-between mb-2",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                            className: "text-lg font-gary-heading text-gary-gold",
                            children: "GARY'S BILLFOLD"
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "w-8 h-8 rounded-full bg-gary-gold/20 flex items-center justify-center",
                            children: /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                className: "w-4 h-4 text-gary-gold",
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
                    className: "text-2xl font-bold text-gary-gold",
                    children: formatCurrency(billFoldData.currentBalance)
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
                }),
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "mt-2 text-xs italic text-gary-gold/80 font-gary-quote",
                    children: [
                        '"',
                        billFoldData.garyMotto,
                        '"'
                    ]
                })
            ]
        });
    }
    // Full version for dedicated BillFold page or section
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "gary-card overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "gary-card-header p-6",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "flex items-center justify-between mb-4",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "flex items-center",
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx(GaryAvatar/* default */.Z, {
                                        size: "md",
                                        withCigar: true,
                                        className: "mr-4"
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                                                className: "text-2xl font-gary-heading text-gary-gold",
                                                children: "GARY'S BILLFOLD"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                                                className: "text-sm text-gary-gold/80 font-gary-quote italic",
                                                children: [
                                                    '"',
                                                    getGaryCommentary(),
                                                    '"'
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "bg-black/30 rounded-lg px-3 py-1 text-xs text-gary-gold border border-gary-gold/30",
                                children: [
                                    "1 Unit = ",
                                    formatCurrency(billFoldData.unitValue)
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "text-4xl font-bold text-gary-gold",
                        children: formatCurrency(billFoldData.currentBalance)
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-sm text-gary-gold/60 mt-1",
                        children: [
                            "Starting Bankroll: ",
                            formatCurrency(billFoldData.startingBalance)
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "grid grid-cols-3 gap-4 p-6 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "WIN RATE"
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
                                    billFoldData.wonBets,
                                    " of ",
                                    billFoldData.totalBets,
                                    " bets"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "ROI"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-gary-gold",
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
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "PROFIT"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-white",
                                children: formatCurrency(billFoldData.currentBalance - billFoldData.startingBalance)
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
                className: "p-6 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-gary-heading text-gary-gold mb-4",
                        children: "RECENT ACTION"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "space-y-3",
                        children: billFoldData.recentTransactions.map((transaction)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "flex items-center justify-between p-3 bg-gray-800/50 rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                className: `w-10 h-10 rounded-full flex items-center justify-center mr-3 ${transaction.type === "win" ? "bg-gary-gold/20 text-gary-gold" : "bg-gary-red/20 text-gary-red"}`,
                                                children: transaction.type === "win" ? /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                                    className: "w-5 h-5",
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
                                                    className: "w-5 h-5",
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
                                                    }),
                                                    transaction.garyComment && /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                        className: "text-xs italic text-gary-gold/80 font-gary-quote mt-1",
                                                        children: [
                                                            '"',
                                                            transaction.garyComment,
                                                            '"'
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: `font-bold ${transaction.type === "win" ? "text-gary-gold" : "text-gary-red"}`,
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
                            className: "gary-button text-sm",
                            children: "View All Action →"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"
            })
        ]
    });
};
/* harmony default export */ const billFold_BillFoldCard = (BillFoldCard);

;// CONCATENATED MODULE: ./components/billFold/BillFoldHistory.js


const BillFoldHistory = ()=>{
    // In a real implementation, this would come from a database or API
    const transactionHistory = [
        {
            id: 1,
            type: "win",
            amount: 1250,
            description: "Warriors ML (-180)",
            date: "Apr 07, 2025",
            garyComment: "Knew Curry would show up tonight. Easy money."
        },
        {
            id: 2,
            type: "win",
            amount: 950,
            description: "Celtics ML (-145)",
            date: "Apr 06, 2025",
            garyComment: "Boston at home? That's printing money, kid."
        },
        {
            id: 3,
            type: "loss",
            amount: -1100,
            description: "Lakers +8.5 (-110)",
            date: "Apr 05, 2025",
            garyComment: "Refs had money on this one. We'll get 'em next time."
        },
        {
            id: 4,
            type: "win",
            amount: 1320,
            description: "Yankees ML (-150)",
            date: "Apr 04, 2025",
            garyComment: "Pinstripes in April. Like taking candy from a baby."
        },
        {
            id: 5,
            type: "win",
            amount: 870,
            description: "Under 219.5 (-110)",
            date: "Apr 03, 2025",
            garyComment: "Defense wins championships... and my bets."
        },
        {
            id: 6,
            type: "loss",
            amount: -900,
            description: "Dodgers -1.5 (-110)",
            date: "Apr 02, 2025",
            garyComment: "Baseball and run lines don't mix. Stick to ML next time."
        },
        {
            id: 7,
            type: "win",
            amount: 1050,
            description: "Nuggets ML (+105)",
            date: "Apr 01, 2025",
            garyComment: "Jokic is money in the bank. Always has been."
        },
        {
            id: 8,
            type: "win",
            amount: 780,
            description: "Oilers ML (-130)",
            date: "Mar 31, 2025",
            garyComment: "Canadian teams in hockey? That's my bread and butter."
        },
        {
            id: 9,
            type: "loss",
            amount: -1000,
            description: "Bucks -4.5 (-110)",
            date: "Mar 30, 2025",
            garyComment: "Sometimes the sharps know something we don't."
        },
        {
            id: 10,
            type: "win",
            amount: 1150,
            description: "Chiefs ML (-115)",
            date: "Mar 29, 2025",
            garyComment: "Mahomes is the new Brady. Bet on greatness."
        }, 
    ];
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    // Calculate total profit/loss
    const totalProfit = transactionHistory.reduce((sum, transaction)=>sum + transaction.amount, 0);
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "gary-card overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "gary-card-header p-6",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                                className: "text-2xl font-gary-heading text-gary-gold",
                                children: "BETTING HISTORY"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: `px-4 py-2 rounded-full ${totalProfit >= 0 ? "bg-gary-gold/20 text-gary-gold" : "bg-gary-red/20 text-gary-red"} font-bold`,
                                children: [
                                    totalProfit >= 0 ? "+" : "",
                                    formatCurrency(totalProfit)
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("p", {
                        className: "text-gary-gold/80 text-sm italic font-gary-quote mt-2",
                        children: '"You don\'t count the wins, you count the money."'
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "flex items-center space-x-2 px-6 py-3 border-t border-gary-gold/20 bg-gray-900/50",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                        className: "gary-button-small bg-gary-gold text-black",
                        children: "All Bets"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                        className: "gary-button-small",
                        children: "Wins"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                        className: "gary-button-small",
                        children: "Losses"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "ml-auto",
                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("select", {
                            className: "gary-select text-sm",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx("option", {
                                    children: "All Sports"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("option", {
                                    children: "NBA"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("option", {
                                    children: "MLB"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("option", {
                                    children: "NFL"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("option", {
                                    children: "NHL"
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "divide-y divide-gary-gold/10",
                children: transactionHistory.map((transaction)=>/*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "p-4 hover:bg-gray-800/30 transition-colors",
                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                    className: `w-10 h-10 rounded-full flex items-center justify-center mr-3 ${transaction.type === "win" ? "bg-gary-gold/20 text-gary-gold" : "bg-gary-red/20 text-gary-red"}`,
                                    children: transaction.type === "win" ? /*#__PURE__*/ jsx_runtime_.jsx("svg", {
                                        className: "w-5 h-5",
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
                                        className: "w-5 h-5",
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
                                    className: "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                    className: "font-medium text-white",
                                                    children: transaction.description
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                    className: `font-bold ${transaction.type === "win" ? "text-gary-gold" : "text-gary-red"}`,
                                                    children: [
                                                        transaction.type === "win" ? "+" : "",
                                                        formatCurrency(transaction.amount)
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                            className: "flex justify-between text-sm mt-1",
                                            children: [
                                                /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                    className: "text-gray-500",
                                                    children: transaction.date
                                                }),
                                                transaction.garyComment && /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                    className: "italic font-gary-quote text-gary-gold/80",
                                                    children: [
                                                        '"',
                                                        transaction.garyComment,
                                                        '"'
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }, transaction.id))
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "p-4 border-t border-gary-gold/20 flex justify-between items-center",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                        className: "gary-button-small",
                        disabled: true,
                        children: "Previous"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "text-sm text-gary-gold/80",
                        children: "Page 1 of 5"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                        className: "gary-button-small",
                        children: "Next"
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"
            })
        ]
    });
};
/* harmony default export */ const billFold_BillFoldHistory = (BillFoldHistory);

;// CONCATENATED MODULE: ./components/billFold/BillFoldStats.js


const BillFoldStats = ()=>{
    // In a real implementation, this would come from a database or API
    const billFoldStats = {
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
                bets: 18,
                garyNote: "Basketball is my bread and butter."
            },
            {
                sport: "MLB",
                profit: 420,
                bets: 12,
                garyNote: "Been crushing baseball since the '70s."
            },
            {
                sport: "NHL",
                profit: 170,
                bets: 8,
                garyNote: "Hockey's all about the home dogs."
            },
            {
                sport: "NFL",
                profit: 197.50,
                bets: 4,
                garyNote: "Football is where the real money's at."
            }, 
        ],
        betTypePerformance: [
            {
                type: "Spread",
                winRate: 62.5,
                profit: 680,
                garyNote: "Points matter, kid."
            },
            {
                type: "Moneyline",
                winRate: 58.3,
                profit: 520,
                garyNote: "Straight winners, no questions asked."
            },
            {
                type: "Over/Under",
                winRate: 55.0,
                profit: 230,
                garyNote: "I can smell a shootout from a mile away."
            },
            {
                type: "Player Props",
                winRate: 66.7,
                profit: 420,
                garyNote: "I know these players better than their mothers."
            },
            {
                type: "Game Props",
                winRate: 40.0,
                profit: -282.50,
                garyNote: "Even I get cute sometimes. Stick to the basics."
            }, 
        ],
        hotStreak: {
            sport: "NBA",
            wins: 5,
            profit: 780,
            garyQuote: "I've been hotter than a Vegas sidewalk in July."
        }
    };
    // Calculate performance metrics
    const winRate = (billFoldStats.wonBets / billFoldStats.totalBets * 100).toFixed(1);
    const roi = ((billFoldStats.currentBalance - billFoldStats.startingBalance) / billFoldStats.startingBalance * 100).toFixed(1);
    // Format currency
    const formatCurrency = (amount)=>{
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2
        }).format(amount);
    };
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "gary-card overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "gary-card-header p-6",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                        className: "text-2xl font-gary-heading text-gary-gold mb-2",
                        children: "BILLFOLD PERFORMANCE"
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gary-gold/80",
                                        children: "Current Bankroll"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(billFoldStats.currentBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gary-gold/80",
                                        children: "Starting Bankroll"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(billFoldStats.startingBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gary-gold/80",
                                        children: "Total Profit"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-gary-gold",
                                        children: formatCurrency(billFoldStats.currentBalance - billFoldStats.startingBalance)
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-sm text-gary-gold/80",
                                        children: "Unit Value"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "text-2xl font-bold text-white",
                                        children: formatCurrency(billFoldStats.unitValue)
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            billFoldStats.hotStreak && /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "p-6 bg-gary-red/10 border-t border-gary-gold/20",
                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "flex items-center",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "w-12 h-12 rounded-full bg-gary-red/20 flex items-center justify-center mr-4",
                            children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("svg", {
                                className: "w-6 h-6 text-gary-gold",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2",
                                        d: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2",
                                        d: "M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h3", {
                                    className: "text-lg font-gary-heading text-gary-gold",
                                    children: [
                                        "HOT STREAK: ",
                                        billFoldStats.hotStreak.sport
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                                    className: "text-sm text-gary-gold/80",
                                    children: [
                                        billFoldStats.hotStreak.wins,
                                        " straight wins, ",
                                        formatCurrency(billFoldStats.hotStreak.profit),
                                        " profit"
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                                    className: "text-sm italic font-gary-quote text-gary-gold/80 mt-1",
                                    children: [
                                        '"',
                                        billFoldStats.hotStreak.garyQuote,
                                        '"'
                                    ]
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "grid grid-cols-3 gap-4 p-6 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "WIN RATE"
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
                                    billFoldStats.wonBets,
                                    " of ",
                                    billFoldStats.totalBets,
                                    " bets"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "ROI"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "text-2xl font-bold text-gary-gold",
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
                                className: "text-gary-gold/80 text-sm mb-1 font-gary-heading",
                                children: "AVERAGE BET"
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "text-2xl font-bold text-white",
                                children: formatCurrency(billFoldStats.unitValue * billFoldStats.totalBets / billFoldStats.totalBets)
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
                className: "p-6 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-gary-heading text-gary-gold mb-4",
                        children: "PERFORMANCE BY SPORT"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "space-y-4",
                        children: billFoldStats.profitBySport.map((sport, index)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "flex justify-between mb-1",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                className: "text-gray-300",
                                                children: sport.sport
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                className: sport.profit >= 0 ? "text-gary-gold" : "text-gary-red",
                                                children: formatCurrency(sport.profit)
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "w-full bg-gray-700 rounded-full h-2.5",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                            className: `h-2.5 rounded-full ${sport.profit >= 0 ? "bg-gary-gold" : "bg-gary-red"}`,
                                            style: {
                                                width: `${Math.min(Math.abs(sport.profit) / 10, 100)}%`
                                            }
                                        })
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "flex justify-between text-xs mt-1",
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                className: "text-gray-500",
                                                children: [
                                                    sport.bets,
                                                    " bets"
                                                ]
                                            }),
                                            sport.garyNote && /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                className: "italic font-gary-quote text-gary-gold/80",
                                                children: [
                                                    '"',
                                                    sport.garyNote,
                                                    '"'
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }, index))
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "p-6 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                        className: "text-lg font-gary-heading text-gary-gold mb-4",
                        children: "BET TYPE PERFORMANCE"
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "overflow-x-auto",
                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("table", {
                            className: "min-w-full",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx("thead", {
                                    children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("tr", {
                                        className: "text-gary-gold/80 text-sm",
                                        children: [
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-left pb-3 font-gary-heading",
                                                children: "BET TYPE"
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "WIN RATE"
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "PROFIT/LOSS"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("tbody", {
                                    className: "divide-y divide-gary-gold/10",
                                    children: billFoldStats.betTypePerformance.map((betType, index)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("tr", {
                                            className: "text-gray-300",
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("td", {
                                                    className: "py-3",
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                            children: betType.type
                                                        }),
                                                        betType.garyNote && /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                            className: "text-xs italic font-gary-quote text-gary-gold/80",
                                                            children: [
                                                                '"',
                                                                betType.garyNote,
                                                                '"'
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("td", {
                                                    className: "text-right py-3",
                                                    children: [
                                                        betType.winRate,
                                                        "%"
                                                    ]
                                                }),
                                                /*#__PURE__*/ jsx_runtime_.jsx("td", {
                                                    className: `text-right py-3 ${betType.profit >= 0 ? "text-gary-gold" : "text-gary-red"}`,
                                                    children: formatCurrency(betType.profit)
                                                })
                                            ]
                                        }, index))
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"
            })
        ]
    });
};
/* harmony default export */ const billFold_BillFoldStats = (BillFoldStats);

;// CONCATENATED MODULE: ./components/billFold/index.js






/***/ })

};
;