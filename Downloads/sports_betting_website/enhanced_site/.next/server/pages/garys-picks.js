"use strict";
(() => {
var exports = {};
exports.id = 936;
exports.ids = [936];
exports.modules = {

/***/ 9610:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GarysPicks)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6197);
/* harmony import */ var _components_wallet__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6115);
/* harmony import */ var _components_PickCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(249);
/* harmony import */ var _components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(1181);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([framer_motion__WEBPACK_IMPORTED_MODULE_4__, _components_PickCard__WEBPACK_IMPORTED_MODULE_6__]);
([framer_motion__WEBPACK_IMPORTED_MODULE_4__, _components_PickCard__WEBPACK_IMPORTED_MODULE_6__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
// Updated Gary's Picks page with real-time data








function GarysPicks() {
    // State for selected sport
    const { 0: selectedSport , 1: setSelectedSport  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("NBA");
    // State for selected bet type
    const { 0: selectedBetType , 1: setSelectedBetType  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("Spread");
    // State to track expanded game analysis
    const { 0: expandedGame , 1: setExpandedGame  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    // State to track which games have Gary's picks revealed
    const { 0: revealedPicks , 1: setRevealedPicks  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({});
    // State for daily picks
    const { 0: dailyPicks , 1: setDailyPicks  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);
    // State for loading status
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true);
    // State for error
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    // Fetch daily picks on component mount
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const fetchDailyPicks = async ()=>{
            try {
                setLoading(true);
                // Fetch picks from the API
                const response = await fetch("/api/daily-picks");
                if (!response.ok) {
                    throw new Error(`API responded with status: ${response.status}`);
                }
                const data = await response.json();
                if (!data.success) {
                    throw new Error(data.message || "Failed to fetch picks");
                }
                // Format picks for display
                const formattedPicks = data.picks.picks.map((pick, index)=>{
                    // Extract team names from pick data
                    const matchup = pick.homeTeam && pick.awayTeam ? `${pick.awayTeam} @ ${pick.homeTeam}` : pick.matchup || "TBD";
                    // Calculate stake and potential profit
                    const units = parseFloat(pick.units || "1.0");
                    const stake = `$${(units * 1000).toLocaleString()}`;
                    // Calculate potential profit based on odds
                    let potentialProfit = 0;
                    const odds = pick.odds?.replace(/[+\-]/g, "") || "100";
                    if (pick.odds?.startsWith("+")) {
                        potentialProfit = units * 1000 * (parseInt(odds) / 100);
                    } else {
                        potentialProfit = units * 1000 * (100 / parseInt(odds));
                    }
                    return {
                        id: `pick-${index + 1}`,
                        sport: pick.sport || "NBA",
                        matchup,
                        pick: pick.pick || `${pick.team || pick.selection} ${pick.line || ""} (${pick.odds || "-110"})`,
                        odds: pick.odds || "-110",
                        units: pick.units || "1.0",
                        stake,
                        potentialProfit: `$${Math.round(potentialProfit).toLocaleString()}`,
                        expectedProfit: `$${Math.round(potentialProfit * (pick.ev || 0.1)).toLocaleString()}`,
                        roi: `${((pick.ev || 0.1) * 100).toFixed(1)}%`,
                        confidence: pick.confidence || "65%",
                        analysis: pick.garyAnalysis || pick.aiAnalysis?.reasoning || "Analysis not available",
                        gameTime: pick.gameTime || new Date().toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                        }),
                        garyConfidence: pick.garyConfidence,
                        garyTrendCommentary: pick.garyTrendCommentary,
                        garySignaturePhrase: pick.garySignaturePhrase
                    };
                });
                // Only take the first 3 picks (should already be limited by the API)
                const topPicks = formattedPicks.slice(0, 3);
                setDailyPicks(topPicks);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching daily picks:", err);
                setError("Failed to load Gary's picks. Please try again later.");
                setLoading(false);
                // Fallback to mock data for development/testing
                const mockPicks = [
                    {
                        id: "pick-1",
                        sport: "NBA",
                        matchup: "Celtics @ Knicks",
                        pick: "Celtics -3 (-110)",
                        odds: "-110",
                        units: "2.0",
                        stake: "$2,000",
                        potentialProfit: "$1,818",
                        expectedProfit: "$182",
                        roi: "9.1%",
                        confidence: "68%",
                        analysis: "I'm all over this one like white on rice. I've been watching the Celtics all season, and let me tell you something... They've been covering spreads like they're getting a commission. The Celtics have dominated this matchup, winning 7 of the last 10 meetings. With Tatum averaging 28.5 points against the Knicks this season, I'm confident in Boston even on the road. If you're scared, go bet on tennis.",
                        gameTime: "Apr 8, 7:30PM EDT",
                        garyConfidence: "This is a 3-unit kinda night, kid.",
                        garyTrendCommentary: "The Celtics have been cashing tickets like it's their job lately.",
                        garySignaturePhrase: "We don't fade winners. We ride 'til the wheels fall off."
                    },
                    {
                        id: "pick-2",
                        sport: "NBA",
                        matchup: "Lakers @ Thunder",
                        pick: "OVER 228.5 (-110)",
                        odds: "-110",
                        units: "1.5",
                        stake: "$1,500",
                        potentialProfit: "$1,364",
                        expectedProfit: "$136",
                        roi: "9.1%",
                        confidence: "65%",
                        analysis: "This ain't my best play, but it's solid. When you've been in this game as long as I have, you spot these patterns... Both teams rank in the top 10 offensively, and their last three matchups have averaged 235 points. With both teams fighting for playoff positioning, expect a high-scoring affair. The boys in OKC have been making me money hand over fist.",
                        gameTime: "Apr 8, 10:00PM EDT",
                        garyConfidence: "Not a five-alarm fire, but worth a play.",
                        garyTrendCommentary: "The Lakers have been up and down like a yo-yo.",
                        garySignaturePhrase: "I was betting spreads while you were learning fractions."
                    },
                    {
                        id: "pick-3",
                        sport: "MLB",
                        matchup: "Yankees @ Blue Jays",
                        pick: "Yankees ML (-135)",
                        odds: "-135",
                        units: "2.5",
                        stake: "$2,500",
                        potentialProfit: "$1,852",
                        expectedProfit: "$222",
                        roi: "8.9%",
                        confidence: "70%",
                        analysis: "I'd bet my last cigar on this one. The Vegas boys messed up with this line. They're practically giving away money... The Yankees have their ace on the mound against a Blue Jays lineup that has struggled against left-handed pitching this season. New York has won 8 of their last 10 games in Toronto. The Yankees are hotter than a skillet in July right now.",
                        gameTime: "Apr 8, 7:07PM EDT",
                        garyConfidence: "I've got this one circled in red marker for a reason.",
                        garyTrendCommentary: "The Yankees have been covering spreads like they're getting a commission.",
                        garySignaturePhrase: "You wanna talk analytics? I've got a gut and a cigar, that's all I need."
                    }
                ];
                setDailyPicks(mockPicks);
                setLoading(false);
            }
        };
        fetchDailyPicks();
    }, []);
    // Filter picks by selected sport
    const filteredPicks = dailyPicks.filter((pick)=>selectedSport === "All" || pick.sport === selectedSport);
    // Handle sport selection
    const handleSportSelect = (sport)=>{
        setSelectedSport(sport);
    };
    // Handle bet type selection
    const handleBetTypeSelect = (betType)=>{
        setSelectedBetType(betType);
    };
    // Toggle game expansion
    const toggleGameExpansion = (gameId)=>{
        setExpandedGame(expandedGame === gameId ? null : gameId);
    };
    // Reveal Gary's pick
    const revealPick = (gameId)=>{
        setRevealedPicks({
            ...revealedPicks,
            [gameId]: true
        });
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "min-h-screen bg-gray-900 text-white",
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_head__WEBPACK_IMPORTED_MODULE_2___default()), {
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                    children: "Gary's Picks - Gary A.I"
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "container mx-auto px-4 py-8",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "flex flex-col md:flex-row justify-between items-start md:items-center mb-8",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                                        className: "text-4xl font-bold mb-2",
                                        children: "Gary's Picks"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gray-400",
                                        children: "Expert picks with detailed analysis for today's games"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: "mt-4 md:mt-0",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_wallet__WEBPACK_IMPORTED_MODULE_5__/* .WalletCard */ .as, {
                                    compact: true
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "mb-8",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "flex flex-wrap gap-2",
                            children: [
                                "NBA",
                                "CBB",
                                "MLB",
                                "NHL",
                                "UCL",
                                "NASCAR",
                                "MMA"
                            ].map((sport)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                    className: `px-4 py-2 rounded-md transition-colors ${selectedSport === sport ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`,
                                    onClick: ()=>handleSportSelect(sport),
                                    children: sport
                                }, sport))
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "mb-8",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "flex flex-wrap gap-2",
                            children: [
                                "Spread",
                                "MoneyLine",
                                "Over/Under",
                                "Player Prop",
                                "Game Prop"
                            ].map((betType)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                    className: `px-4 py-2 rounded-md transition-colors ${selectedBetType === betType ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`,
                                    onClick: ()=>handleBetTypeSelect(betType),
                                    children: betType
                                }, betType))
                        })
                    }),
                    loading && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "flex justify-center items-center py-20",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
                        })
                    }),
                    error && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "bg-red-900/50 border border-red-700 rounded-lg p-4 mb-8",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                            className: "text-red-300",
                            children: error
                        })
                    }),
                    loading && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        children: [
                            1,
                            2,
                            3
                        ].map((i)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {}, `skeleton-${i}`))
                    }),
                    !loading && !error && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(framer_motion__WEBPACK_IMPORTED_MODULE_4__.motion.div, {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            duration: 0.5
                        },
                        children: filteredPicks.length === 0 ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "col-span-3 bg-gray-800 rounded-lg p-8 text-center",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                className: "text-gray-400",
                                children: [
                                    "No picks available for ",
                                    selectedSport,
                                    " today."
                                ]
                            })
                        }) : filteredPicks.map((pick)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(framer_motion__WEBPACK_IMPORTED_MODULE_4__.motion.div, {
                                initial: {
                                    scale: 0.9,
                                    opacity: 0
                                },
                                animate: {
                                    scale: 1,
                                    opacity: 1
                                },
                                transition: {
                                    duration: 0.3
                                },
                                className: "h-[400px]",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCard__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    pick: pick
                                })
                            }, pick.id))
                    })
                ]
            })
        ]
    });
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 3280:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/app-router-context.js");

