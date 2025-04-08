"use strict";
(() => {
var exports = {};
exports.id = 591;
exports.ids = [591];
exports.modules = {

/***/ 9648:
/***/ ((module) => {

module.exports = import("axios");;

/***/ }),

/***/ 7016:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _services_DeepSeekClient__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6405);
/* harmony import */ var _services_MockPicksData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5685);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_services_DeepSeekClient__WEBPACK_IMPORTED_MODULE_0__]);
_services_DeepSeekClient__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];
// API handler for DeepSeek-powered picks generation with enhanced error handling


// Real DeepSeek API key provided by the user
const DEEPSEEK_API_KEY = "sk-e152033b0df24da6ad23ae1f0eeb3c99";
async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }
    try {
        const { sport , betType , riskLevel  } = req.body;
        if (!sport || !betType || !riskLevel) {
            return res.status(400).json({
                error: "Missing required parameters",
                details: {
                    sport: sport ? "valid" : "missing",
                    betType: betType ? "valid" : "missing",
                    riskLevel: riskLevel ? "valid" : "missing"
                }
            });
        }
        // Validate sport
        const validSports = [
            "NBA",
            "MLB",
            "NFL",
            "NHL",
            "UFC",
            "Soccer",
            "CBB",
            "Golf"
        ];
        if (!validSports.includes(sport)) {
            return res.status(400).json({
                error: "Invalid sport parameter",
                validOptions: validSports
            });
        }
        // Validate bet type
        const validBetTypes = [
            "Spread",
            "Moneyline",
            "Over/Under",
            "Player Prop",
            "Game Prop",
            "Parlay"
        ];
        if (!validBetTypes.includes(betType)) {
            return res.status(400).json({
                error: "Invalid betType parameter",
                validOptions: validBetTypes
            });
        }
        // Validate risk level
        const validRiskLevels = [
            "Low",
            "Medium",
            "High",
            "Degen"
        ];
        if (!validRiskLevels.includes(riskLevel)) {
            return res.status(400).json({
                error: "Invalid riskLevel parameter",
                validOptions: validRiskLevels
            });
        }
        const deepseekClient = new _services_DeepSeekClient__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Z(DEEPSEEK_API_KEY);
        try {
            // Set a timeout for the entire operation
            const timeoutPromise = new Promise((_, reject)=>{
                setTimeout(()=>reject(new Error("Operation timed out after 20 seconds")), 20000);
            });
            // Attempt to generate pick using DeepSeek API with timeout
            const pickPromise = deepseekClient.generatePick({
                sport,
                betType,
                riskLevel
            });
            // Race between the API call and the timeout
            const pickData = await Promise.race([
                pickPromise,
                timeoutPromise
            ]);
            // Parse the JSON string response from DeepSeek
            let parsedPick;
            try {
                parsedPick = typeof pickData === "string" ? JSON.parse(pickData) : pickData;
            } catch (parseError) {
                console.error("Error parsing DeepSeek response:", parseError);
                throw new Error("Invalid response format from DeepSeek API");
            }
            // Validate the response has required fields
            const requiredFields = [
                "matchup",
                "pick",
                "odds",
                "confidence",
                "analysis"
            ];
            const missingFields = requiredFields.filter((field)=>!parsedPick[field]);
            if (missingFields.length > 0) {
                console.error("DeepSeek response missing required fields:", missingFields);
                throw new Error(`DeepSeek response missing required fields: ${missingFields.join(", ")}`);
            }
            return res.status(200).json({
                ...parsedPick,
                _source: "deepseek",
                _generated: new Date().toISOString()
            });
        } catch (apiError) {
            console.error("DeepSeek API error, falling back to mock data:", apiError);
            // Fallback to mock data if API fails
            const mockPick = (0,_services_MockPicksData__WEBPACK_IMPORTED_MODULE_1__/* .getMockPick */ .H)(sport, betType, riskLevel);
            return res.status(200).json({
                ...mockPick,
                _source: "mock",
                _error: apiError.message,
                _generated: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error("Error generating pick:", error);
        return res.status(500).json({
            error: "Failed to generate pick",
            message: error.message,
            timestamp: new Date().toISOString()
        });
    }
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [533], () => (__webpack_exec__(7016)));
module.exports = __webpack_exports__;

})();