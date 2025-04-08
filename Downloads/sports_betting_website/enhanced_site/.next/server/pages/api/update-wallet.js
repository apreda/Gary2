"use strict";
(() => {
var exports = {};
exports.id = 556;
exports.ids = [556];
exports.modules = {

/***/ 2167:
/***/ ((module) => {

module.exports = require("axios");

/***/ }),

/***/ 9648:
/***/ ((module) => {

module.exports = import("axios");;

/***/ }),

/***/ 7916:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3199);
/* harmony import */ var _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__);
// API endpoint for updating wallet with bet results

async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }
    try {
        const { betId , isWin , walletData  } = req.body;
        if (!betId || isWin === undefined || !walletData) {
            return res.status(400).json({
                success: false,
                message: "Missing required parameters: betId, isWin, walletData"
            });
        }
        // Initialize the algorithm
        const algorithm = new _services_betting_algorithm__WEBPACK_IMPORTED_MODULE_0__.SportsBettingAlgorithm();
        // Update wallet with bet result
        const updatedWallet = algorithm.updateWalletWithResult(req.body.bet, isWin, walletData);
        // Return updated wallet data
        res.status(200).json({
            success: true,
            walletData: updatedWallet
        });
    } catch (error) {
        console.error("Error updating wallet:", error);
        res.status(500).json({
            success: false,
            error: "Failed to update wallet",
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
var __webpack_exports__ = __webpack_require__.X(0, [960,533,199], () => (__webpack_exec__(7916)));
module.exports = __webpack_exports__;

})();