/***/ }),

/***/ 2796:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/head-manager-context.js");

/***/ }),

/***/ 4014:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/i18n/normalize-locale-path.js");

/***/ }),

/***/ 8524:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/is-plain-object.js");

/***/ }),

/***/ 8020:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/mitt.js");

/***/ }),

/***/ 4406:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/page-path/denormalize-page-path.js");

/***/ }),

/***/ 4964:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router-context.js");

/***/ }),

/***/ 1751:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/add-path-prefix.js");

/***/ }),

/***/ 6220:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/compare-states.js");

/***/ }),

/***/ 299:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-next-pathname-info.js");

/***/ }),

/***/ 3938:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-url.js");

/***/ }),

/***/ 9565:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-asset-path-from-route.js");

/***/ }),

/***/ 5789:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-next-pathname-info.js");

/***/ }),

/***/ 1897:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/is-bot.js");

/***/ }),

/***/ 1428:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/is-dynamic.js");

/***/ }),

/***/ 8854:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-path.js");

/***/ }),

/***/ 1292:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-relative-url.js");

/***/ }),

/***/ 4567:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/path-has-prefix.js");

/***/ }),

/***/ 979:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/querystring.js");

/***/ }),

/***/ 3297:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/remove-trailing-slash.js");

/***/ }),

/***/ 6052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/resolve-rewrites.js");

/***/ }),

/***/ 4226:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-matcher.js");

/***/ }),

/***/ 5052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-regex.js");

/***/ }),

/***/ 9232:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/utils.js");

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

/***/ }),

/***/ 6197:
/***/ ((module) => {

module.exports = import("framer-motion");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [676,664,115,279], () => (__webpack_exec__(9610)));
module.exports = __webpack_exports__;

})();