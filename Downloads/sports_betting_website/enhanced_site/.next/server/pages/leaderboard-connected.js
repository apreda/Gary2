"use strict";
(() => {
var exports = {};
exports.id = 235;
exports.ids = [235];
exports.modules = {

/***/ 8573:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ LeaderboardPage)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _hooks_useApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3843);
/* harmony import */ var _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1018);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_GaryAvatar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4260);
/* harmony import */ var _components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7456);
/* harmony import */ var _components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(9714);
/* harmony import */ var _components_LeaderboardComponent__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(1534);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__]);
([_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









function LeaderboardPage() {
    const { 0: type , 1: setType  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("rider");
    const { isAuthenticated  } = (0,_contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__/* .useAuth */ .a)();
    const { leaderboard , userRank , garyQuote , loading , error , updatePoints  } = (0,_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__/* .useLeaderboard */ .Tf)(type);
    const { 0: showLoginPrompt , 1: setShowLoginPrompt  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        // Show login prompt if user is not authenticated
        if (!isAuthenticated) {
            setShowLoginPrompt(true);
        }
    }, [
        isAuthenticated
    ]);
    const handleTypeChange = (newType)=>{
        setType(newType);
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "min-h-screen bg-black text-white",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)((next_head__WEBPACK_IMPORTED_MODULE_4___default()), {
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                        children: "Leaderboard - Gary A.I"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                        name: "description",
                        content: "Compete with other bettors by riding or fading Gary's daily picks"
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
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "flex items-center mb-6",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_GaryAvatar__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {
                                            size: "lg",
                                            withCigar: true,
                                            className: "mr-4"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                                                    className: "text-3xl md:text-4xl font-gary-heading text-gary-gold",
                                                    children: "GARY'S LEADERBOARD"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "text-gary-gold/80 italic font-gary-quote",
                                                    children: garyQuote || "Ride or fade, just don't sit on the sidelines."
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    className: "text-gray-400 mb-8",
                                    children: "Compete with other bettors by riding or fading Gary's daily picks. Earn points, climb the ranks, and unlock exclusive badges."
                                })
                            ]
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 200,
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: "flex justify-center mb-6",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "inline-flex bg-gray-800 rounded-lg p-1",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                            onClick: ()=>handleTypeChange("rider"),
                                            className: `px-4 py-2 rounded-md transition-colors ${type === "rider" ? "bg-gary-gold text-gray-900 font-bold" : "text-gray-300 hover:text-gary-gold"}`,
                                            children: "Gary's Riders"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                            onClick: ()=>handleTypeChange("fader"),
                                            className: `px-4 py-2 rounded-md transition-colors ${type === "fader" ? "bg-gary-gold text-gray-900 font-bold" : "text-gray-300 hover:text-gary-gold"}`,
                                            children: "Gary's Faders"
                                        })
                                    ]
                                })
                            })
                        }),
                        showLoginPrompt ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 300,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                        className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                        children: "LOGIN REQUIRED"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gray-300 mb-6",
                                        children: "You need to login to participate in the leaderboard and track your performance against other bettors."
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: "/login",
                                        className: "inline-block bg-gary-gold hover:bg-gary-gold/80 text-black font-bold py-3 px-6 rounded transition-colors",
                                        children: "Login Now"
                                    })
                                ]
                            })
                        }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                            children: [
                                loading ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 300,
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "h-96 bg-gray-800/50 rounded-xl animate-pulse"
                                    })
                                }) : error ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 300,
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
                                }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 300,
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_LeaderboardComponent__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .Z, {
                                        leaderboard: leaderboard,
                                        userRank: userRank,
                                        type: type,
                                        onUpdatePoints: updatePoints
                                    })
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 400,
                                    className: "stagger-fade-in",
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "mt-8 bg-gary-red/10 border border-gary-gold/20 rounded-xl p-6",
                                        children: [
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                                children: "WEEKLY PRIZES"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "bg-gray-800/50 p-4 rounded-lg text-center pulse",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-4xl mb-2",
                                                                children: "\uD83E\uDD47"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-xl font-bold text-gary-gold mb-1",
                                                                children: "1st Place"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gray-300 mb-2",
                                                                children: "Top Rider or Fader"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-lg font-bold text-white",
                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {
                                                                    value: 1000,
                                                                    suffix: " Bonus Points"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gary-gold/80",
                                                                children: "+ Exclusive Gold Badge"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "bg-gray-800/50 p-4 rounded-lg text-center",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-4xl mb-2",
                                                                children: "\uD83E\uDD48"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-xl font-bold text-gary-gold mb-1",
                                                                children: "2nd Place"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gray-300 mb-2",
                                                                children: "Runner-up"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-lg font-bold text-white",
                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {
                                                                    value: 500,
                                                                    suffix: " Bonus Points"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gary-gold/80",
                                                                children: "+ Silver Badge"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "bg-gray-800/50 p-4 rounded-lg text-center",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-4xl mb-2",
                                                                children: "\uD83E\uDD49"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-xl font-bold text-gary-gold mb-1",
                                                                children: "3rd Place"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gray-300 mb-2",
                                                                children: "Bronze Finisher"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-lg font-bold text-white",
                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_AnimatedCounter__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {
                                                                    value: 250,
                                                                    suffix: " Bonus Points"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "text-sm text-gary-gold/80",
                                                                children: "+ Bronze Badge"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "text-center mt-6",
                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "text-sm text-gary-gold/80 font-gary-quote italic",
                                                    children: '"You want the glory? You gotta earn it, kid."'
                                                })
                                            })
                                        ]
                                    })
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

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

/***/ 9648:
/***/ ((module) => {

module.exports = import("axios");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [260,456,18,714,843,534], () => (__webpack_exec__(8573)));
module.exports = __webpack_exports__;

})();