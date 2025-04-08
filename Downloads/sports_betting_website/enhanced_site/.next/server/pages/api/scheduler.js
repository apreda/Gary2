"use strict";
(() => {
var exports = {};
exports.id = 815;
exports.ids = [815];
exports.modules = {

/***/ 2167:
/***/ ((module) => {

module.exports = require("axios");

/***/ }),

/***/ 8311:
/***/ ((module) => {

module.exports = require("node-cron");

/***/ }),

/***/ 9648:
/***/ ((module) => {

module.exports = import("axios");;

/***/ }),

/***/ 2632:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _services_PicksScheduler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5091);
/* harmony import */ var _services_PicksScheduler__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_services_PicksScheduler__WEBPACK_IMPORTED_MODULE_0__);
// API endpoint for initializing the picks scheduler

// Singleton instance of the scheduler
let schedulerInstance = null;
async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }
    try {
        const { action  } = req.body;
        if (!action) {
            return res.status(400).json({
                success: false,
                message: "Missing required parameter: action"
            });
        }
        // Initialize scheduler if not already initialized
        if (!schedulerInstance) {
            schedulerInstance = new (_services_PicksScheduler__WEBPACK_IMPORTED_MODULE_0___default())({
                oddsApiKey: process.env.ODDS_API_KEY || "YOUR_ODDS_API_KEY",
                deepSeekApiKey: process.env.DEEPSEEK_API_KEY || "sk-e152033b0df24da6ad23ae1f0eeb3c99",
                initialBankroll: 100000,
                pickCount: 3,
                cronSchedule: "0 9 * * *" // 9am daily
            });
        }
        let result = null;
        // Handle different actions
        switch(action){
            case "start":
                result = schedulerInstance.start();
                break;
            case "stop":
                result = schedulerInstance.stop();
                break;
            case "run_now":
                result = await schedulerInstance.runNow();
                break;
            case "get_status":
                result = {
                    isRunning: schedulerInstance.isRunning,
                    lastRunTime: schedulerInstance.getLastRunTime(),
                    lastGeneratedPicks: schedulerInstance.getLastGeneratedPicks()
                };
                break;
            default:
                return res.status(400).json({
                    success: false,
                    message: `Invalid action: ${action}. Valid actions are: start, stop, run_now, get_status`
                });
        }
        // Return result
        res.status(200).json({
            success: true,
            action,
            result
        });
    } catch (error) {
        console.error("Error handling scheduler action:", error);
        res.status(500).json({
            success: false,
            error: "Failed to handle scheduler action",
            message: error.message
        });
    }
}


/***/ }),

/***/ 5091:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Scheduler for Gary's Daily Picks
// This module handles the automated scheduling of daily pick generation

const cron = __webpack_require__(8311);
const { SportsBettingAlgorithm  } = __webpack_require__(3199);
class PicksScheduler {
    constructor(config = {}){
        this.config = {
            oddsApiKey: config.oddsApiKey || process.env.ODDS_API_KEY || "YOUR_ODDS_API_KEY",
            deepSeekApiKey: config.deepSeekApiKey || process.env.DEEPSEEK_API_KEY || "sk-e152033b0df24da6ad23ae1f0eeb3c99",
            initialBankroll: config.initialBankroll || 100000,
            pickCount: config.pickCount || 3,
            cronSchedule: config.cronSchedule || "0 9 * * *",
            ...config
        };
        this.algorithm = new SportsBettingAlgorithm({
            oddsApiKey: this.config.oddsApiKey,
            deepSeekApiKey: this.config.deepSeekApiKey,
            initialBankroll: this.config.initialBankroll,
            pickCount: this.config.pickCount
        });
        this.job = null;
        this.lastRunTime = null;
        this.lastGeneratedPicks = null;
        this.isRunning = false;
    }
    /**
   * Start the scheduler
   * @returns {boolean} Success status
   */ start() {
        try {
            console.log(`Starting picks scheduler with schedule: ${this.config.cronSchedule}`);
            // Schedule the job
            this.job = cron.schedule(this.config.cronSchedule, async ()=>{
                await this.generateDailyPicks();
            });
            console.log("Picks scheduler started successfully");
            return true;
        } catch (error) {
            console.error("Error starting picks scheduler:", error);
            return false;
        }
    }
    /**
   * Stop the scheduler
   * @returns {boolean} Success status
   */ stop() {
        try {
            if (this.job) {
                this.job.stop();
                console.log("Picks scheduler stopped");
            }
            return true;
        } catch (error) {
            console.error("Error stopping picks scheduler:", error);
            return false;
        }
    }
    /**
   * Generate daily picks
   * @returns {Promise<Array>} Generated picks
   */ async generateDailyPicks() {
        try {
            if (this.isRunning) {
                console.log("Pick generation already in progress, skipping");
                return null;
            }
            this.isRunning = true;
            console.log("Generating daily picks...");
            // Generate picks using the algorithm
            const picks = await this.algorithm.generate_betting_recommendations();
            // Update state
            this.lastRunTime = new Date();
            this.lastGeneratedPicks = picks;
            this.isRunning = false;
            console.log(`Generated ${picks.length} daily picks successfully`);
            // Store picks in database or file system
            await this.storePicks(picks);
            return picks;
        } catch (error) {
            console.error("Error generating daily picks:", error);
            this.isRunning = false;
            return null;
        }
    }
    /**
   * Store picks in database or file system
   * @param {Array} picks - Generated picks
   * @returns {Promise<boolean>} Success status
   */ async storePicks(picks) {
        try {
            // In a real implementation, this would store picks in a database
            // For now, we'll just log them
            console.log("Storing picks:", JSON.stringify(picks, null, 2));
            // Create a record with timestamp
            const record = {
                timestamp: new Date().toISOString(),
                picks
            };
            // In a real implementation, we would save this record
            return true;
        } catch (error) {
            console.error("Error storing picks:", error);
            return false;
        }
    }
    /**
   * Get the last generated picks
   * @returns {Array} Last generated picks
   */ getLastGeneratedPicks() {
        return this.lastGeneratedPicks;
    }
    /**
   * Get the last run time
   * @returns {Date} Last run time
   */ getLastRunTime() {
        return this.lastRunTime;
    }
    /**
   * Run the pick generation immediately
   * @returns {Promise<Array>} Generated picks
   */ async runNow() {
        return await this.generateDailyPicks();
    }
}
module.exports = PicksScheduler;


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [960,533,199], () => (__webpack_exec__(2632)));
module.exports = __webpack_exports__;

})();