"use strict";
(() => {
var exports = {};
exports.id = 754;
exports.ids = [754];
exports.modules = {

/***/ 4248:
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
/* harmony import */ var _hooks_useApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3843);
/* harmony import */ var _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1018);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_GaryAvatar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4260);
/* harmony import */ var _components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7456);
/* harmony import */ var _components_PickCard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(249);
/* harmony import */ var _components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(1181);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__, _components_PickCard__WEBPACK_IMPORTED_MODULE_7__]);
([_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__, _components_PickCard__WEBPACK_IMPORTED_MODULE_7__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









function GarysPicks() {
    const { isAuthenticated  } = (0,_contexts_AuthContext__WEBPACK_IMPORTED_MODULE_3__/* .useAuth */ .a)();
    const { picks , loading , error  } = (0,_hooks_useApi__WEBPACK_IMPORTED_MODULE_2__/* .useDailyPicks */ .lx)();
    const { 0: showLoginPrompt , 1: setShowLoginPrompt  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        // Show login prompt if user is not authenticated
        if (!isAuthenticated && picks.length > 0) {
            setShowLoginPrompt(true);
        }
    }, [
        isAuthenticated,
        picks
    ]);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "min-h-screen bg-black text-white",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)((next_head__WEBPACK_IMPORTED_MODULE_4___default()), {
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                        children: "Gary's Daily Picks - Gary A.I"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                        name: "description",
                        content: "Gary's 3 daily premium sports betting picks"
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
                                                    children: "GARY'S DAILY PICKS"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "text-gary-gold/80 italic font-gary-quote",
                                                    children: '"I\'ve been doing this since before you were born, kid."'
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    className: "text-gray-400 mb-8",
                                    children: "Every day at 9am ET, Gary releases his 3 premium picks. Ride or fade, the choice is yours."
                                })
                            ]
                        }),
                        loading ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 200,
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .Z, {})
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 400,
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .Z, {})
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 600,
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCardSkeleton__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .Z, {})
                                })
                            ]
                        }) : error ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 200,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gary-red/10 border border-gary-red/40 rounded-xl p-6",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                        className: "text-xl font-gary-heading text-gary-red mb-2",
                                        children: "ERROR LOADING PICKS"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gray-300",
                                        children: error
                                    })
                                ]
                            })
                        }) : picks.length === 0 ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 200,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                        className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                        children: "NO PICKS AVAILABLE"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gray-300 mb-6",
                                        children: "Gary is still analyzing today's games. Check back at 9am ET for today's premium picks."
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "gary-cigar-divider mx-auto w-1/2 my-6"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gary-gold/80 italic font-gary-quote",
                                        children: '"Good things come to those who wait. Great things come to those who bet with Gary."'
                                    })
                                ]
                            })
                        }) : showLoginPrompt ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 200,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                        className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                        children: "LOGIN REQUIRED"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gray-300 mb-6",
                                        children: "You need to login to view Gary's premium picks and track your performance."
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: "/login",
                                        className: "inline-block bg-gary-gold hover:bg-gary-gold/80 text-black font-bold py-3 px-6 rounded transition-colors",
                                        children: "Login Now"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "gary-cigar-divider mx-auto w-1/2 my-6"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        className: "text-gary-gold/80 italic font-gary-quote",
                                        children: '"If you\'re scared, go bet on tennis."'
                                    })
                                ]
                            })
                        }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                            children: picks.map((pick, index)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                                    animation: "fade-in",
                                    delay: 200 * (index + 1),
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_PickCard__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {
                                        pick: pick,
                                        isAuthenticated: isAuthenticated
                                    })
                                }, pick._id || index))
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_OptimizedSection__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {
                            animation: "fade-in",
                            delay: 800,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "mt-12 bg-gary-red/10 border border-gary-gold/20 rounded-xl p-6",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                        className: "text-2xl font-gary-heading text-gary-gold mb-4",
                                        children: "ABOUT GARY'S PICKS"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "bg-gray-800/50 p-4 rounded-lg",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "text-xl font-bold text-gary-gold mb-2",
                                                        children: "The Algorithm"
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                        className: "text-gray-300",
                                                        children: "Gary combines decades of betting experience with cutting-edge AI to identify value in the betting markets."
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "bg-gray-800/50 p-4 rounded-lg",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "text-xl font-bold text-gary-gold mb-2",
                                                        children: "The Process"
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                        className: "text-gray-300",
                                                        children: "Each day, Gary analyzes thousands of data points, trends, and matchups to find his 3 highest confidence plays."
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "bg-gray-800/50 p-4 rounded-lg",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "text-xl font-bold text-gary-gold mb-2",
                                                        children: "The Results"
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                        className: "text-gray-300",
                                                        children: "Gary's picks have consistently beaten the market, with a documented win rate of 57% over thousands of bets."
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: "text-center mt-6",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                            className: "text-sm text-gary-gold/80 font-gary-quote italic",
                                            children: "\"My gut's never wrong. It's been right for 40 years and counting.\""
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
var __webpack_exports__ = __webpack_require__.X(0, [260,456,18,843,279], () => (__webpack_exec__(4248)));
module.exports = __webpack_exports__;

})();