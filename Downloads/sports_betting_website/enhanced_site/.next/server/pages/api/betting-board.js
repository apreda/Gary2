"use strict";
(() => {
var exports = {};
exports.id = 52;
exports.ids = [52];
exports.modules = {

/***/ 2167:
/***/ ((module) => {

module.exports = require("axios");

/***/ }),

/***/ 9265:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
// API configuration for Next.js
const OddsService = __webpack_require__(6960);
// Initialize the odds service with API key
const oddsService = new OddsService("e1c49b807e5acb03b5dd81e53de4a6aa");
async function handler(req, res) {
    const { method  } = req;
    // Only allow GET requests
    if (method !== "GET") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }
    try {
        // List of sports to fetch
        const sportsList = [
            "basketball_nba",
            "basketball_ncaab",
            "football_nfl",
            "football_ncaaf",
            "baseball_mlb",
            "hockey_nhl",
            "mma_mixed_martial_arts",
            "soccer_epl",
            "soccer_usa_mls"
        ];
        // Fetch odds for all sports
        const oddsData = await oddsService.getMultiSportOdds(sportsList, "us", "h2h,spreads,totals");
        // Transform data to betting board format
        const boardData = oddsService.transformApiDataToBoardFormat(oddsData);
        res.status(200).json(boardData);
    } catch (error) {
        console.error("Error fetching betting board data:", error);
        res.status(500).json({
            error: "Failed to fetch betting board data"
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
var __webpack_exports__ = __webpack_require__.X(0, [960], () => (__webpack_exec__(9265)));
module.exports = __webpack_exports__;

})();