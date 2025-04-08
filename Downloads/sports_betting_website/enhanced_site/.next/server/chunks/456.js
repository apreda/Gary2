"use strict";
exports.id = 456;
exports.ids = [456];
exports.modules = {

/***/ 7456:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ components_OptimizedSection)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
;// CONCATENATED MODULE: ./hooks/useIntersectionObserver.js

// Intersection Observer hook for lazy loading elements when they come into view
const useIntersectionObserver = (options = {})=>{
    const { 0: ref , 1: setRef  } = (0,external_react_.useState)(null);
    const { 0: isVisible , 1: setIsVisible  } = (0,external_react_.useState)(false);
    (0,external_react_.useEffect)(()=>{
        if (!ref) return;
        const observer = new IntersectionObserver(([entry])=>{
            // Update state when intersection status changes
            setIsVisible(entry.isIntersecting);
            // If we only want to detect when element enters viewport once
            if (entry.isIntersecting && options.once) {
                observer.unobserve(ref);
            }
        }, {
            root: options.root || null,
            rootMargin: options.rootMargin || "0px",
            threshold: options.threshold || 0.1
        });
        observer.observe(ref);
        // Cleanup function
        return ()=>{
            if (ref) {
                observer.unobserve(ref);
            }
        };
    }, [
        ref,
        options.root,
        options.rootMargin,
        options.threshold,
        options.once
    ]);
    return {
        ref: setRef,
        isVisible
    };
};
/* harmony default export */ const hooks_useIntersectionObserver = (useIntersectionObserver);

;// CONCATENATED MODULE: ./components/OptimizedSection.js



// Optimized component for loading content with animations
const OptimizedSection = ({ children , className ="" , animation ="fade-in" , delay =0 , threshold =0.1 , rootMargin ="0px" , once =true  })=>{
    const { 0: isClient , 1: setIsClient  } = (0,external_react_.useState)(false);
    const { ref , isVisible  } = hooks_useIntersectionObserver({
        threshold,
        rootMargin,
        once
    });
    // Handle SSR
    (0,external_react_.useEffect)(()=>{
        setIsClient(true);
    }, []);
    // Apply animation class only after component is mounted
    const animationClass = isClient && isVisible ? animation : "";
    // Apply delay style if specified
    const delayStyle = delay > 0 ? {
        animationDelay: `${delay}ms`
    } : {};
    return /*#__PURE__*/ jsx_runtime_.jsx("div", {
        ref: ref,
        className: `${className} ${animationClass}`,
        style: delayStyle,
        children: children
    });
};
/* harmony default export */ const components_OptimizedSection = (OptimizedSection);


/***/ })

};
;