"use strict";
exports.id = 534;
exports.ids = [534];
exports.modules = {

/***/ 1534:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _GaryAvatar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4260);



const LeaderboardComponent = ()=>{
    // In a real implementation, this would come from a database or API
    const { 0: leaderboardData , 1: setLeaderboardData  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
        topRiders: [
            {
                id: 1,
                username: "VegasVeteran",
                avatar: "\uD83D\uDC68‍\uD83E\uDDB3",
                points: 1250,
                winRate: 68,
                streak: 7,
                badges: [
                    "\uD83D\uDD25",
                    "\uD83C\uDFC6",
                    "\uD83C\uDFAF"
                ]
            },
            {
                id: 2,
                username: "BettingBaron",
                avatar: "\uD83D\uDC68‍\uD83D\uDCBC",
                points: 1120,
                winRate: 65,
                streak: 4,
                badges: [
                    "\uD83D\uDD25",
                    "\uD83D\uDCB0"
                ]
            },
            {
                id: 3,
                username: "LuckyLouise",
                avatar: "\uD83D\uDC69‍\uD83E\uDDB0",
                points: 980,
                winRate: 62,
                streak: 3,
                badges: [
                    "\uD83C\uDFC6"
                ]
            },
            {
                id: 4,
                username: "ParlaySam",
                avatar: "\uD83E\uDDD4",
                points: 920,
                winRate: 59,
                streak: 0,
                badges: [
                    "\uD83D\uDCB0",
                    "\uD83C\uDFAF"
                ]
            },
            {
                id: 5,
                username: "UnderdogQueen",
                avatar: "\uD83D\uDC78",
                points: 890,
                winRate: 58,
                streak: 2,
                badges: []
            }, 
        ],
        topFaders: [
            {
                id: 1,
                username: "FadeKing",
                avatar: "\uD83D\uDC51",
                points: 1180,
                winRate: 66,
                streak: 5,
                badges: [
                    "\uD83D\uDD25",
                    "\uD83C\uDFC6"
                ]
            },
            {
                id: 2,
                username: "ContrarianCarl",
                avatar: "\uD83E\uDDE0",
                points: 1050,
                winRate: 63,
                streak: 0,
                badges: [
                    "\uD83D\uDCB0"
                ]
            },
            {
                id: 3,
                username: "FadeGary",
                avatar: "\uD83D\uDC3B",
                points: 940,
                winRate: 60,
                streak: 3,
                badges: [
                    "\uD83D\uDD25"
                ]
            },
            {
                id: 4,
                username: "OppositeAnnie",
                avatar: "\uD83D\uDC69‍\uD83E\uDDB1",
                points: 880,
                winRate: 57,
                streak: 2,
                badges: [
                    "\uD83C\uDFAF"
                ]
            },
            {
                id: 5,
                username: "ReverseBettor",
                avatar: "\uD83D\uDD04",
                points: 850,
                winRate: 56,
                streak: 0,
                badges: []
            }, 
        ],
        userRank: {
            username: "YourUsername",
            avatar: "\uD83D\uDE0E",
            points: 720,
            rank: 17,
            winRate: 54,
            streak: 2,
            badges: [
                "\uD83C\uDFAF"
            ],
            nextReward: {
                points: 800,
                reward: "\uD83C\uDFC6 Gold Trophy Badge"
            }
        },
        garyQuotes: [
            "Ride or fade, just don't sit on the sidelines.",
            "The leaderboard doesn't lie, kid.",
            "You think you can fade me? Bring it on.",
            "My riders are eating steak tonight.",
            "Even my faders make money. That's the Gary guarantee."
        ]
    });
    const { 0: activeTab , 1: setActiveTab  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("riders");
    // Get a random Gary quote
    const randomQuote = leaderboardData.garyQuotes[Math.floor(Math.random() * leaderboardData.garyQuotes.length)];
    // Badge explanations
    const badgeExplanations = {
        "\uD83D\uDD25": "Hot Streak: 5+ consecutive correct picks",
        "\uD83C\uDFC6": "Top 10 Finisher: Previous week's leaderboard",
        "\uD83D\uDCB0": "Big Bankroll: 1000+ points accumulated",
        "\uD83C\uDFAF": "Sharpshooter: 65%+ win rate all-time"
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "gary-card overflow-hidden shadow-xl",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "gary-card-header p-6",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "flex items-center justify-between mb-4",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_GaryAvatar__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Z, {
                                    size: "md",
                                    withCigar: true,
                                    className: "mr-4"
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                            className: "text-2xl font-gary-heading text-gary-gold",
                                            children: "GARY'S LEADERBOARD"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                            className: "text-sm text-gary-gold/80 font-gary-quote italic",
                                            children: [
                                                '"',
                                                randomQuote,
                                                '"'
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "bg-gray-800/50 rounded-xl p-4 mb-4",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "w-10 h-10 rounded-full bg-gary-gold/20 flex items-center justify-center text-xl mr-3",
                                                children: leaderboardData.userRank.avatar
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "font-medium text-white",
                                                                children: leaderboardData.userRank.username
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                                                className: "ml-2 text-xs bg-gary-gold/20 text-gary-gold px-2 py-0.5 rounded-full",
                                                                children: [
                                                                    "Rank #",
                                                                    leaderboardData.userRank.rank
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "text-sm text-gray-400",
                                                        children: [
                                                            leaderboardData.userRank.points,
                                                            " points • ",
                                                            leaderboardData.userRank.winRate,
                                                            "% win rate",
                                                            leaderboardData.userRank.streak > 0 && ` • ${leaderboardData.userRank.streak} streak`
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "text-right",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "text-sm text-gary-gold/80",
                                                children: "Next Reward"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "text-xs text-gray-400",
                                                children: [
                                                    leaderboardData.userRank.nextReward.points - leaderboardData.userRank.points,
                                                    " points away from"
                                                ]
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "text-sm text-gary-gold",
                                                children: leaderboardData.userRank.nextReward.reward
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "mt-3",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "text-xs text-gray-400 mb-1",
                                        children: "Progress to next reward"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "w-full bg-gray-700 rounded-full h-2",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "h-2 rounded-full bg-gary-gold",
                                            style: {
                                                width: `${leaderboardData.userRank.points / leaderboardData.userRank.nextReward.points * 100}%`
                                            }
                                        })
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "flex border-b border-gary-gold/20",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                        className: `flex-1 py-3 font-gary-heading text-lg ${activeTab === "riders" ? "text-gary-gold border-b-2 border-gary-gold" : "text-gray-400 hover:text-gary-gold/80"}`,
                        onClick: ()=>setActiveTab("riders"),
                        children: "GARY'S RIDERS"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                        className: `flex-1 py-3 font-gary-heading text-lg ${activeTab === "faders" ? "text-gary-gold border-b-2 border-gary-gold" : "text-gray-400 hover:text-gary-gold/80"}`,
                        onClick: ()=>setActiveTab("faders"),
                        children: "GARY'S FADERS"
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "p-4",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "overflow-x-auto",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", {
                            className: "min-w-full",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("thead", {
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                        className: "text-gary-gold/80 text-sm border-b border-gary-gold/10",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-left pb-3 font-gary-heading",
                                                children: "RANK"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-left pb-3 font-gary-heading",
                                                children: "USER"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "POINTS"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "WIN RATE"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "STREAK"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("th", {
                                                className: "text-right pb-3 font-gary-heading",
                                                children: "BADGES"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("tbody", {
                                    className: "divide-y divide-gary-gold/10",
                                    children: (activeTab === "riders" ? leaderboardData.topRiders : leaderboardData.topFaders).map((user, index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                            className: "text-gray-300 hover:bg-gray-800/30 transition-colors",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                    className: "py-3",
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            index === 0 && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "text-xl mr-1",
                                                                children: "\uD83E\uDD47"
                                                            }),
                                                            index === 1 && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "text-xl mr-1",
                                                                children: "\uD83E\uDD48"
                                                            }),
                                                            index === 2 && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "text-xl mr-1",
                                                                children: "\uD83E\uDD49"
                                                            }),
                                                            index > 2 && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "font-bold ml-2",
                                                                children: index + 1
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                    className: "py-3",
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "w-8 h-8 rounded-full bg-gary-gold/20 flex items-center justify-center text-lg mr-2",
                                                                children: user.avatar
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                children: user.username
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                    className: "text-right py-3 font-bold text-gary-gold",
                                                    children: user.points
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", {
                                                    className: "text-right py-3",
                                                    children: [
                                                        user.winRate,
                                                        "%"
                                                    ]
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                    className: "text-right py-3",
                                                    children: user.streak > 0 ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                                        className: "text-gary-gold",
                                                        children: [
                                                            user.streak,
                                                            "\uD83D\uDD25"
                                                        ]
                                                    }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                        children: "-"
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("td", {
                                                    className: "text-right py-3",
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "flex justify-end space-x-1",
                                                        children: user.badges.map((badge, i)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "text-lg",
                                                                title: badgeExplanations[badge],
                                                                children: badge
                                                            }, i))
                                                    })
                                                })
                                            ]
                                        }, user.id))
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "mt-4 text-center",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                            className: "gary-button text-sm",
                            children: "View Full Leaderboard →"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "p-4 bg-gray-800/30 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                        className: "text-lg font-gary-heading text-gary-gold mb-2",
                        children: "BADGE GUIDE"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-2",
                        children: Object.entries(badgeExplanations).map(([badge, explanation], index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "flex items-center bg-gray-800/50 p-2 rounded-lg",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: "text-2xl mr-2",
                                        children: badge
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: "text-xs text-gray-300",
                                        children: explanation
                                    })
                                ]
                            }, index))
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "p-4 border-t border-gary-gold/20",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                        className: "text-lg font-gary-heading text-gary-gold mb-2",
                        children: "HOW TO EARN POINTS"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-3",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gray-800/50 p-3 rounded-lg",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "font-bold text-gary-gold mb-1",
                                        children: "Ride with Gary"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                        className: "text-sm text-gray-300 space-y-1",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +100 points for each correct pick"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +50 bonus points for riding all 3 picks"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +200 bonus points for 3/3 correct picks"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• Streak multipliers for consecutive days"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gray-800/50 p-3 rounded-lg",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "font-bold text-gary-red mb-1",
                                        children: "Fade Gary"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                        className: "text-sm text-gray-300 space-y-1",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +100 points for each correct fade"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +50 bonus points for fading all 3 picks"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• +200 bonus points for 3/3 correct fades"
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                children: "• Streak multipliers for consecutive days"
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "text-center mt-4",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                            className: "text-sm text-gary-gold/80 font-gary-quote italic",
                            children: '"You think you can beat me? Put your money where your mouth is."'
                        })
                    })
                ]
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: "gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LeaderboardComponent);


/***/ })

};
;