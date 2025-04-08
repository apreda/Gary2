"use strict";
(() => {
var exports = {};
exports.id = 635;
exports.ids = [635];
exports.modules = {

/***/ 2167:
/***/ ((module) => {

module.exports = require("axios");

/***/ }),

/***/ 9648:
/***/ ((module) => {

module.exports = import("axios");;

/***/ }),

/***/ 8342:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3199);
/* harmony import */ var _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__);
// API endpoint for generating Gary's daily picks

async function handler(req, res) {
    try {
        // Initialize the algorithm with API keys
        const algorithm = new _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__.SportsBettingAlgorithm({
            oddsApiKey: process.env.ODDS_API_KEY || "YOUR_ODDS_API_KEY",
            deepSeekApiKey: process.env.DEEPSEEK_API_KEY || "sk-e152033b0df24da6ad23ae1f0eeb3c99",
            initialBankroll: 100000,
            pickCount: 3 // Changed from 5 to 3 picks as per requirements
        });
        // Generate recommendations
        const picks = await algorithm.generate_betting_recommendations();
        // Return the picks
        res.status(200).json({
            success: true,
            timestamp: new Date().toISOString(),
            picks,
            _source: "algorithm"
        });
    } catch (error) {
        console.error("Error generating daily picks:", error);
        res.status(500).json({
            success: false,
            error: "Failed to generate picks",
            message: error.message
        });
    }
}


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [960,533,199], () => (__webpack_exec__(8342)));
module.exports = __webpack_exports__;

})();