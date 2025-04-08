"use strict";
(() => {
var exports = {};
exports.id = 357;
exports.ids = [357];
exports.modules = {

/***/ 2167:
/***/ ((module) => {

module.exports = require("axios");

/***/ }),

/***/ 6860:
/***/ ((module) => {

module.exports = require("express");

/***/ }),

/***/ 4172:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// API routes for odds data

const express = __webpack_require__(6860);
const router = express.Router();
const OddsService = __webpack_require__(6960);
// Initialize the odds service with API key
const oddsService = new OddsService("e1c49b807e5acb03b5dd81e53de4a6aa");
// Get all available sports
router.get("/sports", async (req, res)=>{
    try {
        const sports = await oddsService.getSports();
        res.json(sports);
    } catch (error) {
        console.error("Error fetching sports:", error);
        res.status(500).json({
            error: "Failed to fetch sports data"
        });
    }
});
// Get odds for a specific sport
router.get("/odds/:sport", async (req, res)=>{
    try {
        const { sport  } = req.params;
        const { regions , markets  } = req.query;
        const odds = await oddsService.getOdds(sport, regions || "us", markets || "h2h,spreads,totals");
        res.json(odds);
    } catch (error) {
        console.error(`Error fetching odds for ${req.params.sport}:`, error);
        res.status(500).json({
            error: `Failed to fetch odds for ${req.params.sport}`
        });
    }
});
// Get odds for multiple sports
router.get("/odds", async (req, res)=>{
    try {
        const { sports , regions , markets  } = req.query;
        if (!sports) {
            return res.status(400).json({
                error: "Sports parameter is required"
            });
        }
        const sportsList = sports.split(",");
        const odds = await oddsService.getMultiSportOdds(sportsList, regions || "us", markets || "h2h,spreads,totals");
        res.json(odds);
    } catch (error) {
        console.error("Error fetching multi-sport odds:", error);
        res.status(500).json({
            error: "Failed to fetch odds data"
        });
    }
});
// Get formatted data for the betting board
router.get("/betting-board", async (req, res)=>{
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
        res.json(boardData);
    } catch (error) {
        console.error("Error fetching betting board data:", error);
        res.status(500).json({
            error: "Failed to fetch betting board data"
        });
    }
});
module.exports = router;


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [960], () => (__webpack_exec__(4172)));
module.exports = __webpack_exports__;

})();