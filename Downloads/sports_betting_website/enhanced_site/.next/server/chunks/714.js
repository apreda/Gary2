"use strict";
exports.id = 714;
exports.ids = [714];
exports.modules = {

/***/ 9714:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);


// Component for animated counters (for numbers that count up)
const AnimatedCounter = ({ value , duration =1000 , prefix ="" , suffix =""  })=>{
    const { 0: count , 1: setCount  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        let start = 0;
        const end = parseInt(value);
        // Make sure we don't exceed the end value
        if (start === end) return;
        // Calculate step time based on duration and difference
        const totalSteps = 20;
        const incrementTime = duration / totalSteps;
        // Counter animation
        let timer = setInterval(()=>{
            start += Math.ceil(end / totalSteps);
            setCount(start);
            // If we've reached or exceeded the end value, clear interval and set final value
            if (start >= end) {
                clearInterval(timer);
                setCount(end);
            }
        }, incrementTime);
        // Cleanup
        return ()=>{
            clearInterval(timer);
        };
    }, [
        value,
        duration
    ]);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
        children: [
            prefix,
            count.toLocaleString(),
            suffix
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AnimatedCounter);


/***/ })

};
;