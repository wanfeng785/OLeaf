var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function k(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var A=/\/+/g;function j(e,t){return typeof e==`object`&&e&&e.key!=null?k(``+e.key):t.toString(36)}function M(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+j(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(A,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(A,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+j(a,u),c+=N(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+j(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(M(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var F=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},I={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=I,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,F)}catch(e){F(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.8`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),h=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),E=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),O=Symbol.for(`react.lazy`),k=Symbol.for(`react.activity`),A=Symbol.for(`react.memo_cache_sentinel`),j=Symbol.iterator;function M(e){return typeof e!=`object`||!e?null:(e=j&&e[j]||e[`@@iterator`],typeof e==`function`?e:null)}var N=Symbol.for(`react.client.reference`);function P(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===N?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case E:return`SuspenseList`;case k:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?P(e.type)||`Memo`:t;case O:t=e._payload,e=e._init;try{return P(e(t))}catch{}}return null}var ee=Array.isArray,F=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},ne=[],re=-1;function ie(e){return{current:e}}function L(e){0>re||(e.current=ne[re],ne[re]=null,re--)}function R(e,t){re++,ne[re]=e.current,e.current=t}var ae=ie(null),oe=ie(null),se=ie(null),ce=ie(null);function le(e,t){switch(R(se,t),R(oe,e),R(ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Kd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Kd(t),e=qd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}L(ae),R(ae,e)}function ue(){L(ae),L(oe),L(se)}function de(e){e.memoizedState!==null&&R(ce,e);var t=ae.current,n=qd(t,e.type);t!==n&&(R(oe,e),R(ae,n))}function fe(e){oe.current===e&&(L(ae),L(oe)),ce.current===e&&(L(ce),tp._currentValue=te)}var pe,me;function he(e){if(pe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);pe=t&&t[1]||``,me=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+pe+e+me}var ge=!1;function _e(e,t){if(!e||ge)return``;ge=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ge=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?he(n):``}function ve(e,t){switch(e.tag){case 26:case 27:case 5:return he(e.type);case 16:return he(`Lazy`);case 13:return e.child!==t&&t!==null?he(`Suspense Fallback`):he(`Suspense`);case 19:return he(`SuspenseList`);case 0:case 15:return _e(e.type,!1);case 11:return _e(e.type.render,!1);case 1:return _e(e.type,!0);case 31:return he(`Activity`);default:return``}}function ye(e){try{var t=``,n=null;do t+=ve(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var be=Object.prototype.hasOwnProperty,xe=t.unstable_scheduleCallback,Se=t.unstable_cancelCallback,Ce=t.unstable_shouldYield,we=t.unstable_requestPaint,Te=t.unstable_now,Ee=t.unstable_getCurrentPriorityLevel,De=t.unstable_ImmediatePriority,Oe=t.unstable_UserBlockingPriority,ke=t.unstable_NormalPriority,Ae=t.unstable_LowPriority,je=t.unstable_IdlePriority,Me=t.log,Ne=t.unstable_setDisableYieldValue,Pe=null,Fe=null;function Ie(e){if(typeof Me==`function`&&Ne(e),Fe&&typeof Fe.setStrictMode==`function`)try{Fe.setStrictMode(Pe,e)}catch{}}var Le=Math.clz32?Math.clz32:Be,Re=Math.log,ze=Math.LN2;function Be(e){return e>>>=0,e===0?32:31-(Re(e)/ze|0)|0}var Ve=256,He=262144,Ue=4194304;function We(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ge(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=We(n))):i=We(o):i=We(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=We(n))):i=We(o)):i=We(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Ke(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qe(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Je(){var e=Ue;return Ue<<=1,!(Ue&62914560)&&(Ue=4194304),e}function Ye(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Xe(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ze(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Le(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Qe(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Qe(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Le(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function $e(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Le(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function et(e,t){var n=t&-t;return n=n&42?1:tt(n),(n&(e.suspendedLanes|t))===0?n:0}function tt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function rt(){var e=I.p;return e===0?(e=window.event,e===void 0?32:_p(e.type)):e}function it(e,t){var n=I.p;try{return I.p=e,t()}finally{I.p=n}}var at=Math.random().toString(36).slice(2),ot=`__reactFiber$`+at,st=`__reactProps$`+at,ct=`__reactContainer$`+at,lt=`__reactEvents$`+at,ut=`__reactListeners$`+at,dt=`__reactHandles$`+at,ft=`__reactResources$`+at,pt=`__reactMarker$`+at;function mt(e){delete e[ot],delete e[st],delete e[lt],delete e[ut],delete e[dt]}function ht(e){var t=e[ot];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ct]||n[ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=gf(e);e!==null;){if(n=e[ot])return n;e=gf(e)}return t}e=n,n=e.parentNode}return null}function gt(e){if(e=e[ot]||e[ct]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _t(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function vt(e){var t=e[ft];return t||=e[ft]={hoistableStyles:new Map,hoistableScripts:new Map},t}function yt(e){e[pt]=!0}var bt=new Set,xt={};function St(e,t){Ct(e,t),Ct(e+`Capture`,t)}function Ct(e,t){for(xt[e]=t,e=0;e<t.length;e++)bt.add(t[e])}var wt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Tt={},Et={};function Dt(e){return be.call(Et,e)?!0:be.call(Tt,e)?!1:wt.test(e)?Et[e]=!0:(Tt[e]=!0,!1)}function Ot(e,t,n){if(Dt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function kt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function At(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function jt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Mt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Nt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pt(e){if(!e._valueTracker){var t=Mt(e)?`checked`:`value`;e._valueTracker=Nt(e,t,``+e[t])}}function Ft(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Mt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function It(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Lt=/[\n"\\]/g;function Rt(e){return e.replace(Lt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function zt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+jt(t)):e.value!==``+jt(t)&&(e.value=``+jt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Vt(e,o,jt(n)):Vt(e,o,jt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+jt(s):e.removeAttribute(`name`)}function Bt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Pt(e);return}n=n==null?``:``+jt(n),t=t==null?n:``+jt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Pt(e)}function Vt(e,t,n){t===`number`&&It(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Ht(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+jt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Ut(e,t,n){if(t!=null&&(t=``+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+jt(n)}function Wt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ee(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=jt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Pt(e)}function Gt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Kt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function qt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Kt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Jt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&qt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&qt(e,o,t[o])}function Yt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Xt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Zt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qt(e){return Zt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function $t(){}var en=null;function tn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nn=null,rn=null;function an(e){var t=gt(e);if(t&&(e=t.stateNode)){var n=e[st]||null;a:switch(e=t.stateNode,t.type){case`input`:if(zt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Rt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[st]||null;if(!a)throw Error(i(90));zt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ft(r)}break a;case`textarea`:Ut(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Ht(e,!!n.multiple,t,!1)}}}var on=!1;function sn(e,t,n){if(on)return e(t,n);on=!0;try{return e(t)}finally{if(on=!1,(nn!==null||rn!==null)&&(Cu(),nn&&(t=nn,e=rn,rn=nn=null,an(t),e)))for(t=0;t<e.length;t++)an(e[t])}}function cn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[st]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ln=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),un=!1;if(ln)try{var dn={};Object.defineProperty(dn,"passive",{get:function(){un=!0}}),window.addEventListener(`test`,dn,dn),window.removeEventListener(`test`,dn,dn)}catch{un=!1}var fn=null,pn=null,mn=null;function hn(){if(mn)return mn;var e,t=pn,n=t.length,r,i=`value`in fn?fn.value:fn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return mn=i.slice(e,1<r?1-r:void 0)}function gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _n(){return!0}function vn(){return!1}function yn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?_n:vn,this.isPropagationStopped=vn,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=_n)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=_n)},persist:function(){},isPersistent:_n}),t}var bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xn=yn(bn),Sn=m({},bn,{view:0,detail:0}),Cn=yn(Sn),wn,z,Tn,En=m({},Sn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ln,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Tn&&(Tn&&e.type===`mousemove`?(wn=e.screenX-Tn.screenX,z=e.screenY-Tn.screenY):z=wn=0,Tn=e),wn)},movementY:function(e){return`movementY`in e?e.movementY:z}}),Dn=yn(En),On=yn(m({},En,{dataTransfer:0})),kn=yn(m({},Sn,{relatedTarget:0})),An=yn(m({},bn,{animationName:0,elapsedTime:0,pseudoElement:0})),jn=yn(m({},bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Mn=yn(m({},bn,{data:0})),Nn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Pn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Fn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function In(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fn[e])?!!t[e]:!1}function Ln(){return In}var B=yn(m({},Sn,{key:function(e){if(e.key){var t=Nn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Pn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ln,charCode:function(e){return e.type===`keypress`?gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Rn=yn(m({},En,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),zn=yn(m({},Sn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ln})),Bn=yn(m({},bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Vn=yn(m({},En,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Hn=yn(m({},bn,{newState:0,oldState:0})),Un=[9,13,27,32],Wn=ln&&`CompositionEvent`in window,Gn=null;ln&&`documentMode`in document&&(Gn=document.documentMode);var Kn=ln&&`TextEvent`in window&&!Gn,qn=ln&&(!Wn||Gn&&8<Gn&&11>=Gn),Jn=` `,Yn=!1;function Xn(e,t){switch(e){case`keyup`:return Un.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Zn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Qn=!1;function $n(e,t){switch(e){case`compositionend`:return Zn(t);case`keypress`:return t.which===32?(Yn=!0,Jn):null;case`textInput`:return e=t.data,e===Jn&&Yn?null:e;default:return null}}function er(e,t){if(Qn)return e===`compositionend`||!Wn&&Xn(e,t)?(e=hn(),mn=pn=fn=null,Qn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return qn&&t.locale!==`ko`?null:t.data;default:return null}}var tr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!tr[e.type]:t===`textarea`}function rr(e,t,n,r){nn?rn?rn.push(r):rn=[r]:nn=r,t=Ad(t,`onChange`),0<t.length&&(n=new xn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ir=null,ar=null;function or(e){Cd(e,0)}function sr(e){if(Ft(_t(e)))return e}function cr(e,t){if(e===`change`)return t}var lr=!1;if(ln){var ur;if(ln){var dr=`oninput`in document;if(!dr){var fr=document.createElement(`div`);fr.setAttribute(`oninput`,`return;`),dr=typeof fr.oninput==`function`}ur=dr}else ur=!1;lr=ur&&(!document.documentMode||9<document.documentMode)}function pr(){ir&&(ir.detachEvent(`onpropertychange`,mr),ar=ir=null)}function mr(e){if(e.propertyName===`value`&&sr(ar)){var t=[];rr(t,ar,e,tn(e)),sn(or,t)}}function hr(e,t,n){e===`focusin`?(pr(),ir=t,ar=n,ir.attachEvent(`onpropertychange`,mr)):e===`focusout`&&pr()}function gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return sr(ar)}function _r(e,t){if(e===`click`)return sr(t)}function vr(e,t){if(e===`input`||e===`change`)return sr(t)}function yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var br=typeof Object.is==`function`?Object.is:yr;function xr(e,t){if(br(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!be.call(t,i)||!br(e[i],t[i]))return!1}return!0}function Sr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cr(e,t){var n=Sr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Sr(n)}}function wr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=It(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=It(e.document)}return t}function Er(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Dr=ln&&`documentMode`in document&&11>=document.documentMode,Or=null,kr=null,Ar=null,jr=!1;function Mr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jr||Or==null||Or!==It(r)||(r=Or,`selectionStart`in r&&Er(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ar&&xr(Ar,r)||(Ar=r,r=Ad(kr,`onSelect`),0<r.length&&(t=new xn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Or)))}function Nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Pr={animationend:Nr(`Animation`,`AnimationEnd`),animationiteration:Nr(`Animation`,`AnimationIteration`),animationstart:Nr(`Animation`,`AnimationStart`),transitionrun:Nr(`Transition`,`TransitionRun`),transitionstart:Nr(`Transition`,`TransitionStart`),transitioncancel:Nr(`Transition`,`TransitionCancel`),transitionend:Nr(`Transition`,`TransitionEnd`)},Fr={},Ir={};ln&&(Ir=document.createElement(`div`).style,`AnimationEvent`in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),`TransitionEvent`in window||delete Pr.transitionend.transition);function Lr(e){if(Fr[e])return Fr[e];if(!Pr[e])return e;var t=Pr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ir)return Fr[e]=t[n];return e}var Rr=Lr(`animationend`),zr=Lr(`animationiteration`),Br=Lr(`animationstart`),Vr=Lr(`transitionrun`),Hr=Lr(`transitionstart`),Ur=Lr(`transitioncancel`),Wr=Lr(`transitionend`),Gr=new Map,Kr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Kr.push(`scrollEnd`);function qr(e,t){Gr.set(e,t),St(t,[e])}var Jr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Yr=[],Xr=0,Zr=0;function Qr(){for(var e=Xr,t=Zr=Xr=0;t<e;){var n=Yr[t];Yr[t++]=null;var r=Yr[t];Yr[t++]=null;var i=Yr[t];Yr[t++]=null;var a=Yr[t];if(Yr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ni(n,i,a)}}function $r(e,t,n,r){Yr[Xr++]=e,Yr[Xr++]=t,Yr[Xr++]=n,Yr[Xr++]=r,Zr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ei(e,t,n,r){return $r(e,t,n,r),ri(e)}function ti(e,t){return $r(e,null,null,t),ri(e)}function ni(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Le(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ri(e){if(50<mu)throw mu=0,hu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ii={};function ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(e,t,n,r){return new ai(e,t,n,r)}function si(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,t){var n=e.alternate;return n===null?(n=oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function li(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)si(e)&&(s=1);else if(typeof e==`string`)s=qf(e,n,ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case k:return e=oi(31,n,t,a),e.elementType=k,e.lanes=o,e;case y:return di(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=oi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=oi(13,n,t,a),e.elementType=T,e.lanes=o,e;case E:return e=oi(19,n,t,a),e.elementType=E,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case D:s=14;break a;case O:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=oi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function di(e,t,n,r){return e=oi(7,e,r,t),e.lanes=n,e}function fi(e,t,n){return e=oi(6,e,null,t),e.lanes=n,e}function pi(e){var t=oi(18,null,null,0);return t.stateNode=e,t}function mi(e,t,n){return t=oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hi=new WeakMap;function gi(e,t){if(typeof e==`object`&&e){var n=hi.get(e);return n===void 0?(t={value:e,source:t,stack:ye(t)},hi.set(e,t),t):n}return{value:e,source:t,stack:ye(t)}}var _i=[],vi=0,yi=null,bi=0,xi=[],Si=0,Ci=null,wi=1,Ti=``;function Ei(e,t){_i[vi++]=bi,_i[vi++]=yi,yi=e,bi=t}function Di(e,t,n){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,Ci=e;var r=wi;e=Ti;var i=32-Le(r)-1;r&=~(1<<i),n+=1;var a=32-Le(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,wi=1<<32-Le(t)+i|n<<i|r,Ti=a+e}else wi=1<<a|n<<i|r,Ti=e}function Oi(e){e.return!==null&&(Ei(e,1),Di(e,1,0))}function ki(e){for(;e===yi;)yi=_i[--vi],_i[vi]=null,bi=_i[--vi],_i[vi]=null;for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,Ti=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null}function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,wi=t.id,Ti=t.overflow,Ci=e}var ji=null,Mi=null,V=!1,Ni=null,Pi=!1,Fi=Error(i(519));function Ii(e){throw Hi(gi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Fi}function Li(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ot]=e,t[st]=r,n){case`dialog`:J(`cancel`,t),J(`close`,t);break;case`iframe`:case`object`:case`embed`:J(`load`,t);break;case`video`:case`audio`:for(n=0;n<xd.length;n++)J(xd[n],t);break;case`source`:J(`error`,t);break;case`img`:case`image`:case`link`:J(`error`,t),J(`load`,t);break;case`details`:J(`toggle`,t);break;case`input`:J(`invalid`,t),Bt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:J(`invalid`,t);break;case`textarea`:J(`invalid`,t),Wt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Id(t.textContent,n)?(r.popover!=null&&(J(`beforetoggle`,t),J(`toggle`,t)),r.onScroll!=null&&J(`scroll`,t),r.onScrollEnd!=null&&J(`scrollend`,t),r.onClick!=null&&(t.onclick=$t),t=!0):t=!1,t||Ii(e,!0)}function Ri(e){for(ji=e.return;ji;)switch(ji.tag){case 5:case 31:case 13:Pi=!1;return;case 27:case 3:Pi=!0;return;default:ji=ji.return}}function zi(e){if(e!==ji)return!1;if(!V)return Ri(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Jd(e.type,e.memoizedProps)),n=!n),n&&Mi&&Ii(e),Ri(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Mi=hf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Mi=hf(e)}else t===27?(t=Mi,nf(e.type)?(e=mf,mf=null,Mi=e):Mi=t):Mi=ji?pf(e.stateNode.nextSibling):null;return!0}function Bi(){Mi=ji=null,V=!1}function Vi(){var e=Ni;return e!==null&&(eu===null?eu=e:eu.push.apply(eu,e),Ni=null),e}function Hi(e){Ni===null?Ni=[e]:Ni.push(e)}var Ui=ie(null),Wi=null,Gi=null;function Ki(e,t,n){R(Ui,t._currentValue),t._currentValue=n}function qi(e){e._currentValue=Ui.current,L(Ui)}function Ji(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Yi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ji(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ji(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Xi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;br(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ce.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[tp]:e.push(tp))}a=a.return}e!==null&&Yi(t,e,n,r),t.flags|=262144}function Zi(e){for(e=e.firstContext;e!==null;){if(!br(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qi(e){Wi=e,Gi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $i(e){return ta(Wi,e)}function ea(e,t){return Wi===null&&Qi(e),ta(e,t)}function ta(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Gi===null){if(e===null)throw Error(i(308));Gi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Gi=Gi.next=t;return n}var na=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ra=t.unstable_scheduleCallback,ia=t.unstable_NormalPriority,H={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function aa(){return{controller:new na,data:new Map,refCount:0}}function oa(e){e.refCount--,e.refCount===0&&ra(ia,function(){e.controller.abort()})}var sa=null,ca=0,la=0,ua=null;function da(e,t){if(sa===null){var n=sa=[];ca=0,la=hd(),ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ca++,t.then(fa,fa),t}function fa(){if(--ca===0&&sa!==null){ua!==null&&(ua.status=`fulfilled`);var e=sa;sa=null,la=0,ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ma=F.S;F.S=function(e,t){ru=Te(),typeof t==`object`&&t&&typeof t.then==`function`&&da(e,t),ma!==null&&ma(e,t)};var ha=ie(null);function ga(){var e=ha.current;return e===null?Bl.pooledCache:e}function _a(e,t){t===null?R(ha,ha.current):R(ha,t.pool)}function va(){var e=ga();return e===null?null:{parent:H._currentValue,pool:e}}var ya=Error(i(460)),ba=Error(i(474)),xa=Error(i(542)),Sa={then:function(){}};function Ca(e){return e=e.status,e===`fulfilled`||e===`rejected`}function wa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then($t,$t),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e;default:if(typeof t.status==`string`)t.then($t,$t);else{if(e=Bl,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e}throw Ea=t,ya}}function Ta(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ea=e,ya):e}}var Ea=null;function Da(){if(Ea===null)throw Error(i(459));var e=Ea;return Ea=null,e}function Oa(e){if(e===ya||e===xa)throw Error(i(483))}var ka=null,Aa=0;function ja(e){var t=Aa;return Aa+=1,ka===null&&(ka=[]),wa(ka,e,t)}function Ma(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Na(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Pa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ci(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=fi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===O&&Ta(i)===t.type)?(t=a(t,n.props),Ma(t,n),t.return=e,t):(t=ui(n.type,n.key,n.props,null,e.mode,r),Ma(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=mi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=di(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ui(t.type,t.key,t.props,null,e.mode,n),Ma(n,t),n.return=e,n;case v:return t=mi(t,e.mode,n),t.return=e,t;case O:return t=Ta(t),f(e,t,n)}if(ee(t)||M(t))return t=di(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ja(t),n);if(t.$$typeof===C)return f(e,ea(e,t),n);Na(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case O:return n=Ta(n),p(e,t,n,r)}if(ee(n)||M(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ja(n),r);if(n.$$typeof===C)return p(e,t,ea(e,n),r);Na(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case O:return r=Ta(r),m(e,t,n,r,i)}if(ee(r)||M(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ja(r),i);if(r.$$typeof===C)return m(e,t,n,ea(t,r),i);Na(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Ei(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return V&&Ei(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Ei(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),V&&Ei(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return V&&Ei(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),V&&Ei(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===O&&Ta(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ma(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=di(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ui(o.type,o.key,o.props,null,e.mode,c),Ma(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=mi(o,e.mode,c),c.return=e,e=c}return s(e);case O:return o=Ta(o),b(e,r,o,c)}if(ee(o))return h(e,r,o,c);if(M(o)){if(l=M(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,ja(o),c);if(o.$$typeof===C)return b(e,r,ea(e,o),c);Na(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=fi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Aa=0;var i=b(e,t,n,r);return ka=null,i}catch(t){if(t===ya||t===xa)throw t;var a=oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Fa=Pa(!0),Ia=Pa(!1),La=!1;function Ra(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function za(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Va(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ri(e),ni(e,null,n),t}return $r(e,r,t,n),ri(e)}function Ha(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,$e(e,n)}}function U(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ua=!1;function Wa(){if(Ua){var e=ua;if(e!==null)throw e}}function Ga(e,t,n,r){Ua=!1;var i=e.updateQueue;La=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===la&&(Ua=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:La=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Jl|=o,e.lanes=o,e.memoizedState=d}}function Ka(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function qa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ka(n[e],t)}var Ja=ie(null),Ya=ie(0);function Xa(e,t){e=Kl,R(Ya,e),R(Ja,t),Kl=e|t.baseLanes}function Za(){R(Ya,Kl),R(Ja,Ja.current)}function Qa(){Kl=Ya.current,L(Ja),L(Ya)}var $a=ie(null),eo=null;function to(e){var t=e.alternate;R(oo,oo.current&1),R($a,e),eo===null&&(t===null||Ja.current!==null||t.memoizedState!==null)&&(eo=e)}function no(e){R(oo,oo.current),R($a,e),eo===null&&(eo=e)}function ro(e){e.tag===22?(R(oo,oo.current),R($a,e),eo===null&&(eo=e)):io(e)}function io(){R(oo,oo.current),R($a,$a.current)}function ao(e){L($a),eo===e&&(eo=null),L(oo)}var oo=ie(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||uf(n)||df(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var co=0,W=null,lo=null,uo=null,fo=!1,po=!1,mo=!1,ho=0,go=0,_o=null,vo=0;function yo(){throw Error(i(321))}function bo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!br(e[n],t[n]))return!1;return!0}function xo(e,t,n,r,i,a){return co=a,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Rs:zs,mo=!1,a=n(r,i),mo=!1,po&&(a=Co(t,n,r,i)),So(e),a}function So(e){F.H=Ls;var t=lo!==null&&lo.next!==null;if(co=0,uo=lo=W=null,fo=!1,go=0,_o=null,t)throw Error(i(300));e===null||nc||(e=e.dependencies,e!==null&&Zi(e)&&(nc=!0))}function Co(e,t,n,r){W=e;var a=0;do{if(po&&(_o=null),go=0,po=!1,25<=a)throw Error(i(301));if(a+=1,uo=lo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}F.H=Bs,o=t(n,r)}while(po);return o}function wo(){var e=F.H,t=e.useState()[0];return t=typeof t.then==`function`?jo(t):t,e=e.useState()[0],(lo===null?null:lo.memoizedState)!==e&&(W.flags|=1024),t}function To(){var e=ho!==0;return ho=0,e}function Eo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Do(e){if(fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fo=!1}co=0,uo=lo=W=null,po=!1,go=ho=0,_o=null}function Oo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return uo===null?W.memoizedState=uo=e:uo=uo.next=e,uo}function ko(){if(lo===null){var e=W.alternate;e=e===null?null:e.memoizedState}else e=lo.next;var t=uo===null?W.memoizedState:uo.next;if(t!==null)uo=t,lo=e;else{if(e===null)throw W.alternate===null?Error(i(467)):Error(i(310));lo=e,e={memoizedState:lo.memoizedState,baseState:lo.baseState,baseQueue:lo.baseQueue,queue:lo.queue,next:null},uo===null?W.memoizedState=uo=e:uo=uo.next=e}return uo}function Ao(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var t=go;return go+=1,_o===null&&(_o=[]),e=wa(_o,e,t),t=W,(uo===null?t.memoizedState:uo.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Rs:zs),e}function Mo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return jo(e);if(e.$$typeof===C)return $i(e)}throw Error(i(438,String(e)))}function No(e){var t=null,n=W.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=W.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Ao(),W.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=A;return t.index++,n}function Po(e,t){return typeof t==`function`?t(e):t}function Fo(e){return Io(ko(),lo,e)}function Io(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(co&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===la&&(d=!0);else if((co&p)===p){u=u.next,p===la&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,W.lanes|=p,Jl|=p;f=u.action,mo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,W.lanes|=f,Jl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!br(o,e.memoizedState)&&(nc=!0,d&&(n=ua,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Lo(e){var t=ko(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);br(o,t.memoizedState)||(nc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ro(e,t,n){var r=W,a=ko(),o=V;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!br((lo||a).memoizedState,n);if(s&&(a.memoizedState=n,nc=!0),a=a.queue,ls(Vo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||uo!==null&&uo.memoizedState.tag&1){if(r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,a,n,t),null),Bl===null)throw Error(i(349));o||co&127||zo(r,t,n)}return n}function zo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t=Ao(),W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bo(e,t,n,r){t.value=n,t.getSnapshot=r,Ho(t)&&Uo(e)}function Vo(e,t,n){return n(function(){Ho(t)&&Uo(e)})}function Ho(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!br(e,n)}catch{return!0}}function Uo(e){var t=ti(e,2);t!==null&&vu(t,e,2)}function Wo(e){var t=Oo();if(typeof e==`function`){var n=e;if(e=n(),mo){Ie(!0);try{n()}finally{Ie(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t}function Go(e,t,n,r){return e.baseState=n,Io(e,lo,typeof r==`function`?r:Po)}function Ko(e,t,n,r,a){if(Ps(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};F.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,qo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function qo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=F.T,o={};F.T=o;try{var s=n(i,r),c=F.S;c!==null&&c(o,s),Jo(e,t,s)}catch(n){Xo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),F.T=a}}else try{a=n(i,r),Jo(e,t,a)}catch(n){Xo(e,t,n)}}function Jo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Yo(e,t,n)},function(n){return Xo(e,t,n)}):Yo(e,t,n)}function Yo(e,t,n){t.status=`fulfilled`,t.value=n,Zo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,qo(e,n)))}function Xo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Zo(t),t=t.next;while(t!==r)}e.action=null}function Zo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qo(e,t){return t}function $o(e,t){if(V){var n=Bl.formState;if(n!==null){a:{var r=W;if(V){if(Mi){b:{for(var i=Mi,a=Pi;i.nodeType!==8;){if(!a){i=null;break b}if(i=pf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Mi=pf(i.nextSibling),r=i.data===`F!`;break a}}Ii(r)}r=!1}r&&(t=n[0])}}return n=Oo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:t},n.queue=r,n=js.bind(null,W,r),r.dispatch=n,r=Wo(!1),a=Ns.bind(null,W,!1,r.queue),r=Oo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ko.bind(null,W,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function es(e){return ts(ko(),lo,e)}function ts(e,t,n){if(t=Io(e,t,Qo)[0],e=Fo(Po)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=jo(t)}catch(e){throw e===ya?xa:e}else r=t;t=ko();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(W.flags|=2048,is(9,{destroy:void 0},ns.bind(null,i,n),null)),[r,a,e]}function ns(e,t){e.action=t}function rs(e){var t=ko(),n=lo;if(n!==null)return ts(t,n,e);ko(),t=t.memoizedState,n=ko();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=W.updateQueue,t===null&&(t=Ao(),W.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function as(){return ko().memoizedState}function os(e,t,n,r){var i=Oo();W.flags|=e,i.memoizedState=is(1|t,{destroy:void 0},n,r===void 0?null:r)}function ss(e,t,n,r){var i=ko();r=r===void 0?null:r;var a=i.memoizedState.inst;lo!==null&&r!==null&&bo(r,lo.memoizedState.deps)?i.memoizedState=is(t,a,n,r):(W.flags|=e,i.memoizedState=is(1|t,a,n,r))}function cs(e,t){os(8390656,8,e,t)}function ls(e,t){ss(2048,8,e,t)}function us(e){W.flags|=4;var t=W.updateQueue;if(t===null)t=Ao(),W.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ds(e){var t=ko().memoizedState;return us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function fs(e,t){return ss(4,2,e,t)}function ps(e,t){return ss(4,4,e,t)}function ms(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hs(e,t,n){n=n==null?null:n.concat([e]),ss(4,4,ms.bind(null,t,e),n)}function gs(){}function _s(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&bo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vs(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&bo(t,r[1]))return r[0];if(r=e(),mo){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r}function ys(e,t,n){return n===void 0||co&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=_u(),W.lanes|=e,Jl|=e,n)}function bs(e,t,n,r){return br(n,t)?n:Ja.current===null?!(co&42)||co&1073741824&&!(q&261930)?(nc=!0,e.memoizedState=n):(e=_u(),W.lanes|=e,Jl|=e,t):(e=ys(e,n,r),br(e,t)||(nc=!0),e)}function xs(e,t,n,r,i){var a=I.p;I.p=a!==0&&8>a?a:8;var o=F.T,s={};F.T=s,Ns(e,!1,t,n);try{var c=i(),l=F.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ms(e,t,pa(c,r),gu(e)):Ms(e,t,r,gu(e))}catch(n){Ms(e,t,{then:function(){},status:`rejected`,reason:n},gu())}finally{I.p=a,o!==null&&s.types!==null&&(o.types=s.types),F.T=o}}function Ss(){}function Cs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ws(e).queue;xs(e,a,t,te,n===null?Ss:function(){return Ts(e),n(r)})}function ws(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ts(e){var t=ws(e);t.next===null&&(t=e.alternate.memoizedState),Ms(e,t.next.queue,{},gu())}function Es(){return $i(tp)}function Ds(){return ko().memoizedState}function Os(){return ko().memoizedState}function ks(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=gu();e=Ba(n);var r=Va(t,e,n);r!==null&&(vu(r,t,n),Ha(r,t,n)),t={cache:aa()},e.payload=t;return}t=t.return}}function As(e,t,n){var r=gu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ps(e)?Fs(t,n):(n=ei(e,t,n,r),n!==null&&(vu(n,e,r),Is(n,t,r)))}function js(e,t,n){Ms(e,t,n,gu())}function Ms(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ps(e))Fs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,br(s,o))return $r(e,t,i,0),Bl===null&&Qr(),!1}catch{}if(n=ei(e,t,i,r),n!==null)return vu(n,e,r),Is(n,t,r),!0}return!1}function Ns(e,t,n,r){if(r={lane:2,revertLane:hd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ps(e)){if(t)throw Error(i(479))}else t=ei(e,n,r,2),t!==null&&vu(t,e,2)}function Ps(e){var t=e.alternate;return e===W||t!==null&&t===W}function Fs(e,t){po=fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Is(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,$e(e,n)}}var Ls={readContext:$i,use:Mo,useCallback:yo,useContext:yo,useEffect:yo,useImperativeHandle:yo,useLayoutEffect:yo,useInsertionEffect:yo,useMemo:yo,useReducer:yo,useRef:yo,useState:yo,useDebugValue:yo,useDeferredValue:yo,useTransition:yo,useSyncExternalStore:yo,useId:yo,useHostTransitionStatus:yo,useFormState:yo,useActionState:yo,useOptimistic:yo,useMemoCache:yo,useCacheRefresh:yo};Ls.useEffectEvent=yo;var Rs={readContext:$i,use:Mo,useCallback:function(e,t){return Oo().memoizedState=[e,t===void 0?null:t],e},useContext:$i,useEffect:cs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),os(4194308,4,ms.bind(null,t,e),n)},useLayoutEffect:function(e,t){return os(4194308,4,e,t)},useInsertionEffect:function(e,t){os(4,2,e,t)},useMemo:function(e,t){var n=Oo();t=t===void 0?null:t;var r=e();if(mo){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Oo();if(n!==void 0){var i=n(t);if(mo){Ie(!0);try{n(t)}finally{Ie(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=As.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=Oo();return e={current:e},t.memoizedState=e},useState:function(e){e=Wo(e);var t=e.queue,n=js.bind(null,W,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gs,useDeferredValue:function(e,t){return ys(Oo(),e,t)},useTransition:function(){var e=Wo(!1);return e=xs.bind(null,W,e.queue,!0,!1),Oo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=W,a=Oo();if(V){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Bl===null)throw Error(i(349));q&127||zo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,cs(Vo.bind(null,r,o,e),[e]),r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,o,n,t),null),n},useId:function(){var e=Oo(),t=Bl.identifierPrefix;if(V){var n=Ti,r=wi;n=(r&~(1<<32-Le(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=ho++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Es,useFormState:$o,useActionState:$o,useOptimistic:function(e){var t=Oo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ns.bind(null,W,!0,n),n.dispatch=t,[e,t]},useMemoCache:No,useCacheRefresh:function(){return Oo().memoizedState=ks.bind(null,W)},useEffectEvent:function(e){var t=Oo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},zs={readContext:$i,use:Mo,useCallback:_s,useContext:$i,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Fo,useRef:as,useState:function(){return Fo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){return bs(ko(),lo.memoizedState,e,t)},useTransition:function(){var e=Fo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:es,useActionState:es,useOptimistic:function(e,t){return Go(ko(),lo,e,t)},useMemoCache:No,useCacheRefresh:Os};zs.useEffectEvent=ds;var Bs={readContext:$i,use:Mo,useCallback:_s,useContext:$i,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Lo,useRef:as,useState:function(){return Lo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){var n=ko();return lo===null?ys(n,e,t):bs(n,lo.memoizedState,e,t)},useTransition:function(){var e=Lo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){var n=ko();return lo===null?(n.baseState=e,[e,n.queue.dispatch]):Go(n,lo,e,t)},useMemoCache:No,useCacheRefresh:Os};Bs.useEffectEvent=ds;function Vs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=gu(),i=Ba(r);i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(vu(t,e,r),Ha(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=gu(),i=Ba(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(vu(t,e,r),Ha(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gu(),r=Ba(n);r.tag=2,t!=null&&(r.callback=t),t=Va(e,r,n),t!==null&&(vu(t,e,n),Ha(t,e,n))}};function Us(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xr(n,r)||!xr(i,a):!0}function Ws(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hs.enqueueReplaceState(t,t.state,null)}function Gs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ks(e){Jr(e)}function qs(e){console.error(e)}function Js(e){Jr(e)}function Ys(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Xs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){return n=Ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Ys(e,t)},n}function Qs(e){return e=Ba(e),e.tag=3,e}function $s(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Xs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Xs(t,n,r),typeof i!=`function`&&(ou===null?ou=new Set([this]):ou.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ec(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Xi(t,n,a,!0),n=$a.current,n!==null){switch(n.tag){case 31:case 13:return eo===null?Au():n.alternate===null&&ql===0&&(ql=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Yu(e,r,a)),!1;case 22:return n.flags|=65536,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Yu(e,r,a)),!1}throw Error(i(435,n.tag))}return Yu(e,r,a),Au(),!1}if(V)return t=$a.current,t===null?(r!==Fi&&(t=Error(i(423),{cause:r}),Hi(gi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=gi(r,n),a=Zs(e.stateNode,r,a),U(e,a),ql!==4&&(ql=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Fi&&(e=Error(i(422),{cause:r}),Hi(gi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=gi(o,n),$l===null?$l=[o]:$l.push(o),ql!==4&&(ql=2),t===null)return!0;r=gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Zs(n.stateNode,r,e),U(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ou===null||!ou.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Qs(a),$s(a,e,n,r),U(n,a),!1}n=n.return}while(n!==null);return!1}var tc=Error(i(461)),nc=!1;function rc(e,t,n,r){t.child=e===null?Ia(t,null,n,r):Fa(t,e.child,n,r)}function ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Qi(t),r=xo(e,t,n,o,a,i),s=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(V&&s&&Oi(t),t.flags|=1,rc(e,t,r,i),t.child)}function ac(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!si(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,oc(e,t,a,r,i)):(e=ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!kc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xr:n,n(o,r)&&e.ref===t.ref)return Oc(e,t,i)}return t.flags|=1,e=ci(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xr(a,r)&&e.ref===t.ref){if(nc=!1,t.pendingProps=r=a,kc(e,i))e.flags&131072&&(nc=!0);else return t.lanes=e.lanes,Oc(e,t,i)}}return mc(e,t,n,r,i)}function sc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_a(t,a===null?null:a.cachePool),a===null?Za():Xa(t,a),ro(t);else return r=t.lanes=536870912,lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_a(t,null),Za(),io(t)):(_a(t,a.cachePool),Xa(t,a),io(t),t.memoizedState=null);return rc(e,t,i,n),t.child}function cc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lc(e,t,n,r,i){var a=ga();return a=a===null?null:{parent:H._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_a(t,null),Za(),ro(t),e!==null&&Xi(e,t,r,!0),t.childLanes=i,null}function uc(e,t){return t=Cc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function dc(e,t,n){return Fa(t,e.child,null,n),e=uc(t,t.pendingProps),e.flags|=2,ao(t),t.memoizedState=null,e}function fc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=uc(t,r),t.lanes=536870912,cc(null,e);if(no(t),(e=Mi)?(e=lf(e,Pi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,Mi=null)):e=null,e===null)throw Ii(t);return t.lanes=536870912,null}return uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(no(t),a){if(t.flags&256)t.flags&=-257,t=dc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(nc||Xi(e,t,n,!1),a=(n&e.childLanes)!==0,nc||a){if(r=Bl,r!==null&&(s=et(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ti(e,s),vu(r,e,s),tc;Au(),t=dc(e,t,n)}else e=o.treeContext,Mi=pf(s.nextSibling),ji=t,V=!0,Ni=null,Pi=!1,e!==null&&Ai(t,e),t=uc(t,r),t.flags|=4096;return t}return e=ci(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function mc(e,t,n,r,i){return Qi(t),n=xo(e,t,n,r,void 0,i),r=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(V&&r&&Oi(t),t.flags|=1,rc(e,t,n,i),t.child)}function hc(e,t,n,r,i,a){return Qi(t),t.updateQueue=null,n=Co(t,r,n,i),So(e),r=To(),e!==null&&!nc?(Eo(e,t,a),Oc(e,t,a)):(V&&r&&Oi(t),t.flags|=1,rc(e,t,n,a),t.child)}function gc(e,t,n,r,i){if(Qi(t),t.stateNode===null){var a=ii,o=n.contextType;typeof o==`object`&&o&&(a=$i(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Hs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ra(t),o=n.contextType,a.context=typeof o==`object`&&o?$i(o):ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Vs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Hs.enqueueReplaceState(a,a.state,null),Ga(t,r,a,i),Wa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Gs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ii,typeof u==`object`&&u&&(o=$i(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ws(t,a,r,o),La=!1;var f=t.memoizedState;a.state=f,Ga(t,r,a,i),Wa(),l=t.memoizedState,s||f!==l||La?(typeof d==`function`&&(Vs(t,n,d,r),l=t.memoizedState),(c=La||Us(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,za(e,t),o=t.memoizedProps,u=Gs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ii,typeof l==`object`&&l&&(c=$i(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ws(t,a,r,c),La=!1,f=t.memoizedState,a.state=f,Ga(t,r,a,i),Wa();var p=t.memoizedState;o!==d||f!==p||La||e!==null&&e.dependencies!==null&&Zi(e.dependencies)?(typeof s==`function`&&(Vs(t,n,s,r),p=t.memoizedState),(u=La||Us(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Zi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,pc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Fa(t,e.child,null,i),t.child=Fa(t,null,n,i)):rc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Oc(e,t,i),e}function _c(e,t,n,r){return Bi(),t.flags|=256,rc(e,t,n,r),t.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(e){return{baseLanes:e,cachePool:va()}}function bc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Zl),e}function xc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(oo.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(a?to(t):io(t),(e=Mi)?(e=lf(e,Pi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,Mi=null)):e=null,e===null)throw Ii(t);return df(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(io(t),a=t.mode,c=Cc({mode:`hidden`,children:c},a),r=di(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(null,r)):(to(t),Sc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(to(t),t.flags&=-257,t=wc(e,t,n)):t.memoizedState===null?(io(t),c=r.fallback,a=t.mode,r=Cc({mode:`visible`,children:r.children},a),c=di(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Fa(t,e.child,null,n),r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,t=cc(null,r)):(io(t),t.child=e.child,t.flags|=128,t=null);else if(to(t),df(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Hi({value:r,source:null,stack:null}),t=wc(e,t,n)}else if(nc||Xi(e,t,n,!1),s=(n&e.childLanes)!==0,nc||s){if(s=Bl,s!==null&&(r=et(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ti(e,r),vu(s,e,r),tc;uf(c)||Au(),t=wc(e,t,n)}else uf(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Mi=pf(c.nextSibling),ji=t,V=!0,Ni=null,Pi=!1,e!==null&&Ai(t,e),t=Sc(t,r.children),t.flags|=4096);return t}return a?(io(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=ci(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=di(c,a,n,null),c.flags|=2):c=ci(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,cc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=yc(n):(a=c.cachePool,a===null?a=va():(l=H._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(e.child,r)):(to(t),n=e.child,e=n.sibling,n=ci(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Sc(e,t){return t=Cc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Cc(e,t){return e=oi(22,e,null,t),e.lanes=0,e}function wc(e,t,n){return Fa(t,e.child,null,n),e=Sc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ji(e.return,t,n)}function Ec(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Dc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=oo.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,R(oo,o),rc(e,t,r,n),r=V?bi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tc(e,n,t);else if(e.tag===19)Tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&so(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ec(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&so(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ec(t,!0,n,null,a,r);break;case`together`:Ec(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Oc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Jl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Xi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ci(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ci(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Zi(e)))}function Ac(e,t,n){switch(t.tag){case 3:le(t,t.stateNode.containerInfo),Ki(t,H,e.memoizedState.cache),Bi();break;case 27:case 5:de(t);break;case 4:le(t,t.stateNode.containerInfo);break;case 10:Ki(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,no(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(to(t),e=Oc(e,t,n),e===null?null:e.sibling):xc(e,t,n):(to(t),t.flags|=128,null);to(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(Xi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Dc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),R(oo,oo.current),r)break;return null;case 22:return t.lanes=0,sc(e,t,n,t.pendingProps);case 24:Ki(t,H,e.memoizedState.cache)}return Oc(e,t,n)}function jc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)nc=!0;else{if(!kc(e,n)&&!(t.flags&128))return nc=!1,Ac(e,t,n);nc=!!(e.flags&131072)}}else nc=!1,V&&t.flags&1048576&&Di(t,bi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ta(t.elementType),t.type=e,typeof e==`function`)si(e)?(r=Gs(e,r),t.tag=1,t=gc(null,t,e,r,n)):(t.tag=0,t=mc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=ic(null,t,e,r,n);break a}if(a===D){t.tag=14,t=ac(null,t,e,r,n);break a}}throw t=P(e)||e,Error(i(306,t,``))}}return t;case 0:return mc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Gs(r,t.pendingProps),gc(e,t,r,a,n);case 3:a:{if(le(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,za(e,t),Ga(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ki(t,H,r),r!==o.cache&&Yi(t,[H],n,!0),Wa(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=_c(e,t,r,n);break a}if(r!==a){a=gi(Error(i(424)),t),Hi(a),t=_c(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Mi=pf(e.firstChild),ji=t,V=!0,Ni=null,Pi=!0,n=Ia(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Bi(),r===a){t=Oc(e,t,n);break a}rc(e,t,r,n)}t=t.child}return t;case 26:return pc(e,t),e===null?(n=Pf(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(n=t.type,e=t.pendingProps,r=Gd(se.current).createElement(n),r[ot]=t,r[st]=e,zd(r,n,e),yt(r),t.stateNode=r):t.memoizedState=Pf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return de(t),e===null&&V&&(r=t.stateNode=_f(t.type,t.pendingProps,se.current),ji=t,Pi=!0,a=Mi,nf(t.type)?(mf=a,Mi=pf(r.firstChild)):Mi=a),rc(e,t,t.pendingProps.children,n),pc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((a=r=Mi)&&(r=sf(r,t.type,t.pendingProps,Pi),r===null?a=!1:(t.stateNode=r,ji=t,Mi=pf(r.firstChild),Pi=!1,a=!0)),a||Ii(t)),de(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Jd(a,o)?r=null:s!==null&&Jd(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=xo(e,t,wo,null,null,n),tp._currentValue=a),pc(e,t),rc(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=Mi)&&(n=cf(n,t.pendingProps,Pi),n===null?e=!1:(t.stateNode=n,ji=t,Mi=null,e=!0)),e||Ii(t)),null;case 13:return xc(e,t,n);case 4:return le(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Fa(t,null,r,n):rc(e,t,r,n),t.child;case 11:return ic(e,t,t.type,t.pendingProps,n);case 7:return rc(e,t,t.pendingProps,n),t.child;case 8:return rc(e,t,t.pendingProps.children,n),t.child;case 12:return rc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Ki(t,t.type,r.value),rc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,Qi(t),a=$i(a),r=r(a),t.flags|=1,rc(e,t,r,n),t.child;case 14:return ac(e,t,t.type,t.pendingProps,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 19:return Dc(e,t,n);case 31:return fc(e,t,n);case 22:return sc(e,t,n,t.pendingProps);case 24:return Qi(t),r=$i(H),e===null?(a=ga(),a===null&&(a=Bl,o=aa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ra(t),Ki(t,H,a)):((e.lanes&n)!==0&&(za(e,t),Ga(t,null,null,n),Wa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ki(t,H,r),r!==a.cache&&Yi(t,[H],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ki(t,H,r))),rc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Mc(e){e.flags|=4}function Nc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Du())e.flags|=8192;else throw Ea=Sa,ba}}else e.flags&=-16777217}function Pc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Jf(t)){if(Du())e.flags|=8192;else throw Ea=Sa,ba}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Je(),e.lanes|=t,Ql|=t)}function Ic(e,t){if(!V)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Lc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rc(e,t,n){var r=t.pendingProps;switch(ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Lc(t),null;case 1:return Lc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),qi(H),ue(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(zi(t)?Mc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Vi())),Lc(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Mc(t),o===null?(Lc(t),Nc(t,a,null,r,n)):(Lc(t),Pc(t,o))):o?o===e.memoizedState?(Lc(t),t.flags&=-16777217):(Mc(t),Lc(t),Pc(t,o)):(e=e.memoizedProps,e!==r&&Mc(t),Lc(t),Nc(t,a,e,r,n)),null;case 27:if(fe(t),n=se.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Lc(t),null}e=ae.current,zi(t)?Li(t,e):(e=_f(a,r,n),t.stateNode=e,Mc(t))}return Lc(t),null;case 5:if(fe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Lc(t),null}if(o=ae.current,zi(t))Li(t,o);else{var s=Gd(se.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ot]=t,o[st]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(zd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Mc(t)}}return Lc(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=se.current,zi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ji,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ot]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Id(e.nodeValue,n)),e||Ii(t,!0)}else e=Gd(e).createTextNode(r),e[ot]=t,t.stateNode=e}return Lc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=zi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ot]=t}else Bi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Lc(t),e=!1}else n=Vi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ao(t),t):(ao(t),null);if(t.flags&128)throw Error(i(558))}return Lc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=zi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ot]=t}else Bi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Lc(t),a=!1}else a=Vi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ao(t),t):(ao(t),null)}return ao(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),Lc(t),null);case 4:return ue(),e===null&&Ed(t.stateNode.containerInfo),Lc(t),null;case 10:return qi(t.type),Lc(t),null;case 19:if(L(oo),r=t.memoizedState,r===null)return Lc(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Ic(r,!1);else{if(ql!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=so(e),o!==null){for(t.flags|=128,Ic(r,!1),e=o.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)li(n,e),n=n.sibling;return R(oo,oo.current&1|2),V&&Ei(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Te()>iu&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}}else{if(!a){if(e=so(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Ic(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!V)return Lc(t),null}else 2*Te()-r.renderingStartTime>iu&&n!==536870912&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Lc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Te(),e.sibling=null,n=oo.current,R(oo,a?n&1|2:n&1),V&&Ei(t,r.treeForkCount),e);case 22:case 23:return ao(t),Qa(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Lc(t),t.subtreeFlags&6&&(t.flags|=8192)):Lc(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&L(ha),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qi(H),Lc(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function zc(e,t){switch(ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qi(H),ue(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return fe(t),null;case 31:if(t.memoizedState!==null){if(ao(t),t.alternate===null)throw Error(i(340));Bi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ao(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Bi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(oo),null;case 4:return ue(),null;case 10:return qi(t.type),null;case 22:case 23:return ao(t),Qa(),e!==null&&L(ha),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qi(H),null;case 25:return null;default:return null}}function Bc(e,t){switch(ki(t),t.tag){case 3:qi(H),ue();break;case 26:case 27:case 5:fe(t);break;case 4:ue();break;case 31:t.memoizedState!==null&&ao(t);break;case 13:ao(t);break;case 19:L(oo);break;case 10:qi(t.type);break;case 22:case 23:ao(t),Qa(),e!==null&&L(ha);break;case 24:qi(H)}}function Vc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Ju(t,t.return,e)}}function Hc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Ju(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Ju(t,t.return,e)}}function Uc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{qa(t,n)}catch(t){Ju(e,e.return,t)}}}function Wc(e,t,n){n.props=Gs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Ju(e,t,n)}}function Gc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Ju(e,t,n)}}function Kc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Ju(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Ju(e,t,n)}else n.current=null}}function qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Ju(e,e.return,t)}}function Jc(e,t,n){try{var r=e.stateNode;Bd(r,e.type,n,t),r[st]=t}catch(t){Ju(e,e.return,t)}}function Yc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&nf(e.type)||e.tag===4}function Xc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Yc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&nf(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$t));else if(r!==4&&(r===27&&nf(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&nf(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);zd(t,r,n),t[ot]=e,t[st]=n}catch(t){Ju(e,e.return,t)}}var el=!1,tl=!1,nl=!1,rl=typeof WeakSet==`function`?WeakSet:Set,il=null;function al(e,t){if(e=e.containerInfo,Ud=up,e=Tr(e),Er(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(Wd={focusedElem:e,selectionRange:n},up=!1,il=t;il!==null;)if(t=il,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,il=e;else for(;il!==null;){switch(t=il,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Gs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Ju(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)of(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:of(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,il=e;break}il=t.return}}function ol(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Vc(5,n);break;case 1:if(xl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Ju(n,n.return,e)}else{var i=Gs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Ju(n,n.return,e)}}}r&64&&Uc(n),r&512&&Gc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{qa(e,t)}catch(e){Ju(n,n.return,e)}}break;case 27:t===null&&r&4&&$c(n);case 26:case 5:xl(e,n),t===null&&r&4&&qc(n),r&512&&Gc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Qu.bind(null,n),ff(e,n))));break;case 22:if(r=n.memoizedState!==null||el,!r){t=t!==null&&t.memoizedState!==null||tl,i=el;var a=tl;el=r,(tl=t)&&!a?Cl(e,n,!!(n.subtreeFlags&8772)):xl(e,n),el=i,tl=a}break;case 30:break;default:xl(e,n)}}function sl(e){var t=e.alternate;t!==null&&(e.alternate=null,sl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&mt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cl=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Fe&&typeof Fe.onCommitFiberUnmount==`function`)try{Fe.onCommitFiberUnmount(Pe,n)}catch{}switch(n.tag){case 26:tl||Kc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tl||Kc(n,t);var r=cl,i=ll;nf(n.type)&&(cl=n.stateNode,ll=!1),ul(e,t,n),vf(n.stateNode),cl=r,ll=i;break;case 5:tl||Kc(n,t);case 6:if(r=cl,i=ll,cl=null,ul(e,t,n),cl=r,ll=i,cl!==null){if(ll)try{(cl.nodeType===9?cl.body:cl.nodeName===`HTML`?cl.ownerDocument.body:cl).removeChild(n.stateNode)}catch(e){Ju(n,t,e)}else try{cl.removeChild(n.stateNode)}catch(e){Ju(n,t,e)}}break;case 18:cl!==null&&(ll?(e=cl,rf(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Ip(e)):rf(cl,n.stateNode));break;case 4:r=cl,i=ll,cl=n.stateNode.containerInfo,ll=!0,ul(e,t,n),cl=r,ll=i;break;case 0:case 11:case 14:case 15:Hc(2,n,t),tl||Hc(4,n,t),ul(e,t,n);break;case 1:tl||(Kc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Wc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:tl=(r=tl)||n.memoizedState!==null,ul(e,t,n),tl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ip(e)}catch(e){Ju(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ip(e)}catch(e){Ju(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rl),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=$u.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(nf(c.type)){cl=c.stateNode,ll=!1;break a}break;case 5:cl=c.stateNode,ll=!1;break a;case 3:case 4:cl=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(cl===null)throw Error(i(160));dl(o,s,a),cl=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Hc(3,e,e.return),Vc(3,e),Hc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&64&&el&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[pt]||o[ot]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),zd(o,r,n),o[ot]=e,yt(o),r=o;break a;case`link`:var s=Kf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),zd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Kf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),zd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ot]=e,yt(o),r=o}e.stateNode=r}else Y(a,e.type,e.stateNode)}else e.stateNode=Vf(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Y(a,e.type,e.stateNode):Vf(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),n!==null&&r&4&&Jc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),e.flags&32){a=e.stateNode;try{Gt(a,``)}catch(t){Ju(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Jc(e,a,n===null?a:n.memoizedProps)),r&1024&&(nl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Ju(e,e.return,t)}}break;case 3:if(Gf=null,a=_l,_l=xf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Ip(t.containerInfo)}catch(t){Ju(e,e.return,t)}nl&&(nl=!1,bl(e));break;case 4:r=_l,_l=xf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(nu=Te()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=el,d=tl;if(el=u||a,tl=d||l,gl(t,e),tl=d,el=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||el||tl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Ju(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Ju(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?af(m,!0):af(l.stateNode,!1)}catch(e){Ju(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Yc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Qc(e,Xc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Gt(o,``),n.flags&=-33),Qc(e,Xc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Zc(e,Xc(e),s);break;default:throw Error(i(161))}}catch(t){Ju(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ol(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Hc(4,t,t.return),Sl(t);break;case 1:Kc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Wc(t,t.return,n),Sl(t);break;case 27:vf(t.stateNode);case 26:case 5:Kc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Vc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Ju(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ka(c[i],s)}catch(e){Ju(r,r.return,e)}}n&&o&64&&Uc(a),Gc(a,a.return);break;case 27:$c(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&qc(a),Gc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Gc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&oa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Vc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Ju(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Vc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&X(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=xf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Hc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Hc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;il!==null;){var n=il;switch(n.tag){case 0:case 11:case 15:Hc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:oa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,il=r;else a:for(n=e;il!==null;){r=il;var i=r.sibling,a=r.return;if(sl(r),r===n){il=null;break a}if(i!==null){i.return=a,il=i;break a}il=a}}}var Rl={getCacheForType:function(e){var t=$i(H),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return $i(H).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,Bl=null,K=null,q=0,Vl=0,Hl=null,Ul=!1,Wl=!1,Gl=!1,Kl=0,ql=0,Jl=0,Yl=0,Xl=0,Zl=0,Ql=0,$l=null,eu=null,tu=!1,nu=0,ru=0,iu=1/0,au=null,ou=null,su=0,cu=null,lu=null,uu=0,du=0,fu=null,pu=null,mu=0,hu=null;function gu(){return G&2&&q!==0?q&-q:F.T===null?rt():hd()}function _u(){if(Zl===0){if(!(q&536870912)||V){var e=He;He<<=1,!(He&3932160)&&(He=262144),Zl=e}else Zl=536870912}return e=$a.current,e!==null&&(e.flags|=32),Zl}function vu(e,t,n){(e===Bl&&(Vl===2||Vl===9)||e.cancelPendingCommit!==null)&&(Tu(e,0),Su(e,q,Zl,!1)),Xe(e,n),(!(G&2)||e!==Bl)&&(e===Bl&&(!(G&2)&&(Yl|=n),ql===4&&Su(e,q,Zl,!1)),sd(e))}function yu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||Ke(e,t),a=r?Nu(e,t):ju(e,t,!0),o=r;do{if(a===0){Wl&&!r&&Su(e,t,0,!1);break}if(n=e.current.alternate,o&&!xu(n)){a=ju(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=$l;var l=c.current.memoizedState.isDehydrated;if(l&&(Tu(c,s).flags|=256),s=ju(c,s,!1),s!==2){if(Gl&&!l){c.errorRecoveryDisabledLanes|=o,Yl|=o,a=4;break a}o=eu,eu=a,o!==null&&(eu===null?eu=o:eu.push.apply(eu,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Tu(e,0),Su(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:Su(r,t,Zl,!Ul);break a;case 2:eu=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=nu+300-Te(),10<a)){if(Su(r,t,Zl,!Ul),Ge(r,0,!0)!==0)break a;uu=t,r.timeoutHandle=Zd(bu.bind(null,r,n,eu,au,tu,t,Zl,Yl,Ql,Ul,o,`Throttled`,-0,0),a);break a}bu(r,n,eu,au,tu,t,Zl,Yl,Ql,Ul,o,null,-0,0)}break}while(1);sd(e)}function bu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$t},Ml(t,a,d);var m=(a&62914560)===a?nu-Te():(a&4194048)===a?ru-Te():0;if(m=Xf(d,m),m!==null){uu=a,e.cancelPendingCommit=m(Bu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),Su(e,a,o,!l);return}}Bu(e,t,a,n,r,i,o,s,c)}function xu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!br(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Su(e,t,n,r){t&=~Xl,t&=~Yl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Le(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Qe(e,n,t)}function Cu(){return G&6?!0:(cd(0,!1),!1)}function wu(){if(K!==null){if(Vl===0)var e=K.return;else e=K,Gi=Wi=null,Do(e),ka=null,Aa=0,e=K;for(;e!==null;)Bc(e.alternate,e),e=e.return;K=null}}function Tu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),uu=0,wu(),Bl=e,K=n=ci(e.current,null),q=t,Vl=0,Hl=null,Ul=!1,Wl=Ke(e,t),Gl=!1,Ql=Zl=Xl=Yl=Jl=ql=0,eu=$l=null,tu=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Le(r),a=1<<i;t|=e[i],r&=~a}return Kl=t,Qr(),n}function Eu(e,t){W=null,F.H=Ls,t===ya||t===xa?(t=Da(),Vl=3):t===ba?(t=Da(),Vl=4):Vl=t===tc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Hl=t,K===null&&(ql=1,Ys(e,gi(t,e.current)))}function Du(){var e=$a.current;return e===null?!0:(q&4194048)===q?eo===null:(q&62914560)===q||q&536870912?e===eo:!1}function Ou(){var e=F.H;return F.H=Ls,e===null?Ls:e}function ku(){var e=F.A;return F.A=Rl,e}function Au(){ql=4,Ul||(q&4194048)!==q&&$a.current!==null||(Wl=!0),!(Jl&134217727)&&!(Yl&134217727)||Bl===null||Su(Bl,q,Zl,!1)}function ju(e,t,n){var r=G;G|=2;var i=Ou(),a=ku();(Bl!==e||q!==t)&&(au=null,Tu(e,t)),t=!1;var o=ql;a:do try{if(Vl!==0&&K!==null){var s=K,c=Hl;switch(Vl){case 8:wu(),o=6;break a;case 3:case 2:case 9:case 6:$a.current===null&&(t=!0);var l=Vl;if(Vl=0,Hl=null,Lu(e,s,c,l),n&&Wl){o=0;break a}break;default:l=Vl,Vl=0,Hl=null,Lu(e,s,c,l)}}Mu(),o=ql;break}catch(t){Eu(e,t)}while(1);return t&&e.shellSuspendCounter++,Gi=Wi=null,G=r,F.H=i,F.A=a,K===null&&(Bl=null,q=0,Qr()),o}function Mu(){for(;K!==null;)Fu(K)}function Nu(e,t){var n=G;G|=2;var r=Ou(),a=ku();Bl!==e||q!==t?(au=null,iu=Te()+500,Tu(e,t)):Wl=Ke(e,t);a:do try{if(Vl!==0&&K!==null){t=K;var o=Hl;b:switch(Vl){case 1:Vl=0,Hl=null,Lu(e,t,o,1);break;case 2:case 9:if(Ca(o)){Vl=0,Hl=null,Iu(t);break}t=function(){Vl!==2&&Vl!==9||Bl!==e||(Vl=7),sd(e)},o.then(t,t);break a;case 3:Vl=7;break a;case 4:Vl=5;break a;case 7:Ca(o)?(Vl=0,Hl=null,Iu(t)):(Vl=0,Hl=null,Lu(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Jf(s):c.stateNode.complete){Vl=0,Hl=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,Ru(u))}break b}}Vl=0,Hl=null,Lu(e,t,o,5);break;case 6:Vl=0,Hl=null,Lu(e,t,o,6);break;case 8:wu(),ql=6;break a;default:throw Error(i(462))}}Pu();break}catch(t){Eu(e,t)}while(1);return Gi=Wi=null,F.H=r,F.A=a,G=n,K===null?(Bl=null,q=0,Qr(),ql):0}function Pu(){for(;K!==null&&!Ce();)Fu(K)}function Fu(e){var t=jc(e.alternate,e,Kl);e.memoizedProps=e.pendingProps,t===null?Ru(e):K=t}function Iu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=hc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:Do(t);default:Bc(n,t),t=K=li(t,Kl),t=jc(n,t,Kl)}e.memoizedProps=e.pendingProps,t===null?Ru(e):K=t}function Lu(e,t,n,r){Gi=Wi=null,Do(t),ka=null,Aa=0;var i=t.return;try{if(ec(e,i,t,n,q)){ql=1,Ys(e,gi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;ql=1,Ys(e,gi(n,e.current)),K=null;return}t.flags&32768?(V||r===1?e=!0:Wl||q&536870912?e=!1:(Ul=e=!0,(r===2||r===9||r===3||r===6)&&(r=$a.current,r!==null&&r.tag===13&&(r.flags|=16384))),zu(t,e)):Ru(t)}function Ru(e){var t=e;do{if(t.flags&32768){zu(t,Ul);return}e=t.return;var n=Rc(t.alternate,t,Kl);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);ql===0&&(ql=5)}function zu(e,t){do{var n=zc(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);ql=6,K=null}function Bu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Gu();while(su!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Zr,Ze(e,n,o,s,c,l),e===Bl&&(K=Bl=null,q=0),lu=t,cu=e,uu=n,du=o,fu=a,pu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,ed(ke,function(){return Ku(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=F.T,F.T=null,a=I.p,I.p=2,s=G,G|=4;try{al(e,t,n)}finally{G=s,I.p=a,F.T=r}}su=1,Vu(),Hu(),Uu()}}function Vu(){if(su===1){su=0;var e=cu,t=lu,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=G;G|=4;try{vl(t,e);var a=Wd,o=Tr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&wr(s.ownerDocument.documentElement,s)){if(c!==null&&Er(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Cr(s,h),v=Cr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}up=!!Ud,Wd=Ud=null}finally{G=i,I.p=r,F.T=n}}e.current=t,su=2}}function Hu(){if(su===2){su=0;var e=cu,t=lu,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=G;G|=4;try{ol(e,t.alternate,t)}finally{G=i,I.p=r,F.T=n}}su=3}}function Uu(){if(su===4||su===3){su=0,we();var e=cu,t=lu,n=uu,r=pu;t.subtreeFlags&10256||t.flags&10256?su=5:(su=0,lu=cu=null,Wu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ou=null),nt(n),t=t.stateNode,Fe&&typeof Fe.onCommitFiberRoot==`function`)try{Fe.onCommitFiberRoot(Pe,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=F.T,i=I.p,I.p=2,F.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{F.T=t,I.p=i}}uu&3&&Gu(),sd(e),i=e.pendingLanes,n&261930&&i&42?e===hu?mu++:(mu=0,hu=e):mu=0,cd(0,!1)}}function Wu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oa(t)))}function Gu(){return Vu(),Hu(),Uu(),Ku()}function Ku(){if(su!==5)return!1;var e=cu,t=du;du=0;var n=nt(uu),r=F.T,a=I.p;try{I.p=32>n?32:n,F.T=null,n=fu,fu=null;var o=cu,s=uu;if(su=0,lu=cu=null,uu=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,cd(0,!1),Fe&&typeof Fe.onPostCommitFiberRoot==`function`)try{Fe.onPostCommitFiberRoot(Pe,o)}catch{}return!0}finally{I.p=a,F.T=r,Wu(e,t)}}function qu(e,t,n){t=gi(n,t),t=Zs(e.stateNode,t,2),e=Va(e,t,2),e!==null&&(Xe(e,2),sd(e))}function Ju(e,t,n){if(e.tag===3)qu(e,e,n);else for(;t!==null;){if(t.tag===3){qu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ou===null||!ou.has(r))){e=gi(n,e),n=Qs(2),r=Va(t,n,2),r!==null&&($s(n,r,t,e),Xe(r,2),sd(r));break}}t=t.return}}function Yu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Gl=!0,i.add(n),e=Xu.bind(null,e,t,n),t.then(e,e))}function Xu(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Bl===e&&(q&n)===n&&(ql===4||ql===3&&(q&62914560)===q&&300>Te()-nu?!(G&2)&&Tu(e,0):Xl|=n,Ql===q&&(Ql=0)),sd(e)}function Zu(e,t){t===0&&(t=Je()),e=ti(e,t),e!==null&&(Xe(e,t),sd(e))}function Qu(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Zu(e,n)}function $u(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),Zu(e,n)}function ed(e,t){return xe(e,t)}var td=null,nd=null,rd=!1,id=!1,ad=!1,od=0;function sd(e){e!==nd&&e.next===null&&(nd===null?td=nd=e:nd=nd.next=e),id=!0,rd||(rd=!0,md())}function cd(e,t){if(!ad&&id){ad=!0;do for(var n=!1,r=td;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Le(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,pd(r,a))}else a=q,a=Ge(r,r===Bl?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Ke(r,a)||(n=!0,pd(r,a))}r=r.next}while(n);ad=!1}}function ld(){ud()}function ud(){id=rd=!1;var e=0;od!==0&&Xd()&&(e=od);for(var t=Te(),n=null,r=td;r!==null;){var i=r.next,a=dd(r,t);a===0?(r.next=null,n===null?td=i:n.next=i,i===null&&(nd=n)):(n=r,(e!==0||a&3)&&(id=!0)),r=i}su!==0&&su!==5||cd(e,!1),od!==0&&(od=0)}function dd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Le(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=qe(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Bl,n=q,n=Ge(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Vl===2||Vl===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Se(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Ke(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Se(r),nt(n)){case 2:case 8:n=Oe;break;case 32:n=ke;break;case 268435456:n=je;break;default:n=ke}return r=fd.bind(null,e),n=xe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Se(r),e.callbackPriority=2,e.callbackNode=null,2}function fd(e,t){if(su!==0&&su!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gu()&&e.callbackNode!==n)return null;var r=q;return r=Ge(e,e===Bl?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(yu(e,r,t),dd(e,Te()),e.callbackNode!=null&&e.callbackNode===n?fd.bind(null,e):null)}function pd(e,t){if(Gu())return null;yu(e,t,!0)}function md(){ef(function(){G&6?xe(De,ld):ud()})}function hd(){if(od===0){var e=la;e===0&&(e=Ve,Ve<<=1,!(Ve&261888)&&(Ve=256)),od=e}return od}function gd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Qt(``+e)}function _d(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function vd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=gd((i[st]||null).action),o=r.submitter;o&&(t=(t=o[st]||null)?gd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new xn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(od!==0){var e=o?_d(i,o):new FormData(i);Cs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?_d(i,o):new FormData(i),Cs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var yd=0;yd<Kr.length;yd++){var bd=Kr[yd];qr(bd.toLowerCase(),`on`+(bd[0].toUpperCase()+bd.slice(1)))}qr(Rr,`onAnimationEnd`),qr(zr,`onAnimationIteration`),qr(Br,`onAnimationStart`),qr(`dblclick`,`onDoubleClick`),qr(`focusin`,`onFocus`),qr(`focusout`,`onBlur`),qr(Vr,`onTransitionRun`),qr(Hr,`onTransitionStart`),qr(Ur,`onTransitionCancel`),qr(Wr,`onTransitionEnd`),Ct(`onMouseEnter`,[`mouseout`,`mouseover`]),Ct(`onMouseLeave`,[`mouseout`,`mouseover`]),Ct(`onPointerEnter`,[`pointerout`,`pointerover`]),Ct(`onPointerLeave`,[`pointerout`,`pointerover`]),St(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),St(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),St(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),St(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),St(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),St(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var xd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Sd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(xd));function Cd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}}}}function J(e,t){var n=t[lt];n===void 0&&(n=t[lt]=new Set);var r=e+`__bubble`;n.has(r)||(Dd(t,e,2,!1),n.add(r))}function wd(e,t,n){var r=0;t&&(r|=4),Dd(n,e,r,t)}var Td=`_reactListening`+Math.random().toString(36).slice(2);function Ed(e){if(!e[Td]){e[Td]=!0,bt.forEach(function(t){t!==`selectionchange`&&(Sd.has(t)||wd(t,!1,e),wd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Td]||(t[Td]=!0,wd(`selectionchange`,!1,t))}}function Dd(e,t,n,r){switch(_p(t)){case 2:var i=dp;break;case 8:i=fp;break;default:i=pp}n=i.bind(null,t,n,e),i=void 0,!un||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Od(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=ht(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}sn(function(){var r=a,i=tn(n),s=[];a:{var c=Gr.get(e);if(c!==void 0){var l=xn,u=e;switch(e){case`keypress`:if(gn(n)===0)break a;case`keydown`:case`keyup`:l=B;break;case`focusin`:u=`focus`,l=kn;break;case`focusout`:u=`blur`,l=kn;break;case`beforeblur`:case`afterblur`:l=kn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Dn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=On;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=zn;break;case Rr:case zr:case Br:l=An;break;case Wr:l=Bn;break;case`scroll`:case`scrollend`:l=Cn;break;case`wheel`:l=Vn;break;case`copy`:case`cut`:case`paste`:l=jn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Rn;break;case`toggle`:case`beforetoggle`:l=Hn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=cn(m,p),g!=null&&d.push(kd(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==en&&(u=n.relatedTarget||n.fromElement)&&(ht(u)||u[ct]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?ht(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Dn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Rn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:_t(l),h=u==null?c:_t(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,ht(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=jd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Md(s,c,l,d,!1),u!==null&&f!==null&&Md(s,f,u,d,!0)}}a:{if(c=r?_t(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=cr;else if(nr(c)){if(lr)v=vr;else{v=gr;var y=hr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Yt(r.elementType)&&(v=cr):v=_r;if(v&&=v(e,r)){rr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Vt(c,`number`,c.value)}switch(y=r?_t(r):window,e){case`focusin`:(nr(y)||y.contentEditable===`true`)&&(Or=y,kr=r,Ar=null);break;case`focusout`:Ar=kr=Or=null;break;case`mousedown`:jr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:jr=!1,Mr(s,n,i);break;case`selectionchange`:if(Dr)break;case`keydown`:case`keyup`:Mr(s,n,i)}var b;if(Wn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Qn?Xn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(qn&&n.locale!==`ko`&&(Qn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Qn&&(b=hn()):(fn=i,pn=`value`in fn?fn.value:fn.textContent,Qn=!0)),y=Ad(r,x),0<y.length&&(x=new Mn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=Zn(n),b!==null&&(x.data=b)))),(b=Kn?$n(e,n):er(e,n))&&(x=Ad(r,`onBeforeInput`),0<x.length&&(y=new Mn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),vd(s,e,r,n,i)}Cd(s,t)})}function kd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ad(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=cn(e,n),i!=null&&r.unshift(kd(e,i,a)),i=cn(e,t),i!=null&&r.push(kd(e,i,a))),e.tag===3)return r;e=e.return}return[]}function jd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Md(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=cn(n,a),l!=null&&o.unshift(kd(n,l,c))):i||(l=cn(n,a),l!=null&&o.push(kd(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Nd=/\r\n?/g,Pd=/\u0000|\uFFFD/g;function Fd(e){return(typeof e==`string`?e:``+e).replace(Nd,`
`).replace(Pd,``)}function Id(e,t){return t=Fd(t),Fd(e)===t}function Ld(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Gt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Gt(e,``+r);break;case`className`:kt(e,`class`,r);break;case`tabIndex`:kt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:kt(e,n,r);break;case`style`:Jt(e,r,o);break;case`data`:if(t!==`object`){kt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Qt(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&Ld(e,t,`name`,a.name,a,null),Ld(e,t,`formEncType`,a.formEncType,a,null),Ld(e,t,`formMethod`,a.formMethod,a,null),Ld(e,t,`formTarget`,a.formTarget,a,null)):(Ld(e,t,`encType`,a.encType,a,null),Ld(e,t,`method`,a.method,a,null),Ld(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Qt(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=$t);break;case`onScroll`:r!=null&&J(`scroll`,e);break;case`onScrollEnd`:r!=null&&J(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Qt(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:J(`beforetoggle`,e),J(`toggle`,e),Ot(e,`popover`,r);break;case`xlinkActuate`:At(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:At(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:At(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:At(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:At(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:At(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:At(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:At(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:At(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ot(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Xt.get(n)||n,Ot(e,n,r))}}function Rd(e,t,n,r,a,o){switch(n){case`style`:Jt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Gt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Gt(e,``+r);break;case`onScroll`:r!=null&&J(`scroll`,e);break;case`onScrollEnd`:r!=null&&J(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=$t);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!xt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[st]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ot(e,n,r)}}}function zd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:J(`error`,e),J(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Ld(e,t,o,s,n,null)}}a&&Ld(e,t,`srcSet`,n.srcSet,n,null),r&&Ld(e,t,`src`,n.src,n,null);return;case`input`:J(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:Ld(e,t,r,d,n,null)}}Bt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in J(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:Ld(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Ht(e,!!r,n,!0):Ht(e,!!r,t,!1);return;case`textarea`:for(s in J(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:Ld(e,t,s,c,n,null)}Wt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Ld(e,t,l,r,n,null)}return;case`dialog`:J(`beforetoggle`,e),J(`toggle`,e),J(`cancel`,e),J(`close`,e);break;case`iframe`:case`object`:J(`load`,e);break;case`video`:case`audio`:for(r=0;r<xd.length;r++)J(xd[r],e);break;case`image`:J(`error`,e),J(`load`,e);break;case`details`:J(`toggle`,e);break;case`embed`:case`source`:case`link`:J(`error`,e),J(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Ld(e,t,u,r,n,null)}return;default:if(Yt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Rd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Ld(e,t,c,r,n,null))}function Bd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Ld(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&Ld(e,t,p,m,r,f)}}zt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||Ld(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&Ld(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Ht(e,!!n,n?[]:``,!1):Ht(e,!!n,t,!0)):Ht(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Ld(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&Ld(e,t,s,a,r,o)}Ut(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Ld(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Ld(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Ld(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:Ld(e,t,u,p,r,m)}return;default:if(Yt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Rd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Rd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Ld(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Ld(e,t,f,p,r,m)}function Vd(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Hd(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Vd(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Vd(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Ud=null,Wd=null;function Gd(e){return e.nodeType===9?e:e.ownerDocument}function Kd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function qd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Jd(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Yd=null;function Xd(){var e=window.event;return e&&e.type===`popstate`?e!==Yd&&(Yd=e,!0):(Yd=null,!1)}var Zd=typeof setTimeout==`function`?setTimeout:void 0,Qd=typeof clearTimeout==`function`?clearTimeout:void 0,$d=typeof Promise==`function`?Promise:void 0,ef=typeof queueMicrotask==`function`?queueMicrotask:$d===void 0?Zd:function(e){return $d.resolve(null).then(e).catch(tf)};function tf(e){setTimeout(function(){throw e})}function nf(e){return e===`head`}function rf(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Ip(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[pt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vf(e.ownerDocument.body)}n=i}while(n);Ip(t)}function af(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function of(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:of(n),mt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function sf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[pt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=pf(e.nextSibling),e===null)break}return null}function cf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=pf(e.nextSibling),e===null))return null;return e}function lf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=pf(e.nextSibling),e===null))return null;return e}function uf(e){return e.data===`$?`||e.data===`$~`}function df(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function ff(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function pf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var mf=null;function hf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return pf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function gf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function _f(e,t,n){switch(t=Gd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function vf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);mt(e)}var yf=new Map,bf=new Set;function xf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Sf=I.d;I.d={f:Cf,r:wf,D:Df,C:Of,L:kf,m:Af,X:Mf,S:jf,M:Nf};function Cf(){var e=Sf.f(),t=Cu();return e||t}function wf(e){var t=gt(e);t!==null&&t.tag===5&&t.type===`form`?Ts(t):Sf.r(e)}var Tf=typeof document>`u`?null:document;function Ef(e,t,n){var r=Tf;if(r&&typeof t==`string`&&t){var i=Rt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bf.has(i)||(bf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),zd(t,`link`,e),yt(t),r.head.appendChild(t)))}}function Df(e){Sf.D(e),Ef(`dns-prefetch`,e,null)}function Of(e,t){Sf.C(e,t),Ef(`preconnect`,e,t)}function kf(e,t,n){Sf.L(e,t,n);var r=Tf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Rt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Rt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Rt(n.imageSizes)+`"]`)):i+=`[href="`+Rt(e)+`"]`;var a=i;switch(t){case`style`:a=Ff(e);break;case`script`:a=zf(e)}yf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),yf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(If(a))||t===`script`&&r.querySelector(Bf(a))||(t=r.createElement(`link`),zd(t,`link`,e),yt(t),r.head.appendChild(t)))}}function Af(e,t){Sf.m(e,t);var n=Tf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Rt(r)+`"][href="`+Rt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zf(e)}if(!yf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),yf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bf(a)))return}r=n.createElement(`link`),zd(r,`link`,e),yt(r),n.head.appendChild(r)}}}function jf(e,t,n){Sf.S(e,t,n);var r=Tf;if(r&&e){var i=vt(r).hoistableStyles,a=Ff(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(If(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=yf.get(a))&&Uf(e,n);var c=o=r.createElement(`link`);yt(c),zd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mf(e,t){Sf.X(e,t);var n=Tf;if(n&&e){var r=vt(n).hoistableScripts,i=zf(e),a=r.get(i);a||(a=n.querySelector(Bf(i)),a||(e=m({src:e,async:!0},t),(t=yf.get(i))&&Wf(e,t),a=n.createElement(`script`),yt(a),zd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nf(e,t){Sf.M(e,t);var n=Tf;if(n&&e){var r=vt(n).hoistableScripts,i=zf(e),a=r.get(i);a||(a=n.querySelector(Bf(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=yf.get(i))&&Wf(e,t),a=n.createElement(`script`),yt(a),zd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pf(e,t,n,r){var a=(a=se.current)?xf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Ff(n.href),n=vt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Ff(n.href);var o=vt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(If(e)))&&!o._p&&(s.instance=o,s.state.loading=5),yf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},yf.set(e,n),o||Rf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=zf(n),n=vt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Ff(e){return`href="`+Rt(e)+`"`}function If(e){return`link[rel="stylesheet"][`+e+`]`}function Lf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Rf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),zd(t,`link`,n),yt(t),e.head.appendChild(t))}function zf(e){return`[src="`+Rt(e)+`"]`}function Bf(e){return`script[async]`+e}function Vf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Rt(n.href)+`"]`);if(r)return t.instance=r,yt(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),yt(r),zd(r,`style`,a),Hf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Ff(n.href);var o=e.querySelector(If(a));if(o)return t.state.loading|=4,t.instance=o,yt(o),o;r=Lf(n),(a=yf.get(a))&&Uf(r,a),o=(e.ownerDocument||e).createElement(`link`),yt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),zd(o,`link`,r),t.state.loading|=4,Hf(o,n.precedence,e),t.instance=o;case`script`:return o=zf(n.src),(a=e.querySelector(Bf(o)))?(t.instance=a,yt(a),a):(r=n,(a=yf.get(o))&&(r=m({},n),Wf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),yt(a),zd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hf(r,n.precedence,e));return t.instance}function Hf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Uf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gf=null;function Kf(e,t,n){if(Gf===null){var r=new Map,i=Gf=new Map;i.set(n,r)}else i=Gf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[pt]||a[ot]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Y(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function X(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Ff(r.href),a=t.querySelector(If(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Zf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,yt(a);return}a=t.ownerDocument||t,r=Lf(r),(i=yf.get(i))&&Uf(r,i),a=a.createElement(`link`),yt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),zd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Zf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Yf=0;function Xf(e,t){return e.stylesheets&&e.count===0&&$f(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&$f(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Yf===0&&(Yf=62500*Hd());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$f(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Yf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Zf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)$f(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Qf=null;function $f(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qf=new Map,t.forEach(ep,e),Qf=null,Zf.call(e))}function ep(e,t){if(!(t.state.loading&4)){var n=Qf.get(e);if(n)var r=n.get(null);else{n=new Map,Qf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Zf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var tp={$$typeof:C,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function np(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ye(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ye(0),this.hiddenUpdates=Ye(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function rp(e,t,n,r,i,a,o,s,c,l,u,d){return e=new np(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=oi(3,null,null,t),e.current=a,a.stateNode=e,t=aa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ra(a),e}function ip(e){return e?(e=ii,e):ii}function ap(e,t,n,r,i,a){i=ip(i),r.context===null?r.context=i:r.pendingContext=i,r=Ba(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Va(e,r,t),n!==null&&(vu(n,e,t),Ha(n,e,t))}function op(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function sp(e,t){op(e,t),(e=e.alternate)&&op(e,t)}function cp(e){if(e.tag===13||e.tag===31){var t=ti(e,67108864);t!==null&&vu(t,e,67108864),sp(e,67108864)}}function lp(e){if(e.tag===13||e.tag===31){var t=gu();t=tt(t);var n=ti(e,t);n!==null&&vu(n,e,t),sp(e,t)}}var up=!0;function dp(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=2,pp(e,t,n,r)}finally{I.p=a,F.T=i}}function fp(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=8,pp(e,t,n,r)}finally{I.p=a,F.T=i}}function pp(e,t,n,r){if(up){var i=mp(r);if(i===null)Od(e,t,r,hp,n),Ep(e,r);else if(Op(i,e,t,n,r))r.stopPropagation();else if(Ep(e,r),t&4&&-1<Tp.indexOf(e)){for(;i!==null;){var a=gt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=We(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Le(o);s.entanglements[1]|=c,o&=~c}sd(a),!(G&6)&&(iu=Te()+500,cd(0,!1))}}break;case 31:case 13:s=ti(a,2),s!==null&&vu(s,a,2),Cu(),sp(a,2)}if(a=mp(r),a===null&&Od(e,t,r,hp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Od(e,t,r,null,n)}}function mp(e){return e=tn(e),gp(e)}var hp=null;function gp(e){if(hp=null,e=ht(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return hp=e,null}function _p(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ee()){case De:return 2;case Oe:return 8;case ke:case Ae:return 32;case je:return 268435456;default:return 32}default:return 32}}var vp=!1,yp=null,bp=null,xp=null,Sp=new Map,Cp=new Map,wp=[],Tp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Ep(e,t){switch(e){case`focusin`:case`focusout`:yp=null;break;case`dragenter`:case`dragleave`:bp=null;break;case`mouseover`:case`mouseout`:xp=null;break;case`pointerover`:case`pointerout`:Sp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Cp.delete(t.pointerId)}}function Dp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=gt(t),t!==null&&cp(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Op(e,t,n,r,i){switch(t){case`focusin`:return yp=Dp(yp,e,t,n,r,i),!0;case`dragenter`:return bp=Dp(bp,e,t,n,r,i),!0;case`mouseover`:return xp=Dp(xp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Sp.set(a,Dp(Sp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Cp.set(a,Dp(Cp.get(a)||null,e,t,n,r,i)),!0}return!1}function kp(e){var t=ht(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,it(e.priority,function(){lp(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,it(e.priority,function(){lp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ap(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=mp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);en=r,n.target.dispatchEvent(r),en=null}else return t=gt(n),t!==null&&cp(t),e.blockedOn=n,!1;t.shift()}return!0}function jp(e,t,n){Ap(e)&&n.delete(t)}function Mp(){vp=!1,yp!==null&&Ap(yp)&&(yp=null),bp!==null&&Ap(bp)&&(bp=null),xp!==null&&Ap(xp)&&(xp=null),Sp.forEach(jp),Cp.forEach(jp)}function Np(e,n){e.blockedOn===n&&(e.blockedOn=null,vp||(vp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Mp)))}var Pp=null;function Fp(e){Pp!==e&&(Pp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Pp===e&&(Pp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(gp(r||n)===null)continue;break}var a=gt(n);a!==null&&(e.splice(t,3),t-=3,Cs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Ip(e){function t(t){return Np(t,e)}yp!==null&&Np(yp,e),bp!==null&&Np(bp,e),xp!==null&&Np(xp,e),Sp.forEach(t),Cp.forEach(t);for(var n=0;n<wp.length;n++){var r=wp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<wp.length&&(n=wp[0],n.blockedOn===null);)kp(n),n.blockedOn===null&&wp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[st]||null;if(typeof a==`function`)o||Fp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[st]||null)s=o.formAction;else if(gp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Fp(n)}}}function Lp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Rp(e){this._internalRoot=e}zp.prototype.render=Rp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;ap(n,gu(),e,t,null,null)},zp.prototype.unmount=Rp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ap(e.current,2,null,e,null,null),Cu(),t[ct]=null}};function zp(e){this._internalRoot=e}zp.prototype.unstable_scheduleHydration=function(e){if(e){var t=rt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<wp.length&&t!==0&&t<wp[n].priority;n++);wp.splice(n,0,e),n===0&&kp(e)}};var Bp=n.version;if(Bp!==`19.2.8`)throw Error(i(527,Bp,`19.2.8`));I.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Vp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:F,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Hp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hp.isDisabled&&Hp.supportsFiber)try{Pe=Hp.inject(Vp),Fe=Hp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ks,s=qs,c=Js;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=rp(e,1,!1,null,null,n,r,null,o,s,c,Lp),e[ct]=t.current,Ed(e),new Rp(t)}})),_=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=l(d(),1),y=_(),b=l(h(),1),x=`modulepreload`,S=function(e){return`/OLeaf/`+e},C={},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=S(t,n),t=s(t),t in C)return;C[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:x,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},T=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,E=/^[\\/]{2}/;function D(e,t){return t+e.replace(/\\/g,`/`)}var O=`popstate`;function k(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function A(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=I(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ee(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:F(t))}function r(e,t){M(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return te(t,n,r,e)}function j(e,t){if(e===!1||e==null)throw Error(t)}function M(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function N(){return Math.random().toString(36).substring(2,10)}function P(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ee(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?I(t):t,state:n,key:t&&t.key||r||N(),mask:i}}function F({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function I(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function te(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=k(e)?e:ee(h.location,e,t);n&&n(r,e),l=u()+1;let d=P(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=k(e)?e:ee(h.location,e,t);n&&n(r,e),l=u();let i=P(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return ne(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(O,d),c=e,()=>{i.removeEventListener(O,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function ne(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),j(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:F(t);return i=i.replace(/ $/,`%20`),!n&&E.test(i)&&(i=r+i),new URL(i,r)}function re(e,t,n=`/`){return ie(e,t,n,!1)}function ie(e,t,n,r,i){let a=xe((typeof t==`string`?I(t):t).pathname||`/`,n);if(a==null)return null;let o=i??L(e),s=null,c=be(a);for(let e=0;s==null&&e<o.length;++e)s=ge(o[e],c,r);return s}function L(e){let t=R(e);return oe(t),t}function R(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;j(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=ke([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(j(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),R(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:me(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=ye(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ae(e.path))a(e,t,!0,n)}),t}function ae(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ae(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function oe(e){e.sort((e,t)=>e.score===t.score?he(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var se=/^:[\w-]+$/,ce=3,le=2,ue=1,de=10,fe=-2,pe=e=>e===`*`;function me(e,t){let n=e.split(`/`),r=n.length;return n.some(pe)&&(r+=fe),t&&(r+=le),n.filter(e=>!pe(e)).reduce((e,t)=>e+(se.test(t)?ce:t===``?ue:de),r)}function he(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ge(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?ve(u,l,s.matcher,s.compiledParams):_e(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=_e({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:ke([a,d.pathname]),pathnameBase:je(ke([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=ke([a,d.pathnameBase]))}return o}function _e(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ye(e.path,e.caseSensitive,e.end);return ve(e,t,n,r)}function ve(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function ye(e,t=!1,n=!0){M(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function be(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return M(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function xe(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Se(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?I(e):e,a;return n?(n=Oe(n),a=n.startsWith(`/`)?Ce(n.substring(1),`/`):Ce(n,t)):a=t,{pathname:a,search:Me(r),hash:Ne(i)}}function Ce(e,t){let n=Ae(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function we(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Te(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ee(e){let t=Te(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function De(e,t,n,r=!1){let i;typeof e==`string`?i=I(e):(i={...e},j(!i.pathname||!i.pathname.includes(`?`),we(`?`,`pathname`,`search`,i)),j(!i.pathname||!i.pathname.includes(`#`),we(`#`,`pathname`,`hash`,i)),j(!i.search||!i.search.includes(`#`),we(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Se(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Oe=e=>e.replace(/[\\/]{2,}/g,`/`),ke=e=>Oe(e.join(`/`)),Ae=e=>e.replace(/\/+$/,``),je=e=>Ae(e).replace(/^\/*/,`/`),Me=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ne=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Pe=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Fe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ie(e){return ke(e.map(e=>e.route.path).filter(Boolean))||`/`}var Le=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Re(e,t){let n=e;if(typeof n!=`string`||!T.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Le)try{let e=new URL(window.location.href),r=E.test(n)?new URL(D(n,e.protocol)):new URL(n),a=xe(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{M(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var ze=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(ze);var Be=[`GET`,...ze];new Set(Be);var Ve=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function He(e){try{return Ve.includes(new URL(e).protocol)}catch{return!1}}var Ue=v.createContext(null);Ue.displayName=`DataRouter`;var We=v.createContext(null);We.displayName=`DataRouterState`;var Ge=v.createContext(!1);function Ke(){return v.useContext(Ge)}var qe=v.createContext({isTransitioning:!1});qe.displayName=`ViewTransition`;var Je=v.createContext(new Map);Je.displayName=`Fetchers`;var Ye=v.createContext(null);Ye.displayName=`Await`;var Xe=v.createContext(null);Xe.displayName=`Navigation`;var Ze=v.createContext(null);Ze.displayName=`Location`;var Qe=v.createContext({outlet:null,matches:[],isDataRoute:!1});Qe.displayName=`Route`;var $e=v.createContext(null);$e.displayName=`RouteError`;var et=`REACT_ROUTER_ERROR`,tt=`REDIRECT`,nt=`ROUTE_ERROR_RESPONSE`;function rt(e){if(e.startsWith(`${et}:${tt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function it(e){if(e.startsWith(`${et}:${nt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Pe(t.status,t.statusText,t.data)}catch{}}function at(e,{relative:t}={}){j(ot(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=v.useContext(Xe),{hash:i,pathname:a,search:o}=pt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:ke([n,a])),r.createHref({pathname:s,search:o,hash:i})}function ot(){return v.useContext(Ze)!=null}function st(){return j(ot(),`useLocation() may be used only in the context of a <Router> component.`),v.useContext(Ze).location}var ct=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function lt(e){v.useContext(Xe).static||v.useLayoutEffect(e)}function ut(){let{isDataRoute:e}=v.useContext(Qe);return e?At():dt()}function dt(){j(ot(),`useNavigate() may be used only in the context of a <Router> component.`);let e=v.useContext(Ue),{basename:t,navigator:n}=v.useContext(Xe),{matches:r}=v.useContext(Qe),{pathname:i}=st(),a=JSON.stringify(Ee(r)),o=v.useRef(!1);return lt(()=>{o.current=!0}),v.useCallback((r,s={})=>{if(M(o.current,ct),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=De(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:ke([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}v.createContext(null);function ft(){let{matches:e}=v.useContext(Qe);return e[e.length-1]?.params??{}}function pt(e,{relative:t}={}){let{matches:n}=v.useContext(Qe),{pathname:r}=st(),i=JSON.stringify(Ee(n));return v.useMemo(()=>De(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function mt(e,t){return ht(e,t)}function ht(e,t,n){j(ot(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=v.useContext(Xe),{matches:i}=v.useContext(Qe),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Mt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=st(),d;if(t){let e=typeof t==`string`?I(t):t;j(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):re(e,{pathname:p});M(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),M(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=St(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:ke([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:ke([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?v.createElement(Ze.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function gt(){let e=kt(),t=Fe(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=v.createElement(v.Fragment,null,v.createElement(`p`,null,`💿 Hey developer 👋`),v.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,v.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,v.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),v.createElement(v.Fragment,null,v.createElement(`h2`,null,`Unexpected Application Error!`),v.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?v.createElement(`pre`,{style:i},n):null,o)}var _t=v.createElement(gt,null),vt=class extends v.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=it(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:v.createElement(Qe.Provider,{value:this.props.routeContext},v.createElement($e.Provider,{value:e,children:this.props.component}));return this.context?v.createElement(bt,{error:e},t):t}};vt.contextType=Ge;var yt=new WeakMap;function bt({children:e,error:t}){let{basename:n}=v.useContext(Xe);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=rt(t.digest);if(e){let r=yt.get(t);if(r)throw r;let i=Re(e.location,n),a=i.absoluteURL||i.to;if(He(a))throw Error(`Invalid redirect location`);if(Le&&!yt.get(t)){if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw yt.set(t,n),n}}return v.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function xt({routeContext:e,match:t,children:n}){let r=v.useContext(Ue);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),v.createElement(Qe.Provider,{value:e},n)}function St(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);j(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ie(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||_t,o&&(s<0&&c===0?(Mt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?v.createElement(n.route.Component,null):n.route.element?n.route.element:e,v.createElement(xt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?v.createElement(vt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Ct(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function wt(e){let t=v.useContext(Ue);return j(t,Ct(e)),t}function Tt(e){let t=v.useContext(We);return j(t,Ct(e)),t}function Et(e){let t=v.useContext(Qe);return j(t,Ct(e)),t}function Dt(e){let t=Et(e),n=t.matches[t.matches.length-1];return j(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ot(){return Dt(`useRouteId`)}function kt(){let e=v.useContext($e),t=Tt(`useRouteError`),n=Dt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function At(){let{router:e}=wt(`useNavigate`),t=Dt(`useNavigate`),n=v.useRef(!1);return lt(()=>{n.current=!0}),v.useCallback(async(r,i={})=>{M(n.current,ct),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var jt={};function Mt(e,t,n){!t&&!jt[e]&&(jt[e]=!0,M(!1,n))}v.memo(Nt);function Nt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return ht(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Pt({to:e,replace:t,state:n,relative:r}){j(ot(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=v.useContext(Xe);M(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=v.useContext(Qe),{pathname:o}=st(),s=ut(),c=De(e,Ee(a),o,r===`path`),l=JSON.stringify(c);return v.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Ft(e){j(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function It({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){j(!ot(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=v.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=I(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=v.useMemo(()=>{let e=xe(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return M(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:v.createElement(Xe.Provider,{value:c},v.createElement(Ze.Provider,{children:t,value:h}))}function Lt({children:e,location:t}){return mt(Rt(e),t)}v.Component;function Rt(e,t=[]){let n=[];return v.Children.forEach(e,(e,r)=>{if(!v.isValidElement(e))return;let i=[...t,r];if(e.type===v.Fragment){n.push.apply(n,Rt(e.props.children,i));return}j(e.type===Ft,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),j(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Rt(e.props.children,i)),n.push(a)}),n}var zt=`get`,Bt=`application/x-www-form-urlencoded`;function Vt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Ht(e){return Vt(e)&&e.tagName.toLowerCase()===`button`}function Ut(e){return Vt(e)&&e.tagName.toLowerCase()===`form`}function Wt(e){return Vt(e)&&e.tagName.toLowerCase()===`input`}function Gt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Kt(e,t){return e.button===0&&(!t||t===`_self`)&&!Gt(e)}function qt(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function Jt(e,t){let n=qt(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Yt=null;function Xt(){if(Yt===null)try{new FormData(document.createElement(`form`),0),Yt=!1}catch{Yt=!0}return Yt}var Zt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Qt(e){return e!=null&&!Zt.has(e)?(M(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Bt}"`),null):e}function $t(e,t){let n,r,i,a,o;if(Ut(e)){let o=e.getAttribute(`action`);r=o?xe(o,t):null,n=e.getAttribute(`method`)||zt,i=Qt(e.getAttribute(`enctype`))||Bt,a=new FormData(e)}else if(Ht(e)||Wt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?xe(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||zt,i=Qt(e.getAttribute(`formenctype`))||Qt(o.getAttribute(`enctype`))||Bt,a=new FormData(o,e),!Xt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Vt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=zt,r=null,i=Bt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function en(e,t){if(e===!1||e==null)throw Error(t)}function tn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&xe(i.pathname,t)===`/`?`${Ae(t)}/_root.${r}`:`${Ae(i.pathname)}.${r}`,i}async function nn(e,t){if(e.id in t)return t[e.id];try{let n=await w(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function rn(e){return e!=null&&typeof e.page==`string`}function an(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function on(e,t,n){return dn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await nn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(an).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function sn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function cn(e,t,{includeHydrateFallback:n}={}){return ln(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function ln(e){return[...new Set(e)]}function un(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function dn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!rn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(un(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function fn(){let e=v.useContext(Ue);return en(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function pn(){let e=v.useContext(We);return en(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var mn=v.createContext(void 0);mn.displayName=`FrameworkContext`;function hn(){let e=v.useContext(mn);return en(e,`You must render this element inside a <HydratedRouter> element`),e}function gn(e,t){let n=v.useContext(mn),[r,i]=v.useState(!1),[a,o]=v.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=v.useRef(null);v.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),v.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:_n(s,p),onBlur:_n(c,m),onMouseEnter:_n(l,p),onMouseLeave:_n(u,m),onTouchStart:_n(d,p)}]:[a,f,{}]:[!1,f,{}]}function _n(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function vn({page:e,...t}){let n=Ke(),{nonce:r}=hn(),{router:i}=fn(),a=v.useMemo(()=>re(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?v.createElement(bn,{page:e,matches:a,...t}):v.createElement(xn,{page:e,matches:a,...t})):null}function yn(e){let{manifest:t,routeModules:n}=hn(),[r,i]=v.useState([]);return v.useEffect(()=>{let r=!1;return on(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function bn({page:e,matches:t,...n}){let r=st(),{future:i}=hn(),{basename:a}=fn(),o=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=tn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return v.createElement(v.Fragment,null,o.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function xn({page:e,matches:t,...n}){let r=st(),{future:i,manifest:a,routeModules:o}=hn(),{basename:s}=fn(),{loaderData:c,matches:l}=pn(),u=v.useMemo(()=>sn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=v.useMemo(()=>sn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=tn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=v.useMemo(()=>cn(d,a),[d,a]),m=yn(d);return v.createElement(v.Fragment,null,f.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>v.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>v.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Sn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}v.Component;var Cn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Cn&&(window.__reactRouterVersion=`7.18.2`)}catch{}function wn({basename:e,children:t,useTransitions:n,window:r}){let i=v.useRef();i.current??=A({window:r,v5Compat:!0});let a=i.current,[o,s]=v.useState({action:a.action,location:a.location}),c=v.useCallback(e=>{n===!1?s(e):v.startTransition(()=>s(e))},[n]);return v.useLayoutEffect(()=>a.listen(c),[a,c]),v.createElement(It,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var z=v.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=v.useContext(Xe),y=typeof l==`string`&&T.test(l),b=Re(l,h);l=b.to;let x=at(l,{relative:r}),S=st(),C=null;if(o){let e=De(o,[],S.mask?S.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:ke([h,e.pathname])),C=g.createHref(e)}let[w,E,D]=gn(n,p),O=kn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function k(t){e&&e(t),t.defaultPrevented||O(t)}let A=!(b.isExternal||i),j=v.createElement(`a`,{...p,...D,href:(A?C:void 0)||b.absoluteURL||x,onClick:A?k:e,ref:Sn(m,E),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return w&&!y?v.createElement(v.Fragment,null,j,v.createElement(vn,{page:x})):j});z.displayName=`Link`;var Tn=v.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=pt(a,{relative:c.relative}),d=st(),f=v.useContext(We),{navigator:p,basename:m}=v.useContext(Xe),h=f!=null&&Fn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=xe(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=_===g||!r&&_.startsWith(g)&&_.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return v.createElement(z,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});Tn.displayName=`NavLink`;var En=v.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=zt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=v.useContext(Xe),g=Nn(),_=Pn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&T.test(s);return v.createElement(`form`,{ref:m,method:y,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?v.startTransition(()=>p()):p()},...p,"data-discover":!b&&e===`render`?`true`:void 0})});En.displayName=`Form`;function Dn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function On(e){let t=v.useContext(Ue);return j(t,Dn(e)),t}function kn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=ut(),d=st(),f=pt(e,{relative:o});return v.useCallback(p=>{if(Kt(p,t)){p.preventDefault();let t=n===void 0?F(d)===F(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?v.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function An(e){M(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=v.useRef(qt(e)),n=v.useRef(!1),r=st(),i=v.useMemo(()=>Jt(r.search,n.current?null:t.current),[r.search]),a=ut();return[i,v.useCallback((e,t)=>{let r=qt(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var jn=0,Mn=()=>`__${String(++jn)}__`;function Nn(){let{router:e}=On(`useSubmit`),{basename:t}=v.useContext(Xe),n=Ot(),r=e.fetch,i=e.navigate;return v.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=$t(e,t);if(a.navigate===!1){let e=a.fetcherKey||Mn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Pn(e,{relative:t}={}){let{basename:n}=v.useContext(Xe),r=v.useContext(Qe);j(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...pt(e||`.`,{relative:t})},o=st();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:ke([n,a.pathname])),F(a)}function Fn(e,{relative:t}={}){let n=v.useContext(qe);j(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=On(`useViewTransitionState`),i=pt(e,{relative:t});if(!n.isTransitioning)return!1;let a=xe(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=xe(n.nextLocation.pathname,r)||n.nextLocation.pathname;return _e(i.pathname,o)!=null||_e(i.pathname,a)!=null}var In=`<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1789899409625" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12947" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><path d="M381.3 411.9l-61-56.2c-4.6-4.3-4.9-11.5-0.7-16.1L542 98.4l77.8 71.7-222.4 241.2c-4.2 4.6-11.5 4.9-16.1 0.6z" fill="#2E7D5B" p-id="12948"></path><path d="M589.4 202l-40.2 43.6c38.2 37 61.9 88.9 61.9 146.3 0 112.5-91.2 203.7-203.7 203.7-63.1 0-119.4-28.7-156.8-73.7h-71.8c45.3 79.4 130.7 133 228.6 133 145.3 0 263-117.8 263-263 0.1-74.6-31-142-81-189.9z" fill="#5B2A86" p-id="12949"></path><path d="M360.1 541.3H124.4c-10.2 0-18.6-8.4-18.6-18.6 0-10.2 8.4-18.6 18.6-18.6h235.7c10.2 0 18.6 8.4 18.6 18.6 0 10.3-8.4 18.6-18.6 18.6z" fill="#C2402E" p-id="12950"></path><path d="M656.73303 923.774185a183.7 183.7 0 1 0 52.281278-363.661144 183.7 183.7 0 1 0-52.281278 363.661144Z" fill="#0C3B2E" p-id="12951"></path><path d="M745.4 870.9c-1.5 0-2.9-0.8-3.6-2.3-1-2-0.1-4.4 1.9-5.3 42.8-20.8 72.4-61.2 79.2-108.3 0.3-2.2 2.3-3.7 4.5-3.4 2.2 0.3 3.7 2.3 3.4 4.5-7.1 49.7-38.4 92.4-83.6 114.4-0.6 0.3-1.2 0.4-1.8 0.4z" fill="#FFFFFF" p-id="12952"></path><path d="M629.164876 817.095199a123 123 0 1 0 35.005973-243.496575 123 123 0 1 0-35.005973 243.496575Z" fill="#1A5741" p-id="12953"></path><path d="M267.9 857.8h160v30h-160z" fill="#C2402E" p-id="12954"></path><path d="M594.9 834.3h-349c-9.8 0-17.7-7.9-17.7-17.7 0-30.5 24.8-55.3 55.3-55.3h273.7c30.5 0 55.3 24.8 55.3 55.3 0 9.8-7.9 17.7-17.6 17.7z m-311.3-65c-26.1 0-47.3 21.2-47.3 47.3 0 5.3 4.3 9.7 9.7 9.7h348.9c5.3 0 9.7-4.3 9.7-9.7 0-26.1-21.2-47.3-47.3-47.3H283.6z" fill="" p-id="12955"></path><path d="M446.3 768.6h-51.9v-82.5l4.3 0.4c7.3 0.6 14.6 0.9 21.6 0.9s14.3-0.3 21.6-0.9l4.3-0.4v82.5z m-43.9-8h35.9v-65.9c-6 0.4-12.1 0.6-18 0.6s-11.9-0.2-18-0.6v65.9zM379 562.4H143.3c-12.5 0-22.6-10.2-22.6-22.6s10.2-22.6 22.6-22.6H379c12.5 0 22.6 10.2 22.6 22.6s-10.1 22.6-22.6 22.6z m-235.7-37.2c-8.1 0-14.6 6.6-14.6 14.6s6.6 14.6 14.6 14.6H379c8.1 0 14.6-6.6 14.6-14.6s-6.6-14.6-14.6-14.6H143.3zM408.6 447.2c-3.7 0-7.5-1.3-10.4-4.1l-61-56.2c-6.2-5.8-6.6-15.5-0.9-21.8L561.4 121l83.6 77.1-225.1 244.2c-3 3.2-7.1 4.9-11.3 4.9z m-5-9.9c3 2.8 7.7 2.6 10.5-0.4l219.7-238.3-71.9-66.3-219.7 238.3c-2.8 3-2.6 7.7 0.4 10.5l61 56.2z" fill="" p-id="12956"></path><path d="M408.6 447.2c-3.7 0-7.5-1.3-10.4-4.1l-61-56.2c-6.2-5.8-6.6-15.5-0.9-21.8L561.4 121l83.6 77.1-225.1 244.2c-3 3.2-7.1 4.9-11.3 4.9z m-5-9.9c3 2.8 7.7 2.6 10.5-0.4l219.7-238.3-71.9-66.3-219.7 238.3c-2.8 3-2.6 7.7 0.4 10.5l61 56.2z" fill="" p-id="12957"></path><path d="M353.8 472c-1.7 0-3.5-0.6-4.9-1.9l-34.7-32c-1.4-1.3-2.2-3.1-2.3-5-0.1-1.9 0.6-3.8 1.9-5.2l36.6-39.7 45.3 41.8-36.6 39.7c-1.4 1.6-3.3 2.3-5.3 2.3z m-33.5-39.2l33.5 30.9 30.6-33.2-33.5-30.9-30.6 33.2zM653.9 214.7c-1.7 0-3.3-0.6-4.6-1.8l-103-95c-2.8-2.6-3-6.9-0.4-9.7l6.6-7.1c1.2-1.3 2.9-2.1 4.8-2.2 1.8-0.1 3.6 0.6 4.9 1.8l103 95c1.3 1.2 2.1 2.9 2.2 4.8 0.1 1.8-0.6 3.6-1.8 4.9l-6.6 7.1c-1.4 1.5-3.2 2.2-5.1 2.2zM552.5 112.9l101.3 93.4 5-5.4-101.3-93.4-5 5.4z m107.2 88.7z" fill="" p-id="12958"></path><path d="M635.7 177c-1.7 0-3.4-0.6-4.7-1.8l-45.6-42.1c-1.4-1.2-2.1-2.9-2.2-4.8-0.1-1.8 0.6-3.6 1.8-5l19.3-20.9c1.2-1.4 2.9-2.1 4.8-2.2 1.8-0.1 3.6 0.6 5 1.8l45.6 42.1c1.4 1.2 2.1 2.9 2.2 4.8 0.1 1.8-0.6 3.6-1.8 5l-19.3 20.9c-1.2 1.4-2.9 2.1-4.8 2.2h-0.3z m-44.1-49l44 40.6 17.8-19.3-44-40.6-17.8 19.3zM443.8 412.4c-2 0-4-0.7-5.6-2.2l-71.4-65.9c-1.6-1.5-2.6-3.5-2.7-5.8-0.1-2.2 0.7-4.3 2.2-6l26.9-29.2c3.1-3.4 8.4-3.6 11.7-0.5l71.4 65.9c1.6 1.5 2.6 3.5 2.7 5.8 0.1 2.2-0.7 4.3-2.2 6l-26.9 29.2c-1.6 1.8-3.8 2.7-6.1 2.7z m-44.5-103.6c-0.1 0-0.2 0-0.2 0.1l-26.9 29.2c-0.1 0.1-0.1 0.1-0.1 0.2s0 0.2 0.1 0.2l71.4 65.9c0.1 0.1 0.3 0.1 0.4 0l26.9-29.2c0.1-0.1 0.1-0.1 0.1-0.2s0-0.2-0.1-0.2l-71.4-65.9c0-0.1-0.1-0.1-0.2-0.1zM575.7 212.1L553 191.3c-1.8-1.7-2-4.6-0.3-6.4 1.7-1.8 4.6-2 6.4-0.3l22.6 20.9c1.8 1.7 2 4.6 0.3 6.4-1.6 1.8-4.5 1.9-6.3 0.2zM548 242.1l-22.6-20.9c-1.8-1.7-2-4.6-0.3-6.4 1.7-1.8 4.6-2 6.4-0.3l22.6 20.9c1.8 1.7 2 4.6 0.3 6.4-1.6 1.9-4.5 2-6.4 0.3zM520.4 272.1l-22.6-20.9c-1.8-1.7-2-4.6-0.3-6.4 1.7-1.8 4.6-2 6.4-0.3l22.6 20.9c1.8 1.7 2 4.6 0.3 6.4-1.7 1.9-4.6 2-6.4 0.3z" fill="" p-id="12959"></path><path d="M420.4 695.4c-48 0-95.1-12.9-136.1-37.3-39.9-23.7-73-57.5-96-97.7l-3.4-6h80.6l1.2 1.4c38.1 45.9 94.1 72.2 153.7 72.2 110.1 0 199.7-89.6 199.7-199.7 0-54.5-21.6-105.5-60.7-143.4l-2.8-2.7 45.6-49.5 2.9 2.8c25.7 24.7 46 53.7 60.2 86.2 14.7 33.7 22.1 69.5 22.1 106.6 0 71.3-27.8 138.4-78.2 188.8-50.4 50.5-117.5 78.3-188.8 78.3z m-221.7-133c46.8 77.3 131.1 125 221.6 125 142.8 0 259-116.2 259-259 0-69.9-27.3-135.1-76.9-184.2L567.7 282c39 39.2 60.4 91 60.4 146.4 0 114.5-93.2 207.7-207.7 207.7-61.3 0-119.1-26.8-158.7-73.7h-63z" fill="" p-id="12960"></path><path d="M758.198 251.784l95.67-24.28 24.28 95.67-95.67 24.28z" fill="#2E7D5B" p-id="12961"></path><path d="M760.2 380.6l42.5-0.1c4.4 0 8 3.6 8 8s-3.6 8-8 8l-42.5 0.1c-4.4 0-8-3.6-8-8 0.1-4.4 3.6-8 8-8zM725.2 336.3l77.1-0.1c4.4 0 8 3.6 8 8s-3.6 8-8 8l-77.1 0.1c-4.4 0-8-3.6-8-8 0.1-4.4 3.6-8 8-8zM700.2 292l102.4-0.2c4.4 0 8 3.6 8 8s-3.6 8-8 8l-102.3 0.2c-4.4 0-8-3.6-8-8s3.5-8 7.9-8z" fill="" p-id="12962"></path></svg>`,Ln=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),B=o(((e,t)=>{t.exports=Ln()}))(),Rn=[[`fill="#2E7D5B"`,`style="fill:var(--color-eco)"`],[`fill="#5B2A86"`,`style="fill:var(--color-accent-bright)"`],[`fill="#C2402E"`,`style="fill:var(--color-brass)"`],[`fill="#0C3B2E"`,`style="fill:var(--color-eco)"`],[`fill="#1A5741"`,`style="fill:var(--color-eco)"`],[`fill="#FFFFFF"`,`style="fill:var(--color-paper-dark)"`],[`fill=""`,`style="fill:var(--color-photo-ink)"`]].reduce((e,[t,n])=>e.replaceAll(t,n),In);function zn({className:e=``}){return(0,B.jsx)(`span`,{className:`qif-microscope ${e}`.trim(),"aria-hidden":`true`,dangerouslySetInnerHTML:{__html:Rn}})}var Bn=`/OLeaf/assets/logo2-Ch4JhZHR.png`,Vn=900,Hn=4e3,Un=380;function Wn(){let[e]=(0,v.useState)(()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),[t,n]=(0,v.useState)(!1),[r,i]=(0,v.useState)(!1),a=(0,v.useRef)([]);return(0,v.useEffect)(()=>{if(e)return;let t=performance.now(),r=a.current,o=(e,t)=>{r.push(window.setTimeout(e,t))},s=document.documentElement,c=s.style.overflow;s.style.overflow=`hidden`;let l=()=>{s.style.overflow=c},u=()=>{let e=Math.max(0,Vn-(performance.now()-t));o(()=>{n(!0),l(),o(()=>i(!0),Un)},e)},d=!1,f=()=>{d||(d=!0,u())};return document.readyState===`complete`?f():window.addEventListener(`load`,f,{once:!0}),o(f,Hn),()=>{r.forEach(window.clearTimeout),window.removeEventListener(`load`,f),l()}},[e]),e||r?null:(0,B.jsxs)(`figure`,{className:`qif-loader${t?` is-done`:``}`,role:`status`,"aria-label":`正在调焦`,children:[(0,B.jsx)(`img`,{src:Bn,alt:`生物启扉协会会徽`,className:`qif-loader__logo`}),(0,B.jsx)(zn,{className:`qif-loader__icon`}),(0,B.jsx)(`figcaption`,{className:`qif-loader__caption`,children:`FOCUSING · 正在调焦`})]})}var Gn=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Kn=e=>{document.getElementById(e)?.scrollIntoView({behavior:Gn()?`auto`:`smooth`,block:`start`})};function qn(){let e=ut(),{pathname:t}=st();return n=>r=>{r?.preventDefault(),t===`/`?Kn(n):(e(`/`),setTimeout(()=>Kn(n),120))}}var Jn=`shnda-theme`,Yn=`shnda:themechange`,Xn=`(prefers-color-scheme: dark)`,Zn={dark:`#0b0b12`,light:`#fbfafd`},Qn=typeof window<`u`;function $n(){if(!Qn)return`system`;try{let e=window.localStorage.getItem(Jn);return e===`light`||e===`dark`?e:`system`}catch{return`system`}}function er(){return Qn&&window.matchMedia(Xn).matches}function tr(e){return e===`light`||e===`dark`?e:er()?`dark`:`light`}function nr(e){if(!Qn)return`light`;let t=tr(e),n=document.documentElement;n.dataset.theme=t,n.classList.toggle(`dark`,t===`dark`),n.style.colorScheme=t;let r=document.querySelector(`meta[name="theme-color"]`);return r&&r.setAttribute(`content`,Zn[t]),t}function rr(e){if(!Qn)return;try{e===`system`?window.localStorage.removeItem(Jn):window.localStorage.setItem(Jn,e)}catch{}let t=()=>{nr(e),window.dispatchEvent(new Event(Yn))},n=document.documentElement,r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(typeof document.startViewTransition==`function`&&!r){document.startViewTransition(t);return}r||(n.classList.add(`theme-switching`),window.setTimeout(()=>n.classList.remove(`theme-switching`),300)),t()}function ir(e){if(!Qn)return()=>{};let t=window.matchMedia(Xn),n=()=>{$n()===`system`&&nr(`system`),e()},r=t=>{t.key===`shnda-theme`&&(nr($n()),e())};return window.addEventListener(Yn,e),window.addEventListener(`storage`,r),t.addEventListener(`change`,n),()=>{window.removeEventListener(Yn,e),window.removeEventListener(`storage`,r),t.removeEventListener(`change`,n)}}function ar(){return $n()}function or(){return`system`}function sr(){let e=(0,v.useSyncExternalStore)(ir,ar,or),[t,n]=(0,v.useState)(()=>tr(ar()));return(0,v.useEffect)(()=>{let t=()=>n(tr(e));t();let r=window.matchMedia(`(prefers-color-scheme: dark)`);return r.addEventListener(`change`,t),()=>r.removeEventListener(`change`,t)},[e]),{theme:e,resolvedTheme:t,setTheme:rr,toggle:(0,v.useCallback)(()=>{rr(tr(ar())===`dark`?`light`:`dark`)},[])}}function cr({className:e=``}){let{theme:t,resolvedTheme:n,toggle:r,setTheme:i}=sr(),a=n===`dark`,o=()=>{r()},s=e=>{e.preventDefault(),i(`system`)},c=a?`夜间 · 星轨暗场`:`昼间 · 图鉴纸本`,l=a?`昼间 · 图鉴纸本`:`夜间 · 星轨暗场`;return(0,B.jsx)(`button`,{type:`button`,className:`theme-toggle ${e}`.trim(),onClick:o,onContextMenu:s,"data-mode":n,"data-follow":t===`system`||void 0,"aria-label":`当前为${c}，切换到${l}`,title:`${c}（右键跟随系统）`,children:(0,B.jsx)(`span`,{className:`theme-toggle__icon`,"aria-hidden":`true`})})}function lr(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ur(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var dr={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},fr={duration:.5,overwrite:!1,delay:0},pr,mr,hr,gr=1e8,_r=1/gr,vr=Math.PI*2,yr=vr/4,br=0,xr=Math.sqrt,Sr=Math.cos,Cr=Math.sin,wr=function(e){return typeof e==`string`},Tr=function(e){return typeof e==`function`},Er=function(e){return typeof e==`number`},Dr=function(e){return e===void 0},Or=function(e){return typeof e==`object`},kr=function(e){return e!==!1},Ar=function(){return typeof window<`u`},jr=function(e){return Tr(e)||wr(e)},Mr=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Nr=Array.isArray,Pr=/random\([^)]+\)/g,Fr=/,\s*/g,Ir=/(?:-?\.?\d|\.)+/gi,Lr=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Rr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,zr=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Br=/[+-]=-?[.\d]+/,Vr=/[^,'"\[\]\s]+/gi,Hr=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ur,Wr,Gr,Kr,qr={},Jr={},Yr,Xr=function(e){return(Jr=Oi(e,qr))&&Wo},Zr=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},Qr=function(e,t){return!t&&console.warn(e)},$r=function(e,t){return e&&(qr[e]=t)&&Jr&&(Jr[e]=t)||qr},ei=function(){return 0},ti={suppressEvents:!0,isStart:!0,kill:!1},ni={suppressEvents:!0,kill:!1},ri={suppressEvents:!0},ii={},ai=[],oi={},si,ci={},li={},ui=30,di=[],fi=``,pi=function(e){var t=e[0],n,r;if(Or(t)||Tr(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=di.length;r--&&!di[r].targetTest(t););n=di[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new eo(e[r],n)))||e.splice(r,1);return e},mi=function(e){return e._gsap||pi(la(e))[0]._gsap},hi=function(e,t,n){return(n=e[t])&&Tr(n)?e[t]():Dr(n)&&e.getAttribute&&e.getAttribute(t)||n},gi=function(e,t){return(e=e.split(`,`)).forEach(t)||e},_i=function(e){return Math.round(e*1e5)/1e5||0},vi=function(e){return Math.round(e*1e7)/1e7||0},yi=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},bi=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},xi=function(){var e=ai.length,t=ai.slice(0),n,r;for(oi={},ai.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Si=function(e){return!!(e._initted||e._startAt||e.add)},Ci=function(e,t,n,r){ai.length&&!mr&&xi(),e.render(t,n,r||!!(mr&&t<0&&Si(e))),ai.length&&!mr&&xi()},wi=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Vr).length<2?t:wr(e)?e.trim():e},Ti=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Di=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Oi=function(e,t){for(var n in t)e[n]=t[n];return e},ki=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Or(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Ai=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},ji=function(e){var t=e.parent||Ur,n=e.keyframes?Di(Nr(e.keyframes)):Ei;if(kr(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Mi=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},V=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ni=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Pi=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Fi=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ii=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Li=function(e,t,n,r){return e._startAt&&(mr?e._startAt.revert(ni):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Ri=function e(t){return!t||t._ts&&e(t.parent)},zi=function(e){return e._repeat?Bi(e._tTime,e=e.duration()+e._rDelay)*e:0},Bi=function(e,t){var n=Math.floor(e=vi(e/t));return e&&n===e?n-1:n},Vi=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Hi=function(e){return e._end=vi(e._start+(e._tDur/Math.abs(e._ts||e._rts||_r)||0))},Ui=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=vi(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Hi(e),n._dirty||Fi(n,e)),e},Wi=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Vi(e.rawTime(),t),(!t._dur||ia(0,t.totalDuration(),n)-t._tTime>_r)&&t.render(n,!0)),Fi(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-_r}},Gi=function(e,t,n,r){return t.parent&&Pi(t),t._start=vi((Er(n)?n:n||e!==Ur?ta(e,n,t):e._time)+t._delay),t._end=vi(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),V(e,t,`_first`,`_last`,e._sort?`_start`:0),Yi(t)||(e._recent=t),r||Wi(e,t),e._ts<0&&Ui(e,e._tTime),e},Ki=function(e,t){return(qr.ScrollTrigger||Zr(`scrollTrigger`,t))&&qr.ScrollTrigger.create(t,e)},qi=function(e,t,n,r,i){if(W(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!mr&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&si!==Va.frame)return ai.push(e),e._lazy=[i,r],1},Ji=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Yi=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Xi=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Ji(e)&&!(!e._initted&&Yi(e))||(e._ts<0||e._dp._ts<0)&&!Yi(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=ia(0,e._tDur,t),l=Bi(s,o),e._yoyo&&l&1&&(a=1-a),l!==Bi(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||mr||r||e._zTime===_r||!t&&e._zTime){if(!e._initted&&qi(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?_r:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Li(e,t,n,!0),e._onUpdate&&!n&&Ea(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Ea(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Pi(e,1),!n&&!mr&&(Ea(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Zi=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Qi=function(e,t,n,r){var i=e._repeat,a=vi(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:vi(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Ui(e,e._tTime=e._tDur*o),e.parent&&Hi(e),n||Fi(e.parent,e),e},$i=function(e){return e instanceof no?Fi(e):Qi(e,e._dur)},ea={_start:0,endTime:ei,totalDuration:ei},ta=function e(t,n,r){var i=t.labels,a=t._recent||ea,o=t.duration()>=gr?a.endTime(!1):t._dur,s,c,l;return wr(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Nr(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},na=function(e,t,n){var r=Er(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=kr(s.vars.inherit)&&s.parent;a.immediateRender=kr(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new go(t[0],a,t[i+1])},ra=function(e,t){return e||e===0?t(e):t},ia=function(e,t,n){return n<e?e:n>t?t:n},H=function(e,t){return!wr(e)||!(t=Hr.exec(e))?``:t[1]},aa=function(e,t,n){return ra(n,function(n){return ia(e,t,n)})},oa=[].slice,sa=function(e,t){return e&&Or(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Or(e[0]))&&!e.nodeType&&e!==Wr},ca=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return wr(e)&&!t||sa(e,1)?(r=n).push.apply(r,la(e)):n.push(e)})||n},la=function(e,t,n){return hr&&!t&&hr.selector?hr.selector(e):wr(e)&&!n&&(Gr||!Ha())?oa.call((t||Kr).querySelectorAll(e),0):Nr(e)?ca(e,n):sa(e)?oa.call(e,0):e?[e]:[]},ua=function(e){return e=la(e)[0]||Qr(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return la(t,n.querySelectorAll?n:n===e?Qr(`Invalid scope`)||Kr.createElement(`div`):e)}},da=function(e){return e.sort(function(){return .5-Math.random()})},fa=function(e){if(Tr(e))return e;var t=Or(e)?e:{each:e},n=Ya(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return wr(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,gr])[1],!S){for(b=-gr;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===gr?0:s?f*u/S-.5:r/S|0,b=0,x=gr,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):xr(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&da(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=H(t.amount||t.each)||0,n=n&&f<0?Ja(n):n}return f=(p[e]-p.min)/p.max||0,vi(p.b+(n?n(f):f)*p.v)+p.u}},pa=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=vi(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Er(n)?0:H(n))}},ma=function(e,t){var n=Nr(e),r,i;return!n&&Or(e)&&(r=n=e.radius||gr,e.values?(e=la(e.values),(i=!Er(e[0]))&&(r*=r)):e=pa(e.increment)),ra(t,n?Tr(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=gr,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Er(t)?s:s+H(t)}:pa(e))},ha=function(e,t,n,r){return ra(Nr(e)?!t:n===!0?!!(n=0):!r,function(){return Nr(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},ga=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},_a=function(e,t){return function(n){return e(parseFloat(n))+(t||H(n))}},va=function(e,t,n){return Ca(e,t,0,1,n)},ya=function(e,t,n){return ra(n,function(n){return e[~~t(n)]})},ba=function e(t,n,r){var i=n-t;return Nr(t)?ya(t,e(0,t.length),n):ra(r,function(e){return(i+(e-t)%i)%i+t})},xa=function e(t,n,r){var i=n-t,a=i*2;return Nr(t)?ya(t,e(0,t.length-1),n):ra(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Sa=function(e){return e.replace(Pr,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Fr);return ha(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Ca=function(e,t,n,r,i){var a=t-e,o=r-n;return ra(i,function(t){return n+((t-e)/a*o||0)})},wa=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=wr(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Nr(t)&&!Nr(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Oi(Nr(t)?[]:{},t));if(!u){for(c in n)io.call(s,t,c,`get`,n[c]);a=function(e){return To(e,s)||(o?t.p:t)}}}return ra(r,a)},Ta=function(e,t,n){var r=e.labels,i=gr,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Ea=function(e,t,n){var r=e.vars,i=r[t],a=hr,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&ai.length&&xi(),o&&(hr=o),l=s?i.apply(c,s):i.call(c),hr=a,l},Da=function(e){return Pi(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mr),e.progress()<1&&Ea(e,`onInterrupt`),e},Oa,ka=[],Aa=function(e){if(e){if(e=!e.name&&e.default||e,Ar()||e.headless){var t=e.name,n=Tr(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ei,render:To,add:io,kill:Do,modifier:Eo,rawVars:0},a={targetTest:0,get:0,getSetter:xo,aliases:{},register:0};if(Ha(),e!==r){if(ci[t])return;Ei(r,Ei(Ai(e,i),a)),Oi(r.prototype,Oi(i,Ai(e,a))),ci[r.prop=t]=r,e.targetTest&&(di.push(r),ii[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}$r(t,r),e.register&&e.register(Wo,r,Ao)}else ka.push(e)}},ja=255,Ma={aqua:[0,ja,ja],lime:[0,ja,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ja],navy:[0,0,128],white:[ja,ja,ja],olive:[128,128,0],yellow:[ja,ja,0],orange:[ja,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ja,0,0],pink:[ja,192,203],cyan:[0,ja,ja],transparent:[ja,ja,ja,0]},Na=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*ja+.5|0},Pa=function(e,t,n){var r=e?Er(e)?[e>>16,e>>8&ja,e&ja]:0:Ma.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Ma[e])r=Ma[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&ja,r&ja,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&ja,e&ja]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Ir),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Na(s+1/3,i,a),r[1]=Na(s,i,a),r[2]=Na(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Lr),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ir)||Ma.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/ja,a=r[1]/ja,o=r[2]/ja,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Fa=function(e){var t=[],n=[],r=-1;return e.split(La).forEach(function(e){var i=e.match(Rr)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Ia=function(e,t,n){var r=``,i=(e+r).match(La),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Pa(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Fa(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(La,`1`).split(Rr),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(La),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},La=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Ma)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Ra=/hsl[a]?\(/,za=function(e){var t=e.join(` `),n;if(La.lastIndex=0,La.test(t))return n=Ra.test(t),e[1]=Ia(e[1],n),e[0]=Ia(e[0],n,Fa(e[1])),!0},Ba,Va=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Yr&&(!Gr&&Ar()&&(Wr=Gr=window,Kr=Wr.document||{},qr.gsap=Wo,(Wr.gsapVersions||(Wr.gsapVersions=[])).push(Wo.version),Xr(Jr||Wr.GreenSockGlobals||!Wr.gsap&&Wr||{}),ka.forEach(Aa)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Ba=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Ba=0,l=ei},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Ha(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Ha=function(){return!Ba&&Va.wake()},U={},Ua=/^[\d.\-M][\d.\-,\s]/,Wa=/["']/g,Ga=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Wa,``).trim():+c,r=s.substr(o+1).trim();return t},Ka=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},qa=function(e){var t=(e+``).split(`(`),n=U[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Ga(t[1])]:Ka(e).split(`,`).map(wi)):U._CE&&Ua.test(e)?U._CE(``,e):n},Ja=function(e){return function(t){return 1-e(1-t)}},Ya=function(e,t){return e&&(Tr(e)?e:U[e]||qa(e))||t},Xa=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return gi(e,function(e){for(var t in U[e]=qr[e]=i,U[a=e.toLowerCase()]=n,i)U[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=U[e+`.`+t]=i[t]}),i},Za=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qa=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/vr*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Cr((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Za(s);return a=vr/a,c.config=function(n,r){return e(t,n,r)},c},$a=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Za(r);return i.config=function(n){return e(t,n)},i};gi(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Xa(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),U.Linear.easeNone=U.none=U.Linear.easeIn,Xa(`Elastic`,Qa(`in`),Qa(`out`),Qa()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Xa(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Xa(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Xa(`Circ`,function(e){return-(xr(1-e*e)-1)}),Xa(`Sine`,function(e){return e===1?1:-Sr(e*yr)+1}),Xa(`Back`,$a(`in`),$a(`out`),$a()),U.SteppedEase=U.steps=qr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-_r;return function(e){return((r*ia(0,a,e)|0)+i)*n}}},fr.ease=U[`quad.out`],gi(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return fi+=e+`,`+e+`Params,`});var eo=function(e,t){this.id=br++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:hi,this.set=t?t.getSetter:xo},to=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Qi(this,+e.duration,1,1),this.data=e.data,hr&&(this._ctx=hr,hr.data.push(this)),Ba||Va.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Qi(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Ha(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Ui(this,e),!n._dp||n.parent||Wi(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Gi(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===_r||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Ci(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+zi(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+zi(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Bi(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-_r?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Vi(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-_r?0:this._rts,this.totalTime(ia(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),Hi(this),Ii(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ha(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==_r&&(this._tTime-=_r)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=vi(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Gi(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(kr(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Vi(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ri);var t=mr;return mr=e,Si(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),mr=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,$i(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,$i(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(ta(this,e),kr(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,kr(t)),this._dur||(this._zTime=-_r),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-_r:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-_r,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-_r)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Tr(e)?e:Ti,a=function(){var e=t.then;t.then=null,n&&n(),Tr(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Da(this)},e}();Ei(to.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-_r,_prom:0,_ps:!1,_rts:1});var no=function(e){ur(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=kr(t.sortChildren),Ur&&Gi(t.parent||Ur,lr(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Ki(lr(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return na(0,arguments,this),this},n.from=function(e,t,n){return na(1,arguments,this),this},n.fromTo=function(e,t,n,r){return na(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,ji(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new go(e,t,ta(this,n),1),this},n.call=function(e,t,n){return Gi(this,go.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new go(e,n,ta(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,ji(n).immediateRender=kr(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,ji(r).immediateRender=kr(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:vi(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Ur&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=vi(o%f),o===i?(d=this._repeat,c=a):(_=vi(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Bi(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:vi(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Ea(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Zi(this,vi(r),vi(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Ea(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-_r);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||mr&&Si(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-_r:_r);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-_r)._zTime=c>=r?1:-1,this._ts))return this._start=g,Hi(this),this.render(e,t,n);this._onUpdate&&!t&&Ea(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Pi(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(Ea(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Er(t)||(t=ta(this,t,e)),!(e instanceof to)){if(Nr(e))return e.forEach(function(e){return n.add(e,t)}),this;if(wr(e))return this.addLabel(e,t);if(Tr(e))e=go.delayedCall(0,e);else return this}return this===e?this:Gi(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-gr);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof go?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return wr(e)?this.removeLabel(e):Tr(e)?this.killTweensOf(e):(e.parent===this&&Ni(this,e),e===this._recent&&(this._recent=this._last),Fi(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=vi(Va.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=ta(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=go.delayedCall(0,t||ei,n);return r.data=`isPause`,this._hasPause=1,Gi(this,r,ta(this,e))},n.removePause=function(e){var t=this._first;for(e=ta(this,e);t;)t._start===e&&t.data===`isPause`&&Pi(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)so!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=la(e),i=this._first,a=Er(t),o;i;)i instanceof go?bi(i._targets,r)&&(a?(!so||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=ta(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=go.to(n,Ei({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||_r,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Qi(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Ei({startAt:{time:ta(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Ta(this,ta(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Ta(this,ta(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+_r)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=vi(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Fi(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Fi(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=gr,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Gi(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=vi(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Qi(n,n===Ur&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Ur._ts&&(Ci(Ur,Vi(e,Ur)),si=Va.frame),Va.frame>=ui){ui+=dr.autoSleep||120;var t=Ur._first;if((!t||!t._ts)&&dr.autoSleep&&Va._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Va.sleep()}}},t}(to);Ei(no.prototype,{_lock:0,_hasPause:0,_forcing:0});var ro=function(e,t,n,r,i,a,o){var s=new Ao(this._pt,e,t,0,1,wo,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Sa(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(zr)||[];u=zr.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?yi(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=zr.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Br.test(r)||g)&&(s.e=0),this._pt=s,s},io=function(e,t,n,r,i,a,o,s,c,l){Tr(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Tr(u)?c?e[t.indexOf(`set`)||!Tr(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Tr(u)?c?yo:vo:_o,p;if(wr(r)&&(~r.indexOf(`random(`)&&(r=Sa(r)),r.charAt(1)===`=`&&(p=yi(d,r)+(H(d)||0),(p||p===0)&&(r=p))),!l||d!==r||co)return!isNaN(d*r)&&r!==``?(p=new Ao(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Co:So,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Zr(t,r),ro.call(this,e,t,d,r,f,s||dr.stringFilter,c))},ao=function(e,t,n,r,i){if(Tr(e)&&(e=po(e,i,t,n,r)),!Or(e)||e.style&&e.nodeType||Nr(e)||Mr(e))return wr(e)?po(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=po(e[o],i,t,n,r);return a},oo=function(e,t,n,r,i,a){var o,s,c,l;if(ci[e]&&(o=new ci[e]).init(i,o.rawVars?t[e]:ao(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Ao(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Oa))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},so,co,W=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!pr,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(b&&(!f||!a)&&(a=`none`),t._ease=Ya(a,fr.ease),t._rEase=x&&(Ya(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?mi(g[0]).harness:0,N=k&&i[k.prop],S=Ai(i,ii),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ni:ti),h._lazy=0),o){if(Pi(t._startAt=go.set(g,Ei({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&kr(c),startAt:null,delay:0,onUpdate:l&&function(){return Ea(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(mr||!s&&!p)&&t._startAt.revert(ni),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Ei({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&kr(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Pi(t._startAt=go.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(mr?t._startAt.revert(ni):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,_r,_r);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&kr(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||pi(g)[C]._gsap,t._ptLookup[C]=j={},oi[O.id]&&ai.length&&xi(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Ao(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)ci[w]&&(A=oo(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=io.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(so=t,Ur.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,so=0),t._pt&&c&&(oi[O.id]=1)}D&&ko(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(gr,!0,!0)},lo=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return co=1,e.vars[t]=`+=0`,W(e,o),co=0,s?Qr(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=_i(n)+H(u.e)),u.b&&(u.b=l.s+H(u.b))},uo=function(e,t){var n=e[0]?mi(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Oi({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},fo=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Nr(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},po=function(e,t,n,r,i){return Tr(e)?e.call(t,n,r,i):wr(e)&&~e.indexOf(`random(`)?Sa(e):e},mo=fi+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,ho={};gi(mo+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return ho[e]=1});var go=function(e){ur(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:ji(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Ur,g=(Nr(t)||Mr(t)?Er(t[0]):`length`in n)?[t]:la(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?pi(g):Qr(`GSAP target `+t+` not found. https://gsap.com`,!dr.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||jr(s)||jr(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new no({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=lr(a),_._start=0,u||jr(s)||jr(c)){if(b=g.length,C=u&&fa(u),Or(u))for(x in u)~mo.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Ai(n,ho),y.stagger=0,T&&(y.easeReverse=T),w&&Oi(y,w),S=g[v],y.duration=+po(s,lr(a),v,S,g),y.delay=(+po(c,lr(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=U.none;_.duration()?s=c=0:a.timeline=0}else if(f){ji(Ei(_.vars.defaults,{ease:`none`})),_._ease=Ya(f.ease||n.ease||`none`);var E=0,D,O,k;if(Nr(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||fo(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!pr&&(so=lr(a),Ur.killTweensOf(g),so=0),Gi(h,lr(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===vi(h._time)&&kr(l)&&Ri(lr(a))&&h.data!==`nested`)&&(a._tTime=-_r,a.render(Math.max(0,-c)||0)),m&&Ki(lr(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-_r&&!o?i:e<_r?0:e,c,l,u,d,f,p,m,h;if(!a)Xi(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=vi(s%d),s===i?(u=this._repeat,c=a):(f=vi(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Bi(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(vi(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(qi(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Ea(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Li(this,e,t,n),Ea(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Ea(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Li(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Pi(this,1),!t&&!(o&&!r)&&(s||r||p)&&(Ea(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Ba||Va.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||W(this,a),o=this._ease(a/this._dur),lo(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Ui(this,0),this.parent||V(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Da(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mr),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,so&&so.vars.overwrite!==!0)._first||Da(this),this.parent&&n!==this.timeline.totalDuration()&&Qi(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?la(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Mi(r,i))return t===`all`&&(this._pt=0),Da(this);for(s=this._op=this._op||[],t!==`all`&&(wr(t)&&(d={},gi(t,function(e){return d[e]=1}),t=d),t=uo(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Ni(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Da(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return na(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return na(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Ur.killTweensOf(e,t,n)},t}(to);Ei(go.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),gi(`staggerTo,staggerFrom,staggerFromTo`,function(e){go[e]=function(){var t=new no,n=oa.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var _o=function(e,t,n){return e[t]=n},vo=function(e,t,n){return e[t](n)},yo=function(e,t,n,r){return e[t](r.fp,n)},bo=function(e,t,n){return e.setAttribute(t,n)},xo=function(e,t){return Tr(e[t])?vo:Dr(e[t])&&e.setAttribute?bo:_o},So=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Co=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},wo=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},To=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Eo=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Do=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ni(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Oo=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ko=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Ao=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||So,this.d=o||this,this.set=s||_o,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Oo,this.m=e,this.mt=n,this.tween=t},e}();gi(fi+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return ii[e]=1}),qr.TweenMax=qr.TweenLite=go,qr.TimelineLite=qr.TimelineMax=no,Ur=new no({sortChildren:!1,defaults:fr,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),dr.stringFilter=za;var jo=[],Mo={},No=[],Po=0,Fo=0,Io=function(e){return(Mo[e]||No).map(function(e){return e()})},Lo=function(){var e=Date.now(),t=[];e-Po>2&&(Io(`matchMediaInit`),jo.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Wr.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Io(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Po=e,Io(`matchMedia`))},Ro=function(){function e(e,t){this.selector=t&&ua(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Fo++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Tr(e)&&(n=t,t=e,e=Tr);var r=this,i=function(){var e=hr,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=ua(n)),hr=r,a=t.apply(r,arguments),Tr(a)&&r._r.push(a),hr=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Tr?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=hr;hr=null,e(this),hr=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof go&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof no?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof go)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=jo.length;r--;)jo[r].id===this.id&&jo.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),zo=function(){function e(e){this.contexts=[],this.scope=e,hr&&hr.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Or(e)||(e={matches:e});var r=new Ro(0,n||this.scope),i=r.conditions={},a,o,s;for(o in hr&&!r.selector&&(r.selector=hr.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Wr.matchMedia(e[o]),a&&(jo.indexOf(r)<0&&jo.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Lo):a.addEventListener(`change`,Lo)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Bo={registerPlugin:function(){[...arguments].forEach(function(e){return Aa(e)})},timeline:function(e){return new no(e)},getTweensOf:function(e,t){return Ur.getTweensOf(e,t)},getProperty:function(e,t,n,r){wr(e)&&(e=la(e)[0]);var i=mi(e||{}).get,a=n?Ti:wi;return n===`native`&&(n=``),e&&(t?a((ci[t]&&ci[t].get||i)(e,t,n,r)):function(t,n,r){return a((ci[t]&&ci[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=la(e),e.length>1){var r=e.map(function(e){return Wo.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=ci[t],o=mi(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Oa._pt=0,r.init(e,n?t+n:t,Oa,0,[e]),r.render(1,r),Oa._pt&&To(1,Oa)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Wo.to(e,Ei((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Ur.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ya(e.ease,fr.ease)),ki(fr,e||{})},config:function(e){return ki(dr,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!ci[e]&&!qr[e]&&Qr(t+` effect requires `+e+` plugin.`)}),li[t]=function(e,t,r){return n(la(e),Ei(t||{},i),r)},a&&(no.prototype[t]=function(e,n,r){return this.add(li[t](e,Or(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){U[e]=Ya(t)},parseEase:function(e,t){return arguments.length?Ya(e,t):U},getById:function(e){return Ur.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new no(e),r,i;for(n.smoothChildTiming=kr(e.smoothChildTiming),Ur.remove(n),n._dp=0,n._time=n._tTime=Ur._time,r=Ur._first;r;)i=r._next,(t||!(!r._dur&&r instanceof go&&r.vars.onComplete===r._targets[0]))&&Gi(n,r,r._start-r._delay),r=i;return Gi(Ur,n,0),n},context:function(e,t){return e?new Ro(e,t):hr},matchMedia:function(e){return new zo(e)},matchMediaRefresh:function(){return jo.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Lo()},addEventListener:function(e,t){var n=Mo[e]||(Mo[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Mo[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:ba,wrapYoyo:xa,distribute:fa,random:ha,snap:ma,normalize:va,getUnit:H,clamp:aa,splitColor:Pa,toArray:la,selector:ua,mapRange:Ca,pipe:ga,unitize:_a,interpolate:wa,shuffle:da},install:Xr,effects:li,ticker:Va,updateRoot:no.updateRoot,plugins:ci,globalTimeline:Ur,core:{PropTween:Ao,globals:$r,Tween:go,Timeline:no,Animation:to,getCache:mi,_removeLinkedListItem:Ni,reverting:function(){return mr},context:function(e){return e&&hr&&(hr.data.push(e),e._ctx=hr),hr},suppressOverwrites:function(e){return pr=e}}};gi(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Bo[e]=go[e]}),Va.add(no.updateRoot),Oa=Bo.to({},{duration:0});var Vo=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Ho=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Vo(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Uo=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(wr(n)&&(r={},gi(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Ho(e,n)}}}},Wo=Bo.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)mr?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Uo(`roundProps`,pa),Uo(`modifiers`),Uo(`snap`,ma))||Bo;go.version=no.version=Wo.version=`3.15.0`,Yr=1,Ar()&&Ha(),U.Power0,U.Power1,U.Power2,U.Power3,U.Power4,U.Linear,U.Quad,U.Cubic,U.Quart,U.Quint,U.Strong,U.Elastic,U.Back,U.SteppedEase,U.Bounce,U.Sine,U.Expo,U.Circ;var Go,Ko,qo,Jo,Yo,Xo,Zo,Qo=function(){return typeof window<`u`},$o={},es=180/Math.PI,ts=Math.PI/180,ns=Math.atan2,rs=1e8,is=/([A-Z])/g,as=/(left|right|width|margin|padding|x)/i,os=/[\s,\(]\S/,ss={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},cs=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ls=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},us=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ds=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fs=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ps=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ms=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},hs=function(e,t,n){return e.style[t]=n},gs=function(e,t,n){return e.style.setProperty(t,n)},_s=function(e,t,n){return e._gsap[t]=n},vs=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ys=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},bs=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},xs=`transform`,Ss=xs+`Origin`,Cs=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in $o&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=ss[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Hs(i,e)}):this.tfm[t]=o.x?o[t]:Hs(i,t),t===Ss&&(this.tfm.zOrigin=o.zOrigin);else return ss.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(xs)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Ss,n,``)),t=xs}(a||n)&&this.props.push(t,n,a[t])},ws=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Ts=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,i,a;for(i=0;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(is,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Zo(),(!i||!i.isStart)&&!n[xs]&&(ws(n),r.zOrigin&&n[Ss]&&(n[Ss]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Es=function(e,t){var n={target:e,props:[],revert:Ts,save:Cs};return e._gsap||Wo.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Ds,Os=function(e,t){var n=Ko.createElementNS?Ko.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Ko.createElement(e);return n&&n.style?n:Ko.createElement(e)},ks=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(is,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,js(n)||n,1)||``},As=`O,Moz,ms,Ms,Webkit`.split(`,`),js=function(e,t,n){var r=(t||Yo).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(As[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?As[i]:``)+e},Ms=function(){Qo()&&window.document&&(Go=window,Ko=Go.document,qo=Ko.documentElement,Yo=Os(`div`)||{style:{}},Os(`div`),xs=js(xs),Ss=xs+`Origin`,Yo.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Ds=!!js(`perspective`),Zo=Wo.core.reverting,Jo=1)},Ns=function(e){var t=e.ownerSVGElement,n=Os(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),qo.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),qo.removeChild(n),i},Ps=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Fs=function(e){var t,n;try{t=e.getBBox()}catch{t=Ns(e),n=1}return t&&(t.width||t.height)||n||(t=Ns(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ps(e,[`x`,`cx`,`x1`])||0,y:+Ps(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Is=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Fs(e))},Ls=function(e,t){if(t){var n=e.style,r;t in $o&&t!==Ss&&(t=xs),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(is,`-$1`).toLowerCase())):n.removeAttribute(t)}},Rs=function(e,t,n,r,i,a){var o=new Ao(e._pt,t,n,0,1,a?ms:ps);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},zs={deg:1,rad:1,turn:1},Bs={grid:1,flex:1},Vs=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Yo.style,c=as.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||zs[i]||zs[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Is(t),(p||o===`%`)&&($o[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],_i(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Ko||!h.appendChild)&&(h=Ko.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Va.time&&!g.uncache)return _i(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Ls(t,n)}else(p||o===`%`)&&!Bs[ks(h,`display`)]&&(s.position=ks(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Yo),m=Yo[u],h.removeChild(Yo),s.position=`absolute`;return c&&p&&(g=mi(h),g.time=Va.time,g.width=h[u]),_i(f?m*a/d:m&&a?d/m*a:0)},Hs=function(e,t,n,r){var i;return Jo||Ms(),t in ss&&t!==`transform`&&(t=ss[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),$o[t]&&t!==`transform`?(i=ec(e,r),i=t===`transformOrigin`?i.svg?i.origin:tc(ks(e,Ss))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=qs[t]&&qs[t](e,t,n)||ks(e,t)||hi(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Vs(e,t,i,n)+n:i},Us=function(e,t,n,r){if(!n||n===`none`){var i=js(t,e,1),a=i&&ks(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=ks(e,`borderTopColor`))}var o=new Ao(this._pt,e.style,t,0,1,wo),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=ks(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=ks(e,t)||r,m?e.style[t]=m:Ls(e,t)),l=[n,r],za(l),n=l[0],r=l[1],d=n.match(Rr)||[],b=r.match(Rr)||[],b.length){for(;u=Rr.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=yi(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Rr.lastIndex-v.length,v||(v=v||dr.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Vs(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?ms:ps;return Br.test(r)&&(o.e=0),this._pt=o,o},Ws={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Gs=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Ws[n]||n,t[1]=Ws[r]||r,t.join(` `)},Ks=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],$o[o]&&(s=1,o=o===`transformOrigin`?Ss:xs),Ls(n,o);s&&(Ls(n,xs),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,ec(n,1),a.uncache=1,ws(r)))}},qs={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Ao(e._pt,t,n,0,0,Ks);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Js=[1,0,0,1,0,0],Ys={},Xs=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Zs=function(e){var t=ks(e,xs);return Xs(t)?Js:t.substr(7).match(Lr).map(_i)},Qs=function(e,t){var n=e._gsap||mi(e),r=e.style,i=Zs(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Js:i):(i===Js&&!e.offsetParent&&e!==qo&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,qo.appendChild(e)),i=Zs(e),s?r.display=s:Ls(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):qo.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},$s=function(e,t,n,r,i,a){var o=e._gsap,s=i||Qs(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Js&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Fs(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Ss]=`0px 0px`,a&&(Rs(a,o,`xOrigin`,c,y),Rs(a,o,`yOrigin`,l,b),Rs(a,o,`xOffset`,u,o.xOffset),Rs(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},ec=function(e,t){var n=e._gsap||new eo(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=ks(e,Ss)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,ee,F,I,te,ne,re;return n.svg=!!(e.getCTM&&Is(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[xs]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[xs]===`none`?``:s[xs])),r.scale=r.rotate=r.translate=`none`),S=Qs(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),$s(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Js&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?ns(D,E)*es:0,_=O||k?ns(O,k)*es+m:0,_&&(p*=Math.abs(Math.cos(_*ts))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(re=S[6],te=S[7],ee=S[8],F=S[9],I=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=ns(re,I),h=C*es,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+ee*T,N=j*w+F*T,P=re*w+I*T,ee=A*-T+ee*w,F=j*-T+F*w,I=re*-T+I*w,ne=te*-T+ne*w,A=M,j=N,re=P),C=ns(-O,I),g=C*es,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-ee*T,N=D*w-F*T,P=O*w-I*T,ne=k*T+ne*w,E=M,D=N,O=P),C=ns(D,E),m=C*es,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=_i(Math.sqrt(E*E+D*D+O*O)),p=_i(Math.sqrt(j*j+re*re)),C=ns(A,j),_=Math.abs(C)>2e-4?C*es:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Xs(ks(e,xs)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=_i(f),n.scaleY=_i(p),n.rotation=_i(m)+o,n.rotationX=_i(h)+o,n.rotationY=_i(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Ss]=tc(c)),n.xOffset=n.yOffset=0,n.force3D=dr.force3D,n.renderTransform=n.svg?cc:Ds?sc:rc,n.uncache=0,n},tc=function(e){return(e=e.split(` `))[0]+` `+e[1]},nc=function(e,t,n){var r=H(t);return _i(parseFloat(t)+parseFloat(Vs(e,`x`,n+`px`,r)))+r},rc=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,sc(e,t)},ic=`0deg`,ac=`0px`,oc=`) `,sc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ic||l!==ic)){var x=parseFloat(l)*ts,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*ts,w=Math.cos(x),a=nc(_,a,S*w*-v),o=nc(_,o,-Math.sin(x)*-v),s=nc(_,s,C*w*-v+v)}h!==ac&&(y+=`perspective(`+h+oc),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==ac||o!==ac||s!==ac)&&(y+=s!==ac||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+oc),c!==ic&&(y+=`rotate(`+c+oc),l!==ic&&(y+=`rotateY(`+l+oc),u!==ic&&(y+=`rotateX(`+u+oc),(d!==ic||f!==ic)&&(y+=`skew(`+d+`, `+f+oc),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+oc),_.style[xs]=y||`translate(0, 0)`},cc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=ts,c*=ts,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=ts,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=_i(b),x=_i(x),S=_i(S),C=_i(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Vs(f,`x`,a,`px`),y=Vs(f,`y`,o,`px`)),(p||m||h||g)&&(v=_i(v+p-(p*b+m*S)+h),y=_i(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=_i(v+r/100*w.width),y=_i(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[xs]=w)},lc=function(e,t,n,r,i){var a=360,o=wr(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?es:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*rs)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*rs)%a-~~(s/a)*a)),e._pt=u=new Ao(e._pt,t,n,r,s,ls),u.e=c,u.u=`deg`,e._props.push(n),u},uc=function(e,t){for(var n in t)e[n]=t[n];return e},dc=function(e,t,n){var r=uc({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[xs]=t,o=ec(n,1),Ls(n,xs),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[xs],a[xs]=t,o=ec(n,1),a[xs]=c),$o)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=H(c),p=H(l),u=f===p?parseFloat(c):Vs(n,s,c,p),d=parseFloat(l),e._pt=new Ao(e._pt,o,s,u,d-u,cs),e._pt.u=p||0,e._props.push(s));uc(o,r)};gi(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});qs[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Hs(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var fc={name:`css`,register:Ms,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Jo||Ms(),this.styles=this.styles||Es(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(ci[m]&&oo(m,t,n,r,e,i)))){if(f=typeof l,p=qs[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Sa(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,La.lastIndex=0,La.test(c)||(h=H(c),g=H(l),g?h!==g&&(c=Vs(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],wr(c)&&~c.indexOf(`random(`)&&(c=Sa(c)),H(c+``)||c===`auto`||(c+=dr.units[m]||H(Hs(e,m))||``),(c+``).charAt(1)===`=`&&(c=Hs(e,m))):c=Hs(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in ss&&(m===`autoAlpha`&&(d===1&&Hs(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Rs(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=ss[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in $o,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=ks(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=ks(e,`perspective`),T?e.style.perspective=T:Ls(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||ec(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Ao(this._pt,o,xs,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Ao(this._pt,b,`scaleY`,b.scaleY,(_?yi(b.scaleY,_+u):u)-b.scaleY||0,cs),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Ss,0,o[Ss]),l=Gs(l),b.svg?$s(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Rs(this,b,`zOrigin`,b.zOrigin,g),Rs(this,o,m,tc(c),tc(l)));continue}else if(m===`svgOrigin`){$s(e,l,1,x,0,this);continue}else if(m in Ys){lc(this,b,m,d,_?yi(d,_+l):l);continue}else if(m===`smoothOrigin`){Rs(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){dc(this,l,e);continue}}else m in o||(m=js(m)||m);if(v||(u||u===0)&&(d||d===0)&&!os.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=H(l)||(m in dr.units?dr.units[m]:h),h!==g&&(d=Vs(e,m,c,g)),this._pt=new Ao(this._pt,v?b:o,m,d,(_?yi(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?fs:cs),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=ds):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=us);else if(m in o)Us.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Zr(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&ko(this)},render:function(e,t){if(t.tween._time||!Zo())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Hs,aliases:ss,getSetter:function(e,t,n){var r=ss[t];return r&&r.indexOf(`,`)<0&&(t=r),t in $o&&t!==Ss&&(e._gsap.x||Hs(e,`x`))?n&&Xo===n?t===`scale`?vs:_s:(Xo=n||{})&&(t===`scale`?ys:bs):e.style&&!Dr(e.style[t])?hs:~t.indexOf(`-`)?gs:xo(e,t)},core:{_removeProperty:Ls,_getMatrix:Qs}};Wo.utils.checkPrefix=js,Wo.core.getStyleSaver=Es,(function(e,t,n,r){var i=gi(e+`,`+t+`,`+n,function(e){$o[e]=1});gi(t,function(e){dr.units[e]=`deg`,Ys[e]=1}),ss[i[13]]=e+`,`+t,gi(r,function(e){var t=e.split(`:`);ss[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),gi(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){dr.units[e]=`px`}),Wo.registerPlugin(fc);var pc=Wo.registerPlugin(fc)||Wo;pc.core.Tween;var mc={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},hc=v.createContext&&v.createContext(mc),gc=[`attr`,`size`,`title`];function _c(e,t){if(e==null)return{};var n,r,i=vc(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function vc(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function yc(){return yc=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},yc.apply(null,arguments)}function bc(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function xc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?bc(Object(n),!0).forEach(function(t){Sc(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):bc(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Sc(e,t,n){return(t=Cc(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Cc(e){var t=wc(e,`string`);return typeof t==`symbol`?t:t+``}function wc(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Tc(e){return e&&e.map((e,t)=>v.createElement(e.tag,xc({key:t},e.attr),Tc(e.child)))}function Ec(e){return t=>v.createElement(Dc,yc({attr:xc({},e.attr)},t),Tc(e.child))}function Dc(e){var t=t=>{var n=e.attr,r=e.size,i=e.title,a=_c(e,gc),o=r||t.size||`1em`,s;return t.className&&(s=t.className),e.className&&(s=(s?s+` `:``)+e.className),v.createElement(`svg`,yc({stroke:`currentColor`,fill:`currentColor`,strokeWidth:`0`},t.attr,n,a,{className:s,style:xc(xc({color:e.color||t.color},t.style),e.style),height:o,width:o,xmlns:`http://www.w3.org/2000/svg`}),i&&v.createElement(`title`,null,i),e.children)};return hc===void 0?t(mc):v.createElement(hc.Consumer,null,e=>t(e))}function Oc(e){return Ec({tag:`svg`,attr:{viewBox:`0 0 24 24`},child:[{tag:`path`,attr:{d:`M18.25 15.5a.75.75 0 0 1-.75-.75V7.56L7.28 17.78a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L16.44 6.5H9.25a.75.75 0 0 1 0-1.5h9a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75Z`},child:[]}]})(e)}var kc=({logo:e,logoAlt:t=`Logo`,items:n,className:r=``,ease:i=`power3.out`,baseColor:a,menuColor:o,buttonBgColor:s,buttonTextColor:c,actions:l})=>{let[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(!1),m=qn(),h=(0,v.useRef)(null),g=(0,v.useRef)(null),_=(0,v.useRef)([]),y=(0,v.useRef)(null),b=()=>{let e=h.current;if(!e)return 260;if(window.matchMedia(`(max-width: 768px)`).matches){let t=e.querySelector(`.card-nav-content`);if(t){let e=t.style.visibility,n=t.style.pointerEvents,r=t.style.position,i=t.style.height;t.style.visibility=`visible`,t.style.pointerEvents=`auto`,t.style.position=`static`,t.style.height=`auto`,t.offsetHeight;let a=t.scrollHeight;return t.style.visibility=e,t.style.pointerEvents=n,t.style.position=r,t.style.height=i,Math.min(60+a+16,window.innerHeight-24)}}return 260},x=()=>{let e=h.current;if(!e)return null;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=t?.15:.4,r=t?`none`:i;pc.set(e,{height:60,overflow:`hidden`}),pc.set(_.current,{y:t?0:50,opacity:0});let a=pc.timeline({paused:!0});return a.to(e,{height:b,duration:n,ease:r}),a.to(_.current,{y:0,opacity:1,duration:n,ease:r,stagger:t?0:.08},`-=0.1`),a};(0,v.useLayoutEffect)(()=>{let e=x();return y.current=e,()=>{e?.kill(),y.current=null}},[i,n]),(0,v.useLayoutEffect)(()=>{let e=()=>{if(y.current){if(f){let e=b();pc.set(h.current,{height:e}),y.current.kill();let t=x();t&&(t.progress(1),y.current=t)}else{y.current.kill();let e=x();e&&(y.current=e)}}};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[f]);let S=()=>{let e=y.current;e&&(f?(d(!1),e.eventCallback(`onReverseComplete`,()=>p(!1)),e.reverse()):(d(!0),p(!0),e.play(0)))},C=e=>{e.key===`Escape`&&f&&(S(),g.current?.focus())},w=e=>t=>{t&&(_.current[e]=t)};return(0,B.jsx)(`div`,{className:`card-nav-container ${r}`,children:(0,B.jsxs)(`nav`,{ref:h,className:`card-nav ${f?`open`:``}`,style:a?{backgroundColor:a}:void 0,"aria-label":`主导航`,onKeyDown:C,children:[(0,B.jsxs)(`div`,{className:`card-nav-top`,children:[(0,B.jsxs)(`button`,{type:`button`,ref:g,className:`hamburger-menu ${u?`open`:``}`,onClick:S,"aria-label":f?`关闭菜单`:`打开菜单`,"aria-expanded":f,"aria-controls":`card-nav-content`,style:o?{color:o}:void 0,children:[(0,B.jsx)(`span`,{className:`hamburger-line`}),(0,B.jsx)(`span`,{className:`hamburger-line`})]}),(0,B.jsxs)(`div`,{className:`logo-container`,children:[(0,B.jsx)(`img`,{src:e,alt:t,className:`logo`}),(0,B.jsx)(`span`,{className:`logo-divider`,"aria-hidden":`true`}),(0,B.jsxs)(`span`,{className:`logo-wordmark`,children:[(0,B.jsx)(`span`,{className:`logo-wordmark-eco`,children:`Bio`}),`Qif`]})]}),(0,B.jsxs)(`div`,{className:`card-nav-actions`,children:[l,(0,B.jsx)(z,{className:`card-nav-cta-button`,to:`/join`,style:s?{backgroundColor:s,color:c}:void 0,children:`Join Us`})]})]}),(0,B.jsx)(`div`,{className:`card-nav-content`,id:`card-nav-content`,"aria-hidden":!f,children:(n||[]).slice(0,3).map((e,t)=>(0,B.jsxs)(`div`,{className:`nav-card`,ref:w(t),style:e.bgColor?{backgroundColor:e.bgColor,color:e.textColor}:void 0,children:[(0,B.jsx)(`div`,{className:`nav-card-label`,children:e.label}),(0,B.jsx)(`div`,{className:`nav-card-links`,children:e.links?.map((e,t)=>{let n=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Oc,{className:`nav-card-link-icon`,"aria-hidden":`true`}),e.label]}),r=()=>{f&&S()},i=e.href?.startsWith(`#`);return e.href?.startsWith(`/`)?(0,B.jsx)(z,{className:`nav-card-link`,to:e.href,"aria-label":e.ariaLabel,onClick:r,children:n},`${e.label}-${t}`):(0,B.jsx)(`a`,{className:`nav-card-link`,href:e.href,"aria-label":e.ariaLabel,onClick:i?t=>{m(e.href.slice(1))(t),r()}:r,children:n},`${e.label}-${t}`)})})]},`${e.label}-${t}`))})]})})},Ac=`/OLeaf/assets/logo-DaYyzY4B.png`,jc=[{key:`home`,label:`首页`,home:`top`},{key:`about`,label:`协会概况`,to:`/about`},{key:`science`,label:`科学与工程`,to:`/science`},{key:`events`,label:`教育活动`,to:`/events`},{key:`popular`,label:`知识普及`,to:`/popular`},{key:`join`,label:`加入我们`,to:`/join`}],Mc=[{label:`主站`,links:[{label:`首页`,href:`/`,ariaLabel:`返回首页`},{label:`AI`,href:`https://code.bioqif.com/`,ariaLabel:`AI 接口网关（code.bioqif.com）`},{label:`OLD`,href:`https://bioqif.com`,ariaLabel:`旧版官网（外部链接）`}]},{label:`档案`,links:[{label:`特色工作室`,href:`/studios`,ariaLabel:`特色工作室`},{label:`科学与工程`,href:`/science`,ariaLabel:`科学与工程`},{label:`知识普及`,href:`/popular`,ariaLabel:`知识普及`},{label:`教育活动`,href:`/events`,ariaLabel:`教育活动`}]},{label:`加入`,links:[{label:`加入我们`,href:`/join`,ariaLabel:`加入我们`},{label:`联系我们`,href:`#contact`,ariaLabel:`联系我们`}]}],Nc=.7,Pc=`(min-width: 1024px)`;function Fc({mode:e=`home`}){let[t,n]=(0,v.useState)(`hero`),r=(0,v.useRef)(null),i=(0,v.useRef)(null),a=(0,v.useRef)(`hero`),o=qn();(0,v.useEffect)(()=>{let t=r.current;if(!t)return;let o=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=window.matchMedia(Pc),c=0,l=()=>{c=0;let r=document.querySelector(e===`subpage`?`.subpage-banner`:`.hero`),l=r?r.getBoundingClientRect().top+window.scrollY:0,u=Math.max(1,(r?r.offsetHeight:window.innerHeight)*Nc),d=s.matches?Math.min(1,Math.max(0,(window.scrollY-l)/u)):1,f=o?+(d>=.5):d;t.style.setProperty(`--nav-p`,f.toFixed(4));let p=f>=.5?`card`:`hero`;p!==a.current&&(a.current=p,n(p));let m=(i.current?.offsetHeight||0)/2,h=!1;if(e===`subpage`)h=!!r&&r.getBoundingClientRect().bottom>m;else{let e=document.querySelector(`.news-carousel`),t=e?e.getBoundingClientRect().bottom:0,n=document.documentElement.classList.contains(`page-covered`);h=!!e&&!n&&t>m}t.classList.toggle(`qif-site-nav--over-media`,h)},u=()=>{c||=requestAnimationFrame(l)};return l(),window.addEventListener(`scroll`,u,{passive:!0}),window.addEventListener(`resize`,u),s.addEventListener(`change`,u),()=>{window.removeEventListener(`scroll`,u),window.removeEventListener(`resize`,u),s.removeEventListener(`change`,u),c&&cancelAnimationFrame(c)}},[e]),(0,v.useEffect)(()=>{let e=i.current;if(!e)return;let t=document.documentElement,n=window.matchMedia(Pc),r=()=>{n.matches?t.style.setProperty(`--nav1-height`,`${e.offsetHeight}px`):t.style.removeProperty(`--nav1-height`)};r();let a=new ResizeObserver(r);return a.observe(e),n.addEventListener(`change`,r),()=>{a.disconnect(),n.removeEventListener(`change`,r),t.style.removeProperty(`--nav1-height`)}},[]);let{pathname:s}=st(),c=e=>{s===`/`&&(e.preventDefault(),window.scrollTo({top:0,behavior:`smooth`}))},l=e=>({href:`#${e}`,onClick:o(e)});return(0,B.jsxs)(`div`,{ref:r,className:`qif-site-nav`,"data-active":t,children:[(0,B.jsx)(`header`,{ref:i,className:`qif-hero-header`,inert:t!==`hero`||void 0,"aria-hidden":t!==`hero`,children:(0,B.jsxs)(`div`,{className:`qif-hero-header__inner`,children:[(0,B.jsxs)(`div`,{className:`qif-hero-header__brand`,children:[(0,B.jsxs)(z,{to:`/`,className:`qif-hero-header__identity`,"aria-label":`返回首页`,onClick:c,children:[(0,B.jsx)(`img`,{src:Ac,alt:`江西农业大学校徽`,className:`qif-hero-header__logo`}),(0,B.jsx)(`span`,{className:`qif-hero-header__divider`,"aria-hidden":`true`}),(0,B.jsx)(`img`,{src:Bn,alt:`生物启扉协会会徽`,className:`qif-hero-header__logo`}),(0,B.jsxs)(`span`,{className:`qif-hero-header__names`,children:[(0,B.jsx)(`span`,{className:`qif-hero-header__school`,children:`江西农业大学`}),(0,B.jsx)(`span`,{className:`qif-hero-header__cn`,children:`生物启扉协会`}),(0,B.jsx)(`span`,{className:`qif-hero-header__en`,children:`ECOREM ASSOCIATION`})]})]}),(0,B.jsxs)(`div`,{className:`qif-hero-header__slogan`,children:[(0,B.jsx)(`span`,{className:`qif-hero-header__slogan-cn`,children:`修护生态 · 共生未来`}),(0,B.jsx)(`span`,{className:`qif-hero-header__slogan-en`,children:`ENLIGHTENMENT · INNOVATION · FUTURE`})]})]}),(0,B.jsxs)(`nav`,{className:`qif-hero-header__nav`,"aria-label":`主导航`,children:[jc.map(e=>e.home?(0,B.jsx)(`a`,{className:`qif-hero-header__link`,href:`#`,onClick:c,children:e.label},e.key):e.key===`join`?e.to?(0,B.jsx)(z,{className:`qif-hero-header__cta`,to:e.to,children:e.label},e.key):(0,B.jsx)(`a`,{className:`qif-hero-header__cta`,...l(e.anchor),children:e.label},e.key):e.to?(0,B.jsx)(z,{className:`qif-hero-header__link`,to:e.to,children:e.label},e.key):(0,B.jsx)(`a`,{className:`qif-hero-header__link`,...l(e.anchor),children:e.label},e.key)),(0,B.jsx)(`div`,{className:`qif-hero-header__actions`,children:(0,B.jsx)(cr,{})})]})]})}),(0,B.jsx)(`div`,{className:`qif-site-nav__pill`,inert:t!==`card`||void 0,"aria-hidden":t!==`card`,children:(0,B.jsx)(kc,{logo:Bn,logoAlt:`生物启扉协会会徽`,actions:(0,B.jsx)(cr,{}),items:Mc})})]})}var Ic=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Lc=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),Rc=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),zc=e=>{let t=Rc(e);return t.charAt(0).toUpperCase()+t.slice(1)},Bc={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},Vc=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},Hc=(0,v.createContext)({}),Uc=()=>(0,v.useContext)(Hc),Wc=(0,v.forwardRef)(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>{let{size:l=24,strokeWidth:u=2,absoluteStrokeWidth:d=!1,color:f=`currentColor`,className:p=``}=Uc()??{},m=r??d?Number(n??u)*24/Number(t??l):n??u;return(0,v.createElement)(`svg`,{ref:c,...Bc,width:t??l??Bc.width,height:t??l??Bc.height,stroke:e??f,strokeWidth:m,className:Ic(`lucide`,p,i),...!a&&!Vc(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,v.createElement)(e,t)),...Array.isArray(a)?a:[a]])}),Gc=(e,t)=>{let n=(0,v.forwardRef)(({className:n,...r},i)=>(0,v.createElement)(Wc,{ref:i,iconNode:t,className:Ic(`lucide-${Lc(zc(e))}`,`lucide-${e}`,n),...r}));return n.displayName=zc(e),n},Kc=Gc(`arrow-up-right`,[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]),qc=Gc(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),Jc=Gc(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),Yc=Gc(`database`,[[`ellipse`,{cx:`12`,cy:`5`,rx:`9`,ry:`3`,key:`msslwz`}],[`path`,{d:`M3 5V19A9 3 0 0 0 21 19V5`,key:`1wlel7`}],[`path`,{d:`M3 12A9 3 0 0 0 21 12`,key:`mv7ke4`}]]),Xc=Gc(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),Zc=Gc(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),Qc=Gc(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),$c=Gc(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),el=`/OLeaf/assets/psc-CseR7m6d.jpg`,tl=`https://cms.bioqif.com`,nl=typeof window<`u`&&[`localhost`,`127.0.0.1`].includes(window.location.hostname)?``:tl;function rl(e=``){let t=document.createElement(`div`);return t.innerHTML=e,t.textContent?.trim()||``}function il(e){let t=typeof e==`string`?e:e?.url;return t?t.startsWith(`http`)?t:t.startsWith(`/`)?`${tl}${t}`:`${tl}/assets/${t}`:el}function al(e){return e?Array.isArray(e)?e:[e]:[]}function ol(e){let t=String(e.id),n=al(e.category),r=n.map(e=>e?.name).filter(Boolean),i=n.map(e=>e?.slug).filter(Boolean);return{id:t,slug:e.slug||t,title:e.title||``,date:(e.published_at||e.date_created||``).slice(0,10),category:r[0]||`新闻动态`,categorySlug:i[0]||``,categoryTerms:[...r,...i].map(e=>e.toUpperCase()),featured:!!e.featured,image:il(e.cover),summary:e.summary||rl(e.content).slice(0,120),author:e.author||`生物启扉协会`,source:e.source||`生物启扉协会`,editor:e.editor||e.author||`生物启扉协会`,reviewer:e.reviewer||`生物启扉协会`,views:Number(e.views||0),contentHtml:e.content||``}}var sl,cl=new Set;function ll(){return sl||=fetch(`${nl}/api/public-articles`,{headers:{Accept:`application/json`}}).then(async e=>{if(!e.ok)throw Error(`Payload request failed: ${e.status}`);let t=await e.json(),n=t.data||t.docs;if(!Array.isArray(n))throw Error(`Payload returned an invalid article list`);return n.map(ol)}),sl}async function ul(e){if(!/^\d+$/.test(e))return!1;let t=`bioqif:view:${e}`,n=Number(localStorage.getItem(t)||0);if(Date.now()-n<18e5||cl.has(e))return!1;cl.add(e);try{let n=await fetch(`${nl}/api/article-view/${e}`,{method:`POST`});if(!n.ok)throw Error(`View counter failed: ${n.status}`);return localStorage.setItem(t,String(Date.now())),!0}finally{cl.delete(e)}}function dl(){let[e,t]=(0,v.useState)([]),[n,r]=(0,v.useState)(!0),[i,a]=(0,v.useState)(null);return(0,v.useEffect)(()=>{let e=!0;return ll().then(n=>{e&&t(n)}).catch(t=>{e&&a(t instanceof Error?t.message:`新闻加载失败`)}).finally(()=>{e&&r(!1)}),()=>{e=!1}},[]),{articles:e,loading:n,error:i}}var fl=[`RESEARCH`,`ACADEMIC`,`SCIENCE`,`STUDY`,`学术`,`科创`,`研究`,`论文`],pl=[`ACTIVITY`,`ACTIVITIES`,`EVENT`,`VOLUNTEER`,`活动`,`实践`,`志愿`,`科普`,`自然`];function ml(e){let t=e.categoryTerms||[];return t.some(e=>fl.some(t=>e.includes(t)))?`crystal`:t.some(e=>pl.some(t=>e.includes(t)))?`safran`:`leaf`}var hl={crystal:{text:`qif-tone-crystal`,hex:`var(--color-accent-bright)`,softBg:`color-mix(in oklch, var(--color-accent) 10%, transparent)`},safran:{text:`qif-tone-safran`,hex:`var(--color-brass)`,softBg:`color-mix(in oklch, var(--color-brass) 12%, transparent)`},leaf:{text:`qif-tone-leaf`,hex:`var(--color-eco-bright)`,softBg:`color-mix(in oklch, var(--color-eco) 10%, transparent)`},amber:{text:`qif-tone-amber`,hex:`var(--color-brass)`,softBg:`color-mix(in oklch, var(--color-brass) 12%, transparent)`},azure:{text:`qif-tone-azure`,hex:`var(--color-accent-bright)`,softBg:`color-mix(in oklch, var(--color-accent) 10%, transparent)`}},gl=5,_l=48,vl=()=>{let e=getComputedStyle(document.documentElement).getPropertyValue(`--dur-carousel`).trim(),t=parseFloat(e);return Number.isFinite(t)?e.endsWith(`ms`)?t:t*1e3:6e3};function yl(){let{articles:e,loading:t,error:n}=dl(),r=qn(),i=(0,v.useRef)(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),[a]=(0,v.useState)(vl),o=(0,v.useMemo)(()=>n?[]:e.filter(e=>e.categoryTerms.some(e=>e.includes(`BANNER`))).slice(0,gl),[e,n]),s=o.length,[c,l]=(0,v.useState)(0),[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(!1),[m,h]=(0,v.useState)(!0),[g,_]=(0,v.useState)(!1),y=(0,v.useRef)(null),b=(0,v.useRef)(null),x=(0,v.useCallback)(e=>l(t=>(t+e+s)%s),[s]);(0,v.useEffect)(()=>{l(0)},[s]),(0,v.useEffect)(()=>{let e=y.current;if(!e)return;let t=new IntersectionObserver(([e])=>h(e.isIntersecting),{threshold:.1});return t.observe(e),()=>t.disconnect()},[s]),(0,v.useEffect)(()=>{let e=document.documentElement,t=()=>_(e.classList.contains(`page-covered`));t();let n=new MutationObserver(t);return n.observe(e,{attributes:!0,attributeFilter:[`class`]}),()=>n.disconnect()},[]);let S=s>1&&m&&!g&&!u&&!f&&!i.current;(0,v.useEffect)(()=>{if(!S)return;let e=window.setInterval(()=>x(1),a);return()=>window.clearInterval(e)},[S,x,a,c]);let C=e=>{s<2||(e.key===`ArrowLeft`?(e.preventDefault(),x(-1)):e.key===`ArrowRight`&&(e.preventDefault(),x(1)))},w=e=>{let t=e.touches[0];b.current={x:t.clientX,y:t.clientY}},T=e=>{let t=b.current;if(b.current=null,!t||s<2)return;let n=e.changedTouches[0].clientX-t.x,r=e.changedTouches[0].clientY-t.y;Math.abs(n)<_l||Math.abs(n)<Math.abs(r)||x(n<0?1:-1)};if(t)return(0,B.jsx)(`section`,{className:`news-carousel news-carousel--loading`,"aria-busy":`true`,"aria-label":`启扉快讯`,children:(0,B.jsxs)(`div`,{className:`news-carousel__state`,children:[(0,B.jsx)(`p`,{className:`news-carousel__state-label`,children:`正在调焦`}),(0,B.jsx)(`p`,{className:`news-carousel__state-sub`,children:`Loading`})]})});if(n||s===0)return null;let E=o[c]||o[0];return(0,B.jsxs)(`section`,{ref:y,className:`news-carousel${g?` is-covered`:``}`,inert:g||void 0,"aria-roledescription":`carousel`,"aria-label":`启扉快讯`,"aria-live":S?`off`:`polite`,onKeyDown:C,onMouseEnter:()=>d(!0),onMouseLeave:()=>d(!1),onFocusCapture:()=>p(!0),onBlurCapture:()=>p(!1),onTouchStart:w,onTouchEnd:T,children:[(0,B.jsx)(`div`,{className:`news-carousel__media`,children:o.map((e,t)=>(0,B.jsx)(`div`,{className:`news-carousel__slide${t===c?` is-active`:``}`,role:`group`,"aria-roledescription":`slide`,"aria-label":`${t+1} / ${s}`,"aria-hidden":t!==c,children:(0,B.jsx)(`img`,{src:e.image,alt:``,loading:t===0?`eager`:`lazy`,fetchPriority:t===0?`high`:`auto`,decoding:`async`,draggable:!1,className:`news-carousel__img`})},e.id))}),(0,B.jsxs)(`a`,{className:`news-carousel__caption`,href:`#news`,onClick:r(`news`),"aria-label":`查看快讯：${E.title}`,children:[(0,B.jsxs)(`p`,{className:`news-carousel__meta`,children:[(0,B.jsx)(`span`,{style:{color:hl[ml(E)].hex},children:E.category}),E.date&&(0,B.jsx)(`time`,{dateTime:E.date,children:E.date.replaceAll(`-`,`.`)})]}),(0,B.jsx)(`h2`,{className:`news-carousel__title`,children:E.title}),E.summary&&(0,B.jsx)(`p`,{className:`news-carousel__sub`,children:E.summary}),(0,B.jsxs)(`span`,{className:`news-carousel__cta`,children:[`查看快讯 `,(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]},E.id),s>1&&(0,B.jsxs)(`div`,{className:`news-carousel__controls`,children:[(0,B.jsx)(`button`,{type:`button`,className:`news-carousel__arrow`,onClick:()=>x(-1),"aria-label":`上一张`,children:(0,B.jsx)(qc,{size:20,strokeWidth:1.5,"aria-hidden":`true`})}),(0,B.jsxs)(`div`,{className:`news-carousel__status`,"aria-hidden":`true`,children:[(0,B.jsxs)(`span`,{className:`news-carousel__count`,children:[String(c+1).padStart(2,`0`),` /`,` `,String(s).padStart(2,`0`)]}),(0,B.jsx)(`span`,{className:`news-carousel__progress`,children:S&&(0,B.jsx)(`span`,{className:`news-carousel__progress-fill`,style:{animationDuration:`${a}ms`}},c)})]}),(0,B.jsx)(`button`,{type:`button`,className:`news-carousel__arrow`,onClick:()=>x(1),"aria-label":`下一张`,children:(0,B.jsx)(Jc,{size:20,strokeWidth:1.5,"aria-hidden":`true`})})]})]})}var bl=`/OLeaf/assets/gate-DxgD_d-d.jpg`,xl=`一粒因热爱播种的种子 在江农的土壤里生根发芽`,Sl=`/OLeaf/`,Cl=e=>`${Sl}hero/life-768.${e} 768w, ${Sl}hero/life-1536.${e} 1536w, ${Sl}hero/life-2048.${e} 2048w`;function wl(){let e=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let t=e.current;if(!t||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let n=0,r=()=>{n=0;let e=t.getBoundingClientRect().top+window.scrollY,r=Math.min(1,Math.max(0,(window.scrollY-e)/window.innerHeight));t.style.setProperty(`--hero-p`,r.toFixed(4))},i=()=>{n||=requestAnimationFrame(r)};return r(),window.addEventListener(`scroll`,i,{passive:!0}),()=>{window.removeEventListener(`scroll`,i),n&&cancelAnimationFrame(n)}},[]),(0,v.useEffect)(()=>{let t=e.current;if(!t)return;let n=new IntersectionObserver(([e])=>{e.isIntersecting&&(t.classList.add(`is-live`),n.disconnect())},{threshold:.4});return n.observe(t),()=>n.disconnect()},[]),(0,B.jsxs)(`section`,{className:`hero`,ref:e,"aria-labelledby":`hero-title`,children:[(0,B.jsxs)(`div`,{className:`hero__media`,"aria-hidden":`true`,children:[(0,B.jsxs)(`picture`,{className:`hero__layer hero__layer--night`,children:[(0,B.jsx)(`source`,{type:`image/avif`,srcSet:Cl(`avif`),sizes:`100vw`}),(0,B.jsx)(`source`,{type:`image/webp`,srcSet:Cl(`webp`),sizes:`100vw`}),(0,B.jsx)(`img`,{className:`hero__bg`,src:`${Sl}hero/life-2048.jpg`,alt:``,fetchPriority:`high`,width:`2048`,height:`1367`})]}),(0,B.jsx)(`img`,{className:`hero__bg hero__layer hero__layer--day`,src:bl,alt:``,width:`1000`,height:`677`})]}),(0,B.jsxs)(`div`,{className:`hero__meta`,"data-reveal":!0,style:{"--i":0},children:[(0,B.jsx)(`span`,{children:`JXAU · EcoRem`}),(0,B.jsx)(`span`,{children:`Slogan`})]}),(0,B.jsxs)(`div`,{className:`hero__brand`,"data-reveal":!0,style:{"--i":1},children:[(0,B.jsxs)(`span`,{className:`hero__wordmark`,children:[(0,B.jsx)(`span`,{className:`hero__wordmark-eco`,children:`Eco`}),`Rem`]}),(0,B.jsx)(`span`,{className:`hero__brand-gloss`,children:`Eco · 生态 — Rem · 修护`})]}),(0,B.jsxs)(`h1`,{className:`hero__title`,id:`hero-title`,children:[(0,B.jsx)(`span`,{className:`hero__title-line`,"data-reveal":!0,style:{"--i":2},children:`启迪生命`}),(0,B.jsxs)(`span`,{className:`hero__title-line hero__title-line--marked`,"data-reveal":!0,style:{"--i":3},children:[(0,B.jsx)(`span`,{className:`hero__mark`,"aria-hidden":`true`}),`扉向未来`]})]}),(0,B.jsxs)(`div`,{className:`hero__foot`,children:[(0,B.jsx)(`p`,{className:`hero__sub`,"aria-label":xl,children:(0,B.jsx)(`span`,{"aria-hidden":`true`,children:[...xl].map((e,t)=>(0,B.jsx)(`span`,{className:`hero__letter`,style:{"--i":t},children:e===` `?`\xA0`:e},`${e}-${t}`))})}),(0,B.jsxs)(z,{className:`hero__cta`,to:`/join`,"data-reveal":!0,style:{"--i":5},children:[`Join Us`,(0,B.jsx)(`span`,{className:`hero__cta-arrow`,"aria-hidden":`true`,children:`→`})]})]}),(0,B.jsxs)(`div`,{className:`hero__cue`,"aria-hidden":`true`,children:[(0,B.jsx)(`span`,{className:`hero__cue-label`,children:`Scroll`}),(0,B.jsx)(`span`,{className:`hero__cue-line`})]})]})}function Tl({children:e,className:t=``,threshold:n=.15}){let r=(0,v.useRef)(null),[i,a]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let e=r.current;if(!e)return;let t=e.getBoundingClientRect();if(t.top<window.innerHeight&&t.bottom>0){a(!0);return}let i=new IntersectionObserver(([e])=>{e.isIntersecting&&(a(!0),i.disconnect())},{threshold:n});return i.observe(e),()=>i.disconnect()},[n]),(0,B.jsx)(`div`,{ref:r,className:`scroll-mask ${i?`is-open`:``} ${t}`,children:e})}var El=[{image:`https://picsum.photos/seed/depth1/800/1000`,alt:`Slide 1`},{image:`https://picsum.photos/seed/depth2/800/1000`,alt:`Slide 2`},{image:`https://picsum.photos/seed/depth3/800/1000`,alt:`Slide 3`},{image:`https://picsum.photos/seed/depth4/800/1000`,alt:`Slide 4`},{image:`https://picsum.photos/seed/depth5/800/1000`,alt:`Slide 5`},{image:`https://picsum.photos/seed/depth6/800/1000`,alt:`Slide 6`}],Dl=(e,t,n)=>Math.min(Math.max(e,t),n),Ol=e=>typeof e==`string`?{image:e,alt:``}:e,kl=({items:e=El,cardWidth:t=300,cardHeight:n=380,radius:r=18,tint:i=`#05060a`,depth:a=220,spread:o=90,reserveFan:s=!0,tilt:c=22,tiltDirection:l=`right`,perspective:u=1400,visibleCards:d=4,falloff:f=.2,blur:p=6,duration:m=200,ease:h=`power3.out`,autoplay:g=!0,autoplayDelay:_=3200,loop:y=!0,showControls:b=!1,showIndicators:x=!1,onChange:S,className:C=``})=>{let w=(0,v.useMemo)(()=>(Array.isArray(e)?e:[]).map(Ol),[e]),T=w.length,E=(0,v.useRef)(null),D=(0,v.useRef)(null),O=(0,v.useRef)([]),k=(0,v.useRef)([]),A=(0,v.useRef)(0),j=(0,v.useRef)(0),M=(0,v.useRef)(null),N=(0,v.useRef)(1),P=(0,v.useRef)({}),ee=(0,v.useRef)(S),F=(0,v.useRef)(null),I=(0,v.useRef)(null),te=(0,v.useRef)(null),ne=(0,v.useRef)(!1),[re,ie]=(0,v.useState)(0);ee.current=S,P.current={count:T,depth:a,spread:o,reserveFan:s,tilt:c,tiltDirection:l,visibleCards:d,falloff:f,blur:p,duration:m,ease:h,loop:y,cardWidth:t,autoplayDelay:_};let L=(0,v.useCallback)(e=>{let t=P.current,n=t.count;if(!n)return;let r=t.tiltDirection===`left`?-1:1,i=N.current;for(let a=0;a<n;a++){let o=O.current[a];if(!o)continue;let s=a-e;t.loop&&n>1&&(s=(s%n+n)%n,s>n/2&&(s-=n));let c=Math.max(0,s),l=Math.abs(s)<=t.visibleCards+.5,u=-t.depth*s,d=r*t.spread*s,f=r*t.tilt*Dl(s,0,1),p=s<0?Math.max(0,1+s):1;l||(p=0);let m=Math.max(.15,1-c*t.falloff),h=t.blur>0?Math.min(t.blur,c/Math.max(1,t.visibleCards)*t.blur):0,g=Math.round(2e3-s*20);o.style.transform=`translate(-50%, -50%) scale(${i}) translateX(${d.toFixed(2)}px) translateZ(${u.toFixed(2)}px) rotateY(${f.toFixed(3)}deg)`,o.style.opacity=p.toFixed(3),o.style.filter=`brightness(${m.toFixed(3)}) blur(${h.toFixed(2)}px)`,o.style.zIndex=String(g),o.style.pointerEvents=l&&p>.05?`auto`:`none`;let _=k.current[a];_&&(_.style.opacity=Dl(c*t.falloff*1.25,0,.86).toFixed(3))}},[]),R=(0,v.useCallback)(()=>{let e=E.current;if(!e)return;let t=P.current,n=t.reserveFan?Math.abs(t.spread)*2:0,r=t.cardWidth+n+120;N.current=Dl(e.clientWidth/r,.4,1)},[]),ae=(0,v.useCallback)(e=>{ie(e),ee.current?.(e,w[e])},[w]),oe=(0,v.useCallback)((e,t)=>{M.current?.kill();let n=P.current,r={p:A.current},i=t&&!ne.current?n.duration/1e3:0;M.current=pc.to(r,{p:e,duration:i,ease:n.ease,onUpdate:()=>{A.current=r.p,L(r.p)},onComplete:()=>{let e=n.count;e>0&&(A.current=(A.current%e+e)%e),L(A.current)}})},[L]),se=(0,v.useCallback)((e,t=!0)=>{let n=P.current,r=n.count;if(!r)return;let i=n.loop?(e%r+r)%r:Dl(e,0,r-1),a=i-A.current;n.loop&&r>1&&(a=(a%r+r)%r,a>r/2&&(a-=r)),oe(A.current+a,t),i!==j.current&&(j.current=i,ae(i))},[oe,ae]),ce=(0,v.useCallback)(e=>se(j.current+e,!0),[se]);(0,v.useEffect)(()=>{let e=E.current;if(!e)return;let t=new ResizeObserver(()=>{R(),L(A.current)});return t.observe(e),()=>t.disconnect()},[L,R]),(0,v.useEffect)(()=>{let e=E.current;if(!e)return;let t=e=>{let t=P.current;if(t.count<2)return;e.preventDefault(),M.current?.kill();let n=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY,r=Dl((e.deltaMode===1?n*24:n)/(t.cardWidth*.9),-.6,.6);A.current+=r,L(A.current),I.current&&clearTimeout(I.current),I.current=setTimeout(()=>se(Math.round(A.current),!0),130)};return e.addEventListener(`wheel`,t,{passive:!1}),()=>{e.removeEventListener(`wheel`,t),I.current&&clearTimeout(I.current)}},[L,se]);let le=(0,v.useCallback)(e=>{P.current.count<2||(M.current?.kill(),F.current={x:e.clientX,startPos:A.current,lastX:e.clientX,lastT:performance.now(),v:0,moved:!1,id:e.pointerId})},[]),ue=(0,v.useCallback)(e=>{let t=F.current;if(!t)return;let n=P.current,r=Math.max(n.cardWidth*.55*N.current,40),i=e.clientX-t.x;if(!t.moved&&Math.abs(i)>4&&(t.moved=!0,E.current?.setPointerCapture(t.id)),!t.moved)return;let a=performance.now(),o=Math.max(a-t.lastT,1);t.v=(e.clientX-t.lastX)/o,t.lastX=e.clientX,t.lastT=a,A.current=t.startPos-i/r,L(A.current)},[L]),de=(0,v.useCallback)(()=>{let e=F.current;if(!e||(F.current=null,!e.moved))return;let t=P.current,n=Math.max(t.cardWidth*.55*N.current,40),r=A.current-e.v*180/n;se(Math.round(r),!0)},[se]),fe=(0,v.useCallback)(e=>{e.key===`ArrowLeft`?(e.preventDefault(),ce(-1)):e.key===`ArrowRight`&&(e.preventDefault(),ce(1))},[ce]),pe=(0,v.useCallback)(e=>{F.current?.moved||se(e,!0)},[se]);return(0,v.useEffect)(()=>{if(ne.current=typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,!g||ne.current||T<2)return;let e=E.current,t=!1,n=!1,r=()=>{te.current&&clearInterval(te.current),te.current=null},i=()=>{r(),te.current=window.setInterval(()=>{!t&&!n&&ce(1)},Math.max(P.current.autoplayDelay,600))},a=()=>{t=!0},o=()=>{t=!1},s=()=>{n=!0},c=()=>{n=!1};return e?.addEventListener(`mouseenter`,a),e?.addEventListener(`mouseleave`,o),e?.addEventListener(`focusin`,s),e?.addEventListener(`focusout`,c),i(),()=>{r(),e?.removeEventListener(`mouseenter`,a),e?.removeEventListener(`mouseleave`,o),e?.removeEventListener(`focusin`,s),e?.removeEventListener(`focusout`,c)}},[g,_,T,ce]),(0,v.useEffect)(()=>{R(),L(A.current)},[L,R,a,o,s,c,l,d,f,p,t,n,r,T]),(0,v.useEffect)(()=>()=>{M.current?.kill(),I.current&&clearTimeout(I.current),te.current&&clearInterval(te.current)},[]),(0,B.jsxs)(`div`,{ref:E,className:`depth-carousel ${C}`.trim(),style:{"--dc-perspective":`${u}px`},role:`group`,"aria-roledescription":`carousel`,"aria-label":`Depth carousel`,tabIndex:0,onPointerDown:le,onPointerMove:ue,onPointerUp:de,onPointerCancel:de,onKeyDown:fe,children:[(0,B.jsx)(`div`,{className:`depth-carousel__stage`,ref:D,children:w.map((e,a)=>(0,B.jsxs)(`div`,{className:`depth-carousel__card`,ref:e=>O.current[a]=e,style:{width:t,height:n,borderRadius:r},"aria-roledescription":`slide`,"aria-label":`${a+1} of ${T}`,"aria-hidden":re!==a,onClick:()=>pe(a),children:[(0,B.jsx)(`img`,{className:`depth-carousel__img`,src:e.image,alt:e.alt||``,draggable:!1}),(0,B.jsx)(`span`,{className:`depth-carousel__tint`,ref:e=>k.current[a]=e,style:{background:i}})]},a))}),b&&T>1&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`button`,{type:`button`,className:`depth-carousel__arrow depth-carousel__arrow--prev`,"aria-label":`Previous slide`,onClick:()=>ce(-1),children:(0,B.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`20`,height:`20`,"aria-hidden":`true`,children:(0,B.jsx)(`path`,{d:`M15 5l-7 7 7 7`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})})}),(0,B.jsx)(`button`,{type:`button`,className:`depth-carousel__arrow depth-carousel__arrow--next`,"aria-label":`Next slide`,onClick:()=>ce(1),children:(0,B.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`20`,height:`20`,"aria-hidden":`true`,children:(0,B.jsx)(`path`,{d:`M9 5l7 7-7 7`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})})})]}),x&&T>1&&(0,B.jsx)(`div`,{className:`depth-carousel__dots`,role:`tablist`,"aria-label":`Slides`,children:w.map((e,t)=>(0,B.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":re===t,"aria-label":`Go to slide ${t+1}`,className:`depth-carousel__dot${re===t?` is-active`:``}`,onClick:()=>se(t,!0)},t))})]})},Al=`/OLeaf/assets/hackathon-BlJIx6qa.jpg`,jl=`/OLeaf/assets/%E7%94%9F%E5%91%BD-BEaLgWgG.jpeg`,Ml=`/OLeaf/assets/ground1-8NK-SPUa.jpg`,Nl=[{image:el,alt:`生物启扉协会第一次全体（扩大）会议合影`},{image:Al,alt:`第一届「黑客松」AI 创作大赛合影`}];function Pl(){let{resolvedTheme:e}=sr(),t=e===`light`;(0,v.useEffect)(()=>{[Ml,jl].forEach(e=>{let t=new Image;t.src=e})},[]);let n=(0,v.useMemo)(()=>[...Nl,t?{image:Ml,alt:`白昼的校园广场 · 升旗仪式`}:{image:jl,alt:`校园星轨夜景`}],[t]);return(0,B.jsx)(`section`,{className:`about`,id:`about`,"aria-labelledby":`about-title`,children:(0,B.jsxs)(Tl,{children:[(0,B.jsxs)(`header`,{className:`about__head`,children:[(0,B.jsx)(`h2`,{className:`about__title`,id:`about-title`,children:`因热爱而启程`}),(0,B.jsx)(`span`,{className:`about__index`,"aria-hidden":`true`,children:`01 · About`})]}),(0,B.jsxs)(`div`,{className:`about__grid`,children:[(0,B.jsxs)(`div`,{className:`about__copy`,children:[(0,B.jsxs)(`p`,{className:`about__lede`,children:[(0,B.jsx)(`strong`,{children:`生物启扉协会`}),`是江西农业大学面向全校学生的学术科创类、多学科交叉类学生社团。协会秉持“启迪生命、扉向未来”的理念，围绕学术交流、科技创新、实验实践、自然观察和公益科普等方向开展活动，致力于搭建开放、协作、富有创新活力的跨学科交流平台。`]}),(0,B.jsx)(`p`,{children:`我们致力于降低学习与实践的入门门槛，和同学一起从兴趣启蒙走向系统学习，从课堂知识走向真实探索，在协作与实践中培养严谨、开放、求实、互助的科学精神。`}),(0,B.jsx)(`p`,{children:`协会汇聚不同学科背景与专业技能，鼓励知识共享、跨界协作与创新实践，持续建设一个开放包容、富有活力、兼具专业性与温度的青年学术科创共同体。`}),(0,B.jsxs)(`ul`,{className:`about__tags`,children:[(0,B.jsx)(`li`,{children:`学术交流`}),(0,B.jsx)(`li`,{children:`科创实践`}),(0,B.jsx)(`li`,{children:`自然探索`}),(0,B.jsx)(`li`,{children:`公益科普`})]})]}),(0,B.jsx)(`div`,{className:`about__gallery`,children:(0,B.jsx)(kl,{items:n,cardWidth:520,cardHeight:366,reserveFan:!1,tint:`var(--color-ink)`,"aria-label":`协会活动相册`})})]})]})})}function Fl({children:e,delay:t=0,className:n=``}){let r=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let e=r.current;if(!e)return;let n=new IntersectionObserver(r=>{r.forEach(r=>{r.isIntersecting&&(window.setTimeout(()=>e.classList.add(`is-visible`),t),n.unobserve(e))})},{threshold:.12});return n.observe(e),()=>n.disconnect()},[t]),(0,B.jsx)(`div`,{ref:r,className:`qif-reveal ${n}`.trim(),children:e})}function Il({label:e=`10 mm`,className:t=``}){return(0,B.jsxs)(`div`,{className:`qif-scale-bar ${t}`.trim(),"aria-hidden":`true`,children:[(0,B.jsx)(`span`,{className:`qif-scale-bar__line`}),(0,B.jsx)(`span`,{children:e}),(0,B.jsx)(`span`,{className:`qif-scale-bar__line`})]})}function Ll({no:e,en:t,title:n,desc:r,tone:i=`leaf`}){return(0,B.jsxs)(Fl,{className:`qif-obs`,children:[(0,B.jsxs)(`p`,{className:`qif-obs-kicker`,style:{color:hl[i].hex},children:[`OBS-`,e,` · `,t]}),(0,B.jsxs)(`div`,{className:`qif-obs__row`,children:[(0,B.jsx)(`h2`,{className:`qif-obs-title`,children:n}),r&&(0,B.jsx)(`p`,{className:`qif-obs-desc`,children:r})]}),(0,B.jsx)(Il,{className:`qif-obs__scale`})]})}function Rl({article:e,index:t=0}){let n=ml(e),r=`/news/${encodeURIComponent(e.id)}`,i=String(t+1).padStart(2,`0`);return(0,B.jsxs)(z,{to:r,className:`qif-slide-card`,style:{"--qif-tone":hl[n].hex},"aria-label":`${e.category} · ${e.title} · ${e.date}`,children:[(0,B.jsxs)(`div`,{className:`qif-slide-card__label`,children:[(0,B.jsxs)(`p`,{className:`qif-slide-card__meta`,children:[(0,B.jsxs)(`span`,{className:`qif-slide-card__no`,children:[`Nº.`,i]}),(0,B.jsx)(`span`,{className:`qif-slide-card__category`,children:e.category})]}),(0,B.jsx)(`h3`,{className:`qif-slide-card__title`,children:e.title}),(0,B.jsx)(`p`,{className:`qif-slide-card__excerpt`,children:e.summary}),(0,B.jsxs)(`p`,{className:`qif-slide-card__foot`,children:[(0,B.jsx)(`time`,{className:`qif-slide-card__date`,dateTime:e.date,children:e.date.replaceAll(`-`,`.`)}),(0,B.jsx)(`span`,{className:`qif-slide-card__more`,children:`阅读文章 ›`})]})]}),(0,B.jsx)(`div`,{className:`qif-slide-card__field qif-field-mask`,children:(0,B.jsx)(`img`,{src:e.image,alt:``,loading:`lazy`,decoding:`async`})})]})}function zl(){let{articles:e,loading:t,error:n}=dl();return(0,B.jsx)(`section`,{id:`news`,className:`news qif-news`,"aria-label":`启扉快讯`,children:(0,B.jsxs)(`div`,{className:`qif-news__inner`,children:[(0,B.jsx)(Ll,{no:`02`,en:`NEWS & EVENTS`,title:`启扉快讯`,desc:`记录启扉的每一次探索、实践与成长。`}),t?(0,B.jsxs)(`div`,{className:`qif-empty`,children:[(0,B.jsx)(`h2`,{children:`正在调焦`}),(0,B.jsx)(`p`,{children:`正在连接标本库，请稍候。`})]}):n?(0,B.jsxs)(`div`,{className:`qif-empty`,children:[(0,B.jsx)(`h2`,{children:`标本库暂时不可用`}),(0,B.jsx)(`p`,{children:`新闻服务暂未返回内容，请稍后刷新页面。`})]}):e.length>0?(0,B.jsx)(`div`,{className:`qif-news__grid`,children:e.slice(0,3).map((e,t)=>(0,B.jsx)(Fl,{children:(0,B.jsx)(Rl,{article:e,index:t})},e.id))}):(0,B.jsxs)(`div`,{className:`qif-empty`,children:[(0,B.jsx)(`h2`,{children:`观察记录尚少`}),(0,B.jsx)(`p`,{children:`第一批标本正在制作中，敬请期待。`})]})]})})}var G=[{no:`01`,category:`AIGC Studio`,name:`生生不息`,icon:$c,accent:`eco`,desc:`一句提示词，一帧好画面。我们用 AI 生成视频与图片，把天马行空的想象，做成看得见、摸得着的作品。`,tags:[`AI 视频生成`,`AI 图片生成`,`提示词创作`]},{no:`02`,category:`Big Data Studio`,name:`DATASEEK`,icon:Yc,accent:`accent`,desc:`从网页到数据集：写爬虫、挖数据、做整理，把散落各处的信息收拢成干净的数据，再从中读出故事。`,tags:[`数据挖掘`,`数据提取`,`爬虫`,`数据整理`]}];function Bl({studio:e}){let t=e.icon;return(0,B.jsxs)(`li`,{className:`studios__card`,"data-accent":e.accent,children:[(0,B.jsxs)(`div`,{className:`studios__card-top`,children:[(0,B.jsx)(`span`,{className:`studios__icon`,children:(0,B.jsx)(t,{size:20,strokeWidth:1.8,"aria-hidden":`true`})}),(0,B.jsxs)(`span`,{className:`studios__no`,children:[`Studio No.`,e.no]})]}),(0,B.jsx)(`p`,{className:`studios__category`,children:e.category}),(0,B.jsx)(`h3`,{className:`studios__name`,children:e.name}),(0,B.jsx)(`p`,{className:`studios__desc`,children:e.desc}),(0,B.jsx)(`ul`,{className:`studios__tags`,children:e.tags.map(e=>(0,B.jsx)(`li`,{children:e},e))})]})}function K(){return(0,B.jsx)(`section`,{className:`studios`,id:`studios`,"aria-labelledby":`studios-title`,children:(0,B.jsxs)(Tl,{children:[(0,B.jsxs)(`header`,{className:`studios__head`,children:[(0,B.jsx)(`h2`,{className:`studios__title`,id:`studios-title`,children:`特色工作室`}),(0,B.jsxs)(`div`,{className:`studios__head-side`,children:[(0,B.jsx)(`span`,{className:`studios__index`,"aria-hidden":`true`,children:`03 · Studios`}),(0,B.jsx)(`p`,{className:`studios__gloss`,children:`工作室由会员自发发起、自由生长——把共同的兴趣，做成看得见的作品。`})]})]}),(0,B.jsxs)(`ul`,{className:`studios__grid`,children:[G.map(e=>(0,B.jsx)(Bl,{studio:e},e.no)),(0,B.jsxs)(`li`,{className:`studios__card studios__card--join`,children:[(0,B.jsx)(`span`,{className:`studios__plus`,"aria-hidden":`true`,children:(0,B.jsx)(Qc,{size:22,strokeWidth:1.5})}),(0,B.jsx)(`p`,{className:`studios__category`,children:`Next Studio`}),(0,B.jsx)(`h3`,{className:`studios__name`,children:`等待你的加入`}),(0,B.jsx)(`p`,{className:`studios__desc`,children:`下一间工作室，等你来发起。带上你的兴趣与想法，协会出同伴、出场地、出资源，一起把它做出来。`}),(0,B.jsxs)(`span`,{className:`studios__cta`,children:[`发起工作室`,(0,B.jsx)(Kc,{size:16,"aria-hidden":`true`})]})]})]})]})})}var q=48,Vl=8,Hl=10;function Ul({items:e,renderItem:t,getLabel:n=e=>e?.name??``,autoplayDelay:r=4e3,ariaLabel:i=`成员轮播`}){let a=e.length,[o,s]=(0,v.useState)(0),[c,l]=(0,v.useState)(!1),[u,d]=(0,v.useState)(!1),f=(0,v.useMemo)(()=>typeof window<`u`&&window.matchMedia?.(`(pointer: coarse)`).matches,[]),p=e=>e.pointerType===`mouse`&&!f,m=(0,v.useRef)(null),h=(0,v.useRef)(null),g=(0,v.useRef)(null),_=(0,v.useRef)(null),y=(0,v.useRef)(0),b=(0,v.useMemo)(()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,[]),x=(0,v.useCallback)(e=>s(t=>(t+e+a)%a),[a]);(0,v.useEffect)(()=>{let e=window.matchMedia(`(max-width: 60rem)`),t=e=>d(e.matches);return t(e),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,v.useEffect)(()=>{if(b||c||a<2)return;let e=window.setInterval(()=>x(1),r);return()=>window.clearInterval(e)},[b,c,a,x,r]);let S=e=>{if(e.pointerType===`mouse`&&e.button!==0)return;m.current=e.clientX,h.current=e.clientY,g.current=e.pointerId;let t=e.target.closest?.(`.mc-card`);_.current=t?Number(t.dataset.index):null},C=e=>{m.current!==null&&g.current===e.pointerId&&(e.currentTarget.hasPointerCapture?.(e.pointerId)||Math.abs(e.clientX-m.current)<Vl||e.currentTarget.setPointerCapture?.(e.pointerId))},w=e=>{if(m.current===null||g.current!==e.pointerId)return;let t=e.clientX-m.current,n=e.clientY-(h.current??e.clientY),r=_.current;if(m.current=null,h.current=null,g.current=null,_.current=null,e.currentTarget.hasPointerCapture?.(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Math.abs(t)>=q){y.current=performance.now()+400,x(t<0?1:-1);return}if(!(Math.abs(t)>=Hl||Math.abs(n)>=Hl)&&Number.isFinite(r)){if(y.current=performance.now()+400,r!==o)s(r);else{let t=e.target.closest?.(`.mc-card`)?.getBoundingClientRect();t&&x(e.clientX<t.left+t.width/2?-1:1)}}},T=()=>{m.current=null,g.current=null},E=e=>{let t=(e-o+a)%a;return t>a/2&&(t-=a),t};return(0,B.jsxs)(`div`,{className:`members-carousel`,role:`group`,"aria-roledescription":`carousel`,"aria-label":i,tabIndex:0,onKeyDown:e=>{e.key===`ArrowLeft`?x(-1):e.key===`ArrowRight`&&x(1)},onPointerEnter:e=>{p(e)&&l(!0)},onPointerLeave:e=>{p(e)&&l(!1)},onFocus:()=>l(!0),onBlur:()=>l(!1),children:[(0,B.jsx)(`div`,{className:`mc-stage`,onPointerDown:S,onPointerMove:C,onPointerUp:w,onPointerCancel:T,onClickCapture:e=>{performance.now()>=y.current||e.stopPropagation()},children:e.map((e,r)=>{let i=E(r),a=Math.abs(i),o=a>2;return(0,B.jsx)(`div`,{className:`mc-card`,"data-index":r,"aria-hidden":i!==0,style:{transform:`translateX(-50%) translateY(-50%) translateX(calc(${i} * var(--mc-spacing))) scale(${1-Math.min(a*.14,.3)})`,opacity:o?0:1-a*.25,filter:u?`none`:`blur(${Math.min(a*1.5,3)}px) brightness(${1-Math.min(a*.18,.4)})`,zIndex:10-a,pointerEvents:o?`none`:`auto`},onClick:i===0?void 0:()=>s(r),children:t(e,r)},n(e)||r)})}),(0,B.jsxs)(`div`,{className:`mc-controls`,children:[(0,B.jsx)(`button`,{type:`button`,className:`mc-arrow`,onClick:()=>x(-1),"aria-label":`上一位成员`,children:(0,B.jsx)(qc,{size:18,"aria-hidden":`true`})}),(0,B.jsxs)(`span`,{className:`mc-count`,"aria-hidden":`true`,children:[String(o+1).padStart(2,`0`),` / `,String(a).padStart(2,`0`)]}),(0,B.jsx)(`div`,{className:`mc-dots`,role:`tablist`,"aria-label":`选择成员`,children:e.map((e,t)=>(0,B.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":t===o,className:`mc-dot`,"data-active":t===o||void 0,onClick:()=>s(t),"aria-label":`第 ${t+1} 位：${n(e)}`},n(e)||t))}),(0,B.jsx)(`button`,{type:`button`,className:`mc-arrow`,onClick:()=>x(1),"aria-label":`下一位成员`,children:(0,B.jsx)(Jc,{size:18,"aria-hidden":`true`})})]}),(0,B.jsx)(`p`,{className:`mc-sr`,"aria-live":`polite`,children:n(e[o])})]})}var Wl={INITIAL_DURATION:1200,INITIAL_X_OFFSET:70,INITIAL_Y_OFFSET:60,DEVICE_BETA_OFFSET:20,ENTER_TRANSITION_MS:180},Gl=(e,t=0,n=100)=>Math.min(Math.max(e,t),n),Kl=(e,t=3)=>parseFloat(e.toFixed(t)),ql=(e,t,n,r,i)=>Kl(r+(i-r)*(e-t)/(n-t)),Jl=v.memo(({className:e=``,enableTilt:t=!0,enableMobileTilt:n=!1,mobileTiltSensitivity:r=5,behindGlowEnabled:i=!0,accent:a=`eco`,avatarChar:o=``,name:s=``,pinyin:c=``,role:l=``,dept:u=``,org:d=``,quote:f=``,honor:p=``,tags:m=[]})=>{let h=(0,v.useRef)(null),g=(0,v.useRef)(null),_=(0,v.useRef)(null),y=(0,v.useRef)(null),b=(0,v.useMemo)(()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,[]),x=(0,v.useMemo)(()=>typeof window<`u`&&window.matchMedia?.(`(any-hover: hover) and (any-pointer: fine)`).matches,[]),S=t&&!b&&(x||n),C=(0,v.useMemo)(()=>{if(!S)return null;let e=null,t=!1,n=0,r=0,i=0,a=0,o=0,s=0,c=(e,t)=>{let n=g.current,r=h.current;if(!n||!r)return;let i=n.clientWidth||1,a=n.clientHeight||1,o=Gl(100/i*e),s=Gl(100/a*t),c=o-50,l=s-50,u={"--pointer-x":`${o}%`,"--pointer-y":`${s}%`,"--background-x":`${ql(o,0,100,35,65)}%`,"--background-y":`${ql(s,0,100,35,65)}%`,"--pointer-from-center":`${Gl(Math.hypot(s-50,o-50)/50,0,1)}`,"--pointer-from-top":`${s/100}`,"--pointer-from-left":`${o/100}`,"--rotate-x":`${Kl(-(c/5))}deg`,"--rotate-y":`${Kl(l/4)}deg`};for(let[e,t]of Object.entries(u))r.style.setProperty(e,t)},l=u=>{if(!t)return;n===0&&(n=u);let d=(u-n)/1e3;n=u;let f=u<s?.6:.14,p=1-Math.exp(-d/f);r+=(a-r)*p,i+=(o-i)*p,c(r,i),Math.abs(a-r)>.05||Math.abs(o-i)>.05||document.hasFocus()?e=requestAnimationFrame(l):(t=!1,n=0,e&&=(cancelAnimationFrame(e),null))},u=()=>{t||(t=!0,n=0,e=requestAnimationFrame(l))};return{setImmediate(e,t){r=e,i=t,c(r,i)},setTarget(e,t){a=e,o=t,u()},toCenter(){let e=g.current;e&&this.setTarget(e.clientWidth/2,e.clientHeight/2)},beginInitial(e){s=performance.now()+e,u()},getCurrent(){return{x:r,y:i,tx:a,ty:o}},cancel(){e&&cancelAnimationFrame(e),e=null,t=!1,n=0}}},[S]),w=(e,t)=>{let n=t.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},T=(0,v.useCallback)(e=>{let t=g.current;if(!t||!C)return;let{x:n,y:r}=w(e,t);C.setTarget(n,r)},[C]),E=(0,v.useCallback)(e=>{let t=g.current;if(!t||!C)return;t.classList.add(`active`),t.classList.add(`entering`),_.current&&window.clearTimeout(_.current),_.current=window.setTimeout(()=>{t.classList.remove(`entering`)},Wl.ENTER_TRANSITION_MS);let{x:n,y:r}=w(e,t);C.setTarget(n,r)},[C]),D=(0,v.useCallback)(()=>{let e=g.current;if(!e||!C)return;C.toCenter();let t=()=>{let{x:n,y:r,tx:i,ty:a}=C.getCurrent();Math.hypot(i-n,a-r)<.6?(e.classList.remove(`active`),y.current=null):y.current=requestAnimationFrame(t)};y.current&&cancelAnimationFrame(y.current),y.current=requestAnimationFrame(t)},[C]),O=(0,v.useCallback)(e=>{let t=g.current;if(!t||!C)return;let{beta:n,gamma:i}=e;if(n==null||i==null)return;let a=t.clientWidth/2,o=t.clientHeight/2,s=Gl(a+i*r,0,t.clientWidth),c=Gl(o+(n-Wl.DEVICE_BETA_OFFSET)*r,0,t.clientHeight);C.setTarget(s,c)},[C,r]);return(0,v.useEffect)(()=>{if(!S||!C)return;let e=g.current;if(!e)return;let t=T,r=E,i=D,a=O;e.addEventListener(`pointerenter`,r),e.addEventListener(`pointermove`,t),e.addEventListener(`pointerleave`,i);let o=()=>{if(!n||location.protocol!==`https:`)return;let e=window.DeviceMotionEvent;e&&typeof e.requestPermission==`function`?e.requestPermission().then(e=>{e===`granted`&&window.addEventListener(`deviceorientation`,a)}).catch(console.error):window.addEventListener(`deviceorientation`,a)};e.addEventListener(`click`,o);let s=(e.clientWidth||0)-Wl.INITIAL_X_OFFSET,c=Wl.INITIAL_Y_OFFSET;return C.setImmediate(s,c),C.toCenter(),C.beginInitial(Wl.INITIAL_DURATION),()=>{e.removeEventListener(`pointerenter`,r),e.removeEventListener(`pointermove`,t),e.removeEventListener(`pointerleave`,i),e.removeEventListener(`click`,o),window.removeEventListener(`deviceorientation`,a),_.current&&window.clearTimeout(_.current),y.current&&cancelAnimationFrame(y.current),C.cancel(),e.classList.remove(`entering`)}},[S,n,C,T,E,D,O]),(0,B.jsxs)(`div`,{ref:h,className:`pc-card-wrapper ${e}`.trim(),"data-accent":a,children:[i&&(0,B.jsx)(`div`,{className:`pc-behind`}),(0,B.jsx)(`div`,{ref:g,className:`pc-card-shell`,children:(0,B.jsx)(`section`,{className:`pc-card`,children:(0,B.jsxs)(`div`,{className:`pc-inside`,children:[(0,B.jsx)(`div`,{className:`pc-shine`}),(0,B.jsx)(`div`,{className:`pc-glare`}),(0,B.jsxs)(`div`,{className:`pc-content pc-member`,children:[(0,B.jsxs)(`header`,{className:`pc-member-head`,children:[(0,B.jsx)(`span`,{className:`pc-member-avatar`,"aria-hidden":`true`,children:o}),(0,B.jsxs)(`div`,{className:`pc-member-id`,children:[(0,B.jsx)(`h3`,{className:`pc-member-name`,children:s}),(0,B.jsx)(`p`,{className:`pc-member-pinyin`,children:c})]}),(0,B.jsxs)(`div`,{className:`pc-member-badges`,children:[(0,B.jsx)(`span`,{className:`pc-member-role`,children:l}),(0,B.jsx)(`span`,{className:`pc-member-dept`,children:u})]})]}),(0,B.jsx)(`p`,{className:`pc-member-org`,children:d}),(0,B.jsx)(`blockquote`,{className:`pc-member-quote`,children:f}),(0,B.jsx)(`p`,{className:`pc-member-honor`,children:p}),(0,B.jsx)(`ul`,{className:`pc-member-tags`,children:m.map(e=>(0,B.jsx)(`li`,{children:e},e))})]})]})})})]})}),Yl=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Xl=(e,t)=>1+t*((e*.6180339887+.35)%1*2-1),Zl=({items:e,lanes:t=5,tileWidth:n=200,tileHeight:r=132,gap:i=18,tilt:a=16,turn:o=-14,roll:s=0,perspective:c=1200,depth:l=120,speed:u=26,variance:d=.45,parallax:f=.6,pauseOnHover:p=!1,lift:m=64,fade:h=.6,dim:g=.55,grayscale:_=!0,axis:y=`auto`,className:b=``,ariaLabel:x=`成员照片墙`,style:S})=>{let C=(0,v.useRef)(null),w=(0,v.useRef)(null),T=(0,v.useRef)([]),E=(0,v.useRef)(null),D=(0,v.useRef)(!0),O=(0,v.useRef)([]),k=(0,v.useRef)([]),A=(0,v.useRef)(-1),j=(0,v.useRef)(!1),M=(0,v.useRef)({x:0,y:0}),N=(0,v.useRef)({x:0,y:0}),P=(0,v.useRef)(null),[ee,F]=(0,v.useState)({w:1200,h:600}),[I,te]=(0,v.useState)(null),ne=(0,v.useRef)(null),[re,ie]=(0,v.useState)(!1),[L,R]=(0,v.useState)(!1);(0,v.useEffect)(()=>{ie(Yl());let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=e=>ie(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,v.useEffect)(()=>{if(y!==`auto`){R(y===`horizontal`);return}let e=window.matchMedia(`(max-width: 60rem)`),t=e=>R(e.matches);return t(e),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[y]);let ae=L?Math.min(4,Math.max(3,t-2)):t,oe=(0,v.useMemo)(()=>{let t=Array.from({length:ae},()=>[]);return e.forEach((e,n)=>t[n%ae].push(e)),t.map(t=>t.length?t:e.slice(0,1))},[e,ae]),se=(0,v.useMemo)(()=>{let e=(L?n:r)+i,t=L?ee.w:ee.h;return oe.map(n=>{let r=Math.max(e,n.length*e);return{copyLen:r,copies:Math.max(2,Math.ceil(t*1.6/r)+1)}})},[oe,L,n,r,i,ee]);(0,v.useLayoutEffect)(()=>{if(!C.current)return;let e=new ResizeObserver(([e])=>{let{width:t,height:n}=e.contentRect;F({w:t||1200,h:n||600})});return e.observe(C.current),()=>e.disconnect()},[]),(0,v.useEffect)(()=>{let e=C.current;if(!e)return;let t=new IntersectionObserver(([e])=>{D.current=e.isIntersecting});return t.observe(e),()=>t.disconnect()},[]);let ce=(0,v.useMemo)(()=>oe.map((e,t)=>{let n=t%2==0?1:-1;return u*Xl(t,d)*n}),[oe,u,d]);(0,v.useEffect)(()=>{O.current=se.map((e,t)=>e.copyLen*(t*.37%1)),k.current=oe.map(()=>0)},[se,oe]);let le=(0,v.useCallback)((e,t)=>{let n=w.current;n&&(n.style.transform=`translate(-50%, -50%) scale(1.18) rotateX(${a+t}deg) rotateY(${o+e}deg) rotateZ(${s}deg) translateZ(${-l}px)`)},[a,o,s,l]);(0,v.useEffect)(()=>{if(L)return;let e=t=>{if(E.current=null,!D.current)return;P.current===null&&(P.current=t);let n=Math.min(.05,Math.max(0,t-P.current)/1e3);P.current=t;let r=f*8,i=M.current.x*r,a=-M.current.y*r,o=1-Math.exp(-n/.12);N.current.x+=(i-N.current.x)*o,N.current.y+=(a-N.current.y)*o,le(N.current.x,N.current.y);for(let e=0;e<T.current.length;e++){let t=se[e],r=T.current[e];if(!t||!r)continue;if(!re){let r=j.current&&p||A.current===e?0:1,i=ce[e]*r,a=1-Math.exp(-n/(i===0?.16:.28));k.current[e]+=(i-k.current[e])*a;let o=(O.current[e]??0)+k.current[e]*n;o=(o%t.copyLen+t.copyLen)%t.copyLen,O.current[e]=o}let i=O.current[e]??0;r.style.transform=L?`translate3d(${-i}px, 0, 0)`:`translate3d(0, ${-i}px, 0)`}E.current=requestAnimationFrame(e)},t=C.current,n=new IntersectionObserver(([t])=>{t.isIntersecting&&!E.current&&(P.current=null,E.current=requestAnimationFrame(e))});return t&&n.observe(t),E.current=requestAnimationFrame(e),()=>{n.disconnect(),E.current&&cancelAnimationFrame(E.current),E.current=null,P.current=null}},[ce,se,p,f,re,L,le]),(0,v.useEffect)(()=>{if(!L||(w.current&&(w.current.style.transform=``),T.current.forEach(e=>{e&&(e.style.transform=``)}),ne.current=null,A.current=-1,te(null),re))return;let e=[];T.current.forEach((t,n)=>{let r=se[n];if(!t||!r)return;let i=ce[n]??0;if(!i||typeof t.animate!=`function`)return;let a=Math.max(4e3,r.copyLen/Math.abs(i)*1e3),o=i>=0?0:-r.copyLen,s=i>=0?-r.copyLen:0;e.push(t.animate([{transform:`translate3d(${o}px, 0, 0)`},{transform:`translate3d(${s}px, 0, 0)`}],{duration:a,iterations:1/0,easing:`linear`}))});let t=C.current,n=new IntersectionObserver(([t])=>{e.forEach(e=>t.isIntersecting?e.play():e.pause())});return t&&n.observe(t),()=>{n.disconnect(),e.forEach(e=>e.cancel())}},[L,re,se,ce]);let ue=(0,v.useCallback)(()=>{ne.current=null,A.current=-1,te(null)},[]),de=(0,v.useCallback)(e=>{if(L)return;let t=C.current?.getBoundingClientRect();if(!t)return;f>0&&!re&&(M.current={x:(e.clientX-t.left)/t.width-.5,y:(e.clientY-t.top)/t.height-.5});let n=document.elementFromPoint(e.clientX,e.clientY),r=n&&n.closest?n.closest(`[data-tile-id]`):null;if(!r)return;let i=r.dataset.tileId;i!==ne.current&&(ne.current=i,A.current=Number(r.dataset.lane),te(i))},[L,f,re]),fe=(0,v.useCallback)(()=>{j.current=!1,M.current={x:0,y:0},ue()},[ue]),pe=(0,v.useMemo)(()=>({"--dw-tile-w":`${n}px`,"--dw-tile-h":`${r}px`,"--dw-gap":`${i}px`,"--dw-perspective":`${c}px`,"--dw-lift":`${m}px`,"--dw-dim":g,"--dw-gray":+!!_,"--dw-edge":`${Math.max(0,(1-h)*100)}%`,...S}),[n,r,i,c,m,g,_,h,S]),me=(e,t,n,r)=>(0,B.jsx)(`div`,{className:`drift-wall__tile${I===t?` is-active`:``}`,"data-tile-id":t,"data-lane":n,"aria-hidden":r||void 0,children:(0,B.jsx)(`span`,{className:`drift-wall__inner`,children:e.kind===`image`?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`img`,{src:e.image,alt:r?``:e.title??``,loading:`lazy`,decoding:`async`,draggable:!1}),(0,B.jsx)(`span`,{className:`drift-wall__overlay`,"aria-hidden":`true`})]}):(0,B.jsx)(`span`,{className:`drift-wall__char`,"data-accent":e.accent,"aria-hidden":`true`,children:e.char})})},t),he=[`drift-wall`,L?`drift-wall--horizontal`:``,re?`drift-wall--reduced`:``,b].filter(Boolean).join(` `);return(0,B.jsx)(`div`,{ref:C,className:he,style:pe,onPointerMove:de,onPointerEnter:()=>{j.current=!0},onPointerLeave:fe,role:`group`,"aria-label":x,children:(0,B.jsx)(`div`,{ref:w,className:`drift-wall__plane`,children:oe.map((e,t)=>{let n=se[t],r=Array.from({length:n.copies});return(0,B.jsx)(`div`,{className:`drift-wall__lane`,children:(0,B.jsx)(`div`,{className:`drift-wall__track`,ref:e=>T.current[t]=e,children:r.map((n,r)=>e.map((e,n)=>me(e,`${t}-${r}-${n}`,t,r>0)))})},`lane-${t}`)})})})},Ql=`/OLeaf/assets/wall-hackathon-award-CsaOn91G.webp`,$l=`/OLeaf/assets/wall-science-kids-C0ZrEUsI.webp`,eu=`/OLeaf/assets/wall-hackathon-hall-D1aQl5cE.webp`,tu=`/OLeaf/assets/wall-hackathon-code-ChRtfZRU.webp`,nu=[{name:`林沛然`,pinyin:`Lin Peiran`,avatarChar:`林`,role:`会长`,dept:`主席团`,org:`农学院 · 农学 2023级`,quote:`在显微镜下第一次看清花粉的形态时，我知道自己来对了地方。`,honor:`2025年度优秀会员 · 校生命科学竞赛二等奖`,tags:[`植物分类`,`显微摄影`],accent:`eco`},{name:`苏晚晴`,pinyin:`Su Wanqing`,avatarChar:`苏`,role:`副会长`,dept:`活动服务部`,org:`林学院 · 园林 2022级`,quote:`每一片叶子都有自己的名字，认识它们是认识世界的开始。`,honor:`校园植物图鉴项目主理人`,tags:[`自然观察`,`生态调查`],accent:`accent`},{name:`叶蓁蓁`,pinyin:`Ye Zhenzhen`,avatarChar:`叶`,role:`主任`,dept:`秘书部`,org:`理学院 · 应用化学 2024级`,quote:`把每一次活动安排得妥妥帖帖，就是我的实验艺术。`,honor:`优秀干事 · 档案整理能手`,tags:[`活动统筹`,`档案管理`],accent:`eco`},{name:`陈屿舟`,pinyin:`Chen Yuzhou`,avatarChar:`陈`,role:`部长`,dept:`学术实践部`,org:`生物科学与工程学院 · 生物技术 2023级`,quote:`把论文读薄，把问题读厚。`,honor:`合成生物学读书会发起人`,tags:[`论文速读`,`文献分享`],accent:`accent`},{name:`何田田`,pinyin:`He Tiantian`,avatarChar:`何`,role:`部长`,dept:`宣传部`,org:`食品科学与工程学院 · 食品质量与安全 2024级`,quote:`让科学的浪漫被更多人看见。`,honor:`协会视觉主笔 · 年度最佳推送`,tags:[`科普写作`,`视觉设计`],accent:`eco`},{name:`高蕴哲`,pinyin:`Gao Yunzhe`,avatarChar:`高`,role:`部长`,dept:`活动服务部`,org:`动物科学技术学院 · 动物科学 2022级`,quote:`科普的意义，是把答案交给提问的人。`,honor:`公益科普讲师 · 志愿服务标兵`,tags:[`公益科普`,`校园讲解`],accent:`accent`}],ru=[{kind:`image`,image:el,title:`第一次全体（扩大）会议合影`},{kind:`image`,image:Ql,title:`第一届「黑客松」AI 创作大赛颁奖合影`},{kind:`image`,image:$l,title:`公益科普课堂 · 与孩子们合影`},{kind:`image`,image:Al,title:`第一届「黑客松」AI 创作大赛合影`},{kind:`image`,image:eu,title:`黑客松现场 · 聆听分享`},{kind:`image`,image:tu,title:`黑客松现场 · 代码创作`},{kind:`image`,image:jl,title:`校园星轨夜景`}];function iu(){return(0,B.jsx)(`section`,{className:`members`,id:`members`,"aria-labelledby":`members-title`,children:(0,B.jsxs)(Tl,{children:[(0,B.jsxs)(`header`,{className:`members__head`,children:[(0,B.jsx)(`h2`,{className:`members__title`,id:`members-title`,children:`繁花`}),(0,B.jsxs)(`div`,{className:`members__head-side`,children:[(0,B.jsx)(`span`,{className:`members__index`,"aria-hidden":`true`,children:`04 · Members`}),(0,B.jsx)(`p`,{className:`members__gloss`,children:`每一份好奇，都值得被看见——他们来自不同学院与专业，因为同一份对生命的好奇相聚在启扉。`})]})]}),(0,B.jsx)(Ul,{items:nu,ariaLabel:`协会成员介绍`,renderItem:e=>(0,B.jsx)(Jl,{accent:e.accent,avatarChar:e.avatarChar,name:e.name,pinyin:e.pinyin,role:e.role,dept:e.dept,org:e.org,quote:e.quote,honor:e.honor,tags:e.tags,enableMobileTilt:!1})}),(0,B.jsxs)(`div`,{className:`members__wall`,children:[(0,B.jsx)(Zl,{items:ru,lanes:9,speed:26,tileWidth:280,tileHeight:180,gap:12,dim:.9,grayscale:!1,ariaLabel:`成员墙：七张活动照片循环漂移`}),(0,B.jsx)(`p`,{className:`members__wall-caption`,"aria-hidden":`true`,children:`The Wall · 更多同路人持续生长`})]})]})})}var au=[{no:`01`,en:`Secretariat`,name:`秘书部`,accent:`eco`,desc:`负责协会文件起草、会议组织、档案与物资管理、值班安排及人员考勤等日常行政事务。`},{no:`02`,en:`Publicity`,name:`宣传部`,accent:`accent`,desc:`负责协会新媒体平台运营、宣传物料设计、活动采编记录及品牌形象建设与推广。`},{no:`03`,en:`Academic Practice`,name:`学术实践部`,accent:`accent`,desc:`负责组织专业知识与实践技能培训，开展生命科学及相关交叉领域的学习实践，并为会员提供科研与专业学习指导。`},{no:`04`,en:`Event Service`,name:`活动服务部`,accent:`eco`,desc:`负责协会常规活动和品牌活动的策划实施、场地物料及人员统筹，并做好活动复盘与优化。`}],ou=[`招募对象：江西农业大学全日制在校学生`,`专业与年级不限，从热爱出发`,`集中招新时间以协会正式通知为准`];function su({dept:e}){return(0,B.jsxs)(`li`,{className:`join__dept`,"data-accent":e.accent,children:[(0,B.jsxs)(`div`,{className:`join__dept-top`,children:[(0,B.jsx)(`span`,{className:`join__dept-no`,children:e.no}),(0,B.jsx)(`span`,{className:`join__dept-en`,children:e.en})]}),(0,B.jsx)(`h3`,{className:`join__dept-name`,children:e.name}),(0,B.jsx)(`p`,{className:`join__dept-desc`,children:e.desc}),(0,B.jsxs)(`span`,{className:`join__dept-more`,children:[`了解部门`,(0,B.jsx)(Kc,{size:14,"aria-hidden":`true`})]})]})}function cu(){let e=new Date().getFullYear();return(0,B.jsx)(`section`,{className:`join`,id:`join`,"aria-labelledby":`join-title`,children:(0,B.jsxs)(Tl,{children:[(0,B.jsxs)(`header`,{className:`join__head`,children:[(0,B.jsx)(`h2`,{className:`join__title`,id:`join-title`,children:`从好奇出发`}),(0,B.jsxs)(`div`,{className:`join__head-side`,children:[(0,B.jsx)(`span`,{className:`join__index`,"aria-hidden":`true`,children:`05 · Join`}),(0,B.jsx)(`p`,{className:`join__gloss`,children:`不必已经专业，只需要保有好奇——找到与你气味相投的部门。`})]})]}),(0,B.jsxs)(`div`,{className:`join__layout`,children:[(0,B.jsx)(`ul`,{className:`join__depts`,children:au.map(e=>(0,B.jsx)(su,{dept:e},e.no))}),(0,B.jsxs)(`aside`,{className:`join__panel`,"aria-label":`招新信息`,children:[(0,B.jsxs)(`p`,{className:`join__panel-eyebrow`,children:[`Recruit · `,e,` 招新`]}),(0,B.jsxs)(`h3`,{className:`join__panel-title`,children:[`欢迎加入生物启扉协会`,(0,B.jsx)(`em`,{children:`从好奇出发`})]}),(0,B.jsx)(`ul`,{className:`join__points`,children:ou.map(e=>(0,B.jsx)(`li`,{children:e},e))}),(0,B.jsxs)(`div`,{className:`join__contact`,children:[(0,B.jsxs)(`p`,{className:`join__contact-label`,children:[(0,B.jsx)(Xc,{size:14,"aria-hidden":`true`}),`咨询邮箱`]}),(0,B.jsx)(`p`,{className:`join__contact-mail`,children:`office@bioqif.com`})]}),(0,B.jsxs)(`button`,{type:`button`,className:`join__cta`,children:[`在线报名`,(0,B.jsx)(Kc,{size:16,"aria-hidden":`true`})]}),(0,B.jsx)(`p`,{className:`join__panel-note`,children:`非集中招新期间，可通过邮件了解加入方式`})]})]})]})})}var lu=`/OLeaf/assets/life--hGX_eMZ.png`;function uu(){return(0,B.jsx)(`footer`,{className:`footer`,id:`contact`,"aria-label":`页底信息与联系方式`,children:(0,B.jsxs)(Tl,{children:[(0,B.jsxs)(`div`,{className:`footer__main`,children:[(0,B.jsxs)(`div`,{className:`footer__brand`,children:[(0,B.jsxs)(`div`,{className:`footer__logos`,children:[(0,B.jsx)(`img`,{className:`footer__logo`,src:Ac,alt:`江西农业大学校徽`}),(0,B.jsx)(`span`,{className:`footer__logo-divider`,"aria-hidden":`true`}),(0,B.jsx)(`img`,{className:`footer__logo`,src:Bn,alt:`生物启扉协会会徽`}),(0,B.jsxs)(`div`,{className:`footer__org`,children:[(0,B.jsxs)(`p`,{className:`footer__org-cn`,children:[`江西农业大学 `,(0,B.jsx)(`span`,{className:`footer__org-name`,children:`生物启扉协会`})]}),(0,B.jsx)(`p`,{className:`footer__org-en`,children:`EcoRem Association`})]})]}),(0,B.jsx)(`p`,{className:`footer__motto`,children:`Enlightenment · Innovation · Future`}),(0,B.jsx)(`span`,{className:`footer__social`,children:`B站`})]}),(0,B.jsxs)(`div`,{className:`footer__contact`,children:[(0,B.jsx)(`h2`,{className:`footer__contact-title`,children:`联系我们`}),(0,B.jsxs)(`ul`,{className:`footer__contact-list`,children:[(0,B.jsxs)(`li`,{children:[(0,B.jsx)(Zc,{size:17,strokeWidth:1.8,"aria-hidden":`true`}),(0,B.jsx)(`span`,{children:`江西省南昌市经济技术开发区志敏大道 1101 号`})]}),(0,B.jsxs)(`li`,{children:[(0,B.jsx)(Xc,{size:17,strokeWidth:1.8,"aria-hidden":`true`}),(0,B.jsxs)(`span`,{children:[`校外合作 / 企业交流：`,(0,B.jsx)(`a`,{href:`mailto:contact@bioqif.com`,children:`contact@bioqif.com`})]})]}),(0,B.jsxs)(`li`,{children:[(0,B.jsx)(Xc,{size:17,strokeWidth:1.8,"aria-hidden":`true`}),(0,B.jsxs)(`span`,{children:[`校内报名 / 活动咨询：`,(0,B.jsx)(`a`,{href:`mailto:office@bioqif.com`,children:`office@bioqif.com`})]})]})]})]})]}),(0,B.jsxs)(`div`,{className:`footer__bar`,children:[(0,B.jsx)(`p`,{className:`footer__copyright`,children:`© 2026 江西农业大学生物启扉协会`}),(0,B.jsx)(`img`,{className:`footer__life`,src:lu,alt:``,"aria-hidden":`true`}),(0,B.jsx)(`p`,{className:`footer__slogan`,children:`修护生态 · 共生未来`})]})]})})}var du=8,fu=900,pu=48,mu=4;function hu(){(0,v.useEffect)(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=document.documentElement,t=0,n=0,r=null,i=()=>{let e=document.querySelector(`.hero`);return e?e.getBoundingClientRect().top+window.scrollY:0},a=()=>performance.now()<n,o=()=>{n=performance.now()+fu},s=()=>{t=0;let n=i();e.classList.toggle(`page-covered`,n>0&&window.scrollY>=n-du)},c=()=>{t||=requestAnimationFrame(s)},l=e=>{o(),window.scrollTo(0,e),s()},u=()=>{o(),window.scrollTo(0,0),s()},d=e=>{let t=i();if(t<=0||e.target.closest?.(`.depth-carousel`)||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(a()){e.preventDefault();return}let n=window.scrollY;e.deltaY>mu&&n<t-du?(e.preventDefault(),l(t)):e.deltaY<-4&&n>du&&n<=t+du&&(e.preventDefault(),u())},f=e=>{let t=i();if(t<=0||a()||window.scrollY>=t-du)return;let n=document.querySelector(`.news-carousel`);!n||!n.contains(e.target)||e.target.closest(`a, button, input, textarea, select, [role="button"]`)||l(t)},p=e=>{let t=e.touches[0];r={x:t.clientX,y:t.clientY}},m=e=>{let t=i();if(t<=0||!r)return;let n=window.scrollY;if(a()||n<t-du){e.preventDefault();return}let o=r.y-e.touches[0].clientY;n<=t+du&&o<-4&&e.preventDefault()},h=e=>{if(!r)return;let t=e.changedTouches[0],n=r.x-t.clientX,o=r.y-t.clientY;if(r=null,Math.abs(n)>Math.abs(o)||a()||Math.abs(o)<pu)return;let s=i();if(s<=0)return;let c=window.scrollY;o>0&&c<s-du?l(s):o<0&&c>du&&c<=s+du&&u()},g=()=>{r=null};return s(),window.addEventListener(`scroll`,c,{passive:!0}),window.addEventListener(`resize`,c,{passive:!0}),window.addEventListener(`wheel`,d,{passive:!1}),window.addEventListener(`click`,f,{passive:!0}),window.addEventListener(`touchstart`,p,{passive:!0}),window.addEventListener(`touchmove`,m,{passive:!1}),window.addEventListener(`touchend`,h,{passive:!0}),window.addEventListener(`touchcancel`,g,{passive:!0}),()=>{t&&cancelAnimationFrame(t),window.removeEventListener(`scroll`,c),window.removeEventListener(`resize`,c),window.removeEventListener(`wheel`,d),window.removeEventListener(`click`,f),window.removeEventListener(`touchstart`,p),window.removeEventListener(`touchmove`,m),window.removeEventListener(`touchend`,h),window.removeEventListener(`touchcancel`,g),e.classList.remove(`page-covered`)}},[])}var gu=({sparkColor:e=`oklch(74% 0.17 152)`,sparkSize:t=10,sparkRadius:n=15,sparkCount:r=8,duration:i=400,easing:a=`ease-out`,extraScale:o=1,children:s})=>{let c=(0,v.useRef)(null),l=(0,v.useRef)([]),u=(0,v.useRef)(null),d=(0,v.useRef)(null),f=(0,v.useRef)(()=>{});(0,v.useEffect)(()=>{let e=c.current;if(!e)return;let t=e.parentElement;if(!t)return;let n,r=()=>{let{width:n,height:r}=t.getBoundingClientRect(),i=n+96,a=r+96;(e.width!==i||e.height!==a)&&(e.width=i,e.height=a)},i=new ResizeObserver(()=>{clearTimeout(n),n=setTimeout(r,100)});return i.observe(t),r(),()=>{i.disconnect(),clearTimeout(n)}},[]);let p=(0,v.useCallback)(e=>{switch(a){case`linear`:return e;case`ease-in`:return e*e;case`ease-in-out`:return e<.5?2*e*e:-1+(4-2*e)*e;default:return e*(2-e)}},[a]);return(0,v.useEffect)(()=>{let r=c.current;if(!r)return;let a=r.getContext(`2d`),s=c=>{if(l.current.length===0){d.current=null,u.current=null,a.clearRect(0,0,r.width,r.height);return}u.current||=c,a.clearRect(0,0,r.width,r.height),l.current=l.current.filter(r=>{let s=c-r.startTime;if(s>=i)return!1;let l=s/i,u=p(l),d=u*n*o,f=t*(1-u),m=r.x+d*Math.cos(r.angle),h=r.y+d*Math.sin(r.angle),g=r.x+(d+f)*Math.cos(r.angle),_=r.y+(d+f)*Math.sin(r.angle);return a.strokeStyle=e,a.lineWidth=2,a.beginPath(),a.moveTo(m,h),a.lineTo(g,_),a.stroke(),!0}),d.current=requestAnimationFrame(s)};return f.current=()=>{d.current||=requestAnimationFrame(s)},()=>{d.current&&cancelAnimationFrame(d.current),d.current=null}},[e,t,n,r,i,p,o]),(0,B.jsxs)(`div`,{style:{position:`relative`,width:`100%`,height:`100%`},onClick:e=>{let t=c.current;if(!t)return;let n=t.getBoundingClientRect(),i=e.clientX-n.left,a=e.clientY-n.top,o=performance.now(),s=Array.from({length:r},(e,t)=>({x:i,y:a,angle:2*Math.PI*t/r+Math.random()*.3,startTime:o}));l.current.push(...s),f.current()},children:[(0,B.jsx)(`canvas`,{ref:c,style:{width:`calc(100% + 96px)`,height:`calc(100% + 96px)`,display:`block`,userSelect:`none`,position:`absolute`,top:-48,left:-48,pointerEvents:`none`}}),s]})};function _u(){return hu(),(0,B.jsx)(gu,{sparkSize:9,sparkRadius:26,sparkCount:10,children:(0,B.jsxs)(`div`,{className:`App qif-page-focus-in`,children:[(0,B.jsx)(Fc,{}),(0,B.jsx)(yl,{}),(0,B.jsx)(wl,{}),(0,B.jsx)(Pl,{}),(0,B.jsx)(zl,{}),(0,B.jsx)(K,{}),(0,B.jsx)(iu,{}),(0,B.jsx)(cu,{}),(0,B.jsx)(uu,{})]})})}function vu({children:e}){return(0,B.jsxs)(`div`,{className:`subpage-banner`,role:`presentation`,children:[(0,B.jsx)(`img`,{className:`subpage-banner__img`,src:bl,alt:``,"aria-hidden":`true`}),(0,B.jsx)(`div`,{className:`subpage-banner__scrim`,"aria-hidden":`true`}),e?(0,B.jsx)(`div`,{className:`subpage-banner__head`,children:e}):null]})}function yu({items:e=[]}){let t=qn(),n=(n,r)=>n.to?(0,B.jsx)(z,{to:n.to,children:n.label}):n.anchor?(0,B.jsx)(`a`,{href:`#${n.anchor}`,onClick:t(n.anchor),children:n.label}):(0,B.jsx)(`span`,{"aria-current":r===e.length-1?`page`:void 0,children:n.label});return(0,B.jsx)(`nav`,{className:`site-breadcrumb`,"aria-label":`面包屑导航`,children:(0,B.jsx)(`div`,{className:`site-breadcrumb__inner`,children:e.map((e,t)=>(0,B.jsxs)(`span`,{className:`site-breadcrumb__item`,children:[t>0&&(0,B.jsx)(`i`,{"aria-hidden":`true`,children:`›`}),n(e,t)]},`${e.label}-${t}`))})})}function bu({no:e,id:t,title:n,en:r,lede:i,accent:a=`eco`,displayTitle:o=!0,crumbs:s,children:c}){let l=s??[{label:`首页`,to:`/`},{label:n}];return(0,B.jsxs)(`div`,{className:`page-shell page-shell--${a}`,id:t,children:[(0,B.jsx)(Fc,{mode:`subpage`}),(0,B.jsx)(`div`,{className:`page-shell__banner`,children:(0,B.jsx)(vu,{children:(0,B.jsxs)(`header`,{className:`page-shell__head`,children:[(0,B.jsxs)(`span`,{className:`page-shell__index`,"aria-hidden":`true`,children:[e,` · `,r]}),(0,B.jsx)(`h1`,{className:`page-shell__title${o?``:` page-shell__title--sans`}`,children:n}),i?(0,B.jsx)(`p`,{className:`page-shell__lede`,children:i}):null]})})}),(0,B.jsx)(`div`,{className:`page-shell__crumbs`,children:(0,B.jsx)(yu,{items:l})}),(0,B.jsxs)(Tl,{threshold:0,children:[(0,B.jsx)(`div`,{className:`page-shell__body`,children:c}),(0,B.jsxs)(`footer`,{className:`page-shell__tail`,children:[(0,B.jsx)(`p`,{className:`page-shell__tail-text`,children:`想一起做点有意思的事？`}),(0,B.jsxs)(z,{className:`page-shell__tail-cta`,to:`/join`,children:[`加入我们`,(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]})]})}var xu={about:{route:`/about`,no:`07`,title:`协会概况`,en:`About`,accent:`eco`,lede:`协会简介、章程与发展历程。`,fields:[{name:`intro`,type:`markdown`,note:`协会简介正文`},{name:`charter`,type:`url`,note:`章程文件或正文链接`},{name:`milestones`,type:`{year,event}[]`,note:`发展历程大事记`}]},studios:{route:`/studios`,no:`08`,title:`特色工作室`,en:`Studios`,accent:`accent`,lede:`生生不息、DATASEEK 等特色工作室的档案与发起入口。`,fields:[{name:`studios`,type:`{name,desc,cover,members}[]`,note:`工作室档案`},{name:`apply`,type:`url`,note:`发起工作室入口`}]},join:{route:`/join`,no:`09`,title:`加入我们`,en:`Join`,accent:`accent`,lede:`部门介绍与报名渠道。`,fields:[{name:`channel`,type:`string`,note:`报名渠道说明（表单/邮箱/问卷）`},{name:`url`,type:`url`,note:`报名入口链接`},{name:`depts`,type:`{name,desc,link}[]`,note:`部门介绍与入口`}]}},Su=`/OLeaf/assets/charter-YgoBpWeg.pdf`,Cu={lede:`生物启扉协会是江西农业大学面向全校学生的学术科创类、多学科交叉类学生社团。协会秉持“启迪生命、扉向未来”的理念，围绕学术交流、科技创新、实验实践、自然观察和公益科普等方向开展活动，致力于搭建开放、协作、富有创新活力的跨学科交流平台。`,paragraphs:[`我们致力于降低学习与实践的入门门槛，和同学一起从兴趣启蒙走向系统学习，从课堂知识走向真实探索，在协作与实践中培养严谨、开放、求实、互助的科学精神。`,`协会汇聚不同学科背景与专业技能，鼓励知识共享、跨界协作与创新实践，持续建设一个开放包容、富有活力、兼具专业性与温度的青年学术科创共同体。`],tags:[`学术交流`,`科创实践`,`自然探索`,`公益科普`]},wu=[{year:`2025.09`,event:`协会成立，第一次全体（扩大）会议召开，章程正式发布。`},{year:`2025.10`,event:`第六届科技文化节期间，举办第一届「黑客松」AI 创作大赛。`},{year:`2026.06`,event:`与绿源协会、化学+科普协会联合承办第二届「土壤·湿地·生命」科普作品展播暨趣味科普嘉年华，保育院教师共同参与。`},{year:`2026.10`,event:`与工学院 AI 人工智能科普社联合承办「生生不息」AI 科普创作训练营，覆盖 14 个学院、900 余名同学参训。`}],Tu={label:`生物启扉协会章程`,note:`协会章程全文（PDF）`,href:Su},Eu=xu.about;function Du({index:e,title:t}){return(0,B.jsxs)(`header`,{className:`about-page__block-head`,children:[(0,B.jsx)(`span`,{className:`about-page__block-index`,"aria-hidden":`true`,children:e}),(0,B.jsx)(`h2`,{className:`about-page__block-title`,children:t})]})}function Ou(){return(0,B.jsx)(bu,{no:Eu.no,id:`about`,title:Eu.title,en:Eu.en,lede:Eu.lede,accent:Eu.accent,children:(0,B.jsxs)(`div`,{className:`about-page`,children:[(0,B.jsxs)(`section`,{className:`about-page__intro`,"aria-labelledby":`about-intro`,children:[(0,B.jsx)(Du,{index:`01`,title:`协会简介`}),(0,B.jsx)(`p`,{className:`about-page__lede`,id:`about-intro`,children:Cu.lede}),(0,B.jsx)(`div`,{className:`about-page__body`,children:Cu.paragraphs.map(e=>(0,B.jsx)(`p`,{children:e},e))}),(0,B.jsx)(`ul`,{className:`about-page__tags`,"aria-label":`协会活动方向`,children:Cu.tags.map(e=>(0,B.jsx)(`li`,{className:`about-page__tag`,children:e},e))})]}),(0,B.jsxs)(`section`,{className:`about-page__block`,"aria-labelledby":`about-milestones`,children:[(0,B.jsx)(Du,{index:`02`,title:`发展大事记`}),(0,B.jsx)(`ol`,{className:`about-milestones`,id:`about-milestones`,children:wu.map(e=>(0,B.jsxs)(`li`,{className:`about-milestones__item`,children:[(0,B.jsx)(`time`,{className:`about-milestones__year`,children:e.year}),(0,B.jsx)(`p`,{className:`about-milestones__event`,children:e.event})]},`${e.year}-${e.event}`))})]}),(0,B.jsxs)(`section`,{className:`about-page__block`,"aria-labelledby":`about-charter`,children:[(0,B.jsx)(Du,{index:`03`,title:`协会章程`}),(0,B.jsx)(`div`,{id:`about-charter`,children:Tu.href?(0,B.jsxs)(`a`,{className:`about-charter`,href:Tu.href,target:`_blank`,rel:`noreferrer`,children:[(0,B.jsxs)(`span`,{className:`about-charter__text`,children:[(0,B.jsx)(`span`,{className:`about-charter__label`,children:Tu.label}),(0,B.jsx)(`span`,{className:`about-charter__note`,children:Tu.note})]}),(0,B.jsx)(`span`,{className:`about-charter__arrow`,"aria-hidden":`true`,children:`↗`})]}):(0,B.jsx)(`div`,{className:`about-charter about-charter--pending`,children:(0,B.jsxs)(`span`,{className:`about-charter__text`,children:[(0,B.jsx)(`span`,{className:`about-charter__label`,children:Tu.label}),(0,B.jsx)(`span`,{className:`about-charter__note`,children:`章程文件待补充`})]})})})]})]})})}function ku(e){return(0,v.useMemo)(()=>({status:`pending`,meta:xu[e],fields:xu[e]?.fields??[],data:null}),[e])}function Au({section:e}){let{status:t,meta:n,fields:r}=ku(e);return(0,B.jsx)(bu,{no:n.no,id:e,title:n.title,en:n.en,lede:n.lede,accent:n.accent,children:t===`pending`&&(0,B.jsxs)(`div`,{className:`section-page__empty`,role:`status`,children:[(0,B.jsx)(`p`,{className:`section-page__badge`,children:`UNDER DEVELOPMENT`}),(0,B.jsx)(`h2`,{className:`section-page__title`,children:`开发中…`}),(0,B.jsx)(`p`,{className:`section-page__hint`,children:`本板块已预留独立页面与数据接口，内容尚未接入。`}),(0,B.jsx)(`dl`,{className:`section-page__fields`,children:r.map(e=>(0,B.jsxs)(`div`,{className:`section-page__field`,children:[(0,B.jsxs)(`dt`,{children:[(0,B.jsx)(`code`,{children:e.name}),(0,B.jsx)(`em`,{children:e.type})]}),(0,B.jsx)(`dd`,{children:e.note})]},e.name))})]})})}function ju(){return(0,B.jsx)(Au,{section:`studios`})}function Mu(){return(0,B.jsx)(Au,{section:`join`})}var Nu=`生物启扉协会是江西农业大学生物科学与工程学院的学生社团，主要做 AI 与科普交叉的事：办训练营、办沙龙，也把科普作品带进中小学和保育院。这一页存档我们办过的活动。`,Pu=[{when:`2026.10.24`,role:`主办`,name:`TRAE on Campus · AI Coding Meetup`,desc:`协会主办、TRAE 官方团队指导的一场线下见面会，在第二教学楼 307 室。讲的是 AI 编程工具在真实学科场景里怎么用，以及人和 AI 分工协作的实际样子。`,org:`生物启扉协会主办；TRAE 官方团队指导；校团委、校智博科普教育基地、生物科学与工程学院研究生分会支持`},{when:`2026.10.24`,role:`主办`,name:`首期「数智沙龙」`,desc:`主题是「AI + 学科融合」，300 余名学生参加。会长易家乐先讲了一轮 AI 领域的前沿动态，随后国土院方汉孙副教授讲人机协同怎么做科普，生工院丁忠涛老师讲 AI 与生物学的交叉。`,org:`生物启扉协会、生物科学与工程学院研究生分会主办；校团委、校智博科普教育基地支持`},{when:`2026.10.14—16`,role:`承办`,name:`「生生不息」AI 科普创作训练营`,desc:`主题是「以智启创，以影传学——共筑实验室安全文化」。三天里，郭应学、易家乐两位老师带着学员把选题、脚本、分镜、生成、配音、剪辑走了一遍，最后交的作业是一支实验室安全科普短片。全校 14 个学院 1100 余人入群，900 余人参训，298 人填了活动评价，满意度和组织保障均为满分。`,org:`资产与实验室管理处、共青团江西农业大学委员会主办；生物启扉协会、工学院 AI 人工智能科普学社承办`},{when:`第二届`,role:`承办`,name:`「土壤·湿地·生命」科普嘉年华`,desc:`和绿源协会、化学+科普协会一起，把第二届漫画与视频大赛的作品带进保育院。五支短片轮流放映——《一颗蓝色的“鱼卵”》讲微塑料，《泥炭地：沉睡的碳之封印》讲碳源碳汇，《蜗牛的遗产》讲水土流失，《湿地之殇与重生》讲清道夫入侵，《等一只不再到来的鸟》讲勺嘴鹬。每放完一支就提问互动，化材学院的同学还带了自制的智能姿态监测腰带，让小朋友试戴。`,org:`绿源协会、化学+科普协会、生物启扉协会承办；依托江西省科普课题项目，由学校农业面源污染控制团队、农林面源污染防控与资源化利用科研团队联合指导`}],Fu=[{label:`主办与支持`,items:[`资产与实验室管理处`,`共青团江西农业大学委员会`,`校智博科普教育基地`,`生物科学与工程学院研究生分会`]},{label:`联合承办`,items:[`工学院 AI 人工智能科普学社`,`绿源协会`,`化学+科普协会`]},{label:`指导与合作`,items:[`TRAE 官方团队`,`农业面源污染控制团队`,`农林面源污染防控与资源化利用科研团队`,`保育院`]}];function Iu({index:e,title:t,meta:n,id:r}){return(0,B.jsxs)(`header`,{className:`science__block-head`,children:[(0,B.jsx)(`span`,{className:`science__block-index`,"aria-hidden":`true`,children:e}),(0,B.jsx)(`h2`,{className:`science__block-title`,id:r,children:t}),n?(0,B.jsx)(`span`,{className:`science__block-meta`,children:n}):null]})}function Lu({event:e}){return(0,B.jsxs)(`li`,{className:`science__event`,children:[(0,B.jsxs)(`div`,{className:`science__event-head`,children:[(0,B.jsx)(`span`,{className:`science__event-when`,children:e.when}),(0,B.jsx)(`span`,{className:`science__event-role`,children:e.role})]}),(0,B.jsx)(`h3`,{className:`science__event-name`,children:e.name}),(0,B.jsx)(`p`,{className:`science__event-desc`,children:e.desc}),(0,B.jsx)(`p`,{className:`science__event-org`,children:e.org})]})}function Ru(){return(0,B.jsx)(bu,{no:`06`,id:`science`,title:`科学与工程`,en:`Science`,lede:Nu,accent:`accent`,children:(0,B.jsxs)(`div`,{className:`science`,children:[(0,B.jsxs)(`section`,{className:`science__block`,"aria-labelledby":`science-events`,children:[(0,B.jsx)(Iu,{index:`01`,title:`活动纪实`,meta:`${Pu.length} Records`,id:`science-events`}),(0,B.jsx)(`ol`,{className:`science__events`,children:Pu.map(e=>(0,B.jsx)(Lu,{event:e},`${e.when}-${e.name}`))})]}),(0,B.jsxs)(`section`,{className:`science__block`,"aria-labelledby":`science-partners`,children:[(0,B.jsx)(Iu,{index:`02`,title:`合作单位`,meta:`Partners`,id:`science-partners`}),(0,B.jsx)(`ul`,{className:`science__partners`,children:Fu.map(e=>(0,B.jsxs)(`li`,{className:`science__partner`,children:[(0,B.jsx)(`h3`,{className:`science__partner-label`,children:e.label}),(0,B.jsx)(`ul`,{className:`science__partner-list`,children:e.items.map(e=>(0,B.jsx)(`li`,{children:e},e))})]},e.label))})]})]})})}var zu=[{term:`2025 秋`,events:[{title:`第一次全体（扩大）会议`,date:`2025.09`,image:el,desc:`协会扬帆第一站：章程发布、部门亮相、新成员破冰，启扉大家庭第一次全员到齐。`},{title:`第六届科技文化节 · 第一届「黑客松」AI 创作大赛`,date:`2025.10`,image:Al,desc:`TRAE on Campus @ 江西农业大学——48 小时极限创作，用 AI 把点子做成作品。`}]},{term:`2026 春`,events:[{title:`校园自然观察日`,date:`待定`,image:null,desc:`带上放大镜和好奇心，走遍校园认植物、观飞鸟、读生态。`},{title:`科普进课堂`,date:`2026.06.16`,image:`/OLeaf/assets/science-class-DXF9QfAE.jpg`,desc:`把有趣的科学带出校园，给中小学生们上一堂不一样的自然课。`}]},{term:`2026 秋`,events:[{title:`AI 在生化环材方面的应用`,date:`2026.10.24`,image:`/OLeaf/assets/ai-chem-materials-moqW25M4.jpg`,desc:`TRAE on Campus @ 江西农业大学——聚焦 AI 在生化环材领域的应用，与同学们共探智能时代的新可能。`}]}];function Bu({event:e}){return(0,B.jsxs)(`article`,{className:`event-card${e.image?``:` event-card--empty`}`,children:[e.image?(0,B.jsx)(`img`,{className:`event-card__img`,src:e.image,alt:e.title,loading:`lazy`}):(0,B.jsx)(`div`,{className:`event-card__placeholder`,"aria-hidden":`true`,children:(0,B.jsx)(`span`,{children:`照片待补充`})}),(0,B.jsxs)(`div`,{className:`event-card__body`,children:[(0,B.jsx)(`span`,{className:`event-card__date`,children:e.date}),(0,B.jsx)(`h3`,{className:`event-card__title`,children:e.title}),(0,B.jsx)(`p`,{className:`event-card__desc`,children:e.desc})]})]})}function Vu(){return(0,B.jsx)(bu,{no:`04`,id:`events`,title:`教育活动`,en:`Events`,lede:`从黑客松到自然观察，从全员大会到科普课堂——每一场活动都是一粒落地的种子，在参与者心里继续生长。`,accent:`eco`,children:(0,B.jsx)(`div`,{className:`events`,children:zu.map(e=>(0,B.jsxs)(`section`,{className:`events__group`,"aria-label":e.term,children:[(0,B.jsx)(`h2`,{className:`events__term`,children:e.term}),(0,B.jsx)(`div`,{className:`events__grid`,children:e.events.map(e=>(0,B.jsx)(Bu,{event:e},e.title))})]},e.term))})})}var Hu=JSON.parse(`[{"title":"汇编","category":"AI","excerpt":"这是一份为你整理的 Linux x86_64 汇编代码速查笔记。在 GDB 调试中，默认使用的是 AT&T 语法（寄存器带 %，立即数带 $，目标操作数在右边）。掌握这些基础指令，…","minutes":4,"path":"AI/汇编.md","file":"AI__汇编.md"},{"title":"claude","category":"AI","excerpt":"install claude use npm install is useful input deepseek in it bash export ANTHROPIC_BASE_U…","minutes":1,"path":"AI/claude.md","file":"AI__claude.md"},{"title":"CMake-理解与实践","category":"AI","excerpt":"[x] 理解 CMake 构建系统的核心概念 [x] 掌握 CMakeLists.txt 的结构与语法 [x] 看懂 STM32 项目的 CMake 构建配置 [x] 学会工具链文…","minutes":17,"path":"AI/CMake-理解与实践.md","file":"AI__CMake-理解与实践.md"},{"title":"gcc","category":"AI","excerpt":"调试前必须加上 g 参数生成调试信息，建议加上 O0 关闭优化。","minutes":5,"path":"AI/gcc.md","file":"AI__gcc.md"},{"title":"lsinitramfs","category":"AI","excerpt":"lsinitramfs 是一个 POSIX shell 脚本，用于列出一个或多个 initramfs（初始 RAM 文件系统）文件的内容。它是 unmkinitramfs 命令的封…","minutes":7,"path":"AI/lsinitramfs-笔记.md","file":"AI__lsinitramfs.md"},{"title":"pthreads","category":"AI","excerpt":"[!abstract] 概述 POSIX.1 定义了一套线程编程接口，通称 Pthreads。一个进程可包含多个线程，它们执行同一程序，共享全局内存，但各自拥有独立的栈空间。","minutes":9,"path":"AI/pthreads-笔记.md","file":"AI__pthreads.md"},{"title":"Vim光标移动与跳转速查","category":"AI","excerpt":"除了 gd（跳转到当前文件内的定义）之外，以下操作可以让你在代码中实现 \\"手不离主键区\\"，与 VS Code 原生快捷键（F12、Alt + F12）不冲突，可混合使用。","minutes":4,"path":"AI/Vim光标移动与跳转速查.md","file":"AI__Vim光标移动与跳转速查.md"},{"title":"正则表达","category":"com","excerpt":"^ and & ^ is a start at a sentence when ^ is out of square brackets & is a end at a senten…","minutes":1,"path":"com/正则表达.md","file":"com__正则表达.md"},{"title":"Make","category":"com","excerpt":"makefile rule [!note] overview target... : prerequisites.... recipe ... ...","minutes":1,"path":"com/Make.md","file":"com__Make.md"},{"title":"make and Cmake","category":"com","excerpt":"Makefile step 1 make hello:main.cpp $(CXX) o hello main.cpp CXX 内置变量 系统变量 echo \\"ok\\" setp 2","minutes":1,"path":"com/make and Cmake.md","file":"com__make and Cmake.md"},{"title":"Note","category":"com","excerpt":"Quote you can use defferent kind of corlor to difine quit [!NOTE] like this and you can do…","minutes":1,"path":"com/Note.md","file":"com__Note.md"},{"title":"opition","category":"com","excerpt":"grep（全称 Global Regular Expression Print）是 Linux 和 Unix 系统中最核心、最常用的文本搜索工具。它的核心作用是在一个或多个文件中，…","minutes":3,"path":"com/opition.md","file":"com__opition.md"},{"title":"pipe","category":"com","excerpt":"[!note] man pipe you can get office form it","minutes":1,"path":"com/pipe.md","file":"com__pipe.md"},{"title":"RISC-V","category":"com","excerpt":"Add and Sub riscv add x1,x2,x3 x1=x2+x3","minutes":1,"path":"com/RISC-V.md","file":"com__RISC-V.md"},{"title":"jxau proj","category":"crawlerL","excerpt":"goal i need to get information from https://www.jxau.edu.cn/jsfc.htm all pages teacher inf…","minutes":1,"path":"crawlerL/jxau proj.md","file":"crawlerL__jxau proj.md"},{"title":"scrapy","category":"crawlerL","excerpt":"","minutes":1,"path":"crawlerL/scrapy.md","file":"crawlerL__scrapy.md"},{"title":"Pi","category":"Harness","excerpt":"","minutes":1,"path":"Harness/Pi.md","file":"Harness__Pi.md"},{"title":"并发","category":"linuxP","excerpt":"info threads sreach current thread set schedulerlocking on lock threads on only one","minutes":1,"path":"linuxP/并发.md","file":"linuxP__并发.md"},{"title":"同步","category":"linuxP","excerpt":"","minutes":1,"path":"linuxP/同步.md","file":"linuxP__同步.md"},{"title":"一段 C 代码是怎么跑起来的？拆解 GCC 编译流程","category":"linuxP","excerpt":"从 gcc main.c -o main 出发，拆解预处理 → 编译 → 汇编 → 链接四道工序，并说明调试时为什么需要 -g 与 -O0。","minutes":4,"path":"linuxP/一段 C 代码是怎么跑起来的？拆解 GCC 编译流程.md","file":"linuxP__一段 C 代码是怎么跑起来的？拆解 GCC 编译流程.md"},{"title":"data","category":"myproj","excerpt":"Part1: crawl news_name title news_url url news_flow flow","minutes":1,"path":"myproj/data.md","file":"myproj__data.md"},{"title":"full stack","category":"myproj","excerpt":"create a server by npx zsh npx jsonserver port 3001 data.json","minutes":1,"path":"myproj/full stack.md","file":"myproj__full stack.md"},{"title":"Algorithm","category":"tool","excerpt":"LL fast_pow(LL base, LL exp, int mod) {","minutes":1,"path":"tool/Algorithm.md","file":"tool__Algorithm.md"},{"title":"git","category":"tool","excerpt":"clone git clone https:://github.com/birdz/... git status current status","minutes":1,"path":"tool/git.md","file":"tool__git.md"},{"title":"temp","category":"tool","excerpt":"为什么有流量部 流量部就是线上市场的最前端，线上市场的学生从何处而来 ， 就是我们流量部 ，校区的结果从何而来，就是我们流量部， 流量部决定团队伙伴的结果，流量部决定校区的结果，帮…","minutes":2,"path":"tool/temp.md","file":"tool__temp.md"},{"title":"yolov10","category":"tool","excerpt":"Conda 是一个开源的包管理系统和环境管理系统，用于安装多个版本的软件包及其依赖关系，并在它们之间轻松切换。它是数据科学和机器学习领域的标准工具之一。","minutes":7,"path":"tool/yolov10.md","file":"tool__yolov10.md"},{"title":"API","category":"web","excerpt":"Https some kind of error 404 Not Found 400 Bad Request 500 Internal Server Error 200 secce…","minutes":1,"path":"web/API.md","file":"web__API.md"},{"title":"Backend","category":"web","excerpt":"Example get() and post()","minutes":1,"path":"web/Backend.md","file":"web__Backend.md"},{"title":"class1","category":"web","excerpt":"tag about HTML \\\\<tagname abc=\\"\\"\\\\ content goes here \\\\<tagname\\\\ Inserting links \\\\<a href=\\"\\"\\\\…","minutes":1,"path":"web/class1.md","file":"web__class1.md"},{"title":"Curl","category":"web","excerpt":"好的！以下是一份结构清晰、实用性强的 curl 使用笔记，涵盖了从基础到进阶的核心用法，并附有真实场景示例，方便你快速查阅和使用。","minutes":7,"path":"web/Curl.md","file":"web__Curl.md"},{"title":"html","category":"web","excerpt":"超链接 \\\\<a href=\\" \\" </a link 未使用 visited 已使用 hover 悬浮时 adtive 使用时","minutes":53,"path":"web/html.md","file":"web__html.md"},{"title":"ReactStart","category":"web","excerpt":"File board jsx import { createRoot } from 'reactdom/client';","minutes":3,"path":"web/ReactStart.md","file":"web__ReactStart.md"},{"title":"Shell 与环境变量：PATH、export 与持久化","category":"roadmap","excerpt":"补 PATH 查找、export 的子进程继承与配置文件持久化；不重复命令行 AI 工具的环境变量用法。","minutes":8,"path":"roadmap/Shell 与环境变量：PATH、export 与持久化.md","file":"roadmap__Shell 与环境变量：PATH、export 与持久化.md"},{"title":"包管理器：依赖树、版本约束与锁文件","category":"roadmap","excerpt":"补依赖树、语义化版本范围、冲突成因与锁文件作用；不重复 Conda 与 npm 的安装操作。","minutes":8,"path":"roadmap/包管理器：依赖树、版本约束与锁文件.md","file":"roadmap__包管理器：依赖树、版本约束与锁文件.md"},{"title":"sed 与 awk：按行替换和按列统计","category":"roadmap","excerpt":"补 sed 替换与 awk 按列统计，配合 grep 与管道组成日志流水线；正则语法见原笔记。","minutes":7,"path":"roadmap/sed 与 awk：按行替换和按列统计.md","file":"roadmap__sed 与 awk：按行替换和按列统计.md"},{"title":"GDB 实操：断点、观察点与 core dump","category":"roadmap","excerpt":"补断点单步完整流程、watch 观察点与 core dump 事后调试；调试编译参数见站内 gcc 笔记。","minutes":10,"path":"roadmap/GDB 实操：断点、观察点与 core dump.md","file":"roadmap__GDB 实操：断点、观察点与 core dump.md"},{"title":"进程地址空间四段式：代码段、数据段、堆与栈","category":"roadmap","excerpt":"补代码段、数据段、堆与栈的整体布局，解释为何不能返回局部指针以及全局变量的生命周期。","minutes":8,"path":"roadmap/进程地址空间四段式：代码段、数据段、堆与栈.md","file":"roadmap__进程地址空间四段式：代码段、数据段、堆与栈.md"},{"title":"交叉编译：目标三元组与 sysroot","category":"roadmap","excerpt":"补 arch-vendor-os 三元组、sysroot 头文件库镜像与产物校验；CMake toolchain 写法见原笔记。","minutes":8,"path":"roadmap/交叉编译：目标三元组与 sysroot.md","file":"roadmap__交叉编译：目标三元组与 sysroot.md"},{"title":"归档与压缩：tar、cpio 与 gzip 的分工","category":"roadmap","excerpt":"补打包与压缩的区别、tar 与 cpio 的流式差异，解释 initramfs 为何选用 cpio。","minutes":7,"path":"roadmap/归档与压缩：tar、cpio 与 gzip 的分工.md","file":"roadmap__归档与压缩：tar、cpio 与 gzip 的分工.md"},{"title":"从加电到 systemd：initramfs 为什么存在","category":"roadmap","excerpt":"补 UEFI 到 GRUB、内核、initramfs、switch_root 与 systemd 全链，解释驱动模块的先后难题。","minutes":9,"path":"roadmap/从加电到 systemd：initramfs 为什么存在.md","file":"roadmap__从加电到 systemd：initramfs 为什么存在.md"},{"title":"读反汇编：从函数序言定位参数与返回值","category":"roadmap","excerpt":"补先认序言尾声、再看参数与返回值的阅读方法；指令表见站内汇编速查。","minutes":8,"path":"roadmap/读反汇编：从函数序言定位参数与返回值.md","file":"roadmap__读反汇编：从函数序言定位参数与返回值.md"},{"title":"LSP 是怎么让编辑器懂代码的","category":"roadmap","excerpt":"补 client 与 server 分工、JSON-RPC 报文与符号索引，解释补全为何要等、为何不准。","minutes":8,"path":"roadmap/LSP 是怎么让编辑器懂代码的.md","file":"roadmap__LSP 是怎么让编辑器懂代码的.md"},{"title":"函数调用与栈帧：参数、返回地址与 System V AMD64","category":"roadmap","excerpt":"新建：栈帧结构、前六个参数寄存器、返回地址与递归栈溢出，附 GDB 现场查看方法。","minutes":10,"path":"roadmap/函数调用与栈帧：参数、返回地址与 System V AMD64.md","file":"roadmap__函数调用与栈帧：参数、返回地址与 System V AMD64.md"},{"title":"静态库与动态库：.a、.so 与三个路径参数","category":"roadmap","excerpt":"新建：ar 打包、fPIC 共享库、ldd 与运行期找库，一次讲清三个路径参数分别管哪一步。","minutes":9,"path":"roadmap/静态库与动态库：.a、.so 与三个路径参数.md","file":"roadmap__静态库与动态库：.a、.so 与三个路径参数.md"},{"title":"目标文件与 ELF：section、segment 与符号表","category":"roadmap","excerpt":"新建：目标文件内部结构、section 与 segment 的分工、符号含义与 readelf 速查。","minutes":9,"path":"roadmap/目标文件与 ELF：section、segment 与符号表.md","file":"roadmap__目标文件与 ELF：section、segment 与符号表.md"},{"title":"STM32 外设入门：时钟、GPIO 与三种开发方式","category":"roadmap","excerpt":"新建：开时钟、配 GPIO、点灯三步，中断定时器与通信概览，对比寄存器、标准库与 HAL。","minutes":11,"path":"roadmap/STM32 外设入门：时钟、GPIO 与三种开发方式.md","file":"roadmap__STM32 外设入门：时钟、GPIO 与三种开发方式.md"},{"title":"系统调用：用户态如何请内核代劳","category":"roadmap","excerpt":"新建：用户态与内核态边界、C 库与系统调用的对应、陷入过程与 strace 实战。","minutes":9,"path":"roadmap/系统调用：用户态如何请内核代劳.md","file":"roadmap__系统调用：用户态如何请内核代劳.md"},{"title":"虚拟内存与分页：MMU、页表与写时复制","category":"roadmap","excerpt":"新建：MMU 地址翻译、页与缺页中断、fork 写时复制，用进程映射文件现场观察。","minutes":10,"path":"roadmap/虚拟内存与分页：MMU、页表与写时复制.md","file":"roadmap__虚拟内存与分页：MMU、页表与写时复制.md"},{"title":"栈溢出与三种防护：canary、NX、ASLR","category":"roadmap","excerpt":"新建：返回地址被覆盖的原理、三种防护各挡什么，以及边界检查才是根治。","minutes":9,"path":"roadmap/栈溢出与三种防护：canary、NX、ASLR.md","file":"roadmap__栈溢出与三种防护：canary、NX、ASLR.md"},{"title":"链接器与重定位：符号解析和链接脚本","category":"roadmap","excerpt":"新建：未定义符号如何被解析、重定位表怎么填地址、强弱符号规则与嵌入式链接脚本。","minutes":10,"path":"roadmap/链接器与重定位：符号解析和链接脚本.md","file":"roadmap__链接器与重定位：符号解析和链接脚本.md"},{"title":"设备节点：字符设备、块设备与主次设备号","category":"roadmap","excerpt":"新建：dev 目录下的门牌号、主次设备号、字符与块设备差异，以及到驱动的通路。","minutes":8,"path":"roadmap/设备节点：字符设备、块设备与主次设备号.md","file":"roadmap__设备节点：字符设备、块设备与主次设备号.md"},{"title":"中断与实时性：ISR 为什么要短","category":"roadmap","excerpt":"新建：中断向量表、优先级与嵌套、清标志、volatile 与临界区，给出上下半部代码范式。","minutes":9,"path":"roadmap/中断与实时性：ISR 为什么要短.md","file":"roadmap__中断与实时性：ISR 为什么要短.md"}]`),Uu=`知识普及｜面向大众的生物、交叉科创科普`,Wu=[{title:`html`,category:`web`,views:null},{title:`Curl`,category:`web`,views:null},{title:`gcc`,category:`AI`,views:null},{title:`汇编`,category:`AI`,views:null},{title:`yolov10`,category:`tool`,views:null},{title:`CMake-理解与实践`,category:`AI`,views:null},{title:`pthreads`,category:`AI`,views:null},{title:`Vim光标移动与跳转速查`,category:`AI`,views:null},{title:`一段 C 代码是怎么跑起来的？拆解 GCC 编译流程`,category:`linuxP`,views:null},{title:`git`,category:`tool`,views:null}],Gu=[{id:`ai`,slug:`ai`,ordinal:`一`,name:`AI 前沿`,intro:`AI 是这两年变化最快、也最容易被各种名词包裹的领域。对大学生来说，关注 AI 前沿不是要去训大模型，而是搞懂三件事：**模型大致怎么工作、本地和云端怎么选、工具能帮到什么程度又有哪些边界**。这一方向的科普重点是拆开热词、建立判断力，而不是追每一条发布会新闻。`,topics:[{id:`ai-local`,title:`大模型本地部署是怎么回事`,what:`把一个模型文件下载到自己的电脑或服务器上，用推理框架直接运行，不请求外部在线服务。`,concepts:[{desc:`模型以权重文件形式存在；运行时需要把权重加载进内存/显存，再由推理框架完成计算；能力越强的模型，参数越多、占用资源越大。`}],why:`本地部署意味着数据不离开自己的机器，也不依赖网络和按量付费，但受限于设备算力。理解这一点，就能判断「别人说的本地跑模型」到底靠不靠谱。`,start:`先建立「模型大小 ≈ 资源占用」「推理不等于训练」两个直觉；训练需要海量数据和算力，个人做推理演示通常门槛低很多。`,notes:[`claude`]},{id:`ai-edge`,title:`端侧小模型：把 AI 放进手机和设备`,what:`在手机、单片机、传感器这类资源有限的设备上直接跑轻量模型，而不是把数据传到云端计算。`,concepts:[{term:`蒸馏`,desc:`用一个大模型教出一个小模型，保留大部分能力；`},{term:`量化`,desc:`降低参数精度（如用更少的位表示一个数），换取体积和速度；`},{term:`端侧推理`,desc:`计算发生在设备本地。`}],why:`端侧响应快、省流量、隐私更好，适合语音唤醒、图像识别、简单预测这类任务；它是「边缘 AI」的基础。`,start:`端侧不是缩小版云端，而是在功耗、内存、精度之间做妥协。`,notes:[`yolov10`]},{id:`ai-cli`,title:`AI 编程助手（Claude / Copilot 类）怎么接进终端`,what:`在命令行里运行的 AI 工具，能读取项目文件、解释代码、建议修改，甚至执行命令。`,concepts:[{term:`API Key`,desc:`身份凭证，证明「你是谁、用了多少额度」；`},{term:`Base URL`,desc:`服务端地址，决定请求发到哪里；`},{term:`上下文窗口`,desc:`一次对话模型能看到的内容长度，超出部分会被截断。`}],why:`终端助手能直接接触真实代码库，比网页聊天更贴近开发流程；但也因为能读写文件，需要理解权限和风险。`,start:`这类工具本质是「通过接口调用远程模型」，本地只负责组织输入和展示输出；接入配置主要就是地址、密钥和模型选择。`,notes:[`claude`,`Shell 与环境变量：PATH、export 与持久化`]},{id:`ai-open-vs-closed`,title:`开源模型与闭源 API 的趋势之争`,what:`一类是公开模型权重、可自行下载部署（开源路线）；一类是只提供在线接口、按调用计费（闭源路线）。`,concepts:[{desc:`开源权重不等于完全无限制，要注意**商用许可**；闭源 API 省去运维，但数据要经过对方服务器、成本随用量增长。`}],why:`选型不是「开源一定好」，而是看隐私要求、设备条件、预算和维护能力。行业趋势是两条路线并行：强能力闭源服务 + 可本地部署的开源模型。`,start:`判断一个方案时先问：数据能否出门？有没有设备跑得起？长期成本怎么算？`,notes:[`API`,`Curl`,`claude`]},{id:`ai-prompt`,title:`提示词工程：一套可复用的表达方法`,what:`通过结构化地描述任务、背景、约束和示例，让模型输出更稳定、更符合预期。`,concepts:[{desc:`角色设定（你是谁）、任务目标（做什么）、上下文（已知条件）、输出格式（写成什么样）、示例（给几个参照）。`}],why:`同样的模型，表达是否清晰，结果差别很大；提示词本质是「把需求说清楚」的能力，和写清楚一份需求文档是相通的。`,start:`不要迷信固定咒语，重点是让模型明确目标、边界和验收标准；多轮迭代通常比一次写长文更有效。`,notes:[]},{id:`ai-hallucination`,title:`大模型「幻觉」与缓解手段`,what:`模型会生成看起来通顺、实则编造的事实（人名、数据、链接、API 名），这就是幻觉。`,concepts:[{desc:`模型预测的是「合理的下一个词」，并不天然知道事实真假；缓解手段包括检索增强（RAG，先查资料再回答）、要求引用来源、人工核对关键结论。`}],why:`把 AI 输出当事实前必须验证，尤其写报告、查资料时；理解幻觉来源，才不会盲目信任。`,start:`涉及数字、出处、专业结论时，一定要回到原始来源核对。`,notes:[]}]},{id:`system`,slug:`system`,ordinal:`二`,name:`系统与底层`,intro:`这一方向回答「程序和操作系统到底怎么协作」。学编程时习惯把语言本身当全部，但报错、性能、崩溃、安全这些问题，往往要回到进程、内存、内核层面才能看懂。科普目标是建立一张底层心智图，不要求自己写内核。`,topics:[{id:`sys-kernel`,title:`Linux 内核近期在做什么：新特性怎么看`,what:`内核是操作系统的核心，负责管理 CPU、内存、磁盘、设备和进程；每个版本会合并一批改进。`,concepts:[{desc:`子系统（调度、内存、文件系统、网络、驱动等）；一个新特性可能改善性能、支持新硬件或修复安全问题。`}],why:`看懂「一个新版本在改什么」，能从追新闻变成判断影响：和我用的场景有关吗？是性能优化还是安全修复？`,start:`不必通读补丁，先学会按子系统归类一条更新；大部分特性对普通使用者是无感的。`,notes:[`系统调用：用户态如何请内核代劳`,`从加电到 systemd：initramfs 为什么存在`,`设备节点：字符设备、块设备与主次设备号`]},{id:`sys-memory`,title:`内存与进程调度入门`,what:`程序运行时变成进程，内核给它分配内存并在多个进程间轮流使用 CPU。`,concepts:[{term:`地址空间`,desc:`每个进程以为自己独占内存；`},{term:`堆与栈`,desc:`堆由手动申请释放，栈存局部变量和调用帧；`},{term:`调度`,desc:`内核决定哪个进程此刻运行，兼顾公平和响应。`}],why:`理解内存布局，能解释很多现象：局部变量为什么不能返回它的地址、递归为什么会栈溢出、内存泄漏发生在哪。`,start:`先分清「程序（磁盘文件）」和「进程（运行实例）」，再看内存分区和调度。`,notes:[`进程地址空间四段式：代码段、数据段、堆与栈`,`虚拟内存与分页：MMU、页表与写时复制`,`并发`,`同步`]},{id:`sys-container`,title:`容器与轻量级虚拟化`,what:`容器把应用和它的依赖打包在一起，用共享内核的方式实现隔离；虚拟机则是模拟出一整套硬件、跑独立操作系统。`,concepts:[{desc:`镜像（打包好的模板）、分层（镜像一层层叠加复用）、容器（镜像运行后的实例）；隔离靠内核机制，而非完整硬件模拟。`}],why:`容器启动快、体积小，是现代部署的主流方式；理解它就能明白「环境不一致」为什么能用打包解决，也知道隔离比虚拟机弱这一事实。`,start:`容器不是虚拟机；它轻量的代价是共享内核，安全隔离强度不同。`,notes:[`系统调用：用户态如何请内核代劳`]},{id:`sys-defense`,title:`安全防护原理：栈保护、ASLR、NX/DEP`,what:`针对内存破坏类漏洞，现代操作系统和编译器加了多层保护。`,concepts:[{term:`栈保护（canary）`,desc:`在栈上放一个哨兵值，函数返回前检查是否被踩坏；`},{term:`ASLR`,desc:`让程序、库、栈的内存地址随机化，增加猜中目标的难度；`},{term:`NX/DEP`,desc:`标记栈等区域不可执行，避免注入的代码直接运行。`}],why:`看到「stack smashing detected」「段错误」这类报错，能知道是防护在拦截，而不是单纯程序崩溃；也能初步理解漏洞利用为什么越来越难。`,start:`这些机制是抬高门槛，不是绝对免疫；安全是多层防御的叠加。`,notes:[`栈溢出与三种防护：canary、NX、ASLR`]}]},{id:`embedded`,slug:`embedded`,ordinal:`三`,name:`嵌入式与硬件`,intro:`嵌入式面向单片机等资源受限的设备，和跑 Linux 的电脑是两种世界：算力、内存、功耗都紧巴巴，程序要直接贴近硬件。对电子、自动化、计算机专业的学生，这一方向能补上「软件如何控制真实世界」这一环。`,topics:[{id:`emb-mcu`,title:`单片机开发生态新动态`,what:`单片机（MCU）是把内核、内存、外设集成在一颗芯片里的微型计算机；开发生态包括芯片厂商、库、调试器和框架。`,concepts:[{desc:`开发方式从直接读写寄存器，到标准外设库，再到 HAL 抽象层；越往上越易移植，越往下越可控。`}],why:`生态变化决定了入门曲线和选型；理解抽象层次，才能在效率和底层控制之间取舍。`,start:`先把一颗芯片的最小系统（电源、时钟、复位、下载接口）认识清楚。`,notes:[`STM32 外设入门：时钟、GPIO 与三种开发方式`,`交叉编译：目标三元组与 sysroot`]},{id:`emb-riscv`,title:`RISC-V 进展：一种开源指令集`,what:`指令集架构（ISA）规定 CPU 能识别哪些指令；x86、ARM、RISC-V 是不同路线，RISC-V 的核心特征是开放、可定制。`,concepts:[{desc:`指令集是软硬件之间的约定；开源意味着可自由设计实现，降低授权成本，也吸引了大量周边芯片和工具。`}],why:`它在单片机、嵌入式到服务器都有应用，是观察芯片格局变化的一条主线。`,start:`先分清「指令集」和「具体芯片」——同一指令集可以有很多家实现。`,notes:[`RISC-V`]},{id:`emb-iot`,title:`物联网与边缘计算`,what:`物联网把大量设备连上网；边缘计算是在靠近设备的地方先处理数据，再把结果传回云端。`,concepts:[{desc:`设备端采集、网关汇聚、云端分析的分工；边缘处理降低延迟、减少上传流量、保护隐私。`}],why:`不是所有数据都该上云；理解分工，才能设计出合理的传感器—网关—云平台结构。`,start:`关注场景约束：要实时吗？数据量大吗？能不能本地先过滤一遍？`,notes:[]},{id:`emb-tinyml`,title:`MCU 上跑 AI：TinyML 趋势`,what:`在极小算力的单片机上运行经过裁剪的机器学习模型，做简单分类或检测。`,concepts:[{desc:`模型要压到几 KB 到几百 KB；常见任务是声音、加速度、图像的简单识别；精度、功耗、体积三者必须妥协。`}],why:`让设备在离线情况下具备初步判断能力，是嵌入式智能化的方向之一。`,start:`端侧 MCU 能做的是「小任务」，不要拿手机大模型的能力去类比。`,notes:[`yolov10`,`STM32 外设入门：时钟、GPIO 与三种开发方式`]}]},{id:`toolchain`,slug:`toolchain`,ordinal:`四`,name:`开发工具链`,intro:`工具链是从源码到可运行程序之间的一整套工具：编译器、汇编器、链接器、构建工具、包管理器。写代码时它们隐身出问题时全靠它们。理解工具链，能把「编译不过」「链接报错」「找不到库」这类问题从玄学变成可定位的现象。`,topics:[{id:`tool-new-compilers`,title:`新编译器与构建工具观察`,what:`编译器把源码翻译成机器码；构建工具负责决定哪些文件要重编、按什么顺序调用工具。`,concepts:[{desc:`不同工具在编译速度、跨平台能力、依赖表达上各有侧重；构建系统不断换代，是为了应对项目变大、平台变多。`}],why:`选工具不是追新，而是看团队规模、平台数量和维护成本；理解旧工具的痛点，才看得懂新工具解决了什么。`,start:`先吃透一条「源码→目标文件→可执行文件」的链路，再看上层工具怎么自动化它。`,notes:[`一段 C 代码是怎么跑起来的？拆解 GCC 编译流程`,`make and Cmake`,`Make`,`CMake-理解与实践`]},{id:`tool-package-manager`,title:`包管理器之争`,what:`包管理器负责下载、安装、升级和卸载依赖，并维护版本关系。`,concepts:[{desc:`仓库（包从哪来）、依赖树（一个包又依赖哪些包）、版本约束、锁文件（锁定确切版本保证可复现）。`}],why:`依赖冲突、装不上、换台电脑跑不起来，多半和版本与解析有关；理解机制能减少「玄学装环境」。`,start:`不同语言有各自的包管理器（apt 管系统软件，npm/pip 管语言生态），思路相通。`,notes:[`包管理器：依赖树、版本约束与锁文件`,`yolov10`]},{id:`tool-linking`,title:`静态库与动态链接趋势`,what:`静态库在链接时把代码复制进可执行文件；动态库在运行时才加载，多个程序共享同一份库。`,concepts:[{desc:`静态库体积大但独立、部署简单；动态库体积小、便于升级，但要处理「库在哪、版本对不对」。`}],why:`报错「找不到 .so / .dll」本质是动态链接没找到库；理解两种方式的取舍，能解释程序分发的各种麻烦。`,start:`先分清链接阶段（静态）和运行阶段（动态）这两个时间点。`,notes:[`静态库与动态库：.a、.so 与三个路径参数`,`链接器与重定位：符号解析和链接脚本`]},{id:`tool-debugging`,title:`调试技术的演进`,what:`调试从早期单步跟踪，发展到 core dump 事后分析、日志与观测工具等多种手段。`,concepts:[{desc:`调试信息（-g）让工具能对应回源码；关闭优化（-O0）避免变量被优化掉；core dump 把崩溃时的内存状态保存下来供复盘。`}],why:`不同问题适合不同手段：能稳定复现用单步，偶发崩溃靠 dump 和日志，性能问题靠观测工具。`,start:`调试能力的核心是「让程序状态可见」，工具只是把这个状态暴露出来。`,notes:[`GDB 实操：断点、观察点与 core dump`,`gcc`,`汇编`]}]},{id:`web`,slug:`web`,ordinal:`五`,name:`Web 与前端`,intro:`前端是离普通用户最近的技术：浏览器里看到的一切都属于这一层。科普重点是理解网页从请求到呈现的大致过程，以及浏览器、框架、安全背后的基本原理，而不是记住某个框架的 API。`,topics:[{id:`web-framework`,title:`前端框架动态怎么看`,what:`框架是对浏览器原生能力的一层封装，提供组件化、状态管理等结构，降低复杂界面的维护成本。`,concepts:[{desc:`组件（可复用的界面单元）、状态（界面依赖的数据）、渲染（数据变化时如何更新页面）。`}],why:`框架迭代很快，但解决的问题相对稳定；追新闻时抓住不变的基础，就不会被版本号牵着走。`,start:`先理解原生 HTML/CSS/JS 能做什么，再看框架替你省了哪些重复劳动。`,notes:[`ReactStart`]},{id:`web-browser`,title:`浏览器底层常识`,what:`浏览器要完成网址解析、请求资源、解析代码、排版布局、绘制上屏一整套流程。`,concepts:[{desc:`请求与响应、HTML 解析成 DOM、CSS 计算样式、布局确定位置、绘制显示；JavaScript 与渲染主线程的相互影响。`}],why:`理解这条链路，能解释「为什么图片卡住页面」「脚本为什么会阻塞渲染」，也是性能优化的基础。`,start:`把网页看成「先拿到内容，再算样式，再排位置，最后画出来」的流水线。`,notes:[`html`,`class1`,`Curl`]},{id:`web-wasm`,title:`WebAssembly 入门`,what:`WASM 是一种可以在浏览器里运行的二进制格式，让 C/C++、Rust 等语言编译后在网页内执行。`,concepts:[{desc:`它主要解决 JavaScript 在计算密集场景下的性能不足；和 JS 配合分工——界面逻辑用 JS，重计算交给 WASM。`}],why:`网页里能跑图像处理、游戏引擎、仿真计算等较重任务，是浏览器能力扩展的重要方向。`,start:`WASM 不是取代 JS，而是补位高性能计算模块。`,notes:[]},{id:`web-perf-security`,title:`前端性能与安全基础`,what:`性能关注页面多快能用；安全关注页面不被注入脚本、不被伪造请求利用。`,concepts:[{term:`性能`,desc:`资源大小、加载顺序、渲染阻塞、缓存；`},{term:`安全`,desc:`XSS（往页面注入恶意脚本）、CSRF（伪造用户已登录的请求）及对应防护。`}],why:`前端直接面对海量用户，性能差和安全漏洞都影响实际体验与可信性。`,start:`性能先抓资源和阻塞；安全先分清「脚本注入」和「伪造请求」两类问题。`,notes:[`API`,`Backend`]}]},{id:`data`,slug:`data`,ordinal:`六`,name:`爬虫与数据`,intro:`这一方向围绕「怎么从网页和数据里获取、整理信息」。核心不只是写抓取脚本，而是建立合规意识、理解网站为什么反爬、以及拿到数据后如何清晰表达。对做内容采集、数据作业的学生尤其实用。`,topics:[{id:`data-compliance`,title:`合规采集的边界在哪`,what:`通过程序自动访问网页、提取公开信息。边界由协议、法律、网站规则和服务器负担共同决定。`,concepts:[{desc:`robots 协议（网站声明希望程序访问哪些路径）、版权（内容能否转载使用）、访问频率（不能压垮对方服务器）、登录后数据的权限问题。`}],why:`采集不是「能抓到就能用」；越界可能涉及侵权、违反服务条款甚至法律责任。`,start:`动手前先看网站条款和 robots，控制频率，仅用于学习和合理用途。`,notes:[`jxau proj`,`scrapy`]},{id:`data-anti-bot`,title:`反爬与反反爬原理`,what:`网站通过识别「是不是程序在访问」来限制自动抓取；反反爬则是让程序行为更接近正常用户。`,concepts:[{desc:`常见识别手段包括请求频率、浏览器特征、验证码、登录态、行为轨迹；对应思路有模拟浏览器环境、控制节奏、遵守规则。`}],why:`理解反爬能看清双方在攻防什么；同时要明确：绕过防护获取受限数据有合规风险，科普重点放在原理而非入侵手段。`,start:`优先选择开放数据、公开 API 或允许采集的站点，把技术用在合规范围内。`,notes:[`scrapy`,`Curl`]},{id:`data-viz`,title:`数据可视化趋势`,what:`把整理后的数据用图表、交互方式表达出来，让人快速读懂规律。`,concepts:[{desc:`图表选型（比较用柱状、趋势用折线、占比用饼图等）、可读性（坐标、标注、配色）、交互（下钻、筛选）。`}],why:`数据本身不产生说服力，表达才决定结论能否被看懂；可视化能力在报告、竞赛、展示中都常用。`,start:`先想清楚要表达什么结论，再选图表，而不是先找花哨模板。`,notes:[`data`]}]}],Ku=Gu.flatMap(e=>e.topics),qu=[{term:`写稿时`,text:`每篇科普沿用「是什么 → 核心概念 → 为什么重要 → 入门要点」四段，和上面的结构对应。`},{term:`难度分层`,text:`标「入门」的条目面向大多数同学，可作为首发；标「进阶」的适合有基础后写综述。`},{term:`与实操笔记打通`,text:`科普文只讲概念和趋势，真正要动手的部分链回你自己的 How-to 笔记标签。`}],Ju=new Set(Ku.flatMap(e=>e.notes)),Yu={directions:Gu.length,topics:Ku.length,withNotes:Ku.filter(e=>e.notes.length>0).length,linkedNotes:Ju.size},Xu=`oleaf:popular-clicks:v1`,Zu=null;function Qu(){if(Zu)return Zu;try{let e=window.localStorage.getItem(Xu),t=e?JSON.parse(e):{};Zu=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{Zu={}}return Zu}function $u(e){Zu=e;try{window.localStorage.setItem(Xu,JSON.stringify(e))}catch{}}function ed(e){if(!e)return 0;let t=Qu()[e];return!Number.isFinite(t)||t<=0?0:Math.min(Math.floor(t),999)}function td(e){let t=Number.isFinite(e)&&e>0?Math.floor(e):0;return t>99?`99+`:String(t)}function nd(e){if(!e)return 0;let t=ed(e);if(t>=999)return t;let n=Math.min(t+1,999);return $u({...Qu(),[e]:n}),n}var rd=[{name:`汇编`,titles:[`汇编`,`RISC-V`,`读反汇编：从函数序言定位参数与返回值`,`函数调用与栈帧：参数、返回地址与 System V AMD64`]},{name:`C语言`,titles:[`gcc`,`pthreads`,`并发`,`同步`,`一段 C 代码是怎么跑起来的？拆解 GCC 编译流程`,`GDB 实操：断点、观察点与 core dump`,`进程地址空间四段式：代码段、数据段、堆与栈`,`静态库与动态库：.a、.so 与三个路径参数`,`目标文件与 ELF：section、segment 与符号表`,`栈溢出与三种防护：canary、NX、ASLR`,`链接器与重定位：符号解析和链接脚本`]},{name:`CMake`,titles:[`CMake-理解与实践`,`Make`,`make and Cmake`,`交叉编译：目标三元组与 sysroot`]},{name:`开发工具`,titles:[`Vim光标移动与跳转速查`,`正则表达`,`Note`,`git`,`Curl`,`scrapy`,`包管理器：依赖树、版本约束与锁文件`,`LSP 是怎么让编辑器懂代码的`]},{name:`Linux`,titles:[`claude`,`lsinitramfs`,`opition`,`pipe`,`Shell 与环境变量：PATH、export 与持久化`,`sed 与 awk：按行替换和按列统计`,`归档与压缩：tar、cpio 与 gzip 的分工`,`从加电到 systemd：initramfs 为什么存在`,`系统调用：用户态如何请内核代劳`,`虚拟内存与分页：MMU、页表与写时复制`,`设备节点：字符设备、块设备与主次设备号`]},{name:`科普栏目`,titles:[`jxau proj`,`Pi`,`data`,`full stack`,`Algorithm`,`temp`,`yolov10`,`API`,`Backend`,`class1`,`html`,`ReactStart`,`STM32 外设入门：时钟、GPIO 与三种开发方式`,`中断与实时性：ISR 为什么要短`]}],id={汇编:[`gdb`,`调试`,`编译链`],claude:[`AI`,`shell`],"CMake-理解与实践":[`构建`,`编译链`,`工程实践`],gcc:[`gcc`,`gdb`,`调试`],lsinitramfs:[`shell`,`调试`],pthreads:[`线程`,`工程实践`],Vim光标移动与跳转速查:[`vim`,`工程实践`],正则表达:[`正则`,`shell`],Make:[`构建`,`编译链`],"make and Cmake":[`构建`,`编译链`,`工程实践`],Note:[`笔记`,`工程实践`],opition:[`grep`,`正则`,`shell`],pipe:[`shell`,`线程`],"RISC-V":[`编译链`,`调试`],"jxau proj":[`爬虫`,`python`],scrapy:[`爬虫`,`python`],Pi:[`嵌入式`,`工程实践`],并发:[`线程`,`gdb`,`调试`],同步:[`线程`,`锁`],"一段 C 代码是怎么跑起来的？拆解 GCC 编译流程":[`gcc`,`编译链`,`调试`],data:[`爬虫`,`工程实践`],"full stack":[`http`,`工程实践`],Algorithm:[`笔记`,`工程实践`],git:[`git`,`工程实践`],temp:[`笔记`],yolov10:[`AI`,`python`],API:[`http`,`前端`],Backend:[`http`,`工程实践`],class1:[`html`,`前端`],Curl:[`curl`,`http`],html:[`html`,`前端`],ReactStart:[`react`,`前端`],"Shell 与环境变量：PATH、export 与持久化":[`shell`,`工程实践`],"包管理器：依赖树、版本约束与锁文件":[`工程实践`,`构建`],"sed 与 awk：按行替换和按列统计":[`shell`,`正则`],"GDB 实操：断点、观察点与 core dump":[`gdb`,`调试`],"进程地址空间四段式：代码段、数据段、堆与栈":[`内存`,`工程实践`],"交叉编译：目标三元组与 sysroot":[`交叉编译`,`构建`],"归档与压缩：tar、cpio 与 gzip 的分工":[`shell`,`工程实践`],"从加电到 systemd：initramfs 为什么存在":[`内核`,`shell`],"读反汇编：从函数序言定位参数与返回值":[`编译链`,`调试`],"LSP 是怎么让编辑器懂代码的":[`工程实践`,`LSP`],"函数调用与栈帧：参数、返回地址与 System V AMD64":[`内存`,`编译链`],"静态库与动态库：.a、.so 与三个路径参数":[`编译链`,`构建`],"目标文件与 ELF：section、segment 与符号表":[`编译链`,`调试`],"STM32 外设入门：时钟、GPIO 与三种开发方式":[`嵌入式`,`工程实践`],"系统调用：用户态如何请内核代劳":[`内核`,`调试`],"虚拟内存与分页：MMU、页表与写时复制":[`内存`,`内核`],"栈溢出与三种防护：canary、NX、ASLR":[`内存`,`调试`],"链接器与重定位：符号解析和链接脚本":[`编译链`,`嵌入式`],"设备节点：字符设备、块设备与主次设备号":[`内核`,`工程实践`],"中断与实时性：ISR 为什么要短":[`嵌入式`,`工程实践`]};function ad(e){return id[e]??[]}var od=(()=>{let e=new Map;for(let t of Object.values(id))for(let n of t)e.set(n,(e.get(n)||0)+1);return[...e.entries()].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0],`zh-Hans-CN`)).map(([e])=>e)})(),sd=`oleaf:popular-comments:v1`,cd=`oleaf:popular-submissions:v1`,ld=999,ud=200,dd=2e3,fd=4e3,pd=[],md=()=>pd,hd=null,gd=null,_d=new Set;function vd(e,t){try{let n=window.localStorage.getItem(e),r=n?JSON.parse(n):[];return Array.isArray(r)?r.filter(e=>e&&typeof e==`object`&&typeof e.id==`string`).slice(0,t):pd}catch{return pd}}function yd(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function bd(){_d.forEach(e=>e())}function xd(e){return _d.add(e),()=>{_d.delete(e)}}function Sd(){return hd===null&&(hd=vd(sd,ld)),hd}function Cd(){return gd===null&&(gd=vd(cd,ud)),gd}function J(){return Sd()}function wd(){return Cd()}function Td(){return(0,v.useSyncExternalStore)(xd,J,md)}function Ed(){return(0,v.useSyncExternalStore)(xd,wd,md)}function Dd(){try{return globalThis.crypto.randomUUID()}catch{return`${Date.now()}-${Math.random().toString(36).slice(2,9)}`}}function Od(e,t){return String(e??``).trim().slice(0,t)}function kd(e){let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString(`zh-CN`,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hour12:!1})}function Ad({path:e,author:t,text:n}){let r=Od(n,dd);if(!e||!r)return null;let i={id:Dd(),path:e,author:Od(t,24)||`匿名读者`,text:r,at:new Date().toISOString()};return hd=[i,...Sd()].slice(0,ld),yd(sd,hd),bd(),i.id}function jd(e){let t=Sd(),n=t.filter(t=>t.id!==e);n.length!==t.length&&(hd=n,yd(sd,n),bd())}function Md(){hd=pd,yd(sd,pd),bd()}function Nd(e={}){let t=Od(e.title,80),n=Od(e.text,fd);if(!t||!n)return null;let r={id:Dd(),title:t,category:Od(e.category,40)||`未分类`,summary:Od(e.summary,160),author:Od(e.author,24)||`匿名投稿`,text:n,at:new Date().toISOString()};return gd=[r,...Cd()].slice(0,ud),yd(cd,gd),bd(),r.id}function Pd(e){let t=Cd(),n=t.filter(t=>t.id!==e);n.length!==t.length&&(gd=n,yd(cd,n),bd())}var Fd=Symbol.for(`oleaf:feedback:storage-bound`);typeof window<`u`&&!window[Fd]&&(window[Fd]=!0,window.addEventListener(`storage`,e=>{(e.key===null||e.key===sd||e.key===cd)&&(hd=vd(sd,ld),gd=vd(cd,ud),bd())}));var Id=`oleaf:popular-favorites:v1`,Ld=999,Rd=[],zd=null,Bd=new Set;function Vd(){try{let e=window.localStorage.getItem(Id),t=e?JSON.parse(e):[];return Array.isArray(t)?[...new Set(t.filter(e=>typeof e==`string`))].slice(0,Ld):[]}catch{return[]}}function Hd(){return zd===null&&(zd=Vd()),zd}function Ud(e){zd=e;try{window.localStorage.setItem(Id,JSON.stringify(e))}catch{}Bd.forEach(e=>e())}function Wd(e){return Bd.add(e),()=>{Bd.delete(e)}}function Gd(){return Hd()}function Kd(){return Rd}function qd(){return(0,v.useSyncExternalStore)(Wd,Gd,Kd)}function Jd(e){if(!e)return;let t=Hd();Ud(t.includes(e)?t.filter(t=>t!==e):[e,...t].slice(0,Ld))}function Yd(e){if(!e)return;let t=Hd();t.includes(e)&&Ud(t.filter(t=>t!==e))}function Xd(){Ud(Rd)}var Zd=Symbol.for(`oleaf:favorites:storage-bound`);typeof window<`u`&&!window[Zd]&&(window[Zd]=!0,window.addEventListener(`storage`,e=>{(e.key===Id||e.key===null)&&(zd=Vd(),Bd.forEach(e=>e()))}));var Qd=Object.assign({"./articles/AI__CMake-理解与实践.md":`\r
## ✅ 任务清单\r
\r
- [x] 理解 CMake 构建系统的核心概念\r
- [x] 掌握 CMakeLists.txt 的结构与语法\r
- [x] 看懂 STM32 项目的 CMake 构建配置\r
- [x] 学会工具链文件 (toolchain) 的编写\r
- [x] 理解 CMakePresets.json 的作用\r
- [x] 能独立为嵌入式项目编写 CMakeLists.txt\r
\r
---\r
\r
## 1. CMake 是什么？\r
\r
> [!note] 一句话理解\r
> CMake 是一个**构建系统生成器**。它不是直接编译代码，而是生成其他构建系统（如 Makefile、Ninja）的配置文件。\r
\r
\`\`\`\r
你写 CMakeLists.txt  →  CMake 处理  →  生成 Makefile/Ninja.build  →  make/ninja 编译\r
\`\`\`\r
\r
---\r
\r
## 2. CMake 三要素：Target、Property、Command\r
\r
### 2.1 Target（目标）\r
\r
Target 是 CMake 的核心抽象。三种主要类型：\r
\r
| Target 类型 | 对应产物 | 命令 |\r
|-------------|---------|------|\r
| **EXECUTABLE** | \`.elf\` / \`.exe\` | \`add_executable(name ...)\` |\r
| **STATIC** | \`.a\` / \`.lib\` | \`add_library(name STATIC ...)\` |\r
| **INTERFACE** | 无产物，只传递属性 | \`add_library(name INTERFACE)\` |\r
\r
### 2.2 两个关键 Target 子类型\r
\r
> [!warning] OBJECT 库 vs STATIC 库 — 嵌入式开发必知\r
>\r
> \`\`\`cmake\r
> # OBJECT 库：编译成 .o 但不打包 .a\r
> # .o 文件直接参与最终链接，--gc-sections 有效\r
> add_library(foo OBJECT src1.c src2.c)\r
>\r
> # STATIC 库：打包成 .a\r
> # 链接时可能整个 .a 被拉入，浪费空间\r
> add_library(foo STATIC src1.c src2.c)\r
> \`\`\`\r
>\r
> **嵌入式优先用 OBJECT 库** ✅\r
\r
### 2.3 属性的传递方向\r
\r
\`\`\`cmake\r
# PRIVATE   - 仅自己用\r
# INTERFACE - 仅传递给依赖者\r
# PUBLIC    - 自己用 + 传递给依赖者\r
\r
target_include_directories(foo PRIVATE inc/)    # 只有 foo 能用\r
target_compile_definitions(foo INTERFACE DEBUG)  # 只有依赖 foo 的能用\r
target_link_libraries(foo PUBLIC math)           # foo 和依赖者都能用\r
\`\`\`\r
\r
---\r
\r
## 3. 一个完整的 CMakeLists.txt 模板\r
\r
### 3.1 最小嵌入式项目结构\r
\r
\`\`\`\r
project/\r
├── CMakeLists.txt          ← 根文件\r
├── CMakePresets.json        ← 预设（可选）\r
├── cmake/\r
│   └── toolchain.cmake      ← 交叉编译工具链\r
├── Core/\r
│   ├── Inc/\r
│   └── Src/\r
│       └── main.c\r
└── Drivers/\r
\`\`\`\r
\r
### 3.2 根 CMakeLists.txt（带注释）\r
\r
\`\`\`cmake\r
# ============ 1. 版本声明 ============\r
cmake_minimum_required(VERSION 3.22)\r
\r
# ============ 2. 语言标准 ============\r
set(CMAKE_C_STANDARD 11)\r
set(CMAKE_C_STANDARD_REQUIRED ON)   # 强制要求 C11\r
set(CMAKE_C_EXTENSIONS ON)          # 允许 GNU 扩展（如 asm）\r
\r
# ============ 3. 构建类型 ============\r
if(NOT CMAKE_BUILD_TYPE)\r
    set(CMAKE_BUILD_TYPE "Debug")\r
endif()\r
\r
# ============ 4. 便利工具 ============\r
set(CMAKE_EXPORT_COMPILE_COMMANDS TRUE)  # 给 clangd/LSP 用\r
\r
# ============ 5. 项目声明 ============\r
project(my_project)\r
enable_language(C ASM)\r
\r
# ============ 6. 创建可执行目标 ============\r
add_executable(\${PROJECT_NAME})\r
\r
# ============ 7. 添加子目录 ============\r
add_subdirectory(cmake/stm32cubemx)\r
\r
# ============ 8. 用户自定义区域 ============\r
target_sources(\${PROJECT_NAME} PRIVATE\r
    Core/Src/my_module.c\r
)\r
\r
target_include_directories(\${PROJECT_NAME} PRIVATE\r
    Core/Inc\r
)\r
\r
target_compile_definitions(\${PROJECT_NAME} PRIVATE\r
    MY_FEATURE=1\r
)\r
\r
# ============ 9. 链接库（必须在子目录之后） ============\r
target_link_libraries(\${PROJECT_NAME} PRIVATE\r
    stm32cubemx     # INTERFACE 库: 提供头文件 + 宏\r
    STM32_Drivers   # OBJECT 库: 提供 HAL 实现\r
    m               # libm 数学库\r
)\r
\`\`\`\r
\r
### 3.3 子目录 CMakeLists.txt（分层模式）\r
\r
\`\`\`cmake\r
# cmake/stm32cubemx/CMakeLists.txt\r
\r
# --- 定义宏（INTERFACE 库传递） ---\r
set(MX_DEFINES\r
    USE_HAL_DRIVER\r
    STM32F103xB\r
    $<$<CONFIG:Debug>:DEBUG>    # 仅在 Debug 模式下添加\r
)\r
\r
# --- 定义头文件路径 ---\r
set(MX_INCLUDES\r
    ../../Core/Inc\r
    ../../Drivers/CMSIS/Include\r
)\r
\r
# --- INTERFACE 库：仅传递编译选项，不编译代码 ---\r
add_library(stm32cubemx INTERFACE)\r
target_include_directories(stm32cubemx INTERFACE \${MX_INCLUDES})\r
target_compile_definitions(stm32cubemx INTERFACE \${MX_DEFINES})\r
\r
# --- OBJECT 库：编译但不打包 ---\r
add_library(STM32_Drivers OBJECT)\r
target_sources(STM32_Drivers PRIVATE\r
    ../../Drivers/src/gpio.c\r
    ../../Drivers/src/rcc.c\r
)\r
target_link_libraries(STM32_Drivers PUBLIC stm32cubemx)\r
\r
# --- 应用源文件直接加入主程序 ---\r
target_sources(\${CMAKE_PROJECT_NAME} PRIVATE\r
    ../../Core/Src/main.c\r
    ../../startup.s       # 汇编启动文件\r
)\r
\`\`\`\r
\r
---\r
\r
## 4. 工具链文件 (Toolchain File) 详解\r
\r
> [!tip] 工具链文件的作用\r
> 告诉 CMake: **"你不是在编译给本机用，而是交叉编译给另一个平台"**\r
\r
\`\`\`cmake\r
# gcc-arm-none-eabi.cmake\r
\r
# --- 核心声明：裸机 ARM ---\r
set(CMAKE_SYSTEM_NAME               Generic)   # 无操作系统\r
set(CMAKE_SYSTEM_PROCESSOR          arm)\r
\r
# --- 编译器指定 ---\r
set(TOOLCHAIN_PREFIX                arm-none-eabi-)\r
\r
set(CMAKE_C_COMPILER                \${TOOLCHAIN_PREFIX}gcc)\r
set(CMAKE_ASM_COMPILER              \${CMAKE_C_COMPILER})\r
set(CMAKE_CXX_COMPILER              \${TOOLCHAIN_PREFIX}g++)\r
set(CMAKE_LINKER                    \${TOOLCHAIN_PREFIX}g++)\r
set(CMAKE_OBJCOPY                   \${TOOLCHAIN_PREFIX}objcopy)\r
set(CMAKE_SIZE                      \${TOOLCHAIN_PREFIX}size)\r
\r
# --- 关键：跳过编译器测试（交叉编译无法运行） ---\r
set(CMAKE_TRY_COMPILE_TARGET_TYPE STATIC_LIBRARY)\r
\r
# --- CPU 特定参数 ---\r
set(TARGET_FLAGS "-mcpu=cortex-m3")\r
set(CMAKE_C_FLAGS "\${CMAKE_C_FLAGS} \${TARGET_FLAGS} -Wall")\r
set(CMAKE_C_FLAGS "\${CMAKE_C_FLAGS} -fdata-sections -ffunction-sections")\r
set(CMAKE_ASM_FLAGS "\${CMAKE_C_FLAGS} -x assembler-with-cpp -MMD -MP")\r
\r
# --- 按构建类型的优化级别 ---\r
set(CMAKE_C_FLAGS_DEBUG "-O0 -g3")\r
set(CMAKE_C_FLAGS_RELEASE "-Os -g0")\r
\r
# --- C++ 特殊设置 ---\r
set(CMAKE_CXX_FLAGS "\${CMAKE_C_FLAGS} -fno-rtti -fno-exceptions")\r
\r
# --- 链接器设置 ---\r
set(CMAKE_EXE_LINKER_FLAGS "\${TARGET_FLAGS}")\r
set(CMAKE_EXE_LINKER_FLAGS "\${CMAKE_EXE_LINKER_FLAGS} -T \\"\${CMAKE_SOURCE_DIR}/STM32F103XX_FLASH.ld\\"")\r
set(CMAKE_EXE_LINKER_FLAGS "\${CMAKE_EXE_LINKER_FLAGS} -Wl,-Map=\${CMAKE_PROJECT_NAME}.map")\r
set(CMAKE_EXE_LINKER_FLAGS "\${CMAKE_EXE_LINKER_FLAGS} -Wl,--gc-sections")\r
set(CMAKE_EXE_LINKER_FLAGS "\${CMAKE_EXE_LINKER_FLAGS} -Wl,--print-memory-usage")\r
\`\`\`\r
\r
### 关键参数速查表\r
\r
| 参数 | 含义 | 嵌入式必加? |\r
|------|------|:---:|\r
| \`-mcpu=cortex-m3\` | 目标 CPU 架构 | ✅ |\r
| \`-fdata-sections\` | 每个变量独立段 | ✅ |\r
| \`-ffunction-sections\` | 每个函数独立段 | ✅ |\r
| \`-Wl,--gc-sections\` | 链接时删除未用段 | ✅ |\r
| \`-T flash.ld\` | 链接脚本 (内存布局) | ✅ |\r
| \`-Wl,-Map=xxx.map\` | 生成内存映射文件 | 推荐 |\r
| \`-fstack-usage\` | 栈使用分析 | 推荐 |\r
| \`--specs=nano.specs\` | 精简版 C 库 | 推荐 |\r
\r
---\r
\r
## 5. CMakePresets.json — 一键构建\r
\r
\`\`\`json\r
{\r
    "version": 3,\r
    "configurePresets": [\r
        {\r
            "name": "Debug",\r
            "generator": "Ninja",\r
            "binaryDir": "\${sourceDir}/build/\${presetName}",\r
            "toolchainFile": "\${sourceDir}/cmake/gcc-arm-none-eabi.cmake",\r
            "cacheVariables": {\r
                "CMAKE_BUILD_TYPE": "Debug"\r
            }\r
        },\r
        {\r
            "name": "Release",\r
            "inherits": "Debug",\r
            "cacheVariables": {\r
                "CMAKE_BUILD_TYPE": "Release"\r
            }\r
        }\r
    ],\r
    "buildPresets": [\r
        { "name": "Debug",   "configurePreset": "Debug" },\r
        { "name": "Release", "configurePreset": "Release" }\r
    ]\r
}\r
\`\`\`\r
\r
### 使用方式\r
\r
\`\`\`bash\r
# 配置\r
cmake --preset Debug\r
\r
# 编译\r
cmake --build build/Debug\r
\r
# 一键配置 + 编译\r
cmake --preset Debug && cmake --build build/Debug\r
\`\`\`\r
\r
---\r
\r
## 6. 本项目 STM32 的依赖关系图\r
\r
\`\`\`mermaid\r
graph TD\r
    A[stmcode.elf<br/>EXECUTABLE] -->|links| B[STM32_Drivers<br/>OBJECT library]\r
    A -->|links| C[stm32cubemx<br/>INTERFACE library]\r
    A -->|links| D[libm.a<br/>math library]\r
    B -->|gets includes+macros from| C\r
\r
    C -->|provides| E[Include paths<br/>Core/Inc, CMSIS...]\r
    C -->|provides| F[Defines<br/>USE_HAL_DRIVER, STM32F103xB]\r
\r
    A -->|compiles| G[main.c]\r
    A -->|compiles| H[stm32f1xx_it.c]\r
    A -->|compiles| I[stm32f1xx_hal_msp.c]\r
    A -->|compiles| J[sysmem.c / syscalls.c]\r
    A -->|assembles| K[startup_stm32f103xb.s]\r
\r
    B -->|compiles| L[HAL GPIO/RCC/DMA/...]\r
\`\`\`\r
\r
---\r
\r
## 7. 常见问题与排错\r
\r
> [!bug] 问题1: \`undefined reference to ...\`\r
> **原因**: 忘了链接某个库或 OBJECT 库\r
> **修复**: \`target_link_libraries(\${PROJECT_NAME} PRIVATE 缺少的库)\`\r
\r
> [!bug] 问题2: \`cannot find -lob\`\r
> **原因**: ARM 工具链错误地声称需要 libob.a\r
> **修复**: \`list(REMOVE_ITEM CMAKE_C_IMPLICIT_LINK_LIBRARIES ob)\`\r
\r
> [!bug] 问题3: 头文件找不到\r
> **原因**: \`target_include_directories\` 用了 PRIVATE 但依赖者需要\r
> **修复**: 改为 PUBLIC 或 INTERFACE\r
\r
> [!bug] 问题4: \`--gc-sections\` 无效，固件体积巨大\r
> **原因**: 用了 STATIC 库而非 OBJECT 库\r
> **修复**: \`add_library(foo OBJECT ...)\` 替代 STATIC\r
\r
---\r
\r
## 8. 编写 CMakeLists.txt 的心法口诀\r
\r
> [!success] TL;DR\r
>\r
> 1. **先定 Target**: EXECUTABLE 还是 LIBRARY？\r
> 2. **再分层次**: INTERFACE 库传头文件/宏，OBJECT 库编译驱动\r
> 3. **属性三件套**: sources, includes, defines —— 每个 target 各配一份\r
> 4. **最后链接**: \`target_link_libraries\` 连接依赖网\r
> 5. **交叉编译用 toolchain file**，不要手改编译器路径\r
> 6. **用 Ninja 做生成器**，比 Make 快得多\r
\r
---\r
\r
## 9. 参考资源\r
\r
- [CMake 官方文档](https://cmake.org/documentation/)\r
- [GNU ARM Embedded Toolchain](https://developer.arm.com/tools-and-software/open-source-software/developer-tools/gnu-toolchain/gnu-rm)\r
- STM32CubeMX CMake 生成指南\r
- [[lsinitramfs-笔记]] — Linux initramfs 笔记\r
- [[pthreads-笔记]] — POSIX 线程笔记\r
\r
---\r
\r
*生成于: 2026-06-10 | 基于 stmcode 项目分析*\r
`,"./articles/AI__Vim光标移动与跳转速查.md":'	\r\n# Vim 光标移动与跳转速查\r\n\r\n除了 `gd`（跳转到当前文件内的定义）之外，以下操作可以让你在代码中实现 **"手不离主键区"**，与 VS Code 原生快捷键（`F12`、`Alt + F12`）不冲突，可混合使用。\r\n\r\n---\r\n\r\n## 1. 符号/定义跳转\r\n\r\n| 快捷键 | 作用 |\r\n|--------|------|\r\n| `gD` | 跳转到当前文件中该符号的**全局定义**（Global definition） |\r\n| `Ctrl + ]` | 跳转到标签定义（Tag），常用于跨文件跳转（需配合 tags 文件） |\r\n\r\n---\r\n\r\n## 2. 精准字符跳转（极力推荐）\r\n\r\n| 快捷键 | 作用 |\r\n|--------|------|\r\n| `f{char}` | 在当前行，**向前**查找并跳转到指定字符上（如 `fa` 跳到下一个 `a`） |\r\n| `F{char}` | 在当前行，**向后**查找并跳转到指定字符上 |\r\n| `;` | 继续向相同方向找下一个匹配项 |\r\n| `,` | 反向查找上一个匹配项（与 `;` 方向相反） |\r\n\r\n> **📌 插件增强**：配合 VS Code 的 EasyMotion 插件，可使用 `<Leader><Leader>f{char}` 实现屏幕内任意位置的快速跳跃。\r\n\r\n---\r\n\r\n## 3. 括号与结构块匹配\r\n\r\n| 快捷键 | 作用 |\r\n|--------|------|\r\n| `%` | 在括号 `()`、`[]`、`{}` 之间快速跳转，适合检查嵌套层级或寻找闭合括号 |\r\n| `[[` | 向上跳转到类、函数或段落级别 |\r\n| `]]` | 向下跳转到类、函数或段落级别 |\r\n\r\n> 对 Python、C++ 等语言特别有用。\r\n\r\n---\r\n\r\n## 4. 文本对象操作（Vim 的灵魂）\r\n\r\n不需要手动选中，直接通过组合键对特定结构进行操作：\r\n\r\n| 快捷键   | 作用               | 记忆方式                           |\r\n| ----- | ---------------- | ------------------------------ |\r\n| `diw` | 删除光标所在的整个单词      | **d**elete **i**nner **w**ord  |\r\n| `ci"` | 修改双引号内的内容        | **c**hange **i**nner `"`       |\r\n| `da(` | 删除整个圆括号及其内容      | **d**elete **a**round `(`      |\r\n| `diB` | 删除花括号 `{}` 内部的内容 | **d**elete **i**nner **B**lock |\r\n\r\n### 通用模式\r\n\r\n```\r\n{操作}{范围}{目标}\r\n```\r\n\r\n- **操作**：`d`（删除）、`c`（修改）、`y`（复制）、`v`（选择）\r\n- **范围**：`i`（inner，不含边界）、`a`（around，包含边界）s (，匹配边界)\r\n- **目标**：`w`（单词）、`"`/`\'`（引号内）、`(`/`[`/`{`（括号内）、`t`（标签）、`p`（段落）\r\n\r\n---\r\n\r\n## 5. 历史记录与位置记忆\r\n\r\n| 快捷键 | 作用 |\r\n|--------|------|\r\n| `Ctrl + o` | 跳转到**上一个**光标所在位置（older） |\r\n| `Ctrl + i` | 跳转到**下一个**光标所在位置（newer） |\r\n| `` ` `` `` `" `` | 返回上次编辑的位置 |\r\n| `m{a-z}` | 在当前位置打标记（如 `ma`、`mb`） |\r\n| `` ` `` `a` | 瞬间跳回到标记 `a` 的位置 |\r\n\r\n---\r\n\r\n## 6. 行内快速定位\r\n\r\n| 快捷键 | 作用 |\r\n|--------|------|\r\n| `0` | 移动到当前行的**绝对行首** |\r\n| `^` | 移动到当前行的**第一个非空字符处** |\r\n| `$` | 移动到当前行的**行尾** |\r\n\r\n---\r\n\r\n## 总结速查表\r\n\r\n```\r\ngd          → 跳转到局部定义\r\ngD          → 跳转到全局定义\r\nCtrl + ]    → 跳转到标签定义\r\n\r\nf{char}     → 行内向前找字符\r\nF{char}     → 行内向后找字符\r\n;           → 重复上次 f/F 查找（同方向）\r\n,           → 重复上次 f/F 查找（反方向）\r\n\r\n%           → 匹配括号跳转\r\n[[ / ]]     → 函数/类级别上下跳转\r\n\r\ndiw         → 删除单词\r\nci"         → 修改引号内内容\r\nda(         → 删除括号及内容\r\ndiB         → 删除花括号内内容\r\n\r\nCtrl + o/i  → 历史光标位置前后跳转\r\nm{a-z}      → 打标记\r\n`{a-z}      → 跳到标记：：\r\n\r\n0 / ^ / $   → 行首/首非空字符/行尾\r\n```\r\n\r\n',"./articles/AI__claude.md":`# install claude \r
use npm install is useful\r
# input deepseek in it \r
\`\`\`bash\r
export ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic\r
export ANTHROPIC_AUTH_TOKEN=sk-df0e96a16f9048e29d1da2d654d7336d\r
export ANTHROPIC_MODEL=deepseek-v4-pro[1m]\r
export ANTHROPIC_DEFAULT_OPUS_MODEL=deepseek-v4-pro[1m]\r
export ANTHROPIC_DEFAULT_SONNET_MODEL=deepseek-v4-pro[1m]\r
export ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-v4-flash\r
export CLAUDE_CODE_SUBAGENT_MODEL=deepseek-v4-flash\r
export CLAUDE_CODE_EFFORT_LEVEL=max\r
\`\`\`\r
`,"./articles/AI__gcc.md":"# gdb\r\n\r\n### GDB 调试速查笔记\r\n\r\n#### 1. 编译准备\r\n\r\n调试前必须加上 `-g` 参数生成调试信息，建议加上 `-O0` 关闭优化。\r\n\r\n```bash\r\ngcc -g -O0 test.c -o test\r\n```\r\n\r\n#### 2. 启动 GDB\r\n\r\n- **常规启动**：`gdb ./test`\r\n- **带参数启动**：`gdb --args ./test arg1 arg2`\r\n- **附加进程调试**：`gdb -p <进程PID>`\r\n\r\n#### 3. 核心命令速查表\r\n\r\n|分类|命令 (简写)|作用说明|\r\n|:--|:--|:--|\r\n|**运行控制**|`run` (r)|从头运行程序|\r\n||`start`|运行并自动停在 main 函数第一行|\r\n||`continue` (c)|继续执行直到下一个断点|\r\n||`quit` (q)|退出 GDB|\r\n|**断点管理**|`break 行号/函数` (b)|设置断点 (如 `b 10` 或 `b main`)|\r\n||`info break` (i b)|查看当前所有断点|\r\n||`delete 断点编号` (d)|删除指定编号的断点|\r\n|**单步调试**|`next` (n)|单步执行（不进入函数内部）|\r\n||`step` (s)|单步执行（会进入函数内部）|\r\n||`finish`|执行完当前函数并跳出|\r\n|**查看状态**|`print 变量` (p)|打印变量的当前值|\r\n||`display 变量`|每次暂停时自动打印该变量|\r\n||`backtrace` (bt)|查看函数调用栈（排查崩溃必用）|\r\n||`list` (l)|查看当前附近的源代码|\r\n\r\n#### 4. 进阶调试技巧\r\n\r\n- **条件断点**：只在满足条件时暂停。\r\n    - 例：`b 20 if i == 100` （当变量 i 等于 100 时在第 20 行暂停）\r\n- **观察点 (Watchpoint)**：监控变量，一旦值被改变就暂停。\r\n    - 例：`watch global_var`\r\n- **动态修改变量**：在调试中强行改变变量值。\r\n    - 例：`set var flag = 1`\r\n- **多线程调试**：\r\n    - `info threads`：查看所有线程\r\n    - `thread <ID>`：切换线程\r\n    - `thread apply all bt`：查看所有线程的调用栈（排查死锁）\r\n\r\n\r\n## **TUI**\r\nGDB TUI（Text User Interface）模式是 GDB 自带的一个非常实用的“文本图形界面”。它能让你在终端里像 IDE 一样，**一边看高亮的源代码，一边敲调试命令**，再也不用反复敲 `list` 命令来查看代码走到哪一行了。\r\n\r\n结合你刚才正在调试 `ga` 程序，以下是 GDB TUI 的核心使用指南：\r\n\r\n### 🚀 如何开启 TUI 模式\r\n\r\n你有三种方式可以进入 TUI 模式：\r\n\r\n1. **启动时直接进入**：`gdb -tui ga`\r\n2. **在 GDB 内部切换**：在 `(gdb)` 提示符下输入 `tui enable`\r\n3. **快捷键切换（最常用）**：在 GDB 中直接按下 **`Ctrl + x`，松开后再按 `a`**（即 `Ctrl+x a`），可以随时在普通模式和 TUI 模式之间来回切换。\r\n\r\n### 🖥️ 核心窗口布局（`layout` 命令）\r\n\r\n进入 TUI 后，你可以通过 `layout` 命令调整显示的窗口：\r\n\r\n- **`layout src`**：只显示源码窗口（最常用，清晰直观）。\r\n- **`layout asm`**：显示汇编代码窗口（想看底层指令时用）。\r\n- **`layout regs`**：显示寄存器窗口（通常和源码或汇编窗口一起出现，实时查看寄存器值的变化）。\r\n- **`layout split`**：同时显示源码和汇编窗口。\r\n\r\n### ⌨️ 常用快捷键速查\r\n\r\n在 TUI 模式下，键盘操作会变得更高效：\r\n\r\n| 快捷键                   | 作用说明                         |\r\n| :-------------------- | :--------------------------- |\r\n| **Ctrl+x a**          | 快速开启/关闭 TUI 模式               |\r\n| **Ctrl+L**            | **刷新屏幕**（如果界面乱码或错位，按这个准没错）   |\r\n| **Ctrl+x o**          | 在源码窗口和命令窗口之间**切换焦点**         |\r\n| **PageUp / PageDown** | 在源码窗口中上下翻页浏览代码               |\r\n| **Ctrl+p / Ctrl+n**   | 翻看历史命令（因为方向键在 TUI 里通常用来滚动窗口） |\r\n\r\n### 💡 调试小贴士\r\n\r\n- **编译要求**：要想在 TUI 里看到源码，编译时必须加上 `-g` 参数（你之前的 `gcc -g sperf.c -o ga` 已经完美满足了这一点）。\r\n- **界面乱了怎么办？**：在终端调试时，如果因为窗口缩放或打印日志导致界面显示错乱，按下 **`Ctrl+L`** 就能强制重绘，瞬间恢复正常。\r\n- **退出 TUI**：按 `Ctrl+x a` 切回普通命令行，或者直接输入 `quit` 退出 GDB。\r\n\r\n你可以现在就在你的 `(gdb)` 界面里按一下 `Ctrl+x a`，马上就能体验到带源码高亮的调试界面了！\r\n\r\n# Make\r\n## how to use make\r\n- built a makefile ->[MAKE](https://seisman.github.io/how-to-write-makefile/index.html)\r\n## Make note\r\n\r\n","./articles/AI__lsinitramfs.md":'\r\n# lsinitramfs 源码分析\r\n\r\n## 概述\r\n\r\n`lsinitramfs` 是一个 POSIX shell 脚本，用于列出一个或多个 initramfs（初始 RAM 文件系统）文件的内容。它是 `unmkinitramfs` 命令的封装器，提供简洁的命令行接口。\r\n\r\n- **路径**：通常位于 `/usr/bin/lsinitramfs`\r\n- **依赖**：`unmkinitramfs`\r\n- **手册**：`lsinitramfs(8)`\r\n\r\n---\r\n\r\n## 用法\r\n\r\n```\r\nlsinitramfs [-l] initramfs-file...\r\n```\r\n\r\n| 选项 | 长选项 | 说明 |\r\n|------|--------|------|\r\n| `-h` | `--help` | 显示帮助信息 |\r\n| `-l` | `--long` | 显示详细的 verbose 列表 |\r\n\r\n---\r\n\r\n## 逐段分析\r\n\r\n### 1. Shebang 与严格模式\r\n\r\n```sh\r\n#!/bin/sh\r\nset -eu\r\n```\r\n\r\n- `#!/bin/sh`：使用系统 POSIX shell，不依赖 bash 特性\r\n- `set -eu`：启用严格错误处理\r\n	- `-e`：任何命令返回非零状态码时立即退出\r\n	- `-u`：引用未定义变量时报错退出\r\n\r\n### 2. `usage()` 函数\r\n\r\n```sh\r\nusage()\r\n{\r\n	cat << EOF\r\n...\r\nEOF\r\n}\r\n```\r\n\r\n- 使用 **heredoc** (`<< EOF`) 打印多行帮助文本\r\n- 输出到 **stdout**\r\n- 内容包含用法说明和指向手册页的引用\r\n\r\n### 3. `usage_error()` 函数\r\n\r\n```sh\r\nusage_error()\r\n{\r\n	usage >&2\r\n	exit 2\r\n}\r\n```\r\n\r\n- 将帮助信息重定向到 **stderr**（`>&2`）\r\n- 以状态码 `2` 退出（GNU 约定中表示用法错误）\r\n\r\n### 4. 默认选项\r\n\r\n```sh\r\numi_opts="--list"\r\n```\r\n\r\n- 设置传递给 `unmkinitramfs` 的默认参数为 `--list`（列表模式）\r\n\r\n### 5. `getopt` 参数解析\r\n\r\n```sh\r\nOPTIONS=$(getopt -o hl --long help,long -n "$0" -- "$@") || usage_error\r\n```\r\n\r\n- `-o hl`：定义短选项 `-h` 和 `-l`\r\n- `--long help,long`：定义长选项 `--help` 和 `--long`\r\n- `-n "$0"`：设置程序名称（用于错误信息）\r\n- `-- "$@"`：传入所有脚本参数，`--` 标记选项结束\r\n- 解析失败时调用 `usage_error`\r\n\r\n### 6. `eval set` 重写参数\r\n\r\n```sh\r\neval set -- "$OPTIONS"\r\n```\r\n\r\n- 将位置参数 (`$1`, `$2` ...) 重写为 `getopt` 规范化后的形式\r\n- `eval` 用于正确处理引号\r\n- 例如：用户输入 `-l` 会被改写为 `-l --` 加上剩余参数\r\n\r\n### 7. 选项处理循环\r\n\r\n```sh\r\nwhile true; do\r\n	case "$1" in\r\n	-h|--help)\r\n		usage\r\n		exit 0\r\n	;;\r\n	-l|--long)\r\n		umi_opts="${umi_opts:+${umi_opts} --verbose}"\r\n		shift\r\n	;;\r\n	--)\r\n		shift\r\n		break\r\n	;;\r\n	*)\r\n		echo "Internal error!" >&2\r\n		exit 1\r\n	esac\r\ndone\r\n```\r\n\r\n流程说明：\r\n\r\n| 匹配项 | 行为 |\r\n|--------|------|\r\n| `-h` / `--help` | 打印帮助到 stdout，正常退出（状态码 0） |\r\n| `-l` / `--long` | 在 `umi_opts` 后追加 `--verbose`，然后 `shift` |\r\n| `--` | 移除 `--` 本身，跳出循环。此后 `$@` 即为所有位置参数（initramfs 文件） |\r\n| `*` | 理论上的死分支——如果 `getopt` 正常工作则不会到达，否则报内部错误 |\r\n\r\n#### `${umi_opts:+${umi_opts} }` 解析\r\n\r\n这是一个 **POSIX 参数扩展**技巧：\r\n- 如果 `umi_opts` 已设置且非空，则展开为 `${umi_opts} `（带尾部空格）\r\n- 如果 `umi_opts` 为空或未设置，则展开为空字符串\r\n- **作用**：避免在追加 `--verbose` 时产生前导空格\r\n\r\n最终效果：\r\n- 不带 `-l`：`umi_opts="--list"`\r\n- 带 `-l`：`umi_opts="--list --verbose"`\r\n\r\n### 8. 参数检查\r\n\r\n```sh\r\nif [ "$#" -eq 0 ] ; then\r\n	usage_error\r\nfi\r\n```\r\n\r\n选项处理完毕后，如果没有剩余位置参数（即未指定 initramfs 文件），打印用法并退出。\r\n\r\n### 9. 主循环\r\n\r\n```sh\r\nfor initramfs in "$@" ; do\r\n	# shellcheck disable=SC2086\r\n	unmkinitramfs $umi_opts -- "$initramfs"\r\ndone\r\n```\r\n\r\n- 遍历所有剩余参数（每个 initramfs 文件路径）\r\n- `$umi_opts` **故意不加引号**——因为 `"--list --verbose"` 作为一个字符串需要进行 **词分割** 才能变成两个独立参数\r\n	- 这解释了 `# shellcheck disable=SC2086` 注释（抑制 ShellCheck 的 SC2086 警告）\r\n- `-- "$initramfs"` 确保文件名被当作字面值传递，即使以 `-` 开头也不会被误解析为选项\r\n\r\n实际执行的命令：\r\n- 短列表：`unmkinitramfs --list -- <文件>`\r\n- 长列表：`unmkinitramfs --list --verbose -- <文件>`\r\n\r\n---\r\n\r\n## 设计亮点\r\n\r\n1. **严格模式**：`set -eu` 提供防御性编程基础\r\n2. **健壮的选项解析**：使用 `getopt` 而非手动解析，支持短选项和长选项\r\n3. **正确的 `--` 约定**：严格区隔选项和文件名，避免以 `-` 开头的文件名被误解析\r\n4. **多个输入文件**：支持在一次调用中处理多个 initramfs 文件\r\n5. **正确的退出码**：0=成功，1=内部错误，2=用法错误（遵循 GNU 约定）\r\n6. **stderr vs stdout 区分**：正常帮助输出到 stdout，错误帮助输出到 stderr\r\n7. **POSIX 兼容**：仅使用 POSIX shell 特性，不使用 bash 扩展\r\n8. **ShellCheck 注释**：对故意违反规则的地方做了明确标注\r\n\r\n---\r\n\r\n## 相关命令\r\n\r\n- `unmkinitramfs` —— 实际执行解包/列表的核心工具\r\n- `mkinitramfs`  —— 创建 initramfs 文件\r\n- `lsinitramfs(8)` —— 手册页\r\n\r\n---\r\n\r\n## 标签\r\n\r\n`#shell` `#initramfs` `#linux` `#源码分析` `#POSIX`\r\n',"./articles/AI__pthreads.md":'\r\n# POSIX 线程 (pthreads)\r\n\r\n> [!abstract] 概述\r\n> POSIX.1 定义了一套线程编程接口，通称 **Pthreads**。一个进程可包含多个线程，它们执行同一程序，共享全局内存，但各自拥有独立的栈空间。\r\n\r\n## 共享 vs 独享\r\n\r\n### 进程级共享\r\n\r\n| 属性 | 相关 API |\r\n|------|----------|\r\n| 进程 ID / 父进程 ID | `getpid(2)` |\r\n| 进程组 ID / 会话 ID | `getpgid(2)` |\r\n| 用户 ID / 组 ID | `getuid(2)` |\r\n| 打开的文件描述符 | `open(2)` |\r\n| 文件记录锁 | `fcntl(2)` |\r\n| 信号处置 | `sigaction(2)` |\r\n| 文件创建掩码 | `umask(2)` |\r\n| 当前工作目录 / 根目录 | `chdir(2)` / `chroot(2)` |\r\n| 间隔定时器 / POSIX 定时器 | `setitimer(2)` / `timer_create(2)` |\r\n| nice 值 | `setpriority(2)` |\r\n| 资源限制 | `setrlimit(2)` |\r\n| CPU 时间统计 / 资源用量 | `times(2)` / `getrusage(2)` |\r\n\r\n### 每线程独享\r\n\r\n| 属性 | 说明 |\r\n|------|------|\r\n| **栈空间** | 局部变量（自动变量） |\r\n| **线程 ID** | `pthread_t` 类型 |\r\n| **信号掩码** | `pthread_sigmask(3)` |\r\n| **`errno` 变量** | 线程独立 |\r\n| **备用信号栈** | `sigaltstack(2)` |\r\n| **实时调度策略/优先级** | `sched(7)` |\r\n| **CPU 亲和性** (Linux) | `sched_setaffinity(2)` |\r\n| **Capabilities** (Linux) | `capabilities(7)` |\r\n\r\n> [!important] 关键理解\r\n> **共享** = 一个线程改了，其他线程都看到；**独享** = 每个线程有自己的副本，互不影响。\r\n\r\n## 函数返回值\r\n\r\n- **成功**: 返回 `0`\r\n- **失败**: 返回错误码（与 `errno` 含义相同）\r\n- ⚠️ pthreads 函数**不设置 `errno`**，错误码直接通过返回值返回\r\n- 所有 pthreads 函数保证**不会**返回 `EINTR` 错误\r\n\r\n## 线程 ID\r\n\r\n`pthread_t` 类型，通过以下函数获取：\r\n\r\n```c\r\npthread_t tid = pthread_self();  // 获取自己的线程 ID\r\n```\r\n\r\n- 线程 ID 仅在同一**进程内**保证唯一\r\n- 线程终止并被 join 后，系统**可能复用**该 ID\r\n- 在线程 ID 生命周期结束后使用它 → **未定义行为**\r\n\r\n## 线程安全函数 (Thread-safe)\r\n\r\n> [!warning] 以下函数是 POSIX 标准中**非线程安全**的\r\n> 因为它们使用内部静态缓冲区，多线程同时调用会导致数据竞争。\r\n\r\n| 函数 | 问题类型 |\r\n|------|----------|\r\n| `asctime()`, `ctime()`, `gmtime()`, `localtime()` | 时间转换 |\r\n| `strtok()` | 字符串分割 |\r\n| `rand()` | 随机数 |\r\n| `getenv()`, `setenv()`, `putenv()` | 环境变量 |\r\n| `strerror()` | 错误信息 |\r\n| `readdir()` | 目录读取 |\r\n| `crypt()` | 密码加密 |\r\n| `system()` | 执行 shell 命令 |\r\n\r\n> [!tip] 替代方案\r\n> 使用带 `_r` 后缀的可重入版本：\r\n> `strtok_r()`, `strerror_r()`, `readdir_r()`, `asctime_r()`, `ctime_r()` 等。\r\n\r\n## 取消点 (Cancellation Points)\r\n\r\n当取消类型是"延迟取消"且收到取消请求时，线程**只在调用取消点函数时**才会被取消。\r\n\r\n### 必须的取消点（常见）\r\n\r\n`read()`, `write()`, `open()`, `close()`, `accept()`, `connect()`, `send()`, `recv()`, `sleep()`, `nanosleep()`, `pause()`, `wait()`, `waitpid()`, `pthread_join()`, `pthread_cond_wait()`, `pthread_testcancel()`, `sem_wait()`, `poll()`, `select()`, `fcntl()` (F_SETLKW), `msgrcv()`, `msgsnd()`, `mq_receive()`, `mq_send()`\r\n\r\n### 可能但不保证是取消点（常见）\r\n\r\n`printf()`, `fprintf()`, `fread()`, `fwrite()`, `fopen()`, `fclose()`, `stat()`, `lstat()`, `mkdir()`, `unlink()`, `scanf()`, `getaddrinfo()`, `pthread_rwlock_rdlock()`, `pthread_rwlock_wrlock()`\r\n\r\n> [!warning] 异步信号处理注意\r\n> 即使不使用异步取消，在异步信号处理器中调用上述函数也可能导致数据不一致。信号应与延迟取消区域一起谨慎使用。\r\n\r\n## Linux 上的线程实现\r\n\r\n### LinuxThreads（旧，glibc 2.4 后废弃）\r\n\r\n- 有"管理线程"，用信号进行内部操作\r\n- 线程不在同一个 PID 下（`ps` 能看到每个线程）\r\n- **不符合 POSIX 标准**：`getpid()` 在不同线程返回不同值、不共享记录锁、不共享 nice 值等\r\n\r\n### NPTL (Native POSIX Threads Library) — 现代实现\r\n\r\n- glibc 2.3.2 + Linux 2.6 内核起支持\r\n- **1:1 模型**：每个线程对应一个内核调度实体\r\n- 使用 `clone(2)` 创建线程\r\n- 使用 `futex(2)` 实现同步原语\r\n- 所有线程属于同一线程组，**共享同一个 PID**\r\n- 无管理线程\r\n\r\n```mermaid\r\ngraph TD\r\n    A[进程] --> B[主线程]\r\n    A --> C[线程 2]\r\n    A --> D[线程 3]\r\n    B ---|共享| E[全局内存 & 文件描述符]\r\n    C ---|共享| E\r\n    D ---|共享| E\r\n    B ---|独享| F1[栈]\r\n    C ---|独享| F2[栈]\r\n    D ---|独享| F3[栈]\r\n```\r\n\r\n## 编译方式\r\n\r\n```bash\r\ncc -pthread program.c -o program\r\n```\r\n\r\n> [!important]\r\n> 必须使用 `-pthread`（不是 `-lpthread`），它同时设置预处理器宏和链接选项。\r\n\r\n## 查看线程实现\r\n\r\n```bash\r\ngetconf GNU_LIBPTHREAD_VERSION\r\n# 输出示例: NPTL 2.38\r\n```\r\n\r\n## 核心 API 速览\r\n\r\n| 功能 | 函数 |\r\n|------|------|\r\n| 创建线程 | `pthread_create(3)` |\r\n| 终止线程 | `pthread_exit(3)` |\r\n| 等待线程结束 | `pthread_join(3)` |\r\n| 分离线程 | `pthread_detach(3)` |\r\n| 获取自身 ID | `pthread_self(3)` |\r\n| 比较线程 ID | `pthread_equal(3)` |\r\n| 互斥锁 | `pthread_mutex_lock(3)` / `pthread_mutex_unlock(3)` |\r\n| 条件变量 | `pthread_cond_wait(3)` / `pthread_cond_signal(3)` |\r\n| 读写锁 | `pthread_rwlock_rdlock(3)` / `pthread_rwlock_wrlock(3)` |\r\n| 线程取消 | `pthread_cancel(3)` / `pthread_setcancelstate(3)` |\r\n| 线程局部存储 | `pthread_key_create(3)` / `pthread_setspecific(3)` |\r\n| 一次性初始化 | `pthread_once(3)` |\r\n| 信号掩码 | `pthread_sigmask(3)` |\r\n| 清理处理 | `pthread_cleanup_push(3)` / `pthread_cleanup_pop(3)` |\r\n\r\n## 基本示例\r\n\r\n```c\r\n#include <pthread.h>\r\n#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nvoid *thread_func(void *arg) {\r\n    int id = *(int *)arg;\r\n    printf("线程 %d: ID = %lu\\n", id, pthread_self());\r\n    return NULL;\r\n}\r\n\r\nint main() {\r\n    pthread_t threads[3];\r\n    int ids[3] = {1, 2, 3};\r\n\r\n    for (int i = 0; i < 3; i++)\r\n        pthread_create(&threads[i], NULL, thread_func, &ids[i]);\r\n\r\n    for (int i = 0; i < 3; i++)\r\n        pthread_join(threads[i], NULL);  // 等待线程结束\r\n\r\n    return 0;\r\n}\r\n```\r\n\r\n## 相关笔记\r\n\r\n- [[linuxP/并发]] — 并发编程\r\n- [[lsinitramfs-笔记]] — Linux 内核相关\r\n',"./articles/AI__汇编.md":"\r\n这是一份为你整理的 Linux x86_64 汇编代码速查笔记。在 GDB 调试中，默认使用的是 **AT&T 语法**（寄存器带 `%`，立即数带 `$`，目标操作数在右边）。掌握这些基础指令，能让你在看 TUI 汇编窗口或排查底层 Bug 时事半功倍。\r\n\r\n### 数据传送与栈操作\r\n\r\n- **`mov src, dest`**：数据传送（赋值）。例如 `mov %eax, %ebx` 表示把 `eax` 的值赋给 `ebx`。\r\n- **`lea src, dest`**：加载有效地址（常用于指针运算或高效加法）。例如 `lea 0x8(%rax), %rbx` 相当于 `rbx = rax + 8`。\r\n- **`push src`**：将数据压入栈顶（栈指针 `rsp` 减小）。\r\n- **`pop dest`**：从栈顶弹出数据到目标位置（栈指针 `rsp` 增大）。\r\n\r\n### 算术与逻辑运算\r\n\r\n- **`add src, dest`**：加法。`dest = dest + src`。\r\n- **`sub src, dest`**：减法。`dest = dest - src`。\r\n- **`inc dest`** / **`dec dest`**：自增 1 / 自减 1。\r\n- **`imul src, dest`**：有符号乘法。\r\n- **`idiv src`**：有符号除法（被除数默认在 `rax` 中，结果商在 `rax`，余数在 `rdx`）。\r\n- **`and` / `or` / `xor`**：按位与、或、异或运算（`xor %rax, %rax` 常用来快速将寄存器清零）。\r\n- **`not` / `neg`**：按位取反 / 求补码（取负）。\r\n\r\n### 比较与条件跳转\r\n\r\n- **`cmp src, dest`**：比较大小（本质是 `dest - src`，不保存结果，只改变标志寄存器）。\r\n- **`test src, dest`**：逻辑测试（本质是 `dest & src`，常用于判断寄存器是否为 0）。\r\n- **`jmp label`**：无条件跳转到指定标签（类似 C 语言的 `goto`）。\r\n- **条件跳转**（通常紧跟在 `cmp` 或 `test` 之后）：\r\n    - `je label` / `jz label`：相等 / 结果为 0 则跳转。\r\n    - `jne label` / `jnz label`：不相等 / 结果不为 0 则跳转。\r\n    - `jg label` / `jl label`：有符号数 大于 / 小于 则跳转。\r\n    - `ja label` / `jb label`：无符号数 大于 / 小于 则跳转。\r\n\r\n### 函数调用与系统调用\r\n\r\n- **`call func`**：调用函数。自动将下一条指令的地址（返回地址）压栈，然后跳转到目标函数。\r\n- **`ret`**：函数返回。从栈顶弹出返回地址并跳转回去。\r\n- **`syscall`**：发起系统调用（如 `fork`、`read`、`write` 等底层操作，调用号通常放在 `rax` 中）。\r\n- **`nop`**：空操作（不执行任何动作，常用于内存对齐或代码占位）。\r\n\r\n### ️ 函数栈帧管理\r\n\r\n- **`push %rbp`**：保存上一个函数的栈底指针。\r\n- **`mov %rsp, %rbp`**：建立当前函数的栈底（栈帧初始化）。\r\n- **`sub $0x20, %rsp`**：为当前函数的局部变量开辟栈空间（例如开辟 32 字节）。\r\n- **`pop %rbp`**：恢复上一个函数的栈底指针（栈帧销毁）。\r\n\r\n### GDB 汇编调试速查\r\n\r\n- **`disassemble 函数名`**（简写 `disas`）：反汇编指定函数的全部汇编代码。\r\n- **`x/i $pc`**：查看程序计数器（PC）当前指向的**下一条**即将执行的汇编指令。\r\n- **`stepi`**（简写 `si`）：单步执行**一条**汇编指令（遇到 `call` 会钻进去）。\r\n- **`nexti`**（简写 `ni`）：单步执行**一条**汇编指令（遇到 `call` 会直接跳过）。\r\n- **`info registers`**：打印所有通用寄存器的当前值。\r\n- **`set disassembly-flavor intel`**：如果你不习惯 AT&T 语法，可以切换成更常见的 Intel 语法（源操作数在左，目标在右，不带 `%`）。","./articles/Harness__Pi.md":``,"./articles/com__Make.md":`# makefile rule\r
>[!note] overview\r
>target... : prerequisites....\r
>recipe\r
>...\r
>...>\r
\r
### targe :\r
object file  or \`label\`\r
\r
### prerequisetes:\r
\r
### recipe:\r
shell commend\r
\r
## how to work\r
\r
>[!tip] how to work about make\r
>- make会在当前目录下找名字叫“Makefile”或“makefile”的文件。\r
  >  \r
>- 如果找到，它会找文件中的第一个目标文件（target），在上面的例子中，他会找到“edit”这个文件，并把这个文件作为最终的目标文件。\r
  >  \r
>- 如果edit文件不存在，或是edit所依赖的后面的 \`.o\` 文件的文件修改时间要比 \`edit\` 这个文件新，那么，他就会执行后面所定义的命令来生成 \`edit\` 这个文件。\r
  >  \r
>- 如果 \`edit\` 所依赖的 \`.o\` 文件也不存在，那么make会在当前文件中找目标为 \`.o\` 文件的依赖性，如果找到则再根据那一个规则生成 \`.o\` 文件。（这有点像一个堆栈的过程）\r
 >   \r
>- 当然，你的C文件和头文件是存在的啦，于是make会生成 \`.o\` 文件，然后再用 \`.o\` 文件生成make的终极任务，也就是可执行文件 \`edit\` 了。\r
\r
`,"./articles/com__Note.md":`# Quote\r
![[Pasted image 20260506155223.png]]\r
> you can use defferent kind of corlor to difine quit\r
> >[!NOTE] like this\r
> >and you can do something about __callout__\r
> \r
> otherthing\r
> >[!INFO]  so\r
> >\r
 \r
`,"./articles/com__RISC-V.md":`# hash mark \\# \r
\r
# Add and Sub\r
\`\`\`risc-v\r
add x1,x2,x3 \r
x1=x2+x3\r
\r
sub x1,x2,x3\r
x1=x2-x3\r
\`\`\`\r
# temporary register\r
\r
\`\`\`txt\r
you must use a tempoary nanber to come deep leval count\r
\`\`\`\r
# Add i\r
\`addi x1 x2 10\`\r
\r
`,"./articles/com__make and Cmake.md":`# Makefile\r
## step 1\r
\`\`\`make\r
hello:main.cpp\r
	$(CXX) -o hello main.cpp # CXX 内置变量 -> 系统变量\r
	echo "ok"\r
\`\`\`\r
## setp 2\r
\r
`,"./articles/com__opition.md":'# grep\r\n\r\ngrep（全称 Global Regular Expression Print）是 Linux 和 Unix 系统中最核心、最常用的文本搜索工具。它的核心作用是在一个或多个文件中，按照你指定的“模式”（可以是普通字符串，也可以是复杂的正则表达式）查找内容，并把匹配到的行打印出来。\r\n\r\n无论是日常写代码、查服务器日志，还是过滤数据，grep 都是必备的实用技能。以下是它的核心用法速览：\r\n\r\n### 🛠️ 基础语法\r\n\r\n```bash\r\ngrep [选项] "搜索模式" 文件名\r\n```\r\n\r\n### ⭐ 最常用的实战选项\r\n\r\n1. **忽略大小写 (`-i`)**  \r\n    匹配时会忽略英文大小写，比如同时匹配 error、Error 和 ERROR。\r\n    \r\n    ```bash\r\n    grep -i "error" log.txt\r\n    ```\r\n    \r\n2. **显示行号 (`-n`)**  \r\n    在输出结果前加上行号，方便快速定位到文件的具体位置。\r\n    \r\n    ```bash\r\n    grep -n "root" /etc/passwd\r\n    ```\r\n    \r\n3. **统计匹配行数 (`-c`)**  \r\n    不显示具体内容，只输出匹配了多少行，非常适合做数据统计。\r\n    \r\n    ```bash\r\n    grep -c "failed" log.txt\r\n    ```\r\n    \r\n4. **反向匹配/排除 (`-v`)**  \r\n    显示**不包含**指定内容的行。常用于过滤掉配置文件中的注释行（比如以 `#` 开头的行）。\r\n    \r\n    ```bash\r\n    grep -v "#" config.conf\r\n    ```\r\n    \r\n5. **精确匹配整个单词 (`-w`)**  \r\n    只匹配完整的单词。比如搜索 `user`，不会匹配到 `user1` 或 `username`。\r\n    \r\n    ```bash\r\n    grep -w "user" file.txt\r\n    ```\r\n    \r\n6. **递归搜索目录 (`-r`)**  \r\n    在当前目录及其所有子目录的文件中进行搜索，找代码或配置时非常有用。\r\n    \r\n    ```bash\r\n    grep -r "TODO" ./\r\n    ```\r\n    \r\n7. **显示上下文 (`-A / -B / -C`)**  \r\n    查看匹配行周围的内容，排查日志报错时特别好用。\r\n    - `-A 2`：显示匹配行及**后** 2 行\r\n    - `-B 2`：显示匹配行及**前** 2 行\r\n    - `-C 2`：显示匹配行及**前后各** 2 行\r\n\r\n### 🔗 配合管道符 (`|`) 使用\r\n\r\ngrep 经常与其他命令配合使用，用来过滤其他命令的输出结果。\r\n\r\n- **查找特定进程**：`ps aux | grep "nginx"`（只看和 nginx 相关的进程）\r\n- **查找特定端口的连接**：`netstat -tuln | grep ":80"`\r\n\r\n### 🔡 结合正则表达式[[正则表达]]\r\n\r\ngrep 支持强大的正则表达式，可以实现更复杂的匹配：\r\n\r\n- **匹配行首 (`^`)**：`grep "^root" file.txt`（只匹配以 root 开头的行）\r\n- **匹配行尾 (`$`)**：`grep "bash$" /etc/passwd`（只匹配以 bash 结尾的行）\r\n- **匹配任意字符 (`.`)**：`grep "s.n" file.txt`（可以匹配 sun, son, s7n 等）\r\n- **匹配字符集 (`[]`)**：`grep "[0-9]" file.txt`（匹配包含任意数字的行）\r\n',"./articles/com__pipe.md":`>[!note]\r
>man pipe\r
>you can get office form it\r
\r
`,"./articles/com__正则表达.md":`# ^ and &\r
^ is a start at a sentence when ^ is out of   square brackets \r
& is a end at a sentence \r
\r
# ^\r
^ is mean not this singal when is inside of this square brachets\r
\r
\r
\r
`,"./articles/crawlerL__jxau proj.md":`# goal\r
- i need to get information from \r
- https://www.jxau.edu.cn/jsfc.htm\r
- all pages teacher information\r
	- \`name\` : teacher name\r
	- \`url\`   : main information page about this teacher\r
	- \`nest_page\` : class="p_next p_fun"\r
- into detial page to get more information \r
	- intro\r
	- author\r
	- time\r
		+++time{}\r
	`,"./articles/crawlerL__scrapy.md":``,"./articles/linuxP__一段 C 代码是怎么跑起来的？拆解 GCC 编译流程.md":'# 一段 C 代码是怎么跑起来的？拆解 GCC 编译流程\r\n## 1. 先从一个日常疑问说起\r\n你写过这样的程序：\r\n```\r\n#include <stdio.h>\r\nint add(int a, int b) {\r\nreturn a + b;\r\n}\r\nint main(void) {\r\nint x = 3, y = 4;\r\nprintf("sum = %d\\n", add(x, y));\r\nreturn 0;\r\n}\r\n```\r\n然后敲下 `gcc main.c -o main`，程序就跑起来了。但有没有想过：**你写的是人类可读的 C 语言，而 CPU 只认二进制电信号，中间到底发生了什么？**\r\n这篇就把这一步拆开讲清楚，顺便回答两个调试时最常遇到的问题：为什么编译要加 `-g`？为什么调试时建议用 `-O0` 关掉优化？\r\n## 2. GCC 是什么\r\nGCC（GNU Compiler Collection）是 Linux 下最主流的编译器套件，最初支持 C，后来扩展到 C++、Objective-C、Fortran、Ada 等。我们常说的 `gcc` 命令，就是它处理 C 语言的入口。\r\n它不是「一个程序把源码直接变成可执行文件」这么简单，而是一条**流水线**，分成四个阶段：\r\n```\r\n源码 .c  →  预处理  →  编译  →  汇编  →  链接  →  可执行文件\r\n```\r\n## 3. 四个阶段逐个拆\r\n### 阶段一：预处理（Preprocessing）\r\n源码里的 `#include`、`#define`、注释、条件编译，都在这一步处理。\r\n- `#include <stdio.h>`：把标准库头文件的内容**原地展开**到代码里；\r\n- `#define MAX 100`：把所有 `MAX` 替换成 `100`；\r\n- 删掉注释，处理 `#ifdef` 这类条件选择。\r\n对应命令（只做预处理，输出 `.i` 文件）：\r\n```\r\ngcc -E main.c -o main.i\r\n```\r\n可以打开 `main.i` 看一眼，你会发现代码变长了——因为头文件被塞了进来。\r\n### 阶段二：编译（Compilation）\r\n这是最核心的一步：把**预处理后的 C 代码翻译为汇编语言**（汇编是接近机器指令的人类可读形式）。\r\n```\r\ngcc -S main.i -o main.s\r\n```\r\n生成的 `main.s` 就是汇编文本。你笔记里提到的 x86_64 汇编、AT&T 语法，正是在这一步的产物里出现的。\r\n>\r\n> 通俗比喻：C 代码像一份中文草稿，编译阶段相当于把它逐句翻译成「贴近 CPU 方言的中间稿」，还没到最终的电信号。\r\n### 阶段三：汇编（Assembly）\r\n把汇编代码翻译成**机器码**，生成目标文件（object file），Linux 下后缀通常是 `.o`：\r\n```\r\ngcc -c main.s -o main.o\r\n```\r\n`.o` 文件已经是二进制了，但它还**不能直接运行**——因为里面调用的 `printf` 来自标准库，地址还没接上。\r\n### 阶段四：链接（Linking）\r\n把当前目标文件和需要的库（标准库、你自己写的其他 `.o` 文件）拼在一起，确定函数和变量的最终地址，生成可执行文件：\r\n```\r\ngcc main.o -o main\r\n```\r\n多个源文件时常见做法：\r\n```\r\ngcc -c a.c -o a.o\r\ngcc -c b.c -o b.o\r\ngcc a.o b.o -o app\r\n```\r\n>\r\n> 这里能引出一个常被忽略的概念：**静态库**（`.a`，代码直接打包进程序）和**动态库**（`.so`，运行时才加载）。入门阶段先有个印象即可。\r\n## 4. 调试时两个最关键的参数\r\n### `-g`：生成调试信息\r\n默认编译出的程序不包含「源码行号、变量名」这类信息。加 `-g` 后，编译器会把调试信息附进去，GDB 才能告诉你：当前停在第几行、`x` 的值是多少、这个变量对应哪段源码。\r\n```\r\ngcc -g main.c -o main_dbg\r\n```\r\n不加 `-g` 的后果：用 GDB 调试时，看到的可能是一堆反汇编地址，变量名变成 `No symbol`，很难对应回代码。\r\n### `-O0`：关闭优化\r\n编译时编译器可以对代码做优化（合并冗余计算、把变量挪进寄存器、删走「它认为用不到」的代码）。优化级别从 `-O0`（不优化）到 `-O3`（激进优化），另有 `-Os` 偏向体积。\r\n**调试时建议用 `-O0`**，原因很实际：\r\n- 优化后局部变量可能被「优化掉」，你 `print` 时它显示已不存在；\r\n- 代码执行顺序被重排，单步调试会「跳着走」，和源码行对不上；\r\n- 某些临时变量被放进寄存器，看不到预期的内存值。\r\n调试版常见组合：\r\n```\r\ngcc -g -O0 -Wall -Wextra main.c -o main_dbg\r\n```\r\n- `-Wall -Wextra`：打开常见和额外的警告，提醒你潜在问题；\r\n- 正式发布版本再考虑去掉 `-g`、提高优化级别（如 `-O2`），减小体积、提升速度。\r\n## 5. 几个新手常见误区\r\n1. **「能编译通过 = 代码没问题」**：编译只保证语法和链接，不保证逻辑正确；警告（warning）也要认真看。\r\n2. **「调试用发布优化版更准」**：恰恰相反，优化会干扰调试，排查阶段请用 `-g -O0`。\r\n3. **`.o` 文件能直接运行**：不能，它还没经过链接，库函数地址未解析。\r\n4. **`#include` 是把整个库复制进程序**：它只是把头文件展开进源码；真正的实现代码在链接阶段才接到库上。\r\n## 6. 小结一句话\r\n>\r\n> 写好的 C 代码，要经过**预处理 → 编译成汇编 → 汇编成机器码 → 链接成可执行文件**四道工序；调试时记得加 `-g` 保留源码信息、用 `-O0` 关掉优化，才能让 GDB 的行为和你的源码对得上。\r\n## 7. 可以接着聊的延伸方向\r\n- 汇编长什么样：寄存器、栈帧、函数调用约定；\r\n- 链接到底做了什么：符号表、静态库与动态库；\r\n- GDB 实操：断点、单步、查看变量、core dump；\r\n- 多文件项目怎么用 CMake 组织构建。\r\n---\r\n',"./articles/linuxP__同步.md":`# 条件变量\r
![[Pasted image 20260612111824.png]]\r
`,"./articles/linuxP__并发.md":`# 并发Debug\r
\r
>\`info threads #sreach current thread\`\r
>set scheduler-locking on # lock threads on only one \r
\r
## switch one thread\r
\r
>treahs thid\r
\r
\r
# Peterson\r
\r
![[Pasted image 20260615110304.png]]\r
\`T_producer\` : 生产者线程\r
\`mutex_lock\` : 获取锁\r
\`while\` :  检查是否处于临界区域\r
\r
\`cond_wait\` : 释放锁\r
\r
`,"./articles/myproj__data.md":`# Part1: crawl\r
- news_name ->\`title\`\r
- news_url ->\`url\`\r
- news_flow ->\`flow\r
\r
# Part2: Database\r
- \r
>[! note] database\r
>mysql\r
\r
>[! node] OVERVIEW\r
>\`\`\`\r
> apt install mysql-server\r
>\`\`\`\r
>\r
\r
`,"./articles/myproj__full stack.md":"# create a server by npx\r\n```zsh\r\nnpx json-server --port 3001 data.json\r\n```\r\n","./articles/roadmap__GDB 实操：断点、观察点与 core dump.md":"# GDB 实操：断点、观察点与 core dump\r\n\r\n> 对应路线：进阶层 · GDB 调试实操（部分覆盖 → 补齐）\r\n> 分工：站内《gcc》已讲 `-g` / `-O0` 为什么必须加，《并发》讲多线程调试，《汇编》讲指令速查，本篇都不重复，只补**从加载程序到事后分析的一次完整流程**。\r\n\r\n## 1. 准备工作（已有笔记，此处只列命令）\r\n\r\n```bash\r\ngcc -g -O0 -Wall main.c -o main\r\ngdb -q ./main\r\n```\r\n\r\n`-g` 让调试器能把机器地址对应回源码行和变量名，`-O0` 阻止变量被优化掉、单步跳过源码行。原因见《gcc》。\r\n\r\n## 2. 停在哪：断点与运行控制\r\n\r\n```text\r\n(gdb) break main            # 函数入口\r\n(gdb) break main.c:12       # 指定行\r\n(gdb) run                   # 启动（可带命令行参数）\r\n(gdb) next                  # 单步，遇到函数调用不进去\r\n(gdb) step                  # 单步，进入函数内部\r\n(gdb) finish                # 一路执行到当前函数返回\r\n(gdb) continue              # 继续跑到下一个断点\r\n```\r\n\r\n`next` 和 `step` 的区别是新手最常卡住的地方：想看库函数内部用 `step`，只想看自己代码用 `next`，否则会一头扎进 `printf` 的实现里。\r\n\r\n## 3. 看什么：值、栈与汇编\r\n\r\n```text\r\n(gdb) print x               # 变量值\r\n(gdb) print/x x             # 十六进制\r\n(gdb) info locals           # 当前帧全部局部变量\r\n(gdb) bt                    # 调用栈：谁调用了我\r\n(gdb) frame 1               # 切到上一层栈帧\r\n(gdb) disassemble /m main   # 源码与汇编混排\r\n```\r\n\r\n`bt`（backtrace）在定位崩溃时几乎是第一命令：它直接告诉你崩在哪个函数、由哪条调用链走到这里。\r\n\r\n## 4. 谁改了它：观察点\r\n\r\n「变量明明初始化过，怎么变成 0 了」这类问题，靠单步一步步找非常慢。观察点让 CPU 在该内存被写时自动停下：\r\n\r\n```text\r\n(gdb) watch x               # x 被改写时停\r\n(gdb) rwatch x              # 被读取时停\r\n(gdb) awatch x              # 读写都停\r\n(gdb) info watchpoints\r\n```\r\n\r\n注意观察点依赖硬件支持，且会让程序明显变慢；定位到写入点后及时 `delete` 掉。\r\n\r\n## 5. 事后调试：core dump\r\n\r\n程序在现场崩了、没法重跑时，可以让系统留一份内存快照：\r\n\r\n```bash\r\nulimit -c unlimited         # 允许生成 core（仅当前会话）\r\n./main                      # 崩溃后得到 core 文件\r\ngdb -q ./main core          # 载入快照\r\n```\r\n\r\n进 GDB 后照样用 `bt`、`info locals`、`print`，就像崩溃那一刻现场还在。系统把 core 写到哪里由 `/proc/sys/kernel/core_pattern` 决定，很多发行版默认交给 `systemd-coredump`，这时用 `coredumpctl list` / `coredumpctl gdb` 取回。\r\n\r\n## 小结\r\n\r\n一次调试就是三问：**停在哪**（break / step）、**看到了什么**（print / bt / disassemble）、**是谁改的**（watch / core dump）。多线程场景再叠加《并发》里的 `info threads` 与 `scheduler-locking` 即可。\r\n","./articles/roadmap__LSP 是怎么让编辑器懂代码的.md":`# LSP 是怎么让编辑器懂代码的\r
\r
> 对应路线：高阶层 · LSP 与编辑器原理（部分覆盖 → 补齐）\r
> 分工：站内《Vim光标移动与跳转速查》讲 \`gd\` 等**按键怎么用**，本篇不重复快捷键，只讲按下之后**谁在后台干活**：语言服务器、JSON-RPC 与符号索引。\r
\r
## 1. 一个问题：每个编辑器都要重写一遍 C 解析器吗\r
\r
跳转定义、补全、实时报错，本质上都需要「理解这门语言」。如果 VS Code、Vim、Emacs 各自实现一套 C/C++ 解析器，既重复又容易行为不一致。\r
\r
LSP（Language Server Protocol）把这件事拆成两边：\r
\r
\`\`\`\r
编辑器（client）  ← JSON-RPC over stdin/stdout →  语言服务器（server）\r
  负责显示、光标、快捷键                          负责解析语法树、建符号索引\r
\`\`\`\r
\r
编辑器只管「用户把光标放在第 9 行第 6 列，问这里定义在哪」，服务器只管「查索引，回一个文件位置和行列号」。协议是标准，于是**同一个 clangd 可以同时服务 VS Code、Neovim、Emacs**。\r
\r
## 2. 一次跳转背后发了什么\r
\r
一个简化过的请求（换行只是便于阅读）：\r
\r
\`\`\`json\r
{"jsonrpc":"2.0","id":1,"method":"textDocument/definition",\r
 "params":{"textDocument":{"uri":"file:///home/me/main.c"},\r
           "position":{"line":9,"character":6}}}\r
\`\`\`\r
\r
服务器回：\r
\r
\`\`\`json\r
{"jsonrpc":"2.0","id":1,\r
 "result":{"uri":"file:///home/me/add.h","range":{"start":{"line":3,"character":4},\r
                                                  "end":{"line":3,"character":7}}}}\r
\`\`\`\r
\r
编辑器拿到 \`uri + range\`，把光标挪过去 —— 一次 \`gd\` 就完成了。日常还有三类主要消息：\r
\r
| 能力 | 方法 | 触发时机 |\r
|---|---|---|\r
| 跳转定义 | \`textDocument/definition\` | \`gd\` / F12 |\r
| 补全 | \`textDocument/completion\` | 敲字符时 |\r
| 诊断（红波浪线） | \`publishDiagnostics\` | 文件保存 / 内容变更 |\r
\r
客户端还会用 \`textDocument/didChange\` 把每次改动同步给服务器，服务器增量更新自己的语法树。\r
\r
## 3. 为什么补全有时准、有时不准\r
\r
- **索引还没建完**：大项目第一次打开，服务器要解析全部头文件与依赖，索引完成前列出的符号不全 —— 这就是「为什么要等一会儿」；\r
- **语法树不完整**：代码写到一半括号没闭合，解析器只能做容错恢复，猜测自然不准；\r
- **编译参数没给对**：C/C++ 靠 \`compile_commands.json\`（或 \`c_cpp_properties.json\`）才知道头文件路径和宏定义，缺了它就找不到自定义头文件；\r
- **动态特性**：宏、模板、反射、运行时生成的成员，静态分析本来就无法完全确定。\r
\r
## 4. 动手观察\r
\r
\`\`\`bash\r
# 多数编辑器能打开 LSP 日志，例如 Neovim\r
:LspLog\r
\`\`\`\r
\r
日志里就是一长串 \`didOpen\` / \`didChange\` / \`completion\` 的 JSON-RPC 报文，对照着看，比读文档更直观。\r
\r
## 小结\r
\r
LSP 的价值不在某个功能，而在**把「编辑器」和「语言理解」解耦**：编辑器负责交互，语言服务器维护语法树与符号索引，两者用 JSON-RPC 说话。理解了这层，回到《Vim光标移动与跳转速查》里的快捷键，就知道每次按键背后都有一次协议往返。\r
`,"./articles/roadmap__STM32 外设入门：时钟、GPIO 与三种开发方式.md":`# STM32 外设入门：时钟、GPIO 与三种开发方式\r
\r
> 对应路线：进阶层 · 单片机与外设基础（原本待补充 → 新建）\r
> 前置：站内《Pi》只是带「嵌入式」标签的速记，本篇补 MCU 的通用模型；交叉编译环境见《交叉编译》。\r
\r
## 1. 一颗芯片里有什么\r
\r
MCU（如 STM32）把 CPU 内核、Flash（存程序）、RAM（存数据）和一堆外设**集成在同一颗芯片**上，都挂在内部总线上。外设的控制寄存器被映射到内存地址里，所以「操作硬件」在 C 里看起来就是「读写某个地址」：\r
\r
\`\`\`c\r
/* 示意：把 GPIOD 第 12 脚设为输出并翻转（F4 系列） */\r
RCC->AHB1ENR |= (1u << 3);                 /* ① 开 GPIOD 的时钟 */\r
GPIOD->MODER &= ~(3u << (12 * 2));\r
GPIOD->MODER |=  (1u << (12 * 2));         /* ② 配成输出模式 */\r
GPIOD->ODR   ^=  (1u << 12);               /* ③ 写数据，灯翻转 */\r
\`\`\`\r
\r
## 2. 为什么第一步永远是「开时钟」\r
\r
外设默认是断电断时钟的（省电）。不给时钟，寄存器读回来全是 0、写了也不生效 —— 这是新手点灯失败的第一大原因。所以任何外设的固定套路都是：\r
\r
**开时钟（RCC） → 配引脚/模式 → 读写数据或使能中断。**\r
\r
## 3. 入门之后的三类外设\r
\r
| 外设 | 解决什么问题 | 关键概念 |\r
|---|---|---|\r
| GPIO | 单个引脚的输入/输出 | 模式、上下拉、速度、复用功能 |\r
| 中断 EXTI | 事件来了才处理，别一直轮询 | 优先级、中断服务程序、清标志 |\r
| 定时器 TIM | 精确计时、PWM、输入捕获 | 预分频、重装载、比较寄存器 |\r
| UART / I2C / SPI | 和传感器、上位机通信 | 波特率 / 地址 / 片选与时序 |\r
\r
中断为什么必须写得很短、标志为什么要清，见《中断与实时性》。\r
\r
## 4. 三种开发方式怎么选\r
\r
| 方式 | 写法 | 优点 | 代价 |\r
|---|---|---|---|\r
| 直接读写寄存器 | \`RCC->AHB1ENR \\|= ...\` | 最透明、体积最小、最能看懂手册 | 换芯片要全部重写 |\r
| 标准外设库 | \`GPIO_Init(...)\` | 比寄存器省事，仍贴近硬件 | 老系列为主，维护渐少 |\r
| HAL / CubeMX | \`HAL_GPIO_TogglePin(...)\` | 图形化配置、跨系列移植容易 | 抽象层厚、代码量大、藏细节 |\r
\r
学习建议：**先用寄存器版点一次灯**（搞清楚时钟和模式位），再切到 HAL 做项目，这样既懂原理又有效率。全自动生成的初始化代码也值得回头对照一遍寄存器手册。\r
\r
## 5. 和 PC 编程最大的不同\r
\r
- 没有操作系统兜底：没有 \`printf\` 输出到屏幕，通常要重定向到串口；\r
- 没有「程序结束」：\`main\` 里是 \`for(;;)\` 死循环，退出即跑飞；\r
- 资源以 KB 计：栈、堆都要在链接脚本里安排好，见《链接器与重定位》；\r
- 编译出来的不是本机程序：需要交叉工具链，见《交叉编译》。\r
\r
## 小结\r
\r
把所有外设都归到「开时钟 → 配寄存器 → 读写数据 / 处理中断」这一条套路里，换个型号也只是换寄存器名字。真正决定项目能不能实时响应的，是下一篇《中断与实时性》。\r
`,"./articles/roadmap__Shell 与环境变量：PATH、export 与持久化.md":`# Shell 与环境变量：PATH、export 与持久化\r
\r
> 对应路线：入门层 · Shell 与环境变量（部分覆盖 → 补齐）\r
> 分工：站内《claude》笔记演示过「改一个变量让工具换服务地址」的用法，本篇不重复那部分，只补变量本身**怎么被找到、传给谁、能活多久**。\r
\r
## 1. Shell 到底在做什么\r
\r
你在终端敲 \`gcc main.c\`，真正干活的不是终端窗口，而是 Shell（bash / zsh）：它把这一行拆成命令名和参数，然后去一个**目录清单**里找同名可执行文件。这个清单就是 \`PATH\`。\r
\r
\`\`\`bash\r
echo "$PATH"\r
type gcc          # 告诉我最终找到的是哪个文件\r
which gcc         # 老写法，作用相近\r
\`\`\`\r
\r
\`PATH\` 用冒号分隔目录，从左往右找，先命中先用。所以「装完程序为什么要配环境变量」的答案很直接：程序在 \`/opt/foo/bin\` 里，但这个目录不在 \`PATH\` 里，Shell 就找不到它。\r
\r
## 2. 局部变量与环境变量：差一个 export\r
\r
Shell 里的变量分两种命运：\r
\r
\`\`\`bash\r
MY_VAR=hello                 # 只在当前 Shell 里可见\r
bash -c 'echo "[$MY_VAR]"'   # 输出 []，子进程拿不到\r
\r
export MY_VAR=hello          # 进入「环境表」，会传给子进程\r
bash -c 'echo "[$MY_VAR]"'   # 输出 [hello]\r
\`\`\`\r
\r
\`export\` 不是「设置一个变量」，而是给变量打上「随子进程传递」的标记。C 程序里用 \`getenv("MY_VAR")\` 读到的，就是这份被继承过来的环境表 —— 这也是命令行 AI 工具能通过环境变量换配置的底层原因。\r
\r
## 3. 为什么关掉终端就没了\r
\r
环境变量是**进程属性**，父进程把它复制给子进程，不会写回磁盘。于是作用范围分三层：\r
\r
| 写法 | 生效范围 |\r
|---|---|\r
| 当前命令行 \`export A=1\` | 当前 Shell 及其子进程，关掉就没 |\r
| \`~/.bashrc\` / \`~/.zshrc\` | 之后每次开交互式 Shell 都会读 |\r
| \`~/.profile\` / \`~/.bash_profile\` | 登录时读一次，适合放 \`PATH\` |\r
\r
改完配置文件不会自动作用于已经开着的窗口，用 \`source\` 重新加载：\r
\r
\`\`\`bash\r
echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc\r
source ~/.bashrc\r
\`\`\`\r
\r
## 4. 最容易踩的两个坑\r
\r
- **覆盖而不是追加**：写成 \`PATH=/opt/foo/bin\` 会让 \`ls\`、\`gcc\` 全部消失；正确写法一定带上原来的 \`"$PATH"\`。\r
- **路径写在末尾**：\`PATH="$PATH:$HOME/bin"\` 意味着系统目录优先，同名命令会被系统版本抢先；想让自己的版本优先就放前面。\r
\r
## 小结\r
\r
记住三件事就够了：\`PATH\` 决定**去哪找**，\`export\` 决定**传给谁**，配置文件决定**能活多久**。理解了这三层，再看任何「请配置环境变量」的安装文档都不会懵。\r
`,"./articles/roadmap__sed 与 awk：按行替换和按列统计.md":`# sed 与 awk：按行替换和按列统计\r
\r
> 对应路线：入门层 · 文本三件套与管道（部分覆盖 → 补齐）\r
> 分工：站内《opition》讲 grep 找内容、《pipe》讲管道、《正则表达》讲正则语法，本篇一律不重复，只补**sed 做替换**与 **awk 按列处理**这两块空缺。\r
\r
## 1. 三件套的分工\r
\r
| 工具 | 擅长 | 典型动作 |\r
|---|---|---|\r
| grep | 找**哪些行** | 过滤 |\r
| sed | 对**行内文本**做替换/删除 | 改写 |\r
| awk | 把行**拆成列**再计算 | 统计 |\r
\r
三者用 \`|\` 串起来，就是终端里处理日志的标准流水线。\r
\r
## 2. sed： substitution 是核心\r
\r
\`\`\`bash\r
sed 's/foo/bar/g'  file.txt        # 每行所有 foo → bar（去掉 g 只换第一个）\r
sed '2,5s/^/# /'  file.txt         # 只给第 2–5 行加注释前缀\r
sed -n '10,20p'    file.txt        # 安静模式，只打印 10–20 行\r
sed '/^$/d'        file.txt        # 删空行\r
\`\`\`\r
\r
格式是 \`地址 + 动作\`，\`s/旧/新/标志\` 里的 \`/\` 只是惯用分隔符，遇到路径可以换成 \`s|/old|/new|g\`。\r
\r
\`-i\` 会直接改原文件，初学建议先不加、确认输出对了再写回：\r
\r
\`\`\`bash\r
sed 's/foo/bar/g' file.txt > file.new && mv file.new file.txt\r
\`\`\`\r
\r
## 3. awk：把每一行当成一排格子\r
\r
awk 自动按空白把每行切成字段：\`$1\` 第一列、\`$2\` 第二列、\`$NF\` 最后一列、\`$0\` 整行、\`NR\` 当前行号。\r
\r
\`\`\`bash\r
awk -F',' '{print $1, $3}' data.csv            # 逗号分隔，取第 1、3 列\r
awk '$3 > 90 {print $1, $3}' scores.txt       # 条件筛选\r
awk '{sum += $2} END {print sum}' data.txt    # 第 2 列求和\r
\`\`\`\r
\r
\`BEGIN{}\` 在处理前跑一次（打印表头、初始化），\`END{}\` 在所有行读完后跑一次（输出汇总），这是 awk 能当「小型报表工具」的原因。\r
\r
## 4. 组合起来看日志\r
\r
\`\`\`bash\r
# 找出含 ERROR 的行，取第 4 列（模块名），统计各模块出现次数\r
grep 'ERROR' app.log | awk '{print $4}' | sort | uniq -c | sort -nr | head\r
\r
# 一步到位：awk 自带哈希表，连 sort 都省了\r
awk '/ERROR/ {cnt[$4]++} END {for (m in cnt) print cnt[m], m}' app.log\r
\`\`\`\r
\r
## 小结\r
\r
grep 负责「留下哪几行」，sed 负责「这几行里改点什么」，awk 负责「改完按列算一算」。正则语法请看《正则表达》，管道语义请看《pipe》，本篇只把缺的两件工具补齐。\r
`,"./articles/roadmap__中断与实时性：ISR 为什么要短.md":`# 中断与实时性：ISR 为什么要短\r
\r
> 对应路线：高阶层 · 中断与实时性（原本待补充 → 新建）\r
> 前置：与《STM32 外设入门》成对 —— 那篇讲外设怎么配，本篇讲**事件来了以后怎么不拖垮系统**。\r
\r
## 1. 中断是什么\r
\r
主循环本来按顺序跑，某个事件（定时器到点、串口收到一字节、按键按下）发生时，硬件打断 CPU，保存现场后跳到**中断向量表**里对应的入口，执行中断服务程序（ISR），完事再回到原来那条指令继续。\r
\r
\`\`\`c\r
volatile uint32_t ticks;         /* ISR 会改，别让编译器优化掉 */\r
volatile uint8_t  adc_ready;\r
\r
void TIM2_IRQHandler(void) {\r
    if (TIM2->SR & TIM_SR_UIF) {\r
        TIM2->SR &= ~TIM_SR_UIF;  /* ① 先清中断标志 */\r
        ticks++;\r
        adc_ready = 1;            /* ② 只置个标志 */\r
    }\r
}\r
\r
int main(void) {\r
    for (;;) {\r
        if (adc_ready) {\r
            adc_ready = 0;       /* ③ 重活放主循环做 */\r
            process_adc();\r
        }\r
    }\r
}\r
\`\`\`\r
\r
这就是常说的「上半部记下来，下半部算完」。\r
\r
## 2. 为什么 ISR 必须短\r
\r
- **关中断期间其它事件会丢**：同级中断通常被屏蔽，处理太久，UART 的下一个字节就到了却被覆盖；\r
- **抖动不可控**：电机控制、PWM 采样要求每次响应间隔稳定，ISR 里做浮点运算或打印，间隔必然忽长忽短；\r
- **优先级与嵌套**：高优先级可以打断低优先级，但嵌套会吃栈，深了就危险。\r
\r
所以 ISR 里**不要**：\`printf\` / 串口阻塞发送、软件延时、\`malloc\`、等待锁或任何可能阻塞的调用。\r
\r
## 3. 三个高频坑\r
\r
1. **忘了清标志**：退出后硬件认为中断还没处理，立刻再次进入，系统看起来像「卡死」；\r
2. **共享数据没加 \`volatile\`**：主循环读 \`adc_ready\` 时编译器可能把值缓存进寄存器，永远看不到 ISR 的修改；\r
3. **把 \`volatile\` 当原子锁**：它只阻止编译器优化，不保证「读-改-写」不被打断。多字节计数在主循环里读时仍可能被 ISR 改到一半，需要短暂关中断或用原子操作保护**临界区**：\r
\r
\`\`\`c\r
uint32_t snapshot;\r
__disable_irq();                 /* 进入临界区 */\r
snapshot = ticks;\r
__enable_irq();                  /* 尽快退出 */\r
\`\`\`\r
\r
## 4. 中断向量表与优先级\r
\r
向量表是「事件号 → 处理函数地址」的数组，启动代码把它放在 Flash 起始处（链接脚本里安排，见《链接器与重定位》）。优先级分组决定抢占关系与子优先级：抢占优先级高的能打断低的，同级只按子优先级排队、不互相打断。\r
\r
排查思路：中断没进 → 查时钟/使能位/向量表；进了但重复进 → 查标志清除；数据偶尔错 → 查 \`volatile\` 与临界区。\r
\r
## 小结\r
\r
一句话原则：**ISR 只做「必须立刻做」的最小动作**（清标志、记数据、置标志），把计算和 I/O 留给主循环或任务队列。配外设看《STM32 外设入门》，看编译器为什么会把变量优化掉，可回头对照《GCC 常用参数》里的 \`-O0\` 与站内《gcc》笔记。\r
`,"./articles/roadmap__交叉编译：目标三元组与 sysroot.md":`# 交叉编译：目标三元组与 sysroot\r
\r
> 对应路线：进阶层 · 交叉编译（部分覆盖 → 补齐）\r
> 分工：站内《CMake-理解与实践》已经写了 toolchain file 怎么配 STM32 工程，本篇不重复 CMake 语法，只补它背后两个概念：**目标三元组**和 **sysroot**。\r
\r
## 1. 为什么不能直接用本机的 gcc\r
\r
在 x86 PC 上敲 \`gcc\`，产出的是 x86 指令、链接的是本机的 glibc，放到 ARM 开发板上既跑不了也找不到库。交叉编译就是：**在 A 机器上，生成能在 B 机器上跑的代码**。于是同一个构建过程出现三个角色：\r
\r
| 角色 | 含义 | 例子 |\r
|---|---|---|\r
| build | 实际跑编译器的机器 | x86_64-linux-gnu |\r
| host | 产出程序将来运行的机器 | arm-none-eabi |\r
| target | 编译器本身生成代码的目标（通常等于 host） | 同上 |\r
\r
工具链名字里的 \`arm-none-eabi\` 就是**目标三元组** \`arch-vendor-os\`：架构 arm、无特定厂商、无操作系统（裸机 EABI）。对比一下本机：\r
\r
\`\`\`bash\r
gcc -dumpmachine                 # x86_64-linux-gnu\r
arm-none-eabi-gcc -dumpmachine  # arm-none-eabi\r
\`\`\`\r
\r
## 2. sysroot：目标系统的「根目录镜像」\r
\r
编译器不只要换指令，还要换**头文件和库**。目标板的 libc、启动文件、内核头文件不可能从宿主机 \`/usr/include\` 里拿，所以工具链会带一份目录树，约定成「假想的目标根」：\r
\r
\`\`\`\r
/opt/arm/sysroot/\r
├── usr/include/stdio.h\r
├── usr/lib/libc.a\r
└── lib/ldscripts/...\r
\`\`\`\r
\r
通过 \`--sysroot\` 告诉编译器「把这里当成 \`/\`」：\r
\r
\`\`\`bash\r
arm-none-eabi-gcc --sysroot=/opt/arm/sysroot \\\r
  -mcpu=cortex-m4 -mthumb -c main.c -o main.o\r
\`\`\`\r
\r
CMake 的 toolchain file 里那些 \`CMAKE_SYSROOT\`、\`CMAKE_C_COMPILER\` 设置，本质就是把「换编译器 + 换 sysroot + 加架构参数」写成可复用的一个文件，见《CMake-理解与实践》。\r
\r
## 3. 怎么确认没编错\r
\r
\`\`\`bash\r
file main.o\r
readelf -h main.o | grep -E 'Class|Machine'\r
arm-none-eabi-nm main.o | head\r
\`\`\`\r
\r
\`Machine\` 显示 \`ARM\` 而不是 \`Advanced Micro Devices X86-64\`，说明这一步对了。若运行时报「找不到动态库」，多半是 sysroot 只配了链接期、目标板上却没有对应的运行库 —— 裸机工程通常直接用静态链接避开这个问题。\r
\r
## 4. 常见困惑\r
\r
- **不是模拟器**：交叉编译只负责生成，验证要靠真机或 QEMU。\r
- **链接脚本**：裸机没有操作系统帮你安排段地址，Flash / RAM 放哪里由链接脚本决定，见《链接器与重定位》。\r
- **别和本机工具链混用**：\`ar\`、\`objdump\`、\`gdb\` 都要用带前缀的那一套（\`arm-none-eabi-objdump\`）。\r
\r
## 小结\r
\r
交叉编译 = 换一套「知道目标架构」的编译器 + 换一份「属于目标系统」的头文件与库 + 用对的架构参数。三元组描述目标是谁，sysroot 提供目标的东西，CMake toolchain file 只是把这三件事打包。\r
`,"./articles/roadmap__从加电到 systemd：initramfs 为什么存在.md":`# 从加电到 systemd：initramfs 为什么存在\r
\r
> 对应路线：高阶层 · initramfs 与启动流程（部分覆盖 → 补齐）\r
> 分工：站内《lsinitramfs》已经把列内容、解包工具讲清楚了，本篇不重复工具用法，只回答「**为什么需要这么个临时的根**」，并把完整启动链串起来。\r
\r
## 1. 一条完整的启动链\r
\r
\`\`\`\r
UEFI / BIOS\r
   ↓ 找到启动设备、加载引导器\r
GRUB（读配置，把 vmlinuz 与 initrd 一起载入内存）\r
   ↓ 交出控制权，传入 cmdline\r
内核解压、初始化内存与 CPU\r
   ↓\r
解包 initramfs 到内存里的 tmpfs，执行其中的 /init\r
   ↓（加载磁盘 / 文件系统 / LVM / 加密所需驱动模块）\r
挂载真实根分区\r
   ↓ switch_root\r
/sbin/init（systemd）→ 拉起各项服务 → 登录界面\r
\`\`\`\r
\r
## 2. 那个「鸡生蛋」问题\r
\r
真实根分区往往在 NVMe / RAID / LVM / 加密卷上，读它需要先有对应驱动；可这些驱动是**内核模块**，模块文件又存放在真实根分区的 \`/lib/modules\` 里。两边互相等，机器就卡住了。\r
\r
解法是塞一个**不依赖任何磁盘驱动**的小环境进内存：内核启动时把随镜像带来的 cpio 包解到 tmpfs（tmpfs 是纯内存，不需要驱动），里面放着必要的模块和一个 \`/init\` 脚本。脚本按 \`modprobe\` 把驱动装上，找到并挂载真实根，然后 \`switch_root\` 把「根」从这里换过去，最后执行真正的 init。\r
\r
一句话：**initramfs 不是「一个小型 Linux 系统」，它是内核与真实根之间的一次接力**。\r
\r
## 3. 现场怎么看\r
\r
\`\`\`bash\r
uname -r\r
lsinitramfs /boot/initrd.img-$(uname -r) | head -20\r
dmesg | grep -i -E 'initramfs|switch_root' | head\r
\`\`\`\r
\r
\`lsinitramfs\` 会列出里面的目录树，通常能看到 \`bin/\`、\`lib/modules/\`、\`scripts/\`、\`init\`；命令细节见《lsinitramfs》。若想整包解开到目录里慢慢看，用 \`unmkinitramfs\`。\r
\r
\`dmesg\` 里能看到内核「Unpacking initramfs」以及后续挂载根分区的日志，排查启动失败时非常有用。\r
\r
## 4. 常见故障与对应环节\r
\r
| 现象 | 多半卡在哪 |\r
|---|---|\r
| 找不到根设备、进 initramfs shell | 缺磁盘/文件系统驱动，或 cmdline 里 root= 不对 |\r
| 根能挂上但服务起不来 | switch_root 之后，systemd 阶段 |\r
| 改了驱动模块后仍不生效 | 忘了重新生成 initrd（\`update-initramfs -u\` / \`dracut -f\`） |\r
\r
## 小结\r
\r
把 initramfs 放进整条链里看，它的定位就清楚了：引导器负责把内核和「一小包驱动」搬进内存，内核靠这包驱动摸到真实磁盘，之后 systemd 才登场。工具层面的列内容 / 解包，交给《lsinitramfs》；打包与压缩的区别，见《归档与压缩》。\r
`,"./articles/roadmap__函数调用与栈帧：参数、返回地址与 System V AMD64.md":`# 函数调用与栈帧：参数、返回地址与 System V AMD64\r
\r
> 对应路线：进阶层 · 函数调用与栈帧（原本待补充 → 新建）\r
> 前置：站内《汇编》给了寄存器名单，本篇讲这些寄存器在一次函数调用里**怎么协作**；地址空间的全局图见《进程地址空间四段式》。\r
\r
## 1. 一次调用发生了什么\r
\r
\`\`\`c\r
long sum3(long a, long b, long c) { return a + b + c; }\r
int main(void) { return (int)sum3(1, 2, 3); }\r
\`\`\`\r
\r
\`main\` 调用 \`sum3\` 时，CPU 做三件事：把参数放到约定位置 → 执行 \`call\`（把**下一条指令的地址**压进栈并跳转）→ 被调函数建立自己的**栈帧**。栈从高地址向低地址生长，帧的典型布局：\r
\r
\`\`\`\r
高地址\r
┌────────────────────┐\r
│ 调用者 main 的帧    │\r
├────────────────────┤\r
│ 第 7 个及以后的参数 │  （前 6 个走寄存器，其余才压栈）\r
├────────────────────┤\r
│ 返回地址            │ ← call 指令自动压入\r
├────────────────────┤\r
│ 旧的 rbp            │ ← push rbp\r
├────────────────────┤  ← 新的 rbp 指向这里\r
│ 局部变量 / 暂存     │ ← rsp 继续下移\r
└────────────────────┘\r
低地址\r
\`\`\`\r
\r
\`rsp\` 永远指着栈顶，\`rbp\` 是这一帧的「基准锚点」，所以变量总能写成 \`[rbp-4]\` 这种固定偏移，哪怕 \`rsp\` 中途因为压栈而变化。\r
\r
## 2. System V AMD64 调用约定\r
\r
Linux / macOS 上 x86-64 的通用规则：\r
\r
| 用途 | 位置 |\r
|---|---|\r
| 前 6 个整型/指针参数 | \`rdi\` \`rsi\` \`rdx\` \`rcx\` \`r8\` \`r9\` |\r
| 浮点参数 | \`xmm0\`–\`xmm7\` |\r
| 返回值 | \`rax\`（128 位用 \`rdx:rax\`） |\r
| 更多参数 | 压栈 |\r
\r
\`\`\`asm\r
# gcc -O0 下 sum3 的关键几行（Intel 语法）\r
mov    [rbp-0x8], rdi     ; a\r
mov    [rbp-0x10], rsi    ; b\r
mov    [rbp-0x18], rdx    ; c\r
mov    rax, [rbp-0x8]\r
add    rax, [rbp-0x10]\r
add    rax, [rbp-0x18]    ; 结果在 rax\r
\`\`\`\r
\r
细节还有两条：调用前 \`rsp\` 需按 **16 字节对齐**（为了 SSE 指令）；\`rbp\` 下方 128 字节是**红区（red zone）**，叶子函数可以不调整 \`rsp\` 就直接用，但中断/信号会占用它，别随手存长期数据。\r
\r
## 3. 用 GDB 现场看\r
\r
\`\`\`text\r
(gdb) break sum3\r
(gdb) run\r
(gdb) info frame          # 显示当前帧地址、上一帧的 rbp / 返回地址\r
(gdb) info registers rdi rsi rdx rsp rbp\r
(gdb) x/8gx $rsp          # 直接看栈上的原始 8 个字\r
(gdb) bt                  # 沿 rbp 链回溯调用栈\r
\`\`\`\r
\r
\`bt\` 之所以能一层层列出调用关系，靠的就是每帧开头保存的那份「旧 rbp」和返回地址形成的链。\r
\r
## 4. 为什么递归会栈溢出\r
\r
每次递归调用都新压一帧，深度越大累计越多，最终碰到系统给栈划定的边界（\`ulimit -s\`，常见 8 MB）就触发段错误。同理，局部数组越界写到返回地址那格，函数 \`ret\` 时会跳到不该去的地方 —— 见《栈溢出与三种防护》。\r
\r
## 小结\r
\r
把「栈帧 = 参数 + 返回地址 + 旧 rbp + 局部变量」这张图记住，调用约定、反汇编阅读、栈溢出、core dump 分析就都串起来了。编译链接层面的地址怎么被改写，见《链接器与重定位》。\r
`,"./articles/roadmap__包管理器：依赖树、版本约束与锁文件.md":`# 包管理器：依赖树、版本约束与锁文件\r
\r
> 对应路线：入门层 · 包管理器（部分覆盖 → 补齐）\r
> 分工：站内《yolov10》讲 Conda 环境怎么用，《claude》讲 \`npm install\` 的安装命令，本篇不重复操作步骤，只讲**为什么装一个包会带出一堆、版本冲突怎么来、锁文件解决什么**。\r
\r
## 1. 仓库与依赖树\r
\r
包管理器本质上做两件事：从**仓库**（npm registry、PyPI、apt 源）取回包，读包自带的元数据，把它的依赖也一并取回。依赖会层层展开成一棵树：\r
\r
\`\`\`\r
my-app\r
├── A@1.0  →  X@^2.0\r
└── B@3.0  →  X@^1.5\r
\`\`\`\r
\r
「装一个包带出一堆」不是管理器在乱装，而是这棵树的传递闭包。用下面的命令可以把树打印出来：\r
\r
\`\`\`bash\r
npm ls lodash\r
pipdeptree -p requests        # Python 侧查看依赖树\r
\`\`\`\r
\r
## 2. 版本约束不是「装某个版本」\r
\r
元数据里写的通常是**范围**而不是固定版本：\`^1.2.3\` 允许 \`1.x\` 内向后兼容的更新，\`~1.2.3\` 只允许补丁号变化，\`>=2,<3\` 是显式区间。语义化版本 \`主.次.补丁\` 让范围有意义：改主版本号才允许不兼容。\r
\r
于是同一个 \`package.json\`，今天装和半年后装，解析出的具体版本可能不同 —— 这就是「我这儿能跑、你那儿跑不起来」的根源。\r
\r
## 3. 冲突是怎么产生的\r
\r
上面那棵树里，A 要 \`X@2.x\`，B 要 \`X@1.x\`。如果两者在同一份扁平依赖里只能存在一个版本，就无法同时满足。不同生态的选择不一样：\r
\r
- npm / pnpm：允许**嵌套安装**，把不同版本放在各自的子目录里，代价是体积和重复；\r
- Python / apt：倾向全局唯一版本，解析失败就直接报冲突，需要靠虚拟环境隔离（这正是 Conda / venv 存在的理由，见《yolov10》）。\r
\r
## 4. 锁文件把「解析结果」固定下来\r
\r
锁文件（\`package-lock.json\`、\`pnpm-lock.yaml\`、\`requirements.txt\` 的固定版本写法）记录的不是你写的范围，而是**上次实际解析出的每个包的确切版本与校验值**。\r
\r
\`\`\`bash\r
npm install        # 按范围解析，可能更新锁文件\r
npm ci             # 严格按锁文件安装，锁文件不一致直接报错\r
pip freeze > requirements.txt\r
\`\`\`\r
\r
所以团队和 CI 应该用 \`npm ci\` 这类命令：它保证「同一份锁文件 → 同一棵树」，而不是「同一份清单 → 看运气」。\r
\r
## 小结\r
\r
四个词串起来：仓库提供包、依赖树描述传递关系、版本约束给出可接受范围、锁文件把一次解析结果冻结下来。之后再看「版本冲突」「依赖地狱」，就都是在处理这四者的排列组合。\r
`,"./articles/roadmap__归档与压缩：tar、cpio 与 gzip 的分工.md":`# 归档与压缩：tar、cpio 与 gzip 的分工\r
\r
> 对应路线：进阶层 · cpio/tar 归档（部分覆盖 → 补齐）\r
> 分工：站内《lsinitramfs》讲的是列出 / 解包 initramfs 的工具用法，本篇不重复命令清单，只讲**打包与压缩是两件不同的事**，以及 initramfs 为什么偏偏选 cpio。\r
\r
## 1. 一个最常见的误解\r
\r
- **归档（archive）**：把一堆文件、目录、权限、时间戳打包成**一个文件**，不减小体积；\r
- **压缩（compress）**：对**一个字节流**重新编码，减小体积，不管目录结构。\r
\r
所以 \`tar czf\` 其实是两步：\`tar cf\` 先归档，\`gzip\` 再压缩。后缀 \`.tar.gz\` 老老实实把这两步写出来了。\r
\r
\`\`\`bash\r
tar czf notes.tar.gz notes/          # 归档 + gzip\r
tar cJf notes.tar.xz notes/          # 归档 + xz（更慢更小）\r
tar tf  notes.tar.gz | head          # 只看清单，不真的解开\r
tar xf  notes.tar.gz -C /tmp         # 解开（现代 tar 自动识别压缩格式）\r
\`\`\`\r
\r
单独压一个文件用 \`gzip\` / \`xz\` 就行，压完原文件默认会被替换掉；想保留就加 \`-k\`。\r
\r
## 2. cpio：给「流」用的归档格式\r
\r
cpio 不从命令行接文件列表，而是从**标准输入**读文件名，把归档内容写到标准输出：\r
\r
\`\`\`bash\r
find . -print | cpio -o -H newc | gzip > ../initramfs.img\r
cpio -t < ../archive.cpio           # 列出内容\r
cpio -i < ../archive.cpio           # 解开到当前目录\r
\`\`\`\r
\r
这个「读一行名字 → 立刻吐一段数据」的流式特性，正是内核选择它的原因：initramfs 是内核启动早期被**直接解包进内存 tmpfs** 的一小段数据流，不需要先落盘、也不需要一个能识别文件系统的驱动。反过来，tar 更适合「存下来、以后还要随机查清单、增量追加」的场景。\r
\r
## 3. 对照表\r
\r
| | tar | cpio |\r
|---|---|---|\r
| 输入方式 | 命令行给目录 | stdin 读文件名列表 |\r
| 典型用途 | 备份、分发源码 | initramfs、内核早期解包 |\r
| 压缩 | 常配 gzip / xz | 同样外接 gzip / xz |\r
| 随机查清单 | 方便（\`tar tf\`） | 需顺序读 |\r
\r
## 4. 实操里容易翻车的点\r
\r
- \`tar czf\` 时把输出文件放进被打包的目录里（\`tar czf notes.tar.gz notes/\` 若 \`notes.tar.gz\` 恰在 \`notes/\` 内），会把自己也卷进去并报错；\r
- 解开前先 \`tar tf\` 看一眼路径，避免压缩包里带 \`../\` 把文件写得到处都是；\r
- 想保留权限/属主用于系统备份，加 \`-p\`；纯文本笔记则无所谓。\r
\r
## 小结\r
\r
记住「打包是把多个变一个，压缩是把一个变小」。分清之后，\`czf\`、\`xJf\`、\`| gzip\` 这些组合就不用死记了；再看《lsinitramfs》里解出来的目录结构，也会明白它面对的是 cpio 流而不是普通 tarball。\r
`,"./articles/roadmap__栈溢出与三种防护：canary、NX、ASLR.md":`# 栈溢出与三种防护：canary、NX、ASLR\r
\r
> 对应路线：高阶层 · 栈溢出与防护机制（原本待补充 → 新建）\r
> 前置：必须先有《函数调用与栈帧》那张图 —— 返回地址就压在栈帧里，本篇讲它怎么被踩到、系统怎么挡。\r
\r
## 1. 越界为什么能改写执行流\r
\r
栈从高地址向低地址生长，局部数组却在自己的帧里向低地址排布。一旦写过头，后面的旧 \`rbp\`、**返回地址**就在不远处：\r
\r
\`\`\`c\r
void f(const char *s) {\r
    char buf[8];\r
    strcpy(buf, s);     /* 危险示意：没有长度检查 */\r
}\r
\`\`\`\r
\r
\`s\` 超过 8 字节就会覆盖 \`buf\` 之后的内容，包括函数返回时要跳回的地址。程序执行到 \`ret\`，CPU 照着被改过的值跳走 —— 这就是「劫持执行流」的基本原理。本篇只讲机制与防护，不提供任何可用攻击载荷。\r
\r
## 2. 防护一：栈保护 canary\r
\r
编译器在局部变量与返回地址之间插一个随机**哨兵值**（canary），函数返回前校验它有没有被改；变了就直接终止并打印：\r
\r
\`\`\`\r
*** stack smashing detected ***: terminated\r
\`\`\`\r
\r
\`\`\`bash\r
gcc -fstack-protector-all -O0 demo.c -o demo\r
\`\`\`\r
\r
现代发行版的 GCC 默认就开了部分保护（\`-fstack-protector-strong\`），所以看到这条报错，基本可以断定某处写越界，而不是「系统抽风」。\r
\r
## 3. 防护二：NX / DEP\r
\r
思路是让栈所在页**不可执行**：就算返回地址被改到栈上，CPU 也不会把那片数据当指令跑。ELF 里用一个 \`GNU_STACK\` 程序头声明这个属性：\r
\r
\`\`\`bash\r
readelf -l ./demo | grep GNU_STACK\r
#  GNU_STACK  ... RW ...     ← RW 而非 RWE，说明栈不可执行\r
\`\`\`\r
\r
## 4. 防护三：ASLR\r
\r
地址空间布局随机化让栈、堆、共享库的**虚拟基址**每次运行都不同（见《虚拟内存与分页》），攻击者没法硬编码一个固定跳转地址。\r
\r
\`\`\`bash\r
cat /proc/sys/kernel/randomize_va_space    # 2 表示完全开启\r
ldd ./demo                                 # 多跑几次，库地址会变\r
\`\`\`\r
\r
本地做原理实验时可用 \`setarch $(uname -m) -R ./demo\` 临时关闭随机化对比观察，仅限自己的机器，别用在别处。\r
\r
## 5. 三层防护各挡什么\r
\r
| 机制 | 挡的是 | 生效位置 |\r
|---|---|---|\r
| canary | 返回地址被改写 | 编译期插桩，函数返回时校验 |\r
| NX / DEP | 在栈上执行注入的指令 | 页表权限位 |\r
| ASLR | 预先知道确切跳转地址 | 装载时随机化布局 |\r
\r
它们彼此叠加，但都不是万能的：信息泄露、改写函数指针、返回导向编程等仍可能绕过。\r
\r
## 6. 根本解法在写代码的人\r
\r
\`\`\`c\r
snprintf(buf, sizeof(buf), "%s", s);   /* 带长度 */\r
fgets(buf, sizeof(buf), stdin);        /* 替代 gets */\r
\`\`\`\r
\r
防护机制只是兜底，边界检查才是根治。\`-Wall -Wextra\`、静态分析、AddressSanitizer（\`-fsanitize=address\`）能在开发期就把越界找出来。\r
\r
## 小结\r
\r
记住因果链：栈帧里存返回地址 → 数组越界能覆盖它 → canary 检测覆盖、NX 禁止在栈上执行、ASLR 让地址不可预测。看到 \`stack smashing detected\` 时，先回头找 \`strcpy\` / \`sprintf\` / 数组下标，而不是怀疑编译器。\r
`,"./articles/roadmap__目标文件与 ELF：section、segment 与符号表.md":"# 目标文件与 ELF：section、segment 与符号表\r\n\r\n> 对应路线：进阶层 · 目标文件与 ELF 格式（原本待补充 → 新建）\r\n> 前置：站内编译流程笔记止步于「汇编生成 `.o`」，本篇打开这个 `.o` 看里面。\r\n\r\n## 1. ELF 的三种形态\r\n\r\nLinux 下可执行文件、目标文件、共享库用的是同一套容器格式 ELF：\r\n\r\n| 类型 | 例子 | 特征 |\r\n|---|---|---|\r\n| 可重定位 | `add.o` | 有节表，地址还是占位的，不能跑 |\r\n| 可执行 | `a.out` | 有程序头，段已排好地址 |\r\n| 共享对象 | `libadd.so` | 位置无关，运行期映射 |\r\n\r\n```bash\r\ngcc -c add.c -o add.o\r\nfile add.o\r\nreadelf -h add.o | grep -E 'Type|Machine'\r\n```\r\n\r\n## 2. section 与 segment：给不同的人看\r\n\r\n这是最容易绕晕的一对概念：\r\n\r\n- **section（节）**：给**链接器**看的逻辑划分，`.text` 指令、`.data` 已初始化数据、`.bss` 未初始化数据、`.rodata` 只读常量、`.symtab` 符号表、`.rel.text` 重定位记录；\r\n- **segment（段）**：给**加载器 / 内核**看的物理划分，由 program header 描述，通常把若干权限相同的节合并成一个 `PT_LOAD`，例如把所有可读可执行的东西放一起。\r\n\r\n```bash\r\nreadelf -S add.o      # 看节表：名字、大小、偏移\r\nreadelf -l ./main     # 看可执行文件/共享库的程序头（段）\r\nsize add.o            # text / data / bss 各占多少\r\n```\r\n\r\n一个反直觉但重要的点：`.bss` 在文件里**几乎不占空间**，只记录「需要多少字节、运行时清零」，因为未初始化数据没必要存一堆 0。\r\n\r\n## 3. 符号表：链接器的待办清单\r\n\r\n```bash\r\nnm add.o\r\n```\r\n\r\n```\r\n0000000000000000 T add          # 本文件定义、可被别人用的全局函数\r\n                 U printf       # 未定义：本文件用了，但定义不在这里\r\n0000000000000000 d static_var   # 局部/静态符号\r\n```\r\n\r\n`T` 是「我提供」，`U` 是「我欠着」。链接器的核心工作之一，就是把每个 `U` 找到唯一的 `T`；找不到就是经典的 `undefined reference to ...`。这份清单怎么被兑现，见《链接器与重定位》。\r\n\r\n## 4. 常用工具速查\r\n\r\n```bash\r\nreadelf -S add.o | head -20       # 节\r\nreadelf -r add.o                  # 重定位表\r\nnm -C add.o                       # 符号（C++ 名字解码）\r\nobjdump -d add.o                  # 反汇编 .text\r\nstrings add.o | head              # 可见字符串\r\n```\r\n\r\n## 小结\r\n\r\n一句话记：**section 给链接器用，segment 给加载器用**；`.symtab` 里的 `U` 就是留给下一步的作业。理解了 `.o` 的结构，再看静态库（`ar` 把多个 `.o` 打包）、链接报错、反汇编输出，就不再是黑盒了。\r\n","./articles/roadmap__系统调用：用户态如何请内核代劳.md":'# 系统调用：用户态如何请内核代劳\r\n\r\n> 对应路线：高阶层 · 系统调用（原本待补充 → 新建）\r\n> 分工：站内此前完全没有这一块，本篇从「为什么不能直接碰硬件」讲到 `strace` 实战，不改写任何已有文章内容。\r\n\r\n## 1. 一道边界\r\n\r\n你的程序运行在**用户态**，权限受限：不能直接读写磁盘扇区、不能随意访问别的进程内存、不能自己分配物理页。想做这些事，只能通过**系统调用**请内核代劳 —— 内核在**内核态**替你完成后，把结果送回来。\r\n\r\n这道边界带来两个好处：进程之间互相隔离，硬件被统一管理；代价是每次跨越都有一次陷入/返回的开销。\r\n\r\n## 2. C 库函数只是包装\r\n\r\n日常写的库函数，底下大多对应一个或几个系统调用：\r\n\r\n| 你写的 | 内核实际做的 |\r\n|---|---|\r\n| `fopen` / `open` | `openat`（打开文件，返回文件描述符） |\r\n| `printf` | `write`（往 fd 1 写字节） |\r\n| `malloc` | 小块走 `brk`，大块走 `mmap` |\r\n| `fork` | `clone` |\r\n| `exit` | `exit_group` |\r\n\r\n注意 `fopen` 比 `open` 多做了一层用户态缓冲，所以「明明 printf 了却没立刻出现在文件里」通常是缓冲没刷，而不是系统调用没执行。\r\n\r\n## 3. 一次调用在机器层面怎么走（x86-64）\r\n\r\n1. 参数依次放进 `rdi` `rsi` `rdx` `r10` `r8` `r9`；\r\n2. 系统调用号放进 `rax`（例如 `read` 是 0、`write` 是 1）；\r\n3. 执行 `syscall` 指令陷入内核；\r\n4. 内核查系统调用表、执行处理函数，返回值放回 `rax`（负数是错误码，C 库把它转成 `-1` 并填 `errno`）。\r\n\r\n```c\r\n/* 不经过 C 库的极简示意：向标准输出写 4 个字节 */\r\n#include <unistd.h>\r\nint main(void) {\r\n    return (int)write(1, "hi\\n", 3) != 3;   /* write 最终由 syscall 完成 */\r\n}\r\n```\r\n\r\n## 4. strace：别再猜「为什么打不开文件」\r\n\r\n```bash\r\nstrace -e trace=openat,read,write ./main 2>&1 | head -30\r\nstrace -c ./main                 # 按调用类型统计次数与耗时\r\nstrace -f -o trace.log ./main   # 连子进程一起跟，写进日志\r\n```\r\n\r\n真实输出里能直接看到程序尝试打开的路径、返回的 `ENOENT`（不存在）或 `EACCES`（无权限）。排查「配置文件明明放这儿了却读不到」，看一眼 strace 里的实际路径，比反复改代码快得多。\r\n\r\n## 5. 与后续知识点的接口\r\n\r\n- 申请到的内存地址是虚拟的，映射由 MMU 完成 → 《虚拟内存与分页》；\r\n- 访问 `/dev` 下的设备节点，也是通过 `open` / `read` / `ioctl` 这组系统调用 → 《设备节点》；\r\n- 内核模块与驱动就是系统调用背后「真正干活」的那一侧。\r\n\r\n## 小结\r\n\r\n把「用户态负责提出请求、内核态负责执行特权操作」这条边界立住，再看 C 库、文件描述符、权限错误，就都有了统一解释。现场排查优先用 `strace`，而不是靠猜。\r\n',"./articles/roadmap__虚拟内存与分页：MMU、页表与写时复制.md":`# 虚拟内存与分页：MMU、页表与写时复制\r
\r
> 对应路线：高阶层 · 虚拟内存与分页（原本待补充 → 新建）\r
> 前置：《进程地址空间四段式》画的那张图其实是**虚拟地址**，本篇讲它怎么落到物理内存。\r
\r
## 1. 每个进程都「以为」自己独占内存\r
\r
在 64 位 Linux 上，进程看到的地址空间是一大片连续区间，从 \`0x400000\` 附近的代码段一直到高地址的栈。但物理内存只有一条，多个进程同时运行。中间的翻译工作由 **MMU**（内存管理单元，CPU 里的硬件）完成：\r
\r
\`\`\`\r
虚拟地址  →  页表查询（MMU + TLB 缓存）  →  物理页框 + 页内偏移\r
\`\`\`\r
\r
映射以**页**为单位，x86-64 常见 4 KB（也有 2 MB / 1 GB 大页）。每个进程有自己的一套页表，所以两个进程即使都用地址 \`0x400000\`，也可以落在不同物理页上 —— 这就是「进程之间不互相踩内存」。\r
\r
## 2. 缺页中断：内存是「用到才给」的\r
\r
页表项里除了物理地址，还有权限位和「存在位」。访问一个还没建立映射的页，CPU 触发**缺页异常**，内核接管后分三种处理：\r
\r
- **合法但还没分配**：例如 \`malloc\` 只承诺了虚拟区间，第一次写才真正分配物理页 → 补上映射，程序继续跑；\r
- **合法但被换出**：页在交换分区里 → 换回来再继续；\r
- **非法**：地址根本没申请过或权限不对 → 发 \`SIGSEGV\`，也就是熟悉的段错误。\r
\r
所以「内存看起来比实际大」不是错觉：虚拟空间可以远大于物理内存，靠按需分配和换出撑起来。\r
\r
## 3. 写时复制（Copy-on-Write）\r
\r
\`fork()\` 的传统印象是「把父进程内存复制一份」，代价很大。实际做法是：子进程先共享父进程的**同一批物理页**，只把页表项标成只读；任一方尝试写入时触发缺页异常，内核这时才复制那一页，并让写入方获得可写副本。\r
\r
\`\`\`c\r
#include <stdio.h>\r
#include <unistd.h>\r
int main(void) {\r
    int x = 7;\r
    if (fork() == 0) x = 99;              /* 子进写 → 触发复制 */\r
    printf("pid=%d x=%d &x=%p\\n", getpid(), x, (void *)&x);\r
    return 0;\r
}\r
\`\`\`\r
\r
两个进程打印的 \`&x\` 会**相同**（虚拟地址一样），但 \`x\` 的值不同（物理页已经分开）。这段小程序把「虚拟地址 ≠ 物理位置」演示得最直观。\r
\r
## 4. 现场观察\r
\r
\`\`\`bash\r
cat /proc/self/maps | head -20      # 本进程的虚拟区间：起止、权限、映射文件\r
pmap -x $$ | tail -5               # 各区间 RSS / 脏页\r
grep -i 'hugepage\\|swap' /proc/meminfo | head\r
\`\`\`\r
\r
\`/proc/<pid>/maps\` 里能清楚看到代码段 \`r-xp\`、数据段 \`rw-p\`、堆 \`[heap]\`、栈 \`[stack]\` 以及各共享库的映射 —— 正好对应《进程地址空间四段式》那张图。\r
\r
## 5. 和安全的接口\r
\r
ASLR（地址随机化）就是在这一层把栈、堆、库的**虚拟基址**随机化，让攻击者没法预先算准跳转目标，见《栈溢出与三种防护》。共享库能被多个进程共用同一份物理页，也是分页机制带来的红利。\r
\r
## 小结\r
\r
三件事串起整个机制：MMU + 页表负责翻译，缺页中断负责按需补齐，写时复制负责让「复制」尽量晚发生。理解之后，\`SIGSEGV\`、RSS、swap、共享库都变成同一套模型的不同侧面。\r
`,"./articles/roadmap__设备节点：字符设备、块设备与主次设备号.md":`# 设备节点：字符设备、块设备与主次设备号\r
\r
> 对应路线：高阶层 · 内核模块与设备节点（原本待补充 → 新建）\r
> 前置：《系统调用》讲了用户态怎么请内核代劳，本篇讲 \`/dev\` 下那些「文件」是怎么把请求转给驱动的。\r
\r
## 1. 「一切皆文件」最容易误解的一处\r
\r
\`\`\`bash\r
ls -l /dev/ttyS0 /dev/sda /dev/null\r
# crw-rw----  ...  /dev/ttyS0      ← 开头是 c：字符设备\r
# brw-rw----  ...  /dev/sda        ← 开头是 b：块设备\r
# crw-rw-rw-  ...  /dev/null\r
\`\`\`\r
\r
普通文件那一列显示的是字节数，设备节点这里显示的是**主设备号, 次设备号**：\r
\r
\`\`\`bash\r
stat -c '%t:%T  %F' /dev/null     # 1:3  character special file\r
cat /proc/devices | head -20      # 已注册的主设备号 → 驱动名\r
\`\`\`\r
\r
- **主设备号**标识「由哪个驱动处理」；\r
- **次设备号**标识「该驱动下的第几个实例」（第几块盘、第几个串口）。\r
\r
节点本身几乎不占磁盘空间，它只是一个**门牌号**：内核靠它查到对应的驱动，而不是去磁盘上读文件内容。\r
\r
## 2. 字符设备 vs 块设备\r
\r
| | 字符设备 | 块设备 |\r
|---|---|---|\r
| 读写单位 | 字节流 | 固定大小的块（通常 512B / 4KB） |\r
| 能否随机定位 | 一般不能 \`lseek\` | 可以 |\r
| 缓存 | 基本没有 | 有页缓存，读写会被合并/预读 |\r
| 例子 | 串口、终端、\`/dev/null\`、GPIO | 硬盘、SD 卡、分区 |\r
\r
这解释了为什么 \`dd if=/dev/sda of=... bs=4K\` 要挑块大小，而对串口做同样的操作没什么意义。\r
\r
## 3. 从 open 走到驱动\r
\r
用户空间照常调用那组系统调用，VFS 根据节点类型把请求转给驱动注册的 \`file_operations\`：\r
\r
\`\`\`c\r
int fd = open("/dev/ttyS0", O_RDWR);\r
ioctl(fd, TCGETS, &term);        /* 用请求码和驱动「说参数」 */\r
write(fd, "AT\\r\\n", 4);\r
close(fd);\r
\`\`\`\r
\r
- \`open\` → 驱动 \`.open\`（检查设备是否就绪）；\r
- \`read\` / \`write\` → 驱动 \`.read\` / \`.write\`（真正操作硬件寄存器或缓冲区）；\r
- \`ioctl\` → 驱动 \`.unlocked_ioctl\`（读写不方便表达的控制命令，如设波特率）。\r
\r
驱动加载时向内核注册主设备号并提供这组回调；现代系统里节点不需要手工 \`mknod\`，devtmpfs / udev 会在设备出现时自动创建，规则放在 \`/etc/udev/rules.d/\`。\r
\r
## 4. 动手观察\r
\r
\`\`\`bash\r
ls -l /dev | head -20\r
cat /proc/devices\r
udevadm info -a -n /dev/sda | head -20    # 看这个节点是怎么被匹配出来的\r
\`\`\`\r
\r
## 小结\r
\r
设备节点不是文件，而是「用户空间通往某个驱动的入口」：主次设备号负责寻址，VFS 负责转发，驱动负责真正碰硬件。把《系统调用》里的 \`open/read/write/ioctl\` 和这篇对上，就理解了「Linux 一切皆文件」在驱动层是怎么落地的。\r
`,"./articles/roadmap__读反汇编：从函数序言定位参数与返回值.md":"# 读反汇编：从函数序言定位参数与返回值\r\n\r\n> 对应路线：高阶层 · 反汇编与逆向入门（部分覆盖 → 补齐）\r\n> 分工：站内《汇编》《RISC-V》是指令速查，本篇不重复指令表，只补**拿到一段反汇编后怎么读**：先认函数的边界，再看参数、局部变量和返回值。\r\n\r\n## 1. 先造一个足够小的样本\r\n\r\n```c\r\n/* add.c */\r\nint add(int a, int b) { return a + b; }\r\n```\r\n\r\n```bash\r\ngcc -O0 -g -c add.c -o add.o\r\nobjdump -d -M intel add.o\r\n```\r\n\r\n初学一定用 `-O0`：开优化后这个函数很可能被内联或直接折叠成一条 `lea`，就看不到完整的栈帧了。GDB 默认用 AT&T 语法，`objdump -M intel` 可以切成更直观的 Intel 语法，两者差异见《汇编》。\r\n\r\n## 2. 认序言和尾声\r\n\r\n```asm\r\n0000000000000000 <add>:\r\n   0: 55                    push   rbp            ; 序言：保存调用者的帧基址\r\n   1: 48 89 e5             mov    rbp,rsp         ; 建立本函数的新帧\r\n   4: 89 7d fc             mov    DWORD PTR [rbp-0x4],edi   ; 参数 a 落栈\r\n   7: 89 75 f8             mov    DWORD PTR [rbp-0x8],esi   ; 参数 b 落栈\r\n   a: 8b 45 fc             mov    eax,DWORD PTR [rbp-0x4]\r\n   d: 01 45 f8             add    eax,DWORD PTR [rbp-0x8]   ; 结果放 eax\r\n  10: 5d                    pop    rbp            ; 尾声：恢复 rbp\r\n  11: c3                    ret                   ; 返回\r\n```\r\n\r\n**序言** `push rbp; mov rbp,rsp`（有时跟一条 `sub rsp,N` 给局部变量留空间），**尾声** `leave; ret` 或 `pop rbp; ret`。先在长长的一份反汇编里找这两组特征，就能把函数一段段切开 —— 这是读汇编最省力的第一步，比逐条背指令有效得多。\r\n\r\n## 3. 参数、局部变量、返回值各在哪\r\n\r\n- 前几个整型参数由调用者放进寄存器（`edi`、`esi`……，System V AMD64 的完整约定见《函数调用与栈帧》）；\r\n- `-O0` 下编译器会把它们**转存到 `[rbp-4]`、`[rbp-8]`** 这类负偏移位置，所以看到 `[rbp-0xN]` 基本就是参数或局部变量；\r\n- 整型返回值约定放在 `eax` / `rax`：上面 `add eax,[rbp-0x8]` 之后紧接 `ret`，说明 `eax` 就是要带回去的结果。\r\n\r\n## 4. 配合源码和调试器读\r\n\r\n```bash\r\nobjdump -d -S add.o        # -S 把源码行混排进去（需要 -g）\r\ngdb -q ./main\r\n```\r\n\r\n```text\r\n(gdb) disas /m add         # 源码 + 汇编对照\r\n(gdb) info frame           # 当前帧的地址范围、参数位置\r\n(gdb) x/8gx $rsp           # 直接看栈上的原始内容\r\n```\r\n\r\n## 5. 阅读顺序建议\r\n\r\n1. 找序言/尾声 → 确定函数边界；\r\n2. 数 `[rbp-…]` 的负偏移 → 猜参数与局部变量个数；\r\n3. 找 `call` → 看它调用了谁；\r\n4. 找 `ret` 前最后写 `eax` 的指令 → 确定返回值；\r\n5. 再回头看中间的算术/分支，回答「这段在算什么」。\r\n\r\n## 小结\r\n\r\n不必逐条背指令，先能定位「这段在算加法」就够入门了。栈帧为什么长这样，见《函数调用与栈帧》；目标文件里 `.text` 节从哪来，见《目标文件与 ELF》。\r\n","./articles/roadmap__进程地址空间四段式：代码段、数据段、堆与栈.md":`# 进程地址空间四段式：代码段、数据段、堆与栈\r
\r
> 对应路线：进阶层 · 进程与内存布局（部分覆盖 → 补齐）\r
> 分工：站内《pthreads》讲过「线程共享全局内存、各自拥有独立栈」，本篇不重复线程模型，只补**一个进程整体的四段式地址空间图**，并回答两个经典疑问。\r
\r
## 1. 程序 ≠ 进程\r
\r
程序是磁盘上的静态文件（编译出来的 ELF），进程是它被加载进内存后**运行中的实例**。同一份程序可以同时开三个进程，各自拥有一份独立的地址空间。这张空间从低地址到高地址大致分成四块：\r
\r
\`\`\`\r
高地址\r
┌──────────────┐\r
│     栈 stack │  局部变量、参数、返回地址，向低地址增长\r
├──────────────┤\r
│      ↓       │  （中间是未映射的空洞，供两边生长）\r
│      ↑       │\r
├──────────────┤\r
│     堆 heap  │  malloc / calloc 申请，向高地址增长\r
├──────────────┤\r
│ 数据段 .data │  已初始化的全局 / static 变量\r
│       .bss  │  未初始化的全局 / static 变量（只记大小，不占文件空间）\r
├──────────────┤\r
│ 代码段 .text │  机器指令，只读、可被多个进程共享\r
└──────────────┘\r
低地址\r
\`\`\`\r
\r
## 2. 用一段 C 亲眼验证\r
\r
\`\`\`c\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
int g_init = 1;        /* .data */\r
int g_uninit;          /* .bss  */\r
static int s_val = 2;  /* .data */\r
\r
int main(void) {\r
    int local = 3;                  /* 栈 */\r
    int *heap = malloc(sizeof(int));/* 堆 */\r
    printf("code  : %p\\n", (void *)main);\r
    printf("data  : %p\\n", (void *)&g_init);\r
    printf("bss   : %p\\n", (void *)&g_uninit);\r
    printf("static: %p\\n", (void *)&s_val);\r
    printf("heap  : %p\\n", (void *)heap);\r
    printf("stack : %p\\n", (void *)&local);\r
    free(heap);\r
    return 0;\r
}\r
\`\`\`\r
\r
\`\`\`bash\r
gcc -O0 addr.c -o addr && ./addr\r
\`\`\`\r
\r
会看到 \`code\` 与 \`data\` 挨得近且在低处，\`heap\` 在中段，\`stack\` 明显高出一截。注意「栈向低地址增长」是主流平台的常见实现，不是 C 语言标准的规定。\r
\r
## 3. 两个经典疑问\r
\r
**为什么不能返回局部变量的地址？** 局部变量住在栈帧里，函数返回时那一帧被弹出、空间随后被下一次调用复用。返回的指针指向一块随时会被改写的内存：\r
\r
\`\`\`c\r
int *bad(void) { int x = 42; return &x; }   /* 错误：x 随栈帧销毁 */\r
\`\`\`\r
\r
**为什么全局变量一直「在」？** 它在数据段里，随进程一起分配、随进程结束才释放，生命周期与整个程序相同，与是否进入某个函数无关。\r
\r
## 4. 与后续知识点的接口\r
\r
- 栈里每个函数占一「帧」，帧里放返回地址和参数 → 见《函数调用与栈帧》；\r
- 数组越界会踩到返回地址 → 见《栈溢出与三种防护》；\r
- 这张图其实是**虚拟地址**，真正的物理内存由 MMU 映射 → 见《虚拟内存与分页》。\r
\r
## 小结\r
\r
把四个区域记成两对：代码段/数据段「跟着文件走、生命周期长」，堆/栈「运行时才分配、生命周期由程序员或函数调用决定」。之后再学栈帧、越界、分页，都是在这张图上加细节。\r
`,"./articles/roadmap__链接器与重定位：符号解析和链接脚本.md":"# 链接器与重定位：符号解析和链接脚本\r\n\r\n> 对应路线：高阶层 · 链接器与重定位（原本待补充 → 新建）\r\n> 前置：《目标文件与 ELF》里 `nm` 看到的 `U`（未定义符号），就是本篇要兑现的作业。\r\n\r\n## 1. 链接不是「把 .o 拼起来」\r\n\r\n编译器处理单个源文件时，遇到 `printf`、`add` 这类外部名字，只能先留个**占位**：地址写 0，另在重定位表里记一笔「这里将来要填 add 的地址」。链接器做两件事：\r\n\r\n1. **符号解析**：为每个引用找到唯一的定义（找不到就是 `undefined reference to ...`，找到两份强符号就是 `multiple definition of ...`）；\r\n2. **重定位**：按最终的内存布局，把占位地址改成真实地址或相对偏移。\r\n\r\n```bash\r\ngcc -c add.c -o add.o\r\nreadelf -r add.o          # 重定位表：哪些位置待补、补的是哪个符号\r\nnm add.o                  # T = 我提供，U = 我欠着\r\n```\r\n\r\n链接完成后再看可执行文件，`objdump -d` 里的 `call` 目标已经是具体地址，`nm` 里也不再有 `U`（动态库符号除外）。\r\n\r\n## 2. 强弱符号规则（容易踩坑）\r\n\r\n- 函数、已初始化的全局变量是**强符号**；\r\n- 未初始化的全局变量是**弱符号**；\r\n- 多个强符号同名 → 报错；一强多弱 → 选强；多弱 → 任选一个（行为不确定，避免这么写）。\r\n\r\n```c\r\n/* a.c */\r\nint count;          /* 弱符号：只是试探性声明 */\r\n/* b.c */\r\nint count = 10;     /* 强符号：真正定义 */\r\n```\r\n\r\n所以头文件里应写 `extern int count;`（声明），定义只放一个 `.c` 文件，别在头文件里直接写 `int count;`。\r\n\r\n## 3. 链接脚本：地址由谁说了算\r\n\r\nPC 上链接器有一份默认脚本，决定 `.text`、`.data` 放哪；嵌入式里 Flash 和 RAM 的地址完全不同，必须自己写：\r\n\r\n```bash\r\nld --verbose | sed -n '/^SECTIONS/,/^}/p' | head -20   # 看默认脚本\r\n```\r\n\r\n```ld\r\n/* 极简示意：STM32 类 MCU */\r\nSECTIONS {\r\n  . = 0x08000000;                 /* Flash 起始，放代码与常量 */\r\n  .text : { *(.text*) *(.rodata*) }\r\n  . = 0x20000000;                 /* RAM 起始，放可变数据 */\r\n  .data : { *(.data*) }\r\n  .bss  : { *(.bss*) *(COMMON) }\r\n}\r\n```\r\n\r\n`.` 是「当前位置计数器」。`> FLASH` / `AT>` 这类写法还能区分「运行时地址」和「加载地址」—— 上电时 `.data` 存在 Flash 里，启动代码要把它搬到 RAM，这个搬运范围就是链接脚本给出的符号（如 `_sdata` / `_edata`）。\r\n\r\n## 4. 常见报错对照\r\n\r\n| 报错 | 原因 |\r\n|---|---|\r\n| `undefined reference to 'add'` | 只声明没定义，或忘了把 `add.o` / `-ladd` 加进链接命令 |\r\n| `multiple definition of 'count'` | 头文件里放了定义，被多个 `.c` 各包含一次 |\r\n| `cannot find -ladd` | 链接期路径问题，见《静态库与动态库》 |\r\n| `section ... will not fit in region` | 链接脚本给的区域太小，代码/数据超了 |\r\n\r\n## 小结\r\n\r\n编译解决「本文件内」，链接解决「跨文件与地址」：符号解析把名字对上，重定位把占位改成实数，链接脚本决定这些实数落在哪块存储器里。再看《交叉编译》的 toolchain file 和《STM32 外设入门》的启动代码，就知道它们都在为这套布局服务。\r\n","./articles/roadmap__静态库与动态库：.a、.so 与三个路径参数.md":`# 静态库与动态库：.a、.so 与三个路径参数\r
\r
> 对应路线：进阶层 · 静态库与动态库（原本待补充 → 新建）\r
> 前置：站内《一段 C 代码是怎么跑起来的？拆解 GCC 编译流程》把「链接」当作四阶段中的一步带过，本篇把这一步的**输入**展开。\r
\r
## 1. 为什么需要库\r
\r
函数写完总要复用。把 \`add.o\` 直接拷来拷去太原始，于是把一批目标文件打成一个包，链接时按需取用，这就是库。分两种：\r
\r
| | 静态库 \`.a\` | 动态库 \`.so\` |\r
|---|---|---|\r
| 何时合并 | 链接期，把被引用的 \`.o\` **复制**进可执行文件 | 运行期才由加载器映射 |\r
| 体积 | 大，但产物独立 | 小，多个进程可共享同一份内存 |\r
| 升级 | 要重新链接整个程序 | 换掉库文件即可（注意 ABI 兼容） |\r
| 风险 | 无运行期依赖 | 找不到库 / 版本不匹配 |\r
\r
## 2. 做一遍静态库\r
\r
\`\`\`bash\r
gcc -c add.c -o add.o\r
ar rcs libadd.a add.o            # r 插入 / c 创建 / s 写符号索引\r
nm libadd.a                      # 看里面有哪些符号\r
gcc -Iinclude -L. main.c -ladd -o main_static\r
./main_static\r
\`\`\`\r
\r
\`-ladd\` 不是「找 add 这个文件」，而是「找 \`libadd.a\` 或 \`libadd.so\`」—— 规则是补上 \`lib\` 前缀和扩展名。\r
\r
## 3. 做一遍动态库\r
\r
\`\`\`bash\r
gcc -fPIC -shared add.c -o libadd.so    # -fPIC 生成位置无关代码\r
gcc -Iinclude -L. main.c -ladd -o main_shared\r
ldd main_shared                          # 看运行期到底依赖哪些 .so\r
\`\`\`\r
\r
\`-fPIC\` 不能省：同一份库要被不同进程映射到不同地址，代码里就不能写死绝对地址。\r
\r
运行时若报 \`error while loading shared libraries: libadd.so: cannot open shared object file\`，说明**链接期找到了、运行期没找到**。常见解法：\r
\r
\`\`\`bash\r
LD_LIBRARY_PATH="$PWD:$LD_LIBRARY_PATH" ./main_shared   # 临时试\r
# 或放进系统路径后刷新缓存\r
sudo cp libadd.so /usr/local/lib && sudo ldconfig\r
\`\`\`\r
\r
## 4. 三个路径参数别再混了\r
\r
| 参数 | 作用阶段 | 找什么 |\r
|---|---|---|\r
| \`-Iinclude\` | 编译期 | \`#include\` 的头文件 |\r
| \`-L.\` | 链接期 | 库文件所在目录 |\r
| \`-ladd\` | 链接期 | 具体的库名 |\r
\r
所以报错也能反推：\`fatal error: add.h: No such file\` → 缺 \`-I\`；\`cannot find -ladd\` → 缺 \`-L\` 或库名写错；\`error while loading shared libraries\` → 运行期加载路径问题。\r
\r
## 小结\r
\r
静态库是「把代码搬进程序」，动态库是「运行时再借」。目标文件内部长什么样见《目标文件与 ELF》，链接器怎么把占位地址改成真实地址见《链接器与重定位》。\r
`,"./articles/tool__Algorithm.md":`# 快速幂（logn）\r
\r
LL fast_pow(LL base, LL exp, int mod) {\r
\r
\xA0 \xA0 LL result = 1;\r
\r
\xA0 \xA0 base %= mod;\r
\r
\xA0 \xA0 while (exp > 0) {\r
\r
\xA0 \xA0 \xA0 \xA0 if (exp % 2 == 1) {\r
\r
\xA0 \xA0 \xA0 \xA0 \xA0 \xA0 result = (result * base) % mod; \xA0\r
\r
\xA0 \xA0 \xA0 \xA0 }\r
\r
\xA0 \xA0 \xA0 \xA0 base = (base * base) % mod; \xA0\r
\r
\xA0 \xA0 \xA0 \xA0 exp /= 2; \xA0\r
\r
\xA0 \xA0 }\r
\r
\xA0 \xA0 return result;\r
\r
}\r
# string to int or long long or float or double or long long double with unsigned\r
stoi\r
stol\r
stoul\r
stoll\r
stoull\r
stof\r
stod\r
stold\r
# 大写转换 transform 遍历迭代\r
\r
transform(s.begin(),s.end(),s.begin(),::toupper);\r
\r
`,"./articles/tool__git.md":`clone \r
- \`git clone  https:://github.com/bird-z/...\`\r
-  \`git status\` current status\r
\r
#  回退\r
checkout \r
\r
\`\`\`\r
git checkout HEAD <file>...\r
file could be '*'\r
HEAD is current commit\r
\`\`\`\r
\r
林鹏 准大一`,"./articles/tool__temp.md":`# 为什么有流量部\r
流量部就是线上市场的最前端，线上市场的学生从何处而来 ， 就是我们流量部 ，校区的结果从何而来，就是我们流量部，\r
流量部决定团队伙伴的结果，流量部决定校区的结果，帮助线上市场度过寒冬就是我们流量部的使命，\r
在流量的低谷期，我们南昌流量部在昨天双双破10w爆款，在每个校区流量低迷的时候，让我们让后端不仅排满今天，甚至排满明天，推满校区，赋能集团\r
我们的流量第一  ，大连译文老师 ，我们的 ip第一 大连程艳老师，在丽江出行期间 也因为 有着 译文老师持续的爆款流量 ，才能让我们的陈艳老师有机会站在了ip第一的领奖台上，\r
我们流量先锋，站则必胜，\r
# 什么是流量， 你在流量部你能收获什么\r
你将有机会学习 到集团最系统的流量体系 让你从流量小白 跃升为流量高手，蜕变成运营大佬\r
我们的娇娇学姐 从一位 剪辑小白，到集团流知识库的搭建者，集团流量体系的赋能官，是集团先辈的加持 和 持续学习的结果\r
在流量部 你 绝对不是单单学习如何剪辑， 如何发作品， 更重要的是你要如何真正运用你的账号，\r
在这里 ， 你将从 账号的创建 到第一个作品的发布， 从一个账号流量的暴涨 ,让你从剪辑小白，成为全网知名百万剪辑是， 成为集团流量操盘手\r
如果你加入流量部，我们都会有每周都培训，\r
# 要求\r
这一切都培训体系 都不是一人 一朝 一夕 就可以搭建的，而是无数的学长学姐，无数的前辈，无数的心血所 搭建的体系， 是集团无价的财产， 所以并不是每个人都有机会接触到我们的体系培训，所以我们会以有下要求\r
- 1. 兴趣为导向， 则任为第一位， 流量的结果决定着校区的结果，流量一定是最高标准的部门，一定是最有 使命的部门，一定的最有战斗力的部门，\r
- 2. 需要坐得住冷板凳，要有绝对的耐心，持续战斗，流量不是一朝一夕就能成的，如果你只是想要看看流量是什么，今天干流量，明天干ip,后天干直销，那我认为， 你也没有必要加入流量部 浪费时间，在流量有一句话 数量决定数量，没有足够的作品数量， 那你也很难有大量的结果数量，\r
所以我希望大家需要珍惜，要敬畏集团的每一次培训， 没有一个人的付出的里索应当，集团无数前辈的付出更不会随意分享大家 ， \r
所以 如果你真的 敬畏 平台，珍惜平台，愿意在流量部深耕， 在结束之后写下你们的申请书， 通我们校区流量负责人审核 家良学生的审核， 在我们集团流量负责人 译文老师，孝莺老师的审核后， 你将有机会加入南昌流量部，\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
\r
靖文   昨天练习两个半小时 ，练习的很不错\r
对自己不自信 需要展示\r
`,"./articles/tool__yolov10.md":`# conda env\r
\r
Conda 是一个开源的包管理系统和环境管理系统，用于安装多个版本的软件包及其依赖关系，并在它们之间轻松切换。它是数据科学和机器学习领域的标准工具之一。\r
\r
## 一、Conda 基础知识\r
\r
### 1. 安装 Conda\r
- **Anaconda**：完整版，包含大量预装的数据科学包（约3GB）\r
- **Miniconda**：轻量版，只包含conda、Python和少量必需包（约400MB）\r
- 下载地址：https://www.anaconda.com/download 或 https://docs.conda.io/en/latest/miniconda.html\r
\r
### 2. 初始化 Conda\r
安装后，打开终端（Windows使用Anaconda Prompt）：\r
\`\`\`bash\r
conda init\r
\`\`\`\r
重启终端使配置生效。\r
\r
## 二、环境管理\r
\r
### 1. 查看环境\r
\`\`\`bash\r
# 列出所有环境\r
conda env list\r
# 或\r
conda info --envs\r
\`\`\`\r
\r
### 2. 创建环境\r
\`\`\`bash\r
# 创建指定Python版本的环境\r
conda create --name myenv python=3.9\r
\r
# 从yml文件创建环境\r
conda env create -f environment.yml\r
\`\`\`\r
\r
### 3. 激活/退出环境\r
\`\`\`bash\r
# Windows\r
conda activate myenv\r
conda deactivate\r
\r
# Linux/Mac\r
source conda activate myenv\r
source conda deactivate\r
\`\`\`\r
\r
### 4. 删除环境\r
\`\`\`bash\r
conda env remove --name myenv\r
# 或\r
conda remove --name myenv --all\r
\`\`\`\r
\r
### 5. 导出/导入环境\r
\`\`\`bash\r
# 导出环境配置\r
conda env export > environment.yml\r
\r
# 从文件创建环境\r
conda env create -f environment.yml\r
\r
# 仅导出pip安装的包\r
pip freeze > requirements.txt\r
\`\`\`\r
\r
## 三、包管理\r
\r
### 1. 查找包\r
\`\`\`bash\r
conda search numpy\r
\`\`\`\r
\r
### 2. 安装包\r
\`\`\`bash\r
# 在当前环境安装\r
conda install numpy\r
\r
# 指定版本安装\r
conda install numpy=1.21.0\r
\r
# 指定通道安装\r
conda install -c conda-forge numpy\r
\`\`\`\r
\r
### 3. 更新包\r
\`\`\`bash\r
conda update numpy\r
conda update --all  # 更新所有包\r
\`\`\`\r
\r
### 4. 删除包\r
\`\`\`bash\r
conda remove numpy\r
\`\`\`\r
\r
### 5. 列出已安装包\r
\`\`\`bash\r
conda list\r
\`\`\`\r
\r
## 四、高级用法\r
\r
### 1. 频道(Channel)管理\r
\`\`\`bash\r
# 添加频道（优先级从高到低）\r
conda config --add channels conda-forge\r
conda config --add channels defaults\r
\r
# 查看频道配置\r
conda config --get channels\r
\r
# 删除频道\r
conda config --remove channels conda-forge\r
\`\`\`\r
\r
### 2. 解决环境冲突\r
\`\`\`bash\r
# 当环境出现依赖冲突时\r
conda update --all\r
conda install --freeze-installed package_name  # 保持其他包不变\r
\`\`\`\r
\r
### 3. 清理缓存\r
\`\`\`bash\r
conda clean --all  # 清理下载的包和缓存\r
\`\`\`\r
\r
### 4. 指定Python环境运行脚本\r
\`\`\`bash\r
conda run -n myenv python myscript.py\r
\`\`\`\r
\r
## 五、常见问题解决\r
\r
### 1. Conda命令找不到\r
- 重新初始化：\`conda init\`\r
- 重启终端\r
- 检查PATH环境变量\r
\r
### 2. 环境创建/包安装慢\r
- 更换国内镜像源：\r
\`\`\`bash\r
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/\r
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/\r
conda config --set show_channel_urls yes\r
\`\`\`\r
\r
### 3. 解决依赖冲突\r
- 创建新环境专门用于特定项目\r
- 使用\`conda env export\`导出工作环境，而不是手动记录依赖\r
- 考虑使用mamba（conda的快速替代品）：\`conda install -c conda-forge mamba\`\r
\r
### 4. Conda与pip混用\r
- 优先使用conda安装包\r
- 必要时再用pip，但尽量避免在conda环境中频繁切换包管理器\r
- 若使用了pip，导出环境时使用\`pip freeze\`而不是\`conda env export\`\r
\r
## 六、最佳实践\r
\r
1. **为每个项目创建独立环境**，避免依赖冲突\r
2. **及时备份环境**：\`conda env export > environment.yml\`\r
3. **使用环境文件**进行团队协作，确保环境一致性\r
4. **定期清理**不用的环境和缓存\r
5. **优先使用conda-forge频道**，它通常有更新的包版本\r
\r
## 七、常用命令速查表\r
\r
| 功能 | 命令 |\r
|------|------|\r
| 查看conda版本 | \`conda --version\` |\r
| 更新conda | \`conda update conda\` |\r
| 创建环境 | \`conda create -n env_name python=x.x\` |\r
| 激活环境 | \`conda activate env_name\` |\r
| 退出环境 | \`conda deactivate\` |\r
| 安装包 | \`conda install package_name\` |\r
| 安装特定版本 | \`conda install package_name=x.x\` |\r
| 导出环境 | \`conda env export > environment.yml\` |\r
| 从文件创建环境 | \`conda env create -f environment.yml\` |\r
| 删除环境 | \`conda env remove -n env_name\` |\r
\r
希望这份指南对您有所帮助！Conda是管理Python环境的强大工具，熟练掌握它将大大提高您的开发效率。\r
`,"./articles/web__API.md":`# Https\r
![[Pasted image 20260217200546.png]]\r
# some kind of error\r
## 404 Not Found\r
## 400 Bad Request\r
## 500 Internal Server Error\r
## 200 seccess\r
\r
![[Pasted image 20260218090803.png]]`,"./articles/web__Backend.md":`# Example\r
![[Pasted image 20260220121305.png]]\r
# get() and post()\r
![[Pasted image 20260221085940.png]]\r
`,"./articles/web__Curl.md":'好的！以下是一份**结构清晰、实用性强的 `curl` 使用笔记**，涵盖了从基础到进阶的核心用法，并附有真实场景示例，方便你快速查阅和使用。\r\n\r\n---\r\n\r\n### 📝 **Curl 使用笔记**\r\n\r\n#### 一、基础概念\r\n- **作用**：命令行工具，用于通过 URL 语法传输数据（支持 HTTP/HTTPS/FTP 等 20+ 协议）。\r\n- **核心优势**：轻量、无依赖、脚本友好、支持精细控制。\r\n- **默认行为**：发送 **GET 请求**，并将响应体输出到终端。\r\n\r\n---\r\n\r\n#### 二、常用选项速查表\r\n\r\n| **类别**   | **选项**                           | **说明**                                              | **示例**                                         |\r\n| -------- | -------------------------------- | --------------------------------------------------- | ---------------------------------------------- |\r\n| **请求方法** | `-X`, `--request`                | 指定 HTTP 方法 (GET/POST/PUT/DELETE)                    | `curl -X POST https://api.com/data`            |\r\n| **数据传输** | `-d`, `--data`                   | 发送 POST 数据 (默认 `application/x-www-form-urlencoded`) | `curl -d "user=admin" https://api.com/login`   |\r\n|          | `-H`, `--header`                 | 添加自定义请求头                                            | `curl -H "Content-Type: application/json" ...` |\r\n| **文件操作** | `-o`, `--output`                 | 将响应保存到指定文件                                          | `curl -o page.html https://example.com`        |\r\n|          | `-O`, `--remote-name`            | 以远程文件名保存                                            | `curl -O https://example.com/file.zip`         |\r\n|          | `-T`, `--upload-file`            | 上传文件 (通常配合 PUT)                                     | `curl -T local.txt https://example.com/upload` |\r\n| **认证**   | `-u`, `--user`                   | HTTP Basic Auth                                     | `curl -u user:pass https://api.com/secure`     |\r\n|          | `-H "Authorization: Bearer ..."` | Token 认证                                            | `curl -H "Authorization: Bearer abc123" ...`   |\r\n| **调试**   | `-v`, `--verbose`                | 显示详细请求/响应过程（含头信息）                                   | `curl -v https://example.com`                  |\r\n|          | `-I`, `--head`                   | 仅获取响应头（HEAD 请求）                                     | `curl -I https://example.com`                  |\r\n| **网络控制** | `-L`, `--location`               | 跟随重定向                                               | `curl -L https://bit.ly/short-url`             |\r\n|          | `-m`, `--max-time`               | 设置超时时间（秒）                                           | `curl -m 10 https://slow-api.com`              |\r\n|          | `-x`, `--proxy`                  | 使用代理                                                | `curl -x http://proxy:8080 https://target.com` |\r\n| **安全**   | `-k`, `--insecure`               | 忽略 SSL 证书验证（**仅测试！**）                               | `curl -k https://self-signed.badssl.com`       |\r\n\r\n---\r\n\r\n#### 三、高频场景实战\r\n\r\n##### 1. **API 测试（JSON）**\r\n```bash\r\n# POST JSON 数据\r\ncurl -X POST \\\r\n  -H "Content-Type: application/json" \\\r\n  -d \'{"name":"Alice","email":"alice@example.com"}\' \\\r\n  https://api.example.com/users\r\n\r\n# 带 Token 的 GET 请求\r\ncurl -H "Authorization: Bearer YOUR_JWT_TOKEN" \\\r\n  https://api.example.com/profile\r\n```\r\n\r\n##### 2. **文件下载与管理**\r\n```bash\r\n# 断点续传（中断后继续下载）\r\ncurl -C - -O https://example.com/large-file.iso\r\n\r\n# 限速下载（避免占满带宽）\r\ncurl --limit-rate 1M -O https://example.com/big-video.mp4\r\n\r\n# 静默下载（脚本中不显示进度条）\r\ncurl -s -O https://example.com/script.sh\r\n```\r\n\r\n##### 3. **调试与诊断**\r\n```bash\r\n# 检查网站状态码\r\ncurl -s -o /dev/null -w "%{http_code}\\n" https://example.com\r\n\r\n# 查看完整请求/响应（含 SSL 握手）\r\ncurl -v https://example.com\r\n\r\n# 测试重定向链\r\ncurl -L -v https://httpbin.org/redirect/3\r\n```\r\n\r\n##### 4. **高级技巧**\r\n```bash\r\n# 从文件读取请求体\r\ncurl -d @payload.json https://api.com/endpoint\r\n\r\n# 多文件上传（表单格式）\r\ncurl -F "avatar=@photo.jpg" -F "bio=Hello" https://api.com/upload\r\n\r\n# 并发下载多个文件\r\ncurl -O https://site.com/file1.zip -O https://site.com/file2.zip\r\n```\r\n\r\n---\r\n\r\n#### 四、安全与最佳实践\r\n1. **敏感信息保护**：\r\n   - 避免在命令行中直接写密码/Token（会留在历史记录）。\r\n   - 使用 `-H @headers.txt` 从文件读取认证头。\r\n2. **生产环境禁用 `-k`**：\r\n   - 应通过 `--cacert` 指定可信 CA 证书，而非跳过验证。\r\n3. **错误处理**：\r\n   - 在脚本中结合 `-f`（失败时返回非0状态码）：\r\n     ```bash\r\n     curl -f https://api.com/test || echo "Request failed!"\r\n     ```\r\n\r\n---\r\n\r\n#### 五、附录：常见问题\r\n- **Q：如何发送 PUT/DELETE 请求？**  \r\n  A：`curl -X PUT -d "data" URL` 或 `curl -X DELETE URL`\r\n- **Q：如何保存 Cookie 并复用？**  \r\n  A：  \r\n  ```bash\r\n  # 保存 Cookie\r\n  curl -c cookies.txt https://login.com\r\n  # 使用 Cookie\r\n  curl -b cookies.txt https://profile.com\r\n  ```\r\n- **Q：如何模拟浏览器访问？**  \r\n  A：添加 User-Agent 和 Referer 头：\r\n  ```bash\r\n  curl -H "User-Agent: Mozilla/5.0 ..." \\\r\n       -H "Referer: https://google.com" \\\r\n       https://target-site.com\r\n  ```\r\n\r\n---\r\n\r\n> 💡 **提示**：善用 `curl --help` 查看完整选项，或通过 `man curl` 阅读手册。  \r\n> 这份笔记覆盖了 90% 的日常使用场景，建议收藏备用！',"./articles/web__ReactStart.md":`# Start\r
## first and fast\r
![[Pasted image 20260103141916.png]]\r
\r
## File board\r
\`\`\` jsx\r
import { createRoot } from 'react-dom/client';\r
\r
function HelloMessage({ name }) {\r
  return <div>Hello {name}</div>;\r
}\r
\r
const root = createRoot(document.getElementById('container'));\r
root.render(<HelloMessage name="Taylor" />);\r
\`\`\`\r
## \r
\r
# State\r
	- how to use state\r
\r
![[Pasted image 20251218142432.png]]\r
\r
- destructure initial value\r
![[Pasted image 20251218142636.png]]\r
# Funcation useEffect\r
![[Pasted image 20251208210909.png]]\r
![[Pasted image 20251208214121.png]]\r
![[Pasted image 20251208214249.png]]\r
## poss pose to next com and usestate different type\r
![[Pasted image 20260105202300.png]]\r
\r
\`\`\`jsx\r
const [pose,setPose] = useState(0);\r
const [pose,setPose]=useState({name:"bear",story:"i have a bear dream"});\r
\r
<fun pos={pose} setPos={setPose} />\r
\`\`\`\r
## Upgrade State\r
\`\`\`jsx\r
setPose(s=>s+1);\r
\`\`\`\r
notice less use\r
\`\`\`jsx\r
setPose(pose+1);\r
\`\`\`\r
# Input\r
- if i want to input something to web \r
\`\`\`jsx\r
\xA0 const handleChange = (event) => {\r
\r
\xA0 \xA0 setValue(event.target.value);\r
\r
\xA0 };\r
\xA0 \xA0 \xA0 \xA0<input\r
\r
\xA0 \xA0 \xA0 \xA0 type="text"\r
\r
\xA0 \xA0 \xA0 \xA0 placeholder={props.defaultText}\r
\r
\xA0 \xA0 \xA0 \xA0 value={value}\r
\r
\xA0 \xA0 \xA0 \xA0 onChange={handleChange}\r
\r
\xA0 \xA0 \xA0 \xA0 className="NewPostInput-input"\r
\r
\xA0 \xA0 \xA0 />\r
\`\`\`\r
# Routing\r
- import start\r
![[Pasted image 20260207142349.png]]\r
	- next set index.jsx\r
![[Pasted image 20260207142548.png]]`,"./articles/web__class1.md":`# tag about HTML\r
- \\<tagname abc=""\\>   content goes here \\<tagname\\>\r
- Inserting links\r
	- \\<a href=""\\>  \\### \\<a>\r
- INserting images\r
	- \\<img src="" alt=""\\>\r
- \\<div id=""\\>\r
	- group one or more tag togeter\r
- \\<span id=""\\> \r
	- group one or more tag to one line	\r
# CSS\r
- ruleset (rule)\r
\`\`\`\r
div {\r
	color: red;\r
	font-family: Arial;\r
	font-size: 24pt;\r
}\r
\`\`\`\r
- about \r
\`\`\`\r
hightst\r
	inline style like (ignore)\r
	id attributes like #unique{...}\r
	class .       like .info{...}\r
	elements      like div{...}\r
\`\`\`\r
\r
# JS\r
- ==\r
\`\`\`\r
\r
In JavaScript, == performs type coercion (i.e. forces the arguments to be of the same type before comparing them)\r
\`\`\`\r
# map and filter\r
- \`.map((a)=> {return b;})\`  and \`.map((a) => (b)\`\r
- filter is same way to use;\r
\r
`,"./articles/web__html.md":`# 超链接\r
- \\<a href=" "> </a>\r
	- \`link\` 未使用\r
	-  \`visited\` 已使用\r
	- \`hover\` 悬浮时\r
	- \`adtive\` 使用时\r
	\r
- \\<h1 style=text-align: center;"> </h1> 标题居中\r
- \\<table> \r
- \\<tr>行\r
- \\<th> 首行\r
- \\<td>   单元格\r
- \r
## audio\r
极简方案：仅自动循环（适合纯静态页面）\r
\r
无需 JS，仅用标签属性实现基础背景音乐，适合简单场景（可能被部分浏览器拦截，无控制功能）。\r
\r
html\r
\r
\r
\r
\`\`\`html\r
<audio autoplay loop preload="auto" style="display: none;">\r
  <source src="background.mp3" type="audio/mpeg">\r
</audio>\r
\`\`\`\r
\r
\r
| 属性名     | 作用       | 取值规则                                                |\r
| ------- | -------- | --------------------------------------------------- |\r
| colspan | 横向合并（跨列） | 正整数，代表合并的列数（如 colspan="2" 表示合并当前列及右侧 1 列，共 2 列）     |\r
| rowspan | 纵向合并（跨行） | 正整数，代表合并的行数（如 rowspan="3" 表示合并当前行及下方 2 行，共 3 行）<br> |\r
# HTML 段落样式设置\r
\r
  \r
\r
在 HTML 中，\`<p>\` 标签用于定义段落，通过 CSS 可以对 \`<p>\` 标签所包含的段落进行丰富的样式设置，以下是常见的段落样式设置方向及示例代码：\r
\r
  \r
\r
### 文本格式相关\r
\r
  \r
\r
#### 文本对齐\r
\r
  \r
\r
可以设置段落文本的对齐方式，如左对齐、右对齐、居中对齐、两端对齐。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
/\\* 左对齐（默认值） \\*/\r
\r
  \r
\r
p {\r
\r
  \r
\r
&#x20; text-align: left;\r
\r
  \r
\r
}\r
\r
  \r
\r
/\\* 右对齐 \\*/\r
\r
  \r
\r
p.right {\r
\r
  \r
\r
&#x20; text-align: right;\r
\r
  \r
\r
}\r
\r
  \r
\r
/\\* 居中对齐 \\*/\r
\r
  \r
\r
p.center {\r
\r
  \r
\r
&#x20; text-align: center;\r
\r
  \r
\r
}\r
\r
  \r
\r
/\\* 两端对齐 \\*/\r
\r
  \r
\r
p.justify {\r
\r
  \r
\r
&#x20; text-align: justify;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
对应的 HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是左对齐的段落。\\</p>\r
\r
  \r
\r
\\<p class="right">这是右对齐的段落。\\</p>\r
\r
  \r
\r
\\<p class="center">这是居中对齐的段落。\\</p>\r
\r
  \r
\r
\\<p class="justify">这是两端对齐的段落，两端对齐会使文本在一行内尽可能均匀分布，让左右两边都对齐，常用于排版要求较高的文本内容。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 文本缩进\r
\r
  \r
\r
可以设置段落首行文本的缩进距离。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置首行缩进 2 个字符宽度（通常一个中文字符宽度约为 1em） \\*/\r
\r
  \r
\r
&#x20; text-indent: 2em;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是首行缩进 2em 的段落，常用于中文文章等排版场景，让段落开头有缩进效果，更符合阅读习惯。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 行高\r
\r
  \r
\r
用于设置段落文本的行与行之间的高度。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置行高为字体大小的 1.5 倍，使文本行间距更舒适 \\*/\r
\r
  \r
\r
&#x20; line-height: 1.5;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是设置了行高的段落，合适的行高可以提升文本的可读性，让读者在阅读时更轻松。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
### 字体相关\r
\r
  - html 标签上下标\r
	  - \`sup\` 上标\r
	- \`sub\`  下标\r
- css 上下标\r
\r
##  段前空格\r
text - indent: 2 em (em当前字符大小)\r
#### 字体族\r
\r
  \r
\r
可以指定段落文本使用的字体。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 优先使用 "Microsoft YaHei" 字体，若没有则使用 sans-serif 类字体（无衬线字体，如 Arial 等） \\*/\r
\r
  \r
\r
&#x20; font-family: "Microsoft YaHei", sans-serif;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是设置了字体族的段落，不同的字体能带来不同的视觉效果和阅读体验。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 字体大小\r
\r
  \r
\r
设置段落文本的字体大小。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置字体大小为 16 像素 \\*/\r
\r
  \r
\r
&#x20; font-size: 16px;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是设置了字体大小的段落，合适的字体大小对于不同的使用场景（如网页、打印等）很重要。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 字体样式\r
\r
  \r
\r
可以设置字体为斜体等样式。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p.italic {\r
\r
  \r
\r
&#x20; /\\* 设置字体为斜体 \\*/\r
\r
  \r
\r
&#x20; font-style: italic;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p class="italic">这是斜体样式的段落，斜体常用于强调文本内容等情况。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 字体粗细\r
\r
  \r
\r
设置字体的粗细程度。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p.bold {\r
\r
  \r
\r
&#x20; /\\* 设置字体为粗体 \\*/\r
\r
  \r
\r
&#x20; font-weight: bold;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p class="bold">这是粗体样式的段落，粗体可以让文本更醒目，起到强调作用。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
### 颜色与背景相关\r
\r
  \r
\r
#### 文本颜色\r
\r
  \r
\r
设置段落文本的颜色。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置文本颜色为蓝色 \\*/\r
\r
  \r
\r
&#x20; color: blue;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是蓝色文本的段落，不同的文本颜色可以用于区分不同类型的内容或美化页面。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 背景颜色\r
\r
  \r
\r
设置段落的背景颜色。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置背景颜色为浅灰色 \\*/\r
\r
  \r
\r
&#x20; background-color: #f0f0f0;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是带有浅灰色背景的段落，背景颜色可以让段落与其他内容在视觉上区分开。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 背景图片\r
\r
  \r
\r
可以给段落设置背景图片。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置背景图片，若图片较小会重复平铺；no-repeat 表示不重复；center 表示背景图片居中 \\*/\r
\r
  \r
\r
&#x20; background-image: url("bg.jpg");\r
\r
  \r
\r
&#x20; background-repeat: no-repeat;\r
\r
  \r
\r
&#x20; background-position: center;\r
\r
  \r
\r
&#x20; /\\* 为了让背景图片效果更明显，设置一定的内边距 \\*/\r
\r
  \r
\r
&#x20; padding: 20px;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是带有背景图片的段落，背景图片可以为段落增添独特的视觉效果。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
### 盒模型相关\r
\r
  \r
\r
#### 内边距（Padding）\r
\r
  \r
\r
设置段落内容与段落边框之间的距离。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 上、右、下、左内边距分别为 10px、15px、10px、15px \\*/\r
\r
  \r
\r
&#x20; padding: 10px 15px;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是设置了内边距的段落，内边距可以让文本与边框（如果有）之间有一定的空隙，提升可读性。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
#### 外边距（Margin）\r
\r
  \r
\r
设置段落与其他元素之间的距离。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 上、右、下、左外边距分别为 20px、0、20px、0 \\*/\r
\r
  \r
\r
&#x20; margin: 20px 0;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是第一段设置了外边距的段落。\\</p>\r
\r
  \r
\r
\\<p>这是第二段设置了外边距的段落，两段之间会有 20px 的垂直距离。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
# 边框（Border）\r
\r
  \r
\r
可以给段落添加边框。\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
p {\r
\r
  \r
\r
&#x20; /\\* 设置边框为 1px 宽的实线，颜色为黑色 \\*/\r
\r
  \r
\r
&#x20; border: 1px solid black;\r
\r
  \r
\r
}\r
\r
\`\`\`\r
\r
  \r
\r
HTML 示例：\r
\r
  \r
  \r
  \r
\r
\`\`\`\r
\r
\\<p>这是带有边框的段落，边框可以清晰地界定段落的范围。\\</p>\r
\r
\`\`\`\r
\r
  \r
\r
> （注：文档部分内容可能由 AI 生成）\r
​\r
\r
\r
\r
# CSS Border 属性详解\r
\r
CSS 的 \`border\` 属性用于为 HTML 元素添加边框，是网页设计中最常用的样式属性之一。下面详细介绍 border 的各种用法和技巧。\r
\r
## 1. 基本语法与简写形式\r
\r
### 简写属性（最常用）\r
\`\`\`css\r
element {\r
  border: [width] [style] [color];\r
}\r
\`\`\`\r
\r
**示例：**\r
\`\`\`css\r
.box {\r
  border: 2px solid #333;\r
}\r
\`\`\`\r
\r
### 分开设置（更灵活）\r
\`\`\`css\r
element {\r
  border-width: 2px;    /* 边框宽度 */\r
  border-style: solid;  /* 边框样式 */\r
  border-color: #333;   /* 边框颜色 */\r
}\r
\`\`\`\r
\r
## 2. Border Style (边框样式)\r
\r
| 值 | 效果 | 示例 |\r
|-----|------|-------|\r
| \`none\` | 无边框 | 常用于覆盖继承的边框 |\r
| \`hidden\` | 隐藏边框（与 none 类似，但在表格中有区别） | - |\r
| \`solid\` | 实线边框 | █████████ |\r
| \`dashed\` | 虚线边框 | - - - - - - - |\r
| \`dotted\` | 点线边框 | · · · · · · · |\r
| \`double\` | 双线边框 | ═══════════ |\r
| \`groove\` | 3D 凹槽边框 | 根据颜色产生凹陷效果 |\r
| \`ridge\` | 3D 垄状边框 | 根据颜色产生凸起效果 |\r
| \`inset\` | 3D 内嵌边框 | 元素看起来被嵌入 |\r
| \`outset\` | 3D 外凸边框 | 元素看起来从页面凸出 |\r
\r
**示例：**\r
\`\`\`css\r
.solid { border: 2px solid blue; }\r
.dashed { border: 2px dashed red; }\r
.dotted { border: 2px dotted green; }\r
.double { border: 3px double purple; }\r
.groove { border: 3px groove #666; }\r
.ridge { border: 3px ridge #666; }\r
.inset { border: 3px inset #999; }\r
.outset { border: 3px outset #999; }\r
\`\`\`\r
\r
## 3. Border Width (边框宽度)\r
\r
可以使用具体数值或关键字：\r
\`\`\`css\r
element {\r
  border-width: 1px;       /* 具体像素值 */\r
  border-width: medium;    /* medium (默认) */\r
  border-width: thin;      /* thin (细) */\r
  border-width: thick;     /* thick (粗) */\r
}\r
\`\`\`\r
\r
### 四值语法（分别设置四个边）\r
\`\`\`css\r
element {\r
  border-width: 1px 2px 3px 4px; /* 上 右 下 左 (顺时针) */\r
  border-width: 1px 2px 3px;     /* 上 左右 下 */\r
  border-width: 1px 2px;         /* 上下 左右 */\r
  border-width: 1px;             /* 四边相同 */\r
}\r
\`\`\`\r
\r
## 4. Border Color (边框颜色)\r
\r
支持多种颜色表示方式：\r
\`\`\`css\r
element {\r
  border-color: #ff0000;      /* 十六进制 */\r
  border-color: red;          /* 颜色名称 */\r
  border-color: rgb(255,0,0); /* RGB */\r
  border-color: rgba(255,0,0,0.5); /* RGBA (带透明度) */\r
  border-color: hsl(0,100%,50%); /* HSL */\r
  border-color: transparent; /* 透明 */\r
}\r
\`\`\`\r
\r
## 5. 单边边框设置\r
\r
当需要只设置一个或几个边的边框时：\r
\r
\`\`\`css\r
element {\r
  /* 顶部边框 */\r
  border-top: 2px solid red;\r
  \r
  /* 右侧边框 */\r
  border-right: 3px dashed blue;\r
  \r
  /* 底部边框 */\r
  border-bottom: 1px dotted green;\r
  \r
  /* 左侧边框 */\r
  border-left: 4px double purple;\r
}\r
\`\`\`\r
\r
也可以分开设置单边的宽度、样式、颜色：\r
\`\`\`css\r
element {\r
  border-top-width: 2px;\r
  border-top-style: solid;\r
  border-top-color: red;\r
}\r
\`\`\`\r
\r
## 6. Border Radius (圆角边框)\r
\r
CSS3 引入的圆角属性：\r
\`\`\`css\r
element {\r
  border-radius: 10px;          /* 所有角相同 */\r
  border-radius: 10px 20px;     /* 水平 垂直 */\r
  border-radius: 5px 10px 15px 20px; /* 左上 右上 右下 左下 */\r
  \r
  /* 椭圆形圆角 */\r
  border-radius: 50%;           /* 完美圆形 (当宽高相等时) */\r
  border-radius: 30px/15px;     /* 水平半径/垂直半径 */\r
}\r
\`\`\`\r
\r
**示例：圆形图片：**\r
\`\`\`css\r
.avatar {\r
  width: 100px;\r
  height: 100px;\r
  border-radius: 50%;\r
  border: 2px solid #fff;\r
  object-fit: cover;\r
}\r
\`\`\`\r
\r
## 7. 实用示例\r
\r
### 1. 卡片设计\r
\`\`\`css\r
.card {\r
  border: 1px solid #e0e0e0;\r
  border-radius: 8px;\r
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\r
  padding: 16px;\r
  margin: 10px;\r
}\r
\`\`\`\r
\r
### 2. 按钮设计\r
\`\`\`css\r
.button {\r
  border: 2px solid #0066cc;\r
  border-radius: 4px;\r
  background: #007bff;\r
  color: white;\r
  padding: 8px 16px;\r
  cursor: pointer;\r
  transition: all 0.3s;\r
}\r
\r
.button:hover {\r
  border-color: #0056b3;\r
  background: #0069d9;\r
}\r
\`\`\`\r
\r
### 3. 表格边框\r
\`\`\`css\r
table {\r
  border-collapse: collapse; /* 合并边框 */\r
  width: 100%;\r
}\r
\r
th, td {\r
  border: 1px solid #ddd;\r
  padding: 12px;\r
  text-align: left;\r
}\r
\r
th {\r
  background-color: #f5f5f5;\r
}\r
\`\`\`\r
\r
### 4. 三角形 (使用 border 创建)\r
\`\`\`css\r
.triangle-up {\r
  width: 0;\r
  height: 0;\r
  border-left: 20px solid transparent;\r
  border-right: 20px solid transparent;\r
  border-bottom: 40px solid #333;\r
}\r
\r
.triangle-down {\r
  width: 0;\r
  height: 0;\r
  border-left: 20px solid transparent;\r
  border-right: 20px solid transparent;\r
  border-top: 40px solid #333;\r
}\r
\`\`\`\r
\r
### 5. 响应式边框（媒体查询）\r
\`\`\`css\r
.box {\r
  border: 2px solid #333;\r
  padding: 15px;\r
}\r
\r
@media (max-width: 768px) {\r
  .box {\r
    border-width: 1px;\r
    border-style: dashed;\r
  }\r
}\r
\`\`\`\r
\r
## 8. 浏览器兼容性提示\r
\r
- \`border-radius\` 在现代浏览器中都有良好支持\r
- 对于非常旧的 IE 版本（IE8 及以下），可能需要使用 polyfill\r
- 使用 CSS 前缀可提高兼容性（通常现代构建工具会自动添加）：\r
  \`\`\`css\r
  .element {\r
    -webkit-border-radius: 10px;\r
    -moz-border-radius: 10px;\r
    border-radius: 10px;\r
  }\r
  \`\`\`\r
\r
## 9. 最佳实践\r
\r
1. **使用简写属性**：\`border: 1px solid #ccc;\` 比分别设置更简洁\r
2. **注意盒模型**：边框宽度会增加元素的总尺寸（除非使用 \`box-sizing: border-box\`）\r
3. **语义化使用**：用边框分隔内容区域，增强可读性\r
4. **一致性**：在整个项目中保持边框样式的一致性\r
5. **性能考虑**：过度使用复杂的边框样式（特别是动画时）可能影响性能\r
\r
## 10. 完整示例\r
\r
\`\`\`html\r
<!DOCTYPE html>\r
<html>\r
<head>\r
  <style>\r
    * {\r
      box-sizing: border-box;\r
    }\r
    \r
    body {\r
      font-family: Arial, sans-serif;\r
      background-color: #f5f5f5;\r
      padding: 20px;\r
    }\r
    \r
    .container {\r
      max-width: 1200px;\r
      margin: 0 auto;\r
    }\r
    \r
    .card {\r
      background: white;\r
      border: 1px solid #e0e0e0;\r
      border-radius: 8px;\r
      padding: 20px;\r
      margin-bottom: 20px;\r
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);\r
    }\r
    \r
    h2 {\r
      border-bottom: 2px solid #007bff;\r
      padding-bottom: 8px;\r
      color: #333;\r
    }\r
    \r
    .boxes {\r
      display: flex;\r
      flex-wrap: wrap;\r
      gap: 15px;\r
    }\r
    \r
    .box {\r
      width: 100px;\r
      height: 100px;\r
      display: flex;\r
      align-items: center;\r
      justify-content: center;\r
      color: white;\r
      font-weight: bold;\r
      margin: 5px;\r
    }\r
    \r
    .box-1 { border: 3px solid #ff6b6b; background: #ff8e8e; }\r
    .box-2 { border: 3px dashed #4ecdc4; background: #6ed5cf; }\r
    .box-3 { border: 3px dotted #45b7d1; background: #6ac7e0; }\r
    .box-4 { border: 4px double #96ceb4; background: #b1e0c9; }\r
    .box-5 { \r
      border: 3px solid transparent;\r
      border-image: linear-gradient(45deg, #ff9a9e 0%, #fad0c4 100%) 1;\r
      background: linear-gradient(45deg, #ff9a9e 0%, #fad0c4 100%);\r
    }\r
    .box-6 { \r
      border: 3px solid #9d85d3; \r
      border-radius: 50%;\r
      background: #b1a0e0;\r
    }\r
    \r
    .button {\r
      display: inline-block;\r
      border: 2px solid #007bff;\r
      border-radius: 4px;\r
      background: #007bff;\r
      color: white;\r
      padding: 8px 16px;\r
      text-decoration: none;\r
      font-weight: bold;\r
      transition: all 0.3s;\r
      margin: 10px 5px;\r
    }\r
    \r
    .button:hover {\r
      border-color: #0056b3;\r
      background: #0069d9;\r
    }\r
    \r
    .button-outline {\r
      background: transparent;\r
      color: #007bff;\r
    }\r
    \r
    .button-outline:hover {\r
      background: rgba(0,123,255,0.1);\r
    }\r
    \r
    .avatar {\r
      width: 80px;\r
      height: 80px;\r
      border-radius: 50%;\r
      border: 3px solid #fff;\r
      background: #007bff;\r
      display: flex;\r
      align-items: center;\r
      justify-content: center;\r
      color: white;\r
      font-weight: bold;\r
      margin: 10px;\r
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="container">\r
    <div class="card">\r
      <h2>各种边框样式示例</h2>\r
      <div class="boxes">\r
        <div class="box box-1">Solid</div>\r
        <div class="box box-2">Dashed</div>\r
        <div class="box box-3">Dotted</div>\r
        <div class="box box-4">Double</div>\r
        <div class="box box-5">Gradient</div>\r
        <div class="box box-6">Circle</div>\r
      </div>\r
    </div>\r
    \r
    <div class="card">\r
      <h2>按钮示例</h2>\r
      <a href="#" class="button">主要按钮</a>\r
      <a href="#" class="button button-outline">轮廓按钮</a>\r
    </div>\r
    \r
    <div class="card">\r
      <h2>头像/圆形边框</h2>\r
      <div class="avatar">U</div>\r
    </div>\r
  </div>\r
</body>\r
</html>\r
\`\`\`\r
\r
## 11. 高级技巧\r
\r
### 1. 动画边框\r
\`\`\`css\r
.animated-border {\r
  position: relative;\r
  padding: 20px;\r
}\r
\r
.animated-border::before {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  width: 100%;\r
  height: 100%;\r
  border: 2px solid #007bff;\r
  animation: borderMove 2s linear infinite;\r
}\r
\r
@keyframes borderMove {\r
  0% { transform: translateX(-100%); }\r
  100% { transform: translateX(100%); }\r
}\r
\`\`\`\r
\r
### 2. 渐变边框\r
\`\`\`css\r
.gradient-border {\r
  position: relative;\r
  padding: 20px;\r
  border-radius: 8px;\r
}\r
\r
.gradient-border::before {\r
  content: '';\r
  position: absolute;\r
  inset: -2px;\r
  background: linear-gradient(45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb);\r
  z-index: -1;\r
  border-radius: 10px;\r
  filter: blur(2px);\r
}\r
\`\`\`\r
\r
这些 CSS border 技巧可以帮助你创建丰富的视觉效果，提升网站的用户体验和美观度。根据项目需求选择合适的边框样式，保持设计的一致性和简洁性。\r
\r
# table\r
\`\`\`\r
 <table>：表格的容器标签 \r
 <tr>：表格的行（table row）\r
 <td>：表格的单元格（table data） \r
 <th>：表头单元格（table header，默认加粗居中） \r
 <thead>：表格头部（可选，用于包裹表头行） \r
 <tbody>：表格主体（可选，用于包裹数据行，浏览器会自动识别） \r
 <tfoot>：表格底部（可选，用于汇总信息）\r
\`\`\`\r
\r
#### 1. 表格整体属性（\`<table>\`\xA0标签）\r
\r
- \`border\`：设置表格边框宽度（单位：像素），默认\xA0\`0\`（无边框）。\r
- \`width\`/\`height\`：表格的宽度 / 高度（可设像素\xA0\`px\`\xA0或百分比\xA0\`%\`）。\r
- \`cellspacing\`：单元格之间的间距（默认 2px）。\r
- \`cellpadding\`：单元格内容与边框的内边距（默认 1px）。\r
- \`align\`：表格在页面中的对齐方式（\`left\`/\`center\`/\`right\`，建议用 CSS 替代）。\r
\`\`\`\r
\r
<style type="text/css"> /* CSS 样式规则（选择器 + 样式属性） */ \r
选择器 \r
{\r
 属性名:\r
 属性值;\r
 多个属性用分号分隔; \r
 } </style>\r
 \r
 \`\`\`\r
# display\r
\r
\r
# CSS Flexbox 布局完全指南\r
\r
Flexbox（弹性盒子布局）是 CSS3 中用于一维布局的强大工具，能轻松实现响应式设计和复杂排列。以下是对 Flexbox 布局的全面解析：\r
\r
## 1. 基础概念\r
\r
\`\`\`css\r
.container {\r
  display: flex;       /* 启用 flex 布局 */\r
  /* 或 */\r
  display: inline-flex; /* 行内 flex 容器 */\r
}\r
\`\`\`\r
\r
Flexbox 由两部分组成：\r
- **Flex 容器** (Flex Container) - 父元素\r
- **Flex 项目** (Flex Items) - 直接子元素\r
\r
## 2. 容器属性 (Parent Properties)\r
\r
### 2.1 flex-direction（主轴方向）\r
\`\`\`css\r
.container {\r
  flex-direction: row;            /* 默认，水平从左到右 */\r
  flex-direction: row-reverse;    /* 水平从右到左 */\r
  flex-direction: column;         /* 垂直从上到下 */\r
  flex-direction: column-reverse; /* 垂直从下到上 */\r
}\r
\`\`\`\r
\r
### 2.2 flex-wrap（换行方式）\r
\`\`\`css\r
.container {\r
  flex-wrap: nowrap;      /* 默认，不换行 */\r
  flex-wrap: wrap;        /* 换行，第一行在顶部 */\r
  flex-wrap: wrap-reverse; /* 换行，第一行在底部 */\r
}\r
\`\`\`\r
\r
### 2.3 flex-flow（简写属性）\r
\`\`\`css\r
.container {\r
  flex-flow: row wrap; /* flex-direction + flex-wrap */\r
}\r
\`\`\`\r
\r
### 2.4 justify-content（主轴对齐）\r
\`\`\`css\r
.container {\r
  justify-content: flex-start;   /* 默认，项目位于主轴起点 */\r
  justify-content: flex-end;     /* 项目位于主轴终点 */\r
  justify-content: center;       /* 居中 */\r
  justify-content: space-between; /* 两端对齐，项目间间隔相等 */\r
  justify-content: space-around;  /* 项目周围间隔相等(两侧间隔为中间一半) */\r
  justify-content: space-evenly;  /* 项目间隔完全相等 */\r
}\r
\`\`\`\r
\r
### 2.5 align-items（交叉轴对齐）\r
\`\`\`css\r
.container {\r
  align-items: stretch;     /* 默认，填充整个容器高度 */\r
  align-items: flex-start;  /* 交叉轴起点对齐 */\r
  align-items: flex-end;    /* 交叉轴终点对齐 */\r
  align-items: center;      /* 交叉轴居中 */\r
  align-items: baseline;    /* 按基准线对齐 */\r
}\r
\`\`\`\r
\r
### 2.6 align-content（多行对齐）\r
当有多行 flex 项目时起作用：\r
\`\`\`css\r
.container {\r
  align-content: stretch;      /* 默认，填充整个容器 */\r
  align-content: flex-start;   /* 起点对齐 */\r
  align-content: flex-end;     /* 终点对齐 */\r
  align-content: center;       /* 居中 */\r
  align-content: space-between; /* 两端对齐 */\r
  align-content: space-around;  /* 周围间隔相等 */\r
}\r
\`\`\`\r
\r
## 3. 项目属性 (Item Properties)\r
\r
### 3.1 order（排序）\r
\`\`\`css\r
.item {\r
  order: 1; /* 默认为 0，数值越小排序越靠前 */\r
}\r
\`\`\`\r
\r
### 3.2 flex-grow（放大比例）\r
\`\`\`css\r
.item {\r
  flex-grow: 0; /* 默认，不放大 */\r
  flex-grow: 1; /* 剩余空间分配比例 */\r
}\r
\`\`\`\r
\r
### 3.3 flex-shrink（缩小比例）\r
\`\`\`css\r
.item {\r
  flex-shrink: 1; /* 默认，空间不足时缩小比例 */\r
  flex-shrink: 0; /* 不缩小 */\r
}\r
\`\`\`\r
\r
### 3.4 flex-basis（初始大小）\r
\`\`\`css\r
.item {\r
  flex-basis: auto;    /* 默认，基于内容 */\r
  flex-basis: 200px;   /* 固定值 */\r
  flex-basis: 30%;     /* 百分比 */\r
}\r
\`\`\`\r
\r
### 3.5 flex（简写属性）\r
\`\`\`css\r
.item {\r
  flex: 0 1 auto;       /* 默认值: flex-grow flex-shrink flex-basis */\r
  flex: 1;              /* 等同于 flex: 1 1 0% */\r
  flex: 2 3 200px;      /* 自定义值 */\r
}\r
\`\`\`\r
\r
### 3.6 align-self（单独对齐）\r
\`\`\`css\r
.item {\r
  align-self: auto;       /* 继承容器的 align-items */\r
  align-self: flex-start; /* 覆盖容器设置，单独对齐 */\r
  align-self: center;\r
  /* 其他值同 align-items */\r
}\r
\`\`\`\r
\r
## 4. 实用布局示例\r
\r
### 4.1 水平垂直居中\r
\`\`\`css\r
.center-container {\r
  display: flex;\r
  justify-content: center; /* 水平居中 */\r
  align-items: center;     /* 垂直居中 */\r
  height: 200px;\r
  border: 1px solid #ccc;\r
}\r
\`\`\`\r
\r
### 4.2 响应式导航栏\r
\`\`\`css\r
.navbar {\r
  display: flex;\r
  flex-wrap: wrap; /* 允许在小屏幕上换行 */\r
  justify-content: space-between;\r
  padding: 1rem;\r
}\r
\r
.nav-links {\r
  display: flex;\r
  gap: 1rem; /* 项目间间隙 */\r
}\r
\r
.menu-toggle {\r
  display: none;\r
}\r
\r
/* 媒体查询 - 移动设备 */\r
@media (max-width: 768px) {\r
  .nav-links {\r
    order: 3; /* 移动到第三位 */\r
    width: 100%;\r
    flex-direction: column;\r
    display: none; /* 默认隐藏 */\r
  }\r
  \r
  .menu-toggle {\r
    display: block; /* 显示汉堡菜单 */\r
    order: 1;\r
  }\r
  \r
  /* JavaScript 需添加 active 类切换菜单 */\r
  .nav-links.active {\r
    display: flex;\r
  }\r
}\r
\`\`\`\r
\r
### 4.3 等分列布局\r
\`\`\`css\r
.grid-container {\r
  display: flex;\r
  flex-wrap: wrap;\r
}\r
\r
.grid-item {\r
  flex: 1 0 300px; /* grow=1, shrink=0, basis=300px */\r
  margin: 10px;\r
  min-height: 150px;\r
  background: #f0f0f0;\r
}\r
\`\`\`\r
\r
### 4.4 页脚布局\r
\`\`\`css\r
.footer {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  padding: 2rem;\r
}\r
\r
.footer-section {\r
  flex: 1 0 200px; /* 最小宽度200px，允许增长 */\r
  margin-bottom: 1.5rem;\r
}\r
\`\`\`\r
\r
## 5. 完整示例：卡片布局\r
\r
\`\`\`html\r
<!DOCTYPE html>\r
<html lang="zh-CN">\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
  <title>Flexbox 卡片布局</title>\r
  <style>\r
    * {\r
      box-sizing: border-box;\r
      margin: 0;\r
      padding: 0;\r
    }\r
\r
    body {\r
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\r
      line-height: 1.6;\r
      color: #333;\r
      background-color: #f5f7fa;\r
      padding: 20px;\r
    }\r
\r
    .container {\r
      max-width: 1200px;\r
      margin: 0 auto;\r
    }\r
\r
    header {\r
      text-align: center;\r
      margin-bottom: 2rem;\r
    }\r
\r
    /* Flex 容器 */\r
    .card-container {\r
      display: flex;\r
      flex-wrap: wrap;\r
      justify-content: space-between;\r
      gap: 20px; /* 项目间间隙，现代浏览器支持 */\r
    }\r
\r
    /* 卡片样式 */\r
    .card {\r
      flex: 1 0 300px; /* 基础宽度300px，允许增长，不允许缩小 */\r
      background: white;\r
      border-radius: 8px;\r
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);\r
      overflow: hidden;\r
      transition: transform 0.3s ease, box-shadow 0.3s ease;\r
    }\r
\r
    .card:hover {\r
      transform: translateY(-5px);\r
      box-shadow: 0 6px 15px rgba(0,0,0,0.15);\r
    }\r
\r
    .card-image {\r
      height: 200px;\r
      background-size: cover;\r
      background-position: center;\r
    }\r
\r
    .card-content {\r
      padding: 20px;\r
    }\r
\r
    .card-title {\r
      font-size: 1.4rem;\r
      margin-bottom: 10px;\r
      color: #2c3e50;\r
    }\r
\r
    .card-text {\r
      color: #7f8c8d;\r
      margin-bottom: 15px;\r
    }\r
\r
    .card-footer {\r
      display: flex;\r
      justify-content: space-between;\r
      align-items: center;\r
      padding-top: 15px;\r
      border-top: 1px solid #eee;\r
    }\r
\r
    .btn {\r
      background: #3498db;\r
      color: white;\r
      border: none;\r
      padding: 8px 16px;\r
      border-radius: 4px;\r
      cursor: pointer;\r
      font-weight: bold;\r
      transition: background 0.3s;\r
    }\r
\r
    .btn:hover {\r
      background: #2980b9;\r
    }\r
\r
    /* 响应式调整 */\r
    @media (max-width: 768px) {\r
      .card-container {\r
        justify-content: center; /* 小屏幕上居中 */\r
      }\r
      \r
      .card {\r
        flex: 1 0 100%; /* 全宽 */\r
        max-width: 100%;\r
      }\r
    }\r
\r
    /* 页脚 */\r
    footer {\r
      margin-top: 3rem;\r
      text-align: center;\r
      padding: 20px;\r
      color: #7f8c8d;\r
      border-top: 1px solid #eee;\r
    }\r
  </style>\r
</head>\r
<body>\r
  <div class="container">\r
    <header>\r
      <h1>产品卡片布局</h1>\r
      <p>使用 Flexbox 创建的响应式卡片布局</p>\r
    </header>\r
\r
    <div class="card-container">\r
      <!-- 卡片 1 -->\r
      <article class="card">\r
        <div class="card-image" style="background-image: url('https://via.placeholder.com/300x200?text=产品1')"></div>\r
        <div class="card-content">\r
          <h2 class="card-title">高级笔记本电脑</h2>\r
          <p class="card-text">最新一代处理器，超长电池续航，轻薄机身设计，适合专业人士和学生使用。</p>\r
          <div class="card-footer">\r
            <span class="price">¥8,999</span>\r
            <button class="btn">了解更多</button>\r
          </div>\r
        </div>\r
      </article>\r
      \r
      <!-- 卡片 2 -->\r
      <article class="card">\r
        <div class="card-image" style="background-image: url('https://via.placeholder.com/300x200?text=产品2')"></div>\r
        <div class="card-content">\r
          <h2 class="card-title">无线蓝牙耳机</h2>\r
          <p class="card-text">主动降噪技术，超长播放时间，舒适贴合设计，提供卓越的音频体验。</p>\r
          <div class="card-footer">\r
            <span class="price">¥1,299</span>\r
            <button class="btn">了解更多</button>\r
          </div>\r
        </div>\r
      </article>\r
      \r
      <!-- 卡片 3 -->\r
      <article class="card">\r
        <div class="card-image" style="background-image: url('https://via.placeholder.com/300x200?text=产品3')"></div>\r
        <div class="card-content">\r
          <h2 class="card-title">智能家居套装</h2>\r
          <p class="card-text">包含智能灯泡、温控器和安全摄像头，通过手机APP轻松控制家中设备。</p>\r
          <div class="card-footer">\r
            <span class="price">¥3,499</span>\r
            <button class="btn">了解更多</button>\r
          </div>\r
        </div>\r
      </article>\r
      \r
      <!-- 卡片 4 -->\r
      <article class="card">\r
        <div class="card-image" style="background-image: url('https://via.placeholder.com/300x200?text=产品4')"></div>\r
        <div class="card-content">\r
          <h2 class="card-title">机械键盘</h2>\r
          <p class="card-text">机械轴设计，RGB背光，可编程按键，为游戏玩家和打字爱好者提供极致体验。</p>\r
          <div class="card-footer">\r
            <span class="price">¥699</span>\r
            <button class="btn">了解更多</button>\r
          </div>\r
        </div>\r
      </article>\r
    </div>\r
    \r
    <footer>\r
      <p>&copy; 2023 Flexbox 布局演示 | 响应式设计示例</p>\r
    </footer>\r
  </div>\r
</body>\r
</html>\r
\`\`\`\r
\r
## 6. 常见问题与解决方案\r
\r
### 6.1 项目溢出容器\r
\`\`\`css\r
.container {\r
  min-width: 0; /* 允许 flex 项目正确缩小 */\r
}\r
\r
.item {\r
  overflow: hidden; /* 处理内容溢出 */\r
  text-overflow: ellipsis; /* 文本溢出显示省略号 */\r
  white-space: nowrap; /* 禁止换行 */\r
}\r
\`\`\`\r
\r
### 6.2 嵌套 Flexbox\r
\`\`\`css\r
.parent {\r
  display: flex;\r
}\r
\r
.child {\r
  display: flex;\r
  flex-direction: column;\r
  flex: 1; /* 占满父元素剩余空间 */\r
}\r
\`\`\`\r
\r
### 6.3 间隙(gap)支持\r
\`\`\`css\r
.container {\r
  display: flex;\r
  gap: 16px; /* 项目间间隙，现代浏览器支持 */\r
}\r
\r
/* 旧版浏览器回退方案 */\r
.container .item:not(:last-child) {\r
  margin-right: 16px;\r
}\r
\`\`\`\r
\r
## 7. Flexbox 与 Grid 比较\r
\r
| 特性 | Flexbox | CSS Grid |\r
|------|---------|----------|\r
| 维度 | 一维布局(行或列) | 二维布局(行和列) |\r
| 适用场景 | 导航栏、对齐、分布空间 | 复杂网格、整体页面布局 |\r
| 项目分布 | 沿主轴分布 | 在网格线之间定位 |\r
| 响应式 | 适合简单响应式 | 适合复杂响应式 |\r
| 对齐控制 | 强大的单轴对齐 | 精确的行/列对齐 |\r
\r
## 8. 最佳实践\r
\r
1. **渐进增强**：确保没有 Flexbox 时也有基本布局\r
2. **使用简写**：优先使用 \`flex\` 简写属性\r
3. **语义化 HTML**：不只为布局使用 Flexbox\r
4. **性能考虑**：避免深层嵌套的 Flexbox\r
5. **混合使用**：Flexbox 和 Grid 可以结合使用\r
6. **测试响应性**：在不同屏幕尺寸下测试布局\r
\r
## 9. 兼容性\r
\r
Flexbox 在现代浏览器中有着极好的支持：\r
- Chrome 21+\r
- Firefox 20+\r
- Safari 9+\r
- Edge 12+\r
- iOS 7+\r
- Android 4.4+\r
\r
对于需要支持旧版浏览器的情况，可以使用 Autoprefixer 添加必要的浏览器前缀。\r
\r
## 10. 调试技巧\r
\r
\`\`\`css\r
/* 临时调试样式 */\r
.container {\r
  outline: 2px solid #ff00ff; /* 粉色轮廓显示容器边界 */\r
}\r
\r
.item {\r
  outline: 1px solid #00ff00; /* 绿色轮廓显示项目边界 */\r
  position: relative;\r
}\r
\r
.item::after {\r
  content: attr(class);\r
  position: absolute;\r
  bottom: 5px;\r
  right: 5px;\r
  background: rgba(255,255,255,0.8);\r
  padding: 2px 4px;\r
  font-size: 12px;\r
}\r
\`\`\`\r
\r
Flexbox 布局是现代网页设计的基础技术，掌握它可以帮助你轻松创建灵活、响应式的界面。通过结合媒体查询，你可以构建在各种设备上都能完美显示的网页布局。\r
# 列表\r
## 无序列表\r
- \`ul\` \r
## 有序\r
- \`ol\`\r
\r
\r
\r
# React 数组渲染完全指南\r
\r
## 基础知识\r
\r
### 基本语法\r
\`\`\`jsx\r
const items = ['苹果', '香蕉', '橙子'];\r
\r
function ListComponent() {\r
  return (\r
    <ul>\r
      {items.map((item, index) => (\r
        <li key={index}>{item}</li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\`\`\`\r
\r
### 关键原则\r
- **必须使用 key 属性**：React 需要它来识别元素变化\r
- **map() 是标准方法**：将数组转换为 JSX 元素集合\r
- **条件渲染**：可结合 filter() 或条件语句\r
\r
## key 属性详解\r
\r
### 什么是 key？\r
- 特殊字符串属性，用于标识列表中的元素\r
- 不会作为 prop 传入组件\r
- 帮助 React 识别哪些项已更改、添加或删除\r
\r
### 正确使用 key\r
\`\`\`jsx\r
// ✅ 最佳：使用数据中的唯一ID\r
{items.map(item => (\r
  <Item key={item.id} item={item} />\r
))}\r
\r
// ❌ 避免：使用数组索引（当列表可变时）\r
{items.map((item, index) => (\r
  <Item key={index} item={item} />\r
))}\r
\r
// ❌ 避免：缺失 key\r
{items.map(item => (\r
  <Item item={item} />\r
))}\r
\`\`\`\r
\r
### 何时可以使用索引作为 key？\r
- 列表是静态的，永远不会重新排序\r
- 项目没有唯一标识符\r
- 项目不会被过滤或分页\r
\r
## 常见错误及解决方案\r
\r
### 1. "xxx.map is not a function" 错误\r
\`\`\`jsx\r
// 错误：初始状态不是数组\r
const [items, setItems] = useState({}); // 应该是 []\r
\r
// 解决方案：确保初始值是数组\r
const [items, setItems] = useState([]);\r
\`\`\`\r
\r
### 2. key 值重复\r
\`\`\`jsx\r
// 错误：所有项使用相同 key\r
{items.map(item => (\r
  <Item key="item" item={item} />\r
))}\r
\r
// 解决方案：使用唯一标识符\r
{items.map(item => (\r
  <Item key={\`item-\${item.id}\`} item={item} />\r
))}\r
\`\`\`\r
\r
### 3. 在 map 内部修改状态\r
\`\`\`jsx\r
// 错误：在渲染过程中修改状态\r
{items.map(item => {\r
  if (item.active) setItems([...]); // 会导致无限循环\r
  return <Item item={item} />;\r
})}\r
\r
// 解决方案：使用 useEffect 或事件处理函数\r
useEffect(() => {\r
  // 处理逻辑\r
}, [items]);\r
\`\`\`\r
\r
## 高级技巧\r
\r
### 1. 条件渲染 + 映射\r
\`\`\`jsx\r
<div>\r
  {items.length > 0 ? (\r
    items.map(item => <Item key={item.id} item={item} />)\r
  ) : (\r
    <p>暂无项目</p>\r
  )}\r
</div>\r
\`\`\`\r
\r
### 2. 分组渲染\r
\`\`\`jsx\r
const groupedItems = items.reduce((groups, item) => {\r
  const category = item.category;\r
  if (!groups[category]) groups[category] = [];\r
  groups[category].push(item);\r
  return groups;\r
}, {});\r
\r
return (\r
  <div>\r
    {Object.entries(groupedItems).map(([category, items]) => (\r
      <div key={category}>\r
        <h2>{category}</h2>\r
        {items.map(item => (\r
          <Item key={item.id} item={item} />\r
        ))}\r
      </div>\r
    ))}\r
  </div>\r
);\r
\`\`\`\r
\r
### 3. 渲染优化\r
\`\`\`jsx\r
const ListItem = React.memo(({ item }) => {\r
  return <div>{item.name}</div>;\r
});\r
\r
// 父组件\r
{items.map(item => (\r
  <ListItem key={item.id} item={item} />\r
))}\r
\`\`\`\r
\r
### 4. 复杂列表转换\r
\`\`\`jsx\r
const renderItem = (item) => {\r
  switch(item.type) {\r
    case 'text':\r
      return <TextItem key={item.id} item={item} />;\r
    case 'image':\r
      return <ImageItem key={item.id} item={item} />;\r
    case 'video':\r
      return <VideoItem key={item.id} item={item} />;\r
    default:\r
      return <DefaultItem key={item.id} item={item} />;\r
  }\r
};\r
\r
return <div>{items.map(renderItem)}</div>;\r
\`\`\`\r
\r
## 性能优化\r
\r
### 1. 虚拟化长列表\r
\`\`\`jsx\r
import { FixedSizeList as List } from 'react-window';\r
\r
const Row = ({ index, style }) => (\r
  <div style={style}>{items[index].name}</div>\r
);\r
\r
const VirtualizedList = () => (\r
  <List\r
    height={600}\r
    itemCount={items.length}\r
    itemSize={35}\r
    width="100%"\r
  >\r
    {Row}\r
  </List>\r
);\r
\`\`\`\r
\r
### 2. 避免内联函数\r
\`\`\`jsx\r
// ❌ 每次渲染都会创建新函数\r
{items.map(item => (\r
  <Item \r
    key={item.id} \r
    onClick={() => handleItemClick(item.id)} \r
  />\r
))}\r
\r
// ✅ 优化：提取处理函数\r
const handleClick = useCallback((id) => {\r
  handleItemClick(id);\r
}, [handleItemClick]);\r
\r
{items.map(item => (\r
  <Item \r
    key={item.id} \r
    onClick={() => handleClick(item.id)} \r
  />\r
))}\r
\`\`\`\r
\r
## 最佳实践总结\r
\r
1. **始终为列表项提供唯一 key**\r
2. **优先使用数据中的唯一标识符作为 key**\r
3. **将复杂渲染逻辑提取到单独函数或组件**\r
4. **对大型列表使用虚拟化技术**\r
5. **避免在渲染过程中修改状态**\r
6. **使用 React.memo 优化子组件**\r
7. **为条件渲染提供加载状态和空状态**\r
8. **将映射逻辑与业务逻辑分离**\r
\r
## 完整示例\r
\r
\`\`\`jsx\r
import React, { useState, useEffect, useCallback } from 'react';\r
\r
const ProductList = () => {\r
  const [products, setProducts] = useState([]);\r
  const [loading, setLoading] = useState(true);\r
  const [error, setError] = useState(null);\r
\r
  useEffect(() => {\r
    fetchData();\r
  }, []);\r
\r
  const fetchData = async () => {\r
    try {\r
      setLoading(true);\r
      const response = await fetch('/api/products');\r
      const data = await response.json();\r
      setProducts(data);\r
    } catch (err) {\r
      setError('加载产品失败');\r
    } finally {\r
      setLoading(false);\r
    }\r
  };\r
\r
  const handleProductClick = useCallback((id) => {\r
    console.log('产品点击:', id);\r
    // 处理点击逻辑\r
  }, []);\r
\r
  if (loading) return <div className="loading">加载中...</div>;\r
  if (error) return <div className="error">{error}</div>;\r
  if (products.length === 0) return <div className="empty">暂无产品</div>;\r
\r
  return (\r
    <div className="product-list">\r
      <h1>产品列表</h1>\r
      <div className="products-grid">\r
        {products.map(product => (\r
          <ProductCard\r
            key={product.id}\r
            product={product}\r
            onClick={handleProductClick}\r
          />\r
        ))}\r
      </div>\r
    </div>\r
  );\r
};\r
\r
// 优化子组件\r
const ProductCard = React.memo(({ product, onClick }) => {\r
  return (\r
    <div \r
      className="product-card" \r
      onClick={() => onClick(product.id)}\r
      role="button"\r
      tabIndex={0}\r
    >\r
      <img src={product.image} alt={product.name} />\r
      <h3>{product.name}</h3>\r
      <p className="price">\${product.price.toFixed(2)}</p>\r
      <p className="description">{product.description}</p>\r
    </div>\r
  );\r
});\r
\r
export default ProductList;\r
\`\`\`\r
\r
掌握这些原则和技巧，你将能够高效、正确地在 React 中渲染各种复杂列表，同时保持良好的性能和可维护性。`});function $d(e){return Qd[`./articles/${e}`]||``}var ef=/(token|api[_-]?key|secret|password|passwd|bearer|authorization|credential|private[_-]?key|export\s+[A-Z_]*(KEY|TOKEN|SECRET))/i;function tf(e){return String(e||``).split(`
`).filter(e=>!ef.test(e)).join(`
`)}var nf=Hu.map(e=>{let t=tf($d(e.file));return{article:e,title:e.title.toLowerCase(),excerpt:tf(e.excerpt).toLowerCase(),body:t.toLowerCase(),plain:t.replace(/\s+/g,` `).trim()}});function rf(e,t){let n=e.plain.toLowerCase().indexOf(t);if(n<0)return tf(e.article.excerpt).slice(0,90);let r=Math.max(0,n-36),i=Math.min(e.plain.length,n+t.length+52);return`${r>0?`…`:``}${e.plain.slice(r,i).trim()}${i<e.plain.length?`…`:``}`}function af(e,t=8){let n=e.trim().toLowerCase();return n?nf.flatMap(e=>{let t=e.title.includes(n),r=e.excerpt.includes(n),i=e.body.includes(n);return!t&&!r&&!i?[]:[{article:e.article,snippet:rf(e,n),score:(t?4:0)+(r?2:0)+ +!!i}]}).sort((e,t)=>t.score-e.score||e.article.title.localeCompare(t.article.title,`zh-Hans-CN`)).slice(0,t):[]}nf.length;var of=`oleaf:popular-docnav:collapsed`,sf=`(max-width: 1280px)`,cf=[{label:`首页`,icon:`⌂`,to:`/popular`,exact:!0},{label:`学习路线`,icon:`◇`,to:`/roadmap`},{label:`笔记`,icon:`▤`,to:`/archive`},{label:`热门笔记`,icon:`↑`,to:`/hot`},{label:`收藏`,icon:`☆`,to:`/favorites`,badge:`favorites`},{label:`投稿/评论`,icon:`✎`,to:`/comments`,activePaths:[`/comments`,`/contribute`],badge:`comments`},{label:`关于`,icon:`ⓘ`,to:`/about`}];function lf(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}function uf(){try{let e=window.localStorage.getItem(of),t=e?JSON.parse(e):[];return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}function df(){let[e,t]=(0,v.useState)(()=>window.matchMedia(sf).matches);return(0,v.useEffect)(()=>{let e=window.matchMedia(sf),n=e=>t(e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function ff({onNavigate:e}){let[t,n]=(0,v.useState)(``),r=(0,v.useMemo)(()=>af(t),[t]),i=t.trim().length>0;return(0,B.jsxs)(`section`,{className:`docnav__block docnav__search`,"aria-label":`全文搜索`,children:[(0,B.jsxs)(`div`,{className:`docnav__search-box`,children:[(0,B.jsx)(`span`,{className:`docnav__search-icon`,"aria-hidden":`true`,children:`⌕`}),(0,B.jsx)(`input`,{type:`search`,className:`docnav__search-input`,value:t,placeholder:`全文搜索笔记…`,"aria-label":`全文搜索笔记`,autoComplete:`off`,onChange:e=>n(e.target.value),onKeyDown:e=>{e.key===`Escape`&&n(``)}}),i&&(0,B.jsx)(`button`,{type:`button`,className:`docnav__search-clear`,onClick:()=>n(``),"aria-label":`清空搜索`,children:`×`})]}),i&&(0,B.jsx)(`ul`,{className:`docnav__search-results`,"aria-label":`全文搜索结果`,children:r.length===0?(0,B.jsx)(`li`,{className:`docnav__search-empty`,children:`没有匹配的笔记`}):r.map(({article:t,snippet:r})=>(0,B.jsx)(`li`,{children:(0,B.jsxs)(z,{className:`docnav__search-result`,to:lf(t.category,t.title),onClick:()=>{n(``),e?.()},children:[(0,B.jsx)(`span`,{className:`docnav__search-result-title`,children:t.title}),(0,B.jsx)(`span`,{className:`docnav__search-result-snippet`,children:r})]})},t.path))})]})}function pf({groups:e,collapsed:t,onToggle:n,activeTitle:r,onNavigate:i}){return(0,B.jsxs)(`section`,{className:`docnav__block`,"aria-labelledby":`docnav-cat-title`,children:[(0,B.jsx)(`h2`,{className:`docnav__section-title`,id:`docnav-cat-title`,children:`分类`}),(0,B.jsx)(`nav`,{className:`docnav__tree`,"aria-label":`知识体系目录`,children:e.map(e=>{let a=t.includes(e.name),o=!!r&&e.items.some(e=>e.title===r);return(0,B.jsxs)(`details`,{className:`docnav__group`,open:!a,onToggle:t=>n(e.name,t.currentTarget.open),children:[(0,B.jsxs)(`summary`,{className:`docnav__group-title${o?` is-current`:``}`,children:[(0,B.jsx)(`span`,{className:`docnav__chevron`,"aria-hidden":`true`,children:a?`▸`:`▾`}),(0,B.jsx)(`span`,{className:`docnav__group-name`,children:e.name}),(0,B.jsx)(`span`,{className:`docnav__group-count`,children:e.items.length})]}),(0,B.jsx)(`ul`,{className:`docnav__items`,children:e.items.map(e=>{let t=r===e.title;return(0,B.jsx)(`li`,{children:(0,B.jsx)(z,{className:`docnav__item${t?` is-active`:``}`,to:lf(e.category,e.title),"aria-current":t?`page`:void 0,onClick:i,children:e.title})},e.path)})})]},e.name)})})]})}function mf({filters:e}){return(0,B.jsxs)(`section`,{className:`docnav__block`,"aria-labelledby":`docnav-tag-title`,children:[(0,B.jsx)(`h2`,{className:`docnav__section-title`,id:`docnav-tag-title`,children:`常用标签`}),(0,B.jsx)(`p`,{className:`docnav__hint`,children:`点击标签原地筛选，可多选叠加；状态记录在 URL 中`}),(0,B.jsx)(`div`,{className:`docnav__tags`,role:`group`,"aria-label":`按属性标签筛选`,children:od.map(t=>{let n=e.selected.includes(t);return(0,B.jsx)(`button`,{type:`button`,className:`docnav__tag${n?` is-selected`:``}`,"aria-pressed":n,onClick:()=>e.onToggle(t),children:t},t)})}),(0,B.jsxs)(`div`,{className:`docnav__tag-foot`,children:[e.selected.length>0&&(0,B.jsxs)(`button`,{type:`button`,className:`docnav__clear`,onClick:e.onClear,children:[`清空筛选 (`,e.selected.length,`)`]}),(0,B.jsxs)(`span`,{className:`docnav__count`,"aria-live":`polite`,children:[e.resultCount,` 篇`]})]})]})}function hf({onNavigate:e}){let t=st(),n=tr((0,v.useSyncExternalStore)(ir,ar,or))===`dark`,r=qd(),i=Td();return(0,B.jsxs)(`nav`,{className:`docnav__block docnav__quick`,"aria-label":`快捷功能入口`,children:[cf.map(n=>{let a=n.activePaths?n.activePaths.some(e=>t.pathname.startsWith(e)):n.to&&(n.exact?t.pathname===n.to:t.pathname.startsWith(n.to)),o=n.badge===`favorites`?r.length:n.badge===`comments`?i.length:0,s=n.badge===`favorites`&&o>0;return(0,B.jsxs)(z,{className:`docnav__quick-item${a?` is-active`:``}`,to:n.to,onClick:e,children:[(0,B.jsx)(`span`,{className:`docnav__quick-icon`,"aria-hidden":`true`,children:s?`★`:n.icon}),n.label,n.badge&&o>0&&(0,B.jsx)(`span`,{className:`docnav__quick-badge`,"aria-label":n.badge===`favorites`?`已收藏 ${o} 篇`:`${o} 条评论`,children:o>99?`99+`:o})]},n.label)}),(0,B.jsxs)(`button`,{type:`button`,className:`docnav__quick-item docnav__quick-theme`,onClick:()=>rr(n?`light`:`dark`),title:`切换到${n?`浅色`:`深色`}模式`,children:[(0,B.jsx)(`span`,{className:`docnav__quick-icon`,"aria-hidden":`true`,children:n?`☾`:`☀`}),n?`深色模式`:`浅色模式`]})]})}function gf(){return(0,B.jsx)(`footer`,{className:`docnav__intro`,children:(0,B.jsx)(`p`,{className:`docnav__intro-text`,children:Uu})})}function _f({groups:e,collapsed:t,onToggle:n,activeTitle:r,filters:i,onNavigate:a}){return(0,B.jsxs)(`div`,{className:`docnav`,children:[(0,B.jsx)(ff,{onNavigate:a}),(0,B.jsx)(pf,{groups:e,collapsed:t,onToggle:n,activeTitle:r,onNavigate:a}),i&&(0,B.jsx)(mf,{filters:i}),(0,B.jsx)(hf,{onNavigate:a}),(0,B.jsx)(gf,{})]})}function vf({activeTitle:e=null,filters:t=null}){let n=df(),[r,i]=(0,v.useState)(!1),[a,o]=(0,v.useState)(uf),s=(0,v.useMemo)(()=>rd.map(e=>({name:e.name,items:e.titles.map(e=>Hu.find(t=>t.title===e)).filter(Boolean)})),[]);(0,v.useEffect)(()=>{try{window.localStorage.setItem(of,JSON.stringify(a))}catch{}},[a]),(0,v.useEffect)(()=>{n||i(!1)},[n]),(0,v.useEffect)(()=>{if(!r)return;let e=e=>{e.key===`Escape`&&i(!1)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[r]);let c=(0,B.jsx)(_f,{groups:s,collapsed:a,onToggle:(e,t)=>o(n=>t===!n.includes(e)?n:t?n.filter(t=>t!==e):[...n,e]),activeTitle:e,filters:t,onNavigate:()=>i(!1)});return n?(0,b.createPortal)((0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`button`,{type:`button`,className:`docnav__toggle`,"aria-expanded":r,"aria-controls":`docnav-drawer`,onClick:()=>i(e=>!e),children:[(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`☰`}),` 目录`]}),(0,B.jsx)(`div`,{className:`docnav__scrim${r?` is-open`:``}`,"aria-hidden":`true`,onClick:()=>i(!1)}),(0,B.jsxs)(`div`,{id:`docnav-drawer`,className:`docnav__drawer${r?` is-open`:``}`,role:`dialog`,"aria-modal":`true`,"aria-label":`知识普及导航`,"aria-hidden":!r,children:[(0,B.jsx)(`button`,{type:`button`,className:`docnav__close`,onClick:()=>i(!1),"aria-label":`关闭目录`,children:`×`}),c]})]}),document.body):(0,B.jsx)(`aside`,{className:`docnav__dock`,"aria-label":`知识普及导航`,children:c})}function yf(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}var bf=(()=>{let e=new Set(Wu.map(e=>e.title)),t=[];for(let n of Gu)for(let r of n.topics)for(let i of r.notes??[]){if(e.has(i))continue;e.add(i);let r=Hu.find(e=>e.title===i);r&&t.push({title:i,category:r.category,direction:n.name})}return t})();function xf(e){return e.map((e,t)=>({...e,clicks:ed(e.title),index:t})).sort((e,t)=>t.clicks-e.clicks||e.index-t.index).slice(0,10)}function Sf({posts:e,labelKey:t}){return(0,B.jsx)(`ol`,{className:`hot__list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`hot__item`,children:[(0,B.jsx)(z,{className:`hot__link`,to:yf(e.category,e.title),children:e.title}),(0,B.jsx)(`span`,{className:`hot__cat`,children:e[t]}),(0,B.jsxs)(`span`,{className:`hot__clicks`,"aria-label":`点击量 ${e.clicks}`,title:`点击量 ${e.clicks}`,children:[td(e.clicks),` 次`]})]},e.title))})}function Cf(){let e=xf(Wu),t=xf(bf);return(0,B.jsx)(bu,{no:`05`,id:`hot`,title:`热门笔记`,en:`Hot Notes`,lede:`按本地记录的有效阅读次数排序，分为「笔记」与「前沿科普」两栏。读满一篇的预计时长才算一次，数据只保存在这台设备的浏览器里。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`热门笔记`}],children:(0,B.jsxs)(`div`,{className:`hot__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`hot__main`,children:[(0,B.jsxs)(`div`,{className:`hot__head`,children:[(0,B.jsx)(`h2`,{className:`hot__heading`,children:`🔥 热门笔记`}),(0,B.jsx)(`p`,{className:`hot__note`,children:`两栏共用同一套计算：点击量按有效阅读累计，显示上限 99+、记录上限 999； 按点击量降序，同次数保持配置顺序，每栏最多 10 条。每次进入本页更新排序。`})]}),(0,B.jsxs)(`div`,{className:`hot__columns`,children:[(0,B.jsxs)(`section`,{className:`hot__column`,"aria-labelledby":`hot-col-notes`,children:[(0,B.jsxs)(`header`,{className:`hot__column-head`,children:[(0,B.jsx)(`h3`,{className:`hot__column-title`,id:`hot-col-notes`,children:`▤ 笔记`}),(0,B.jsxs)(`p`,{className:`hot__column-note`,children:[`热门笔记候选池 · `,e.length,` 篇`]})]}),(0,B.jsx)(Sf,{posts:e,labelKey:`category`})]}),(0,B.jsxs)(`section`,{className:`hot__column`,"aria-labelledby":`hot-col-frontier`,children:[(0,B.jsxs)(`header`,{className:`hot__column-head`,children:[(0,B.jsx)(`h3`,{className:`hot__column-title`,id:`hot-col-frontier`,children:`◈ 前沿科普`}),(0,B.jsxs)(`p`,{className:`hot__column-note`,children:[`首页六个方向所链接的站内实操笔记 · `,t.length,` 篇`]}),(0,B.jsx)(z,{className:`hot__column-link`,to:`/popular`,children:`查看首页前沿科普 →`})]}),(0,B.jsx)(Sf,{posts:t,labelKey:`direction`}),t.length===0&&(0,B.jsx)(`p`,{className:`hot__empty`,children:`暂无关联到前沿科普选题的站内笔记。`})]})]}),(0,B.jsx)(z,{className:`hot__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}var wf={"AI__汇编.md":`2026-11-17T03:34:12.037Z`,"AI__claude.md":`2026-11-17T03:34:12.028Z`,"AI__CMake-理解与实践.md":`2026-11-17T03:34:12.024Z`,"AI__gcc.md":`2026-11-17T03:34:12.030Z`,"AI__lsinitramfs.md":`2026-11-17T03:34:12.032Z`,"AI__pthreads.md":`2026-11-17T03:34:12.035Z`,"AI__Vim光标移动与跳转速查.md":`2026-11-17T03:34:12.025Z`,"com__正则表达.md":`2026-11-17T03:34:12.049Z`,"com__Make.md":`2026-11-17T03:34:12.040Z`,"com__make and Cmake.md":`2026-11-17T03:34:12.045Z`,"com__Note.md":`2026-11-17T03:34:12.041Z`,"com__opition.md":`2026-11-17T03:34:12.047Z`,"com__pipe.md":`2026-11-17T03:34:12.048Z`,"com__RISC-V.md":`2026-11-17T03:34:12.043Z`,"crawlerL__jxau proj.md":`2026-11-17T03:34:12.050Z`,"crawlerL__scrapy.md":`2026-11-17T03:34:12.052Z`,"Harness__Pi.md":`2026-11-17T03:34:12.037Z`,"linuxP__并发.md":`2026-11-17T03:34:12.056Z`,"linuxP__同步.md":`2026-11-17T03:34:12.055Z`,"linuxP__一段 C 代码是怎么跑起来的？拆解 GCC 编译流程.md":`2026-11-19T13:20:01.632Z`,"myproj__data.md":`2026-11-17T03:34:12.058Z`,"myproj__full stack.md":`2026-11-17T03:34:12.060Z`,"tool__Algorithm.md":`2026-11-17T03:34:12.061Z`,"tool__git.md":`2026-11-17T03:34:12.062Z`,"tool__temp.md":`2026-11-17T03:34:12.063Z`,"tool__yolov10.md":`2026-11-17T03:34:12.065Z`,"web__API.md":`2026-11-17T03:34:12.068Z`,"web__Backend.md":`2026-11-17T03:34:12.070Z`,"web__class1.md":`2026-11-17T03:34:12.075Z`,"web__Curl.md":`2026-11-17T03:34:12.071Z`,"web__html.md":`2026-11-17T03:34:12.076Z`,"web__ReactStart.md":`2026-11-17T03:34:12.073Z`,"roadmap__Shell 与环境变量：PATH、export 与持久化.md":`2026-11-28T13:41:27.148Z`,"roadmap__包管理器：依赖树、版本约束与锁文件.md":`2026-11-28T13:41:27.189Z`,"roadmap__sed 与 awk：按行替换和按列统计.md":`2026-11-28T13:41:27.241Z`,"roadmap__GDB 实操：断点、观察点与 core dump.md":`2026-11-28T13:41:27.308Z`,"roadmap__进程地址空间四段式：代码段、数据段、堆与栈.md":`2026-11-28T13:41:27.355Z`,"roadmap__交叉编译：目标三元组与 sysroot.md":`2026-11-28T13:42:51.067Z`,"roadmap__归档与压缩：tar、cpio 与 gzip 的分工.md":`2026-11-28T13:42:51.111Z`,"roadmap__从加电到 systemd：initramfs 为什么存在.md":`2026-11-28T13:42:51.162Z`,"roadmap__读反汇编：从函数序言定位参数与返回值.md":`2026-11-28T13:42:51.234Z`,"roadmap__LSP 是怎么让编辑器懂代码的.md":`2026-11-28T13:42:51.282Z`,"roadmap__函数调用与栈帧：参数、返回地址与 System V AMD64.md":`2026-11-28T13:44:12.489Z`,"roadmap__静态库与动态库：.a、.so 与三个路径参数.md":`2026-11-28T13:44:12.528Z`,"roadmap__目标文件与 ELF：section、segment 与符号表.md":`2026-11-28T13:44:12.584Z`,"roadmap__STM32 外设入门：时钟、GPIO 与三种开发方式.md":`2026-11-28T13:44:12.654Z`,"roadmap__系统调用：用户态如何请内核代劳.md":`2026-11-28T13:44:12.702Z`,"roadmap__虚拟内存与分页：MMU、页表与写时复制.md":`2026-11-28T13:45:41.879Z`,"roadmap__栈溢出与三种防护：canary、NX、ASLR.md":`2026-11-28T13:45:41.923Z`,"roadmap__链接器与重定位：符号解析和链接脚本.md":`2026-11-28T13:45:41.987Z`,"roadmap__设备节点：字符设备、块设备与主次设备号.md":`2026-11-28T13:45:42.038Z`,"roadmap__中断与实时性：ISR 为什么要短.md":`2026-11-28T13:45:42.091Z`};function Tf(e){return wf[e]??null}function Ef(e){return e?String(e).slice(0,10):`—`}var Df=10,Of=2;function kf(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}function Af(e){let t=Number.parseInt(e??``,10);return Number.isFinite(t)&&t>0?t:1}function jf(e,t){let n=Math.max(1,e-Of),r=Math.min(t,e+Of);return Array.from({length:Math.max(0,r-n+1)},(e,t)=>n+t)}function Mf(){let[e,t]=An(),n=e.get(`sort`)===`old`?`asc`:`desc`,r=Af(e.get(`page`)),i=(0,v.useMemo)(()=>{let t=e.get(`tags`)??``;return[...new Set(t.split(`,`).map(e=>e.trim()).filter(Boolean))]},[e]),a=n=>{let r=new URLSearchParams(e);Object.entries(n).forEach(([e,t])=>{t===null||t===``?r.delete(e):r.set(e,String(t))}),t(r,{replace:!1})},o=(0,v.useMemo)(()=>{let e=(i.length===0?Hu:Hu.filter(e=>{let t=ad(e.title);return i.some(e=>t.includes(e))})).map((e,t)=>({...e,date:Tf(e.file),index:t})),t=e.filter(e=>e.date),r=e.filter(e=>!e.date);return t.sort((e,t)=>{let r=(Date.parse(t.date)||0)-(Date.parse(e.date)||0);return(n===`desc`?r:-r)||e.index-t.index}),[...t,...r]},[n,i]),s=e=>{let t=i.includes(e)?i.filter(t=>t!==e):[...i,e];a({tags:t.join(`,`)||null,page:`1`})},c={selected:i,onToggle:s,onClear:()=>a({tags:null,page:`1`}),resultCount:o.length},l=Math.max(1,Math.ceil(o.length/Df)),u=Math.min(r,l),d=o.slice((u-1)*Df,u*Df),f=o.length?(u-1)*Df+1:0,p=Math.min(u*Df,o.length);return(0,B.jsx)(bu,{no:`05`,id:`archive`,title:`笔记`,en:`Notes`,lede:`全部笔记按发布时间排列，最新收录的排在最前；也可以用左侧标签按主题筛选。时间取自笔记收录时间，可在数据文件中替换为正式发布日期。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`笔记`}],children:(0,B.jsxs)(`div`,{className:`archive__layout`,children:[(0,B.jsx)(vf,{filters:c}),(0,B.jsxs)(`div`,{className:`archive__content`,children:[(0,B.jsxs)(`div`,{className:`archive__head`,children:[(0,B.jsx)(`h2`,{className:`archive__heading`,children:`▤ 笔记`}),(0,B.jsxs)(`p`,{className:`archive__note`,children:[`共 `,o.length,` 篇 · 每页 `,Df,` 篇 · 当前第 `,f,`–`,p,` 篇 · 默认最新优先`]}),(0,B.jsxs)(`div`,{className:`archive__sort`,role:`group`,"aria-label":`排序方式`,children:[(0,B.jsx)(`button`,{type:`button`,className:`archive__sort-btn${n===`desc`?` is-active`:``}`,"aria-pressed":n===`desc`,onClick:()=>a({sort:`new`,page:`1`}),children:`最新优先`}),(0,B.jsx)(`button`,{type:`button`,className:`archive__sort-btn${n===`asc`?` is-active`:``}`,"aria-pressed":n===`asc`,onClick:()=>a({sort:`old`,page:`1`}),children:`最早优先`})]})]}),i.length>0&&(0,B.jsxs)(`div`,{className:`archive__filter`,children:[(0,B.jsx)(`span`,{className:`archive__filter-label`,children:`标签筛选`}),i.map(e=>(0,B.jsxs)(`button`,{type:`button`,className:`archive__tag`,"aria-label":`移除标签 ${e}`,onClick:()=>s(e),children:[e,` ×`]},e)),(0,B.jsx)(`button`,{type:`button`,className:`archive__filter-clear`,onClick:c.onClear,children:`清除`})]}),o.length===0?(0,B.jsx)(`p`,{className:`archive__empty`,children:`没有命中该标签组合的笔记，点「清除」查看全部笔记。`}):(0,B.jsx)(`ol`,{className:`archive__list`,start:f,children:d.map(e=>(0,B.jsxs)(`li`,{className:`archive__item`,children:[(0,B.jsxs)(`div`,{className:`archive__row-main`,children:[(0,B.jsx)(`h3`,{className:`archive__title`,children:(0,B.jsx)(z,{className:`archive__title-link`,to:kf(e.category,e.title),children:e.title})}),(0,B.jsx)(`ul`,{className:`archive__row-tags`,"aria-label":`文章标签`,children:ad(e.title).map(e=>{let t=i.includes(e);return(0,B.jsx)(`li`,{children:(0,B.jsx)(`button`,{type:`button`,className:`archive__row-tag${t?` is-selected`:``}`,"aria-pressed":t,onClick:()=>s(e),title:`按「${e}」筛选`,children:e})},e)})}),e.excerpt?(0,B.jsx)(`p`,{className:`archive__excerpt`,children:e.excerpt}):null]}),(0,B.jsxs)(`div`,{className:`archive__meta`,children:[(0,B.jsx)(`span`,{className:`archive__cat`,children:e.category}),(0,B.jsx)(`time`,{className:`archive__date`,dateTime:e.date?e.date.slice(0,10):void 0,children:Ef(e.date)})]})]},e.path))}),(0,B.jsxs)(`nav`,{className:`archive__pager`,"aria-label":`笔记分页`,children:[(0,B.jsx)(`button`,{type:`button`,className:`archive__page-btn archive__page-step`,disabled:u<=1,onClick:()=>a({page:u-1}),children:`← 上一页`}),(0,B.jsx)(`ol`,{className:`archive__page-list`,children:jf(u,l).map(e=>(0,B.jsx)(`li`,{children:(0,B.jsx)(`button`,{type:`button`,className:`archive__page-btn${e===u?` is-active`:``}`,"aria-current":e===u?`page`:void 0,"aria-label":`第 ${e} 页`,onClick:()=>a({page:e}),children:e})},e))}),(0,B.jsx)(`button`,{type:`button`,className:`archive__page-btn archive__page-step`,disabled:u>=l,onClick:()=>a({page:u+1}),children:`下一页 →`}),(0,B.jsxs)(`span`,{className:`archive__page-total`,children:[`共 `,l,` 页`]})]}),(0,B.jsx)(z,{className:`archive__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}function Nf(e,t){let n=t||{};return(e[e.length-1]===``?[...e,``]:e).join((n.padRight?` `:``)+`,`+(n.padLeft===!1?``:` `)).trim()}var Pf=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Ff=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,If={};function Lf(e,t){return((t||If).jsx?Ff:Pf).test(e)}var Rf=/[ \t\n\f\r]/g;function zf(e){return typeof e==`object`?e.type===`text`&&Bf(e.value):Bf(e)}function Bf(e){return e.replace(Rf,``)===``}var Vf=class{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}};Vf.prototype.normal={},Vf.prototype.property={},Vf.prototype.space=void 0;function Hf(e,t){let n={},r={};for(let t of e)Object.assign(n,t.property),Object.assign(r,t.normal);return new Vf(n,r,t)}function Uf(e){return e.toLowerCase()}var Wf=class{constructor(e,t){this.attribute=t,this.property=e}};Wf.prototype.attribute=``,Wf.prototype.booleanish=!1,Wf.prototype.boolean=!1,Wf.prototype.commaOrSpaceSeparated=!1,Wf.prototype.commaSeparated=!1,Wf.prototype.defined=!1,Wf.prototype.mustUseProperty=!1,Wf.prototype.number=!1,Wf.prototype.overloadedBoolean=!1,Wf.prototype.property=``,Wf.prototype.spaceSeparated=!1,Wf.prototype.space=void 0;var Gf=s({boolean:()=>Y,booleanish:()=>qf,commaOrSpaceSeparated:()=>Zf,commaSeparated:()=>Xf,number:()=>X,overloadedBoolean:()=>Jf,spaceSeparated:()=>Yf}),Kf=0,Y=Qf(),qf=Qf(),Jf=Qf(),X=Qf(),Yf=Qf(),Xf=Qf(),Zf=Qf();function Qf(){return 2**++Kf}var $f=Object.keys(Gf),ep=class extends Wf{constructor(e,t,n,r){let i=-1;if(super(e,t),tp(this,`space`,r),typeof n==`number`)for(;++i<$f.length;){let e=$f[i];tp(this,$f[i],(n&Gf[e])===Gf[e])}}};ep.prototype.defined=!0;function tp(e,t,n){n&&(e[t]=n)}function np(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new ep(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=!0),t[r]=a,n[Uf(r)]=r,n[Uf(a.attribute)]=r}return new Vf(t,n,e.space)}var rp=np({properties:{ariaActiveDescendant:null,ariaAtomic:qf,ariaAutoComplete:null,ariaBusy:qf,ariaChecked:qf,ariaColCount:X,ariaColIndex:X,ariaColSpan:X,ariaControls:Yf,ariaCurrent:null,ariaDescribedBy:Yf,ariaDetails:null,ariaDisabled:qf,ariaDropEffect:Yf,ariaErrorMessage:null,ariaExpanded:qf,ariaFlowTo:Yf,ariaGrabbed:qf,ariaHasPopup:null,ariaHidden:qf,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:Yf,ariaLevel:X,ariaLive:null,ariaModal:qf,ariaMultiLine:qf,ariaMultiSelectable:qf,ariaOrientation:null,ariaOwns:Yf,ariaPlaceholder:null,ariaPosInSet:X,ariaPressed:qf,ariaReadOnly:qf,ariaRelevant:null,ariaRequired:qf,ariaRoleDescription:Yf,ariaRowCount:X,ariaRowIndex:X,ariaRowSpan:X,ariaSelected:qf,ariaSetSize:X,ariaSort:null,ariaValueMax:X,ariaValueMin:X,ariaValueNow:X,ariaValueText:null,role:null},transform(e,t){return t===`role`?t:`aria-`+t.slice(4).toLowerCase()}});function ip(e,t){return t in e?e[t]:t}function ap(e,t){return ip(e,t.toLowerCase())}var op=np({attributes:{acceptcharset:`accept-charset`,classname:`class`,htmlfor:`for`,httpequiv:`http-equiv`},mustUseProperty:[`checked`,`multiple`,`muted`,`selected`],properties:{abbr:null,accept:Xf,acceptCharset:Yf,accessKey:Yf,action:null,allow:null,allowFullScreen:Y,allowPaymentRequest:Y,allowUserMedia:Y,alpha:Y,alt:null,as:null,async:Y,autoCapitalize:null,autoComplete:Yf,autoFocus:Y,autoPlay:Y,blocking:Yf,capture:null,charSet:null,checked:Y,cite:null,className:Yf,closedBy:null,colorSpace:null,cols:X,colSpan:X,command:null,commandFor:null,content:null,contentEditable:qf,controls:Y,controlsList:Yf,coords:X|Xf,crossOrigin:null,data:null,dateTime:null,decoding:null,default:Y,defer:Y,dir:null,dirName:null,disabled:Y,download:Jf,draggable:qf,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:Y,formTarget:null,headers:Yf,height:X,hidden:Jf,high:X,href:null,hrefLang:null,htmlFor:Yf,httpEquiv:Yf,id:null,imageSizes:null,imageSrcSet:null,inert:Y,inputMode:null,integrity:null,is:null,isMap:Y,itemId:null,itemProp:Yf,itemRef:Yf,itemScope:Y,itemType:Yf,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:Y,low:X,manifest:null,max:null,maxLength:X,media:null,method:null,min:null,minLength:X,multiple:Y,muted:Y,name:null,nonce:null,noModule:Y,noValidate:Y,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:Y,optimum:X,pattern:null,ping:Yf,placeholder:null,playsInline:Y,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:Y,referrerPolicy:null,rel:Yf,required:Y,reversed:Y,rows:X,rowSpan:X,sandbox:Yf,scope:null,scoped:Y,seamless:Y,selected:Y,shadowRootClonable:Y,shadowRootCustomElementRegistry:Y,shadowRootDelegatesFocus:Y,shadowRootMode:null,shadowRootSerializable:Y,shape:null,size:X,sizes:null,slot:null,span:X,spellCheck:qf,src:null,srcDoc:null,srcLang:null,srcSet:null,start:X,step:null,style:null,tabIndex:X,target:null,title:null,translate:null,type:null,typeMustMatch:Y,useMap:null,value:qf,width:X,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:Yf,axis:null,background:null,bgColor:null,border:X,borderColor:null,bottomMargin:X,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:Y,declare:Y,event:null,face:null,frame:null,frameBorder:null,hSpace:X,leftMargin:X,link:null,longDesc:null,lowSrc:null,marginHeight:X,marginWidth:X,noResize:Y,noHref:Y,noShade:Y,noWrap:Y,object:null,profile:null,prompt:null,rev:null,rightMargin:X,rules:null,scheme:null,scrolling:qf,standby:null,summary:null,text:null,topMargin:X,valueType:null,version:null,vAlign:null,vLink:null,vSpace:X,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:Y,disablePictureInPicture:Y,disableRemotePlayback:Y,exportParts:Xf,part:Yf,prefix:null,property:null,results:X,security:null,unselectable:null},space:`html`,transform:ap}),sp=np({attributes:{accentHeight:`accent-height`,alignmentBaseline:`alignment-baseline`,arabicForm:`arabic-form`,baselineShift:`baseline-shift`,capHeight:`cap-height`,className:`class`,clipPath:`clip-path`,clipRule:`clip-rule`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,colorProfile:`color-profile`,colorRendering:`color-rendering`,crossOrigin:`crossorigin`,dataType:`datatype`,dominantBaseline:`dominant-baseline`,enableBackground:`enable-background`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,fontFamily:`font-family`,fontSize:`font-size`,fontSizeAdjust:`font-size-adjust`,fontStretch:`font-stretch`,fontStyle:`font-style`,fontVariant:`font-variant`,fontWeight:`font-weight`,glyphName:`glyph-name`,glyphOrientationHorizontal:`glyph-orientation-horizontal`,glyphOrientationVertical:`glyph-orientation-vertical`,hrefLang:`hreflang`,horizAdvX:`horiz-adv-x`,horizOriginX:`horiz-origin-x`,horizOriginY:`horiz-origin-y`,imageRendering:`image-rendering`,letterSpacing:`letter-spacing`,lightingColor:`lighting-color`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,maskType:`mask-type`,navDown:`nav-down`,navDownLeft:`nav-down-left`,navDownRight:`nav-down-right`,navLeft:`nav-left`,navNext:`nav-next`,navPrev:`nav-prev`,navRight:`nav-right`,navUp:`nav-up`,navUpLeft:`nav-up-left`,navUpRight:`nav-up-right`,onAbort:`onabort`,onActivate:`onactivate`,onAfterPrint:`onafterprint`,onBeforePrint:`onbeforeprint`,onBegin:`onbegin`,onCancel:`oncancel`,onCanPlay:`oncanplay`,onCanPlayThrough:`oncanplaythrough`,onChange:`onchange`,onClick:`onclick`,onClose:`onclose`,onCopy:`oncopy`,onCueChange:`oncuechange`,onCut:`oncut`,onDblClick:`ondblclick`,onDrag:`ondrag`,onDragEnd:`ondragend`,onDragEnter:`ondragenter`,onDragExit:`ondragexit`,onDragLeave:`ondragleave`,onDragOver:`ondragover`,onDragStart:`ondragstart`,onDrop:`ondrop`,onDurationChange:`ondurationchange`,onEmptied:`onemptied`,onEnd:`onend`,onEnded:`onended`,onError:`onerror`,onFocus:`onfocus`,onFocusIn:`onfocusin`,onFocusOut:`onfocusout`,onHashChange:`onhashchange`,onInput:`oninput`,onInvalid:`oninvalid`,onKeyDown:`onkeydown`,onKeyPress:`onkeypress`,onKeyUp:`onkeyup`,onLoad:`onload`,onLoadedData:`onloadeddata`,onLoadedMetadata:`onloadedmetadata`,onLoadStart:`onloadstart`,onMessage:`onmessage`,onMouseDown:`onmousedown`,onMouseEnter:`onmouseenter`,onMouseLeave:`onmouseleave`,onMouseMove:`onmousemove`,onMouseOut:`onmouseout`,onMouseOver:`onmouseover`,onMouseUp:`onmouseup`,onMouseWheel:`onmousewheel`,onOffline:`onoffline`,onOnline:`ononline`,onPageHide:`onpagehide`,onPageShow:`onpageshow`,onPaste:`onpaste`,onPause:`onpause`,onPlay:`onplay`,onPlaying:`onplaying`,onPopState:`onpopstate`,onProgress:`onprogress`,onRateChange:`onratechange`,onRepeat:`onrepeat`,onReset:`onreset`,onResize:`onresize`,onScroll:`onscroll`,onSeeked:`onseeked`,onSeeking:`onseeking`,onSelect:`onselect`,onShow:`onshow`,onStalled:`onstalled`,onStorage:`onstorage`,onSubmit:`onsubmit`,onSuspend:`onsuspend`,onTimeUpdate:`ontimeupdate`,onToggle:`ontoggle`,onUnload:`onunload`,onVolumeChange:`onvolumechange`,onWaiting:`onwaiting`,onZoom:`onzoom`,overlinePosition:`overline-position`,overlineThickness:`overline-thickness`,paintOrder:`paint-order`,panose1:`panose-1`,pointerEvents:`pointer-events`,referrerPolicy:`referrerpolicy`,renderingIntent:`rendering-intent`,shapeRendering:`shape-rendering`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,strikethroughPosition:`strikethrough-position`,strikethroughThickness:`strikethrough-thickness`,strokeDashArray:`stroke-dasharray`,strokeDashOffset:`stroke-dashoffset`,strokeLineCap:`stroke-linecap`,strokeLineJoin:`stroke-linejoin`,strokeMiterLimit:`stroke-miterlimit`,strokeOpacity:`stroke-opacity`,strokeWidth:`stroke-width`,tabIndex:`tabindex`,textAnchor:`text-anchor`,textDecoration:`text-decoration`,textRendering:`text-rendering`,transformOrigin:`transform-origin`,typeOf:`typeof`,underlinePosition:`underline-position`,underlineThickness:`underline-thickness`,unicodeBidi:`unicode-bidi`,unicodeRange:`unicode-range`,unitsPerEm:`units-per-em`,vAlphabetic:`v-alphabetic`,vHanging:`v-hanging`,vIdeographic:`v-ideographic`,vMathematical:`v-mathematical`,vectorEffect:`vector-effect`,vertAdvY:`vert-adv-y`,vertOriginX:`vert-origin-x`,vertOriginY:`vert-origin-y`,wordSpacing:`word-spacing`,writingMode:`writing-mode`,xHeight:`x-height`,playbackOrder:`playbackorder`,timelineBegin:`timelinebegin`},properties:{about:Zf,accentHeight:X,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:X,amplitude:X,arabicForm:null,ascent:X,attributeName:null,attributeType:null,azimuth:X,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:X,by:null,calcMode:null,capHeight:X,className:Yf,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:X,diffuseConstant:X,direction:null,display:null,dur:null,divisor:X,dominantBaseline:null,download:Y,dx:null,dy:null,edgeMode:null,editable:null,elevation:X,enableBackground:null,end:null,event:null,exponent:X,externalResourcesRequired:null,fill:null,fillOpacity:X,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Xf,g2:Xf,glyphName:Xf,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:X,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:X,horizOriginX:X,horizOriginY:X,id:null,ideographic:X,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:X,k:X,k1:X,k2:X,k3:X,k4:X,kernelMatrix:Zf,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:X,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:X,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:X,overlineThickness:X,paintOrder:null,panose1:null,path:null,pathLength:X,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:Yf,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:X,pointsAtY:X,pointsAtZ:X,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Zf,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Zf,rev:Zf,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Zf,requiredFeatures:Zf,requiredFonts:Zf,requiredFormats:Zf,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:X,specularExponent:X,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:X,strikethroughThickness:X,string:null,stroke:null,strokeDashArray:Zf,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:X,strokeOpacity:X,strokeWidth:null,style:null,surfaceScale:X,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Zf,tabIndex:X,tableValues:null,target:null,targetX:X,targetY:X,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Zf,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:X,underlineThickness:X,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:X,values:null,vAlphabetic:X,vMathematical:X,vectorEffect:null,vHanging:X,vIdeographic:X,version:null,vertAdvY:X,vertOriginX:X,vertOriginY:X,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:X,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:`svg`,transform:ip}),cp=np({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:`xlink`,transform(e,t){return`xlink:`+t.slice(5).toLowerCase()}}),lp=np({attributes:{xmlnsxlink:`xmlns:xlink`},properties:{xmlnsXLink:null,xmlns:null},space:`xmlns`,transform:ap}),up=np({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:`xml`,transform(e,t){return`xml:`+t.slice(3).toLowerCase()}}),dp={classId:`classID`,dataType:`datatype`,itemId:`itemID`,strokeDashArray:`strokeDasharray`,strokeDashOffset:`strokeDashoffset`,strokeLineCap:`strokeLinecap`,strokeLineJoin:`strokeLinejoin`,strokeMiterLimit:`strokeMiterlimit`,typeOf:`typeof`,xLinkActuate:`xlinkActuate`,xLinkArcRole:`xlinkArcrole`,xLinkHref:`xlinkHref`,xLinkRole:`xlinkRole`,xLinkShow:`xlinkShow`,xLinkTitle:`xlinkTitle`,xLinkType:`xlinkType`,xmlnsXLink:`xmlnsXlink`},fp=/[A-Z]/g,pp=/-[a-z]/g,mp=/^data[-\w.:]+$/i;function hp(e,t){let n=Uf(t),r=t,i=Wf;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)===`data`&&mp.test(t)){if(t.charAt(4)===`-`){let e=t.slice(5).replace(pp,_p);r=`data`+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!pp.test(e)){let n=e.replace(fp,gp);n.charAt(0)!==`-`&&(n=`-`+n),t=`data`+n}}i=ep}return new i(r,t)}function gp(e){return`-`+e.toLowerCase()}function _p(e){return e.charAt(1).toUpperCase()}var vp=Hf([rp,op,cp,lp,up],`html`),yp=Hf([rp,sp,cp,lp,up],`svg`);function bp(e){return e.join(` `).trim()}var xp=o(((e,t)=>{var n=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,r=/\n/g,i=/^\s*/,a=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,o=/^:\s*/,s=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,c=/^[;\s]*/,l=/^\s+|\s+$/g;function u(e,t){if(typeof e!=`string`)throw TypeError(`First argument must be a string`);if(!e)return[];t||={};var l=1,u=1;function f(e){var t=e.match(r);t&&(l+=t.length);var n=e.lastIndexOf(`
`);u=~n?e.length-n:u+e.length}function p(){var e={line:l,column:u};return function(t){return t.position=new m(e),_(),t}}function m(e){this.start=e,this.end={line:l,column:u},this.source=t.source}m.prototype.content=e;function h(n){var r=Error(t.source+`:`+l+`:`+u+`: `+n);if(r.reason=n,r.filename=t.source,r.line=l,r.column=u,r.source=e,!t.silent)throw r}function g(t){var n=t.exec(e);if(n){var r=n[0];return f(r),e=e.slice(r.length),n}}function _(){g(i)}function v(e){var t;for(e||=[];t=y();)t!==!1&&e.push(t);return e}function y(){var t=p();if(e.charAt(0)==`/`&&e.charAt(1)==`*`){for(var n=2;e.charAt(n)!=``&&(e.charAt(n)!=`*`||e.charAt(n+1)!=`/`);)++n;if(n+=2,e.charAt(n-1)===``)return h(`End of comment missing`);var r=e.slice(2,n-2);return u+=2,f(r),e=e.slice(n),u+=2,t({type:`comment`,comment:r})}}function b(){var e=p(),t=g(a);if(t){if(y(),!g(o))return h(`property missing ':'`);var r=g(s),i=e({type:`declaration`,property:d(t[0].replace(n,``)),value:r?d(r[0].replace(n,``)):``});return g(c),i}}function x(){var e=[];v(e);for(var t;t=b();)t!==!1&&(e.push(t),v(e));return e}return _(),x()}function d(e){return e?e.replace(l,``):``}t.exports=u})),Sp=o((e=>{var t=e&&e.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=r;var n=t(xp());function r(e,t){let r=null;if(!e||typeof e!=`string`)return r;let i=(0,n.default)(e),a=typeof t==`function`;return i.forEach(e=>{if(e.type!==`declaration`)return;let{property:n,value:i}=e;a?t(n,i,e):i&&(r||={},r[n]=i)}),r}})),Cp=o((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var t=/^--[a-zA-Z0-9_-]+$/,n=/-([a-z])/g,r=/^[^-]+$/,i=/^-(webkit|moz|ms|o|khtml)-/,a=/^-(ms)-/,o=function(e){return!e||r.test(e)||t.test(e)},s=function(e,t){return t.toUpperCase()},c=function(e,t){return`${t}-`};e.camelCase=function(e,t){return t===void 0&&(t={}),o(e)?e:(e=e.toLowerCase(),e=t.reactCompat?e.replace(a,c):e.replace(i,c),e.replace(n,s))}})),wp=o(((e,t)=>{var n=(e&&e.__importDefault||function(e){return e&&e.__esModule?e:{default:e}})(Sp()),r=Cp();function i(e,t){var i={};return!e||typeof e!=`string`||(0,n.default)(e,function(e,n){e&&n&&(i[(0,r.camelCase)(e,t)]=n)}),i}i.default=i,t.exports=i})),Tp=Dp(`end`),Ep=Dp(`start`);function Dp(e){return t;function t(t){let n=t&&t.position&&t.position[e]||{};if(typeof n.line==`number`&&n.line>0&&typeof n.column==`number`&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset==`number`&&n.offset>-1?n.offset:void 0}}}function Op(e){let t=Ep(e),n=Tp(e);if(t&&n)return{start:t,end:n}}function kp(e){return!e||typeof e!=`object`?``:`position`in e||`type`in e?jp(e.position):`start`in e||`end`in e?jp(e):`line`in e||`column`in e?Ap(e):``}function Ap(e){return Mp(e&&e.line)+`:`+Mp(e&&e.column)}function jp(e){return Ap(e&&e.start)+`-`+Ap(e&&e.end)}function Mp(e){return e&&typeof e==`number`?e:1}var Np=class extends Error{constructor(e,t,n){super(),typeof t==`string`&&(n=t,t=void 0);let r=``,i={},a=!1;if(t&&(i=`line`in t&&`column`in t||`start`in t&&`end`in t?{place:t}:`type`in t?{ancestors:[t],place:t.position}:{...t}),typeof e==`string`?r=e:!i.cause&&e&&(a=!0,r=e.message,i.cause=e),!i.ruleId&&!i.source&&typeof n==`string`){let e=n.indexOf(`:`);e===-1?i.ruleId=n:(i.source=n.slice(0,e),i.ruleId=n.slice(e+1))}if(!i.place&&i.ancestors&&i.ancestors){let e=i.ancestors[i.ancestors.length-1];e&&(i.place=e.position)}let o=i.place&&`start`in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file=``,this.message=r,this.line=o?o.line:void 0,this.name=kp(i.place)||`1:1`,this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=a&&i.cause&&typeof i.cause.stack==`string`?i.cause.stack:``,this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Np.prototype.file=``,Np.prototype.name=``,Np.prototype.reason=``,Np.prototype.message=``,Np.prototype.stack=``,Np.prototype.column=void 0,Np.prototype.line=void 0,Np.prototype.ancestors=void 0,Np.prototype.cause=void 0,Np.prototype.fatal=void 0,Np.prototype.place=void 0,Np.prototype.ruleId=void 0,Np.prototype.source=void 0;var Pp=l(wp(),1),Fp={}.hasOwnProperty,Ip=new Map,Lp=/[A-Z]/g,Rp=new Set([`table`,`tbody`,`thead`,`tfoot`,`tr`]),zp=new Set([`td`,`th`]);function Bp(e,t){if(!t||t.Fragment===void 0)throw TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!=`function`)throw TypeError("Expected `jsxDEV` in options when `development: true`");r=Zp(n,t.jsxDEV)}else{if(typeof t.jsx!=`function`)throw TypeError("Expected `jsx` in production options");if(typeof t.jsxs!=`function`)throw TypeError("Expected `jsxs` in production options");r=Xp(n,t.jsx,t.jsxs)}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||`react`,evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:t.passKeys!==!1,passNode:t.passNode||!1,schema:t.space===`svg`?yp:vp,stylePropertyNameCase:t.stylePropertyNameCase||`dom`,tableCellAlignToStyle:t.tableCellAlignToStyle!==!1},a=Vp(i,e,void 0);return a&&typeof a!=`string`?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function Vp(e,t,n){if(t.type===`element`)return Hp(e,t,n);if(t.type===`mdxFlowExpression`||t.type===`mdxTextExpression`)return Up(e,t);if(t.type===`mdxJsxFlowElement`||t.type===`mdxJsxTextElement`)return Gp(e,t,n);if(t.type===`mdxjsEsm`)return Wp(e,t);if(t.type===`root`)return Kp(e,t,n);if(t.type===`text`)return qp(e,t)}function Hp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()===`svg`&&r.space===`html`&&(i=yp,e.schema=i),e.ancestors.push(t);let a=rm(e,t.tagName,!1),o=Qp(e,t),s=em(e,t);return Rp.has(t.tagName)&&(s=s.filter(function(e){return typeof e!=`string`||!zf(e)})),Jp(e,o,a,t),Yp(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Up(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}im(e,t.position)}function Wp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);im(e,t.position)}function Gp(e,t,n){let r=e.schema,i=r;t.name===`svg`&&r.space===`html`&&(i=yp,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:rm(e,t.name,!0),o=$p(e,t),s=em(e,t);return Jp(e,o,a,t),Yp(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Kp(e,t,n){let r={};return Yp(r,em(e,t)),e.create(t,e.Fragment,r,n)}function qp(e,t){return t.value}function Jp(e,t,n,r){typeof n!=`string`&&n!==e.Fragment&&e.passNode&&(t.node=r)}function Yp(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function Xp(e,t,n){return r;function r(e,r,i,a){let o=Array.isArray(i.children)?n:t;return a?o(r,i,a):o(r,i)}}function Zp(e,t){return n;function n(n,r,i,a){let o=Array.isArray(i.children),s=Ep(n);return t(r,i,a,o,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Qp(e,t){let n={},r,i;for(i in t.properties)if(i!==`children`&&Fp.call(t.properties,i)){let a=tm(e,i,t.properties[i]);if(a){let[i,o]=a;e.tableCellAlignToStyle&&i===`align`&&typeof o==`string`&&zp.has(t.tagName)?r=o:n[i]=o}}if(r){let t=n.style||={};t[e.stylePropertyNameCase===`css`?`text-align`:`textAlign`]=r}return n}function $p(e,t){let n={};for(let r of t.attributes)if(r.type===`mdxJsxExpressionAttribute`){if(r.data&&r.data.estree&&e.evaluater){let t=r.data.estree.body[0];t.type;let i=t.expression;i.type;let a=i.properties[0];a.type,Object.assign(n,e.evaluater.evaluateExpression(a.argument))}else im(e,t.position)}else{let i=r.name,a;if(r.value&&typeof r.value==`object`){if(r.value.data&&r.value.data.estree&&e.evaluater){let t=r.value.data.estree.body[0];t.type,a=e.evaluater.evaluateExpression(t.expression)}else im(e,t.position)}else a=r.value===null||r.value;n[i]=a}return n}function em(e,t){let n=[],r=-1,i=e.passKeys?new Map:Ip;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let e=a.type===`element`?a.tagName:a.type===`mdxJsxFlowElement`||a.type===`mdxJsxTextElement`?a.name:void 0;if(e){let t=i.get(e)||0;o=e+`-`+t,i.set(e,t+1)}}let s=Vp(e,a,o);s!==void 0&&n.push(s)}return n}function tm(e,t,n){let r=hp(e.schema,t);if(!(n==null||typeof n==`number`&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Nf(n):bp(n)),r.property===`style`){let t=typeof n==`object`?n:nm(e,String(n));return e.stylePropertyNameCase===`css`&&(t=am(t)),[`style`,t]}return[e.elementAttributeNameCase===`react`&&r.space?dp[r.property]||r.property:r.attribute,n]}}function nm(e,t){try{return(0,Pp.default)(t,{reactCompat:!0})}catch(t){if(e.ignoreInvalidStyle)return{};let n=t,r=new Np("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:`style`,source:`hast-util-to-jsx-runtime`});throw r.file=e.filePath||void 0,r.url=`https://github.com/syntax-tree/hast-util-to-jsx-runtime#cannot-parse-style-attribute`,r}}function rm(e,t,n){let r;if(!n)r={type:`Literal`,value:t};else if(t.includes(`.`)){let e=t.split(`.`),n=-1,i;for(;++n<e.length;){let t=Lf(e[n])?{type:`Identifier`,name:e[n]}:{type:`Literal`,value:e[n]};i=i?{type:`MemberExpression`,object:i,property:t,computed:!!(n&&t.type===`Literal`),optional:!1}:t}r=i}else r=Lf(t)&&!/^[a-z]/.test(t)?{type:`Identifier`,name:t}:{type:`Literal`,value:t};if(r.type===`Literal`){let t=r.value;return Fp.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(r);im(e)}function im(e,t){let n=new Np("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:`mdx-estree`,source:`hast-util-to-jsx-runtime`});throw n.file=e.filePath||void 0,n.url=`https://github.com/syntax-tree/hast-util-to-jsx-runtime#cannot-handle-mdx-estrees-without-createevaluater`,n}function am(e){let t={},n;for(n in e)Fp.call(e,n)&&(t[om(n)]=e[n]);return t}function om(e){let t=e.replace(Lp,sm);return t.slice(0,3)===`ms-`&&(t=`-`+t),t}function sm(e){return`-`+e.toLowerCase()}var cm={action:[`form`],cite:[`blockquote`,`del`,`ins`,`q`],data:[`object`],formAction:[`button`,`input`],href:[`a`,`area`,`base`,`link`],icon:[`menuitem`],itemId:null,manifest:[`html`],ping:[`a`,`area`],poster:[`video`],src:[`audio`,`embed`,`iframe`,`img`,`input`,`script`,`source`,`track`,`video`]},lm={};function um(e,t){let n=t||lm;return dm(e,typeof n.includeImageAlt!=`boolean`||n.includeImageAlt,typeof n.includeHtml!=`boolean`||n.includeHtml)}function dm(e,t,n){if(pm(e)){if(`value`in e)return e.type===`html`&&!n?``:e.value;if(t&&`alt`in e&&e.alt)return e.alt;if(`children`in e)return fm(e.children,t,n)}return Array.isArray(e)?fm(e,t,n):``}function fm(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=dm(e[i],t,n);return r.join(``)}function pm(e){return!!(e&&typeof e==`object`)}var mm=document.createElement(`i`);function hm(e){let t=`&`+e+`;`;mm.innerHTML=t;let n=mm.textContent;return n.charCodeAt(n.length-1)===59&&e!==`semi`?!1:n!==t&&n}function gm(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4}function _m(e,t){return e.length>0?(gm(e,e.length,0,t),e):t}var vm={}.hasOwnProperty;function ym(e){let t={},n=-1;for(;++n<e.length;)bm(t,e[n]);return t}function bm(e,t){let n;for(n in t){let r=(vm.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){vm.call(r,a)||(r[a]=[]);let e=i[a];xm(r[a],Array.isArray(e)?e:e?[e]:[])}}}function xm(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);gm(e,0,0,r)}function Sm(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?`�`:String.fromCodePoint(n)}function Cm(e){return e.replace(/[\t\n\r ]+/g,` `).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var wm=Pm(/[A-Za-z]/),Tm=Pm(/[\dA-Za-z]/),Em=Pm(/[#-'*+\--9=?A-Z^-~]/);function Dm(e){return e!==null&&(e<32||e===127)}var Om=Pm(/\d/),km=Pm(/[\dA-Fa-f]/),Am=Pm(/[!-/:-@[-`{-~]/);function Z(e){return e!==null&&e<-2}function jm(e){return e!==null&&(e<0||e===32)}function Q(e){return e===-2||e===-1||e===32}var Mm=Pm(/\p{P}|\p{S}/u),Nm=Pm(/\s/);function Pm(e){return t;function t(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function Fm(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===37&&Tm(e.charCodeAt(n+1))&&Tm(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=`�`}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}function $(e,t,n,r){let i=r?r-1:1/0,a=0;return o;function o(r){return Q(r)?(e.enter(n),s(r)):t(r)}function s(r){return Q(r)&&a++<i?(e.consume(r),s):(e.exit(n),t(r))}}var Im={tokenize:Lm};function Lm(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(n){if(n===null){e.consume(n);return}return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),$(e,t,`linePrefix`)}function i(t){return e.enter(`paragraph`),a(t)}function a(t){let r=e.enter(`chunkText`,{contentType:`text`,previous:n});return n&&(n.next=r),n=r,o(t)}function o(t){if(t===null){e.exit(`chunkText`),e.exit(`paragraph`),e.consume(t);return}return Z(t)?(e.consume(t),e.exit(`chunkText`),a):(e.consume(t),o)}}var Rm={tokenize:Bm},zm={tokenize:Vm};function Bm(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){o=t.events[a][1].end;break}_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;return gm(t.events,a+1,0,t.events.slice(n)),t.events.length=s,l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(zm,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(zm,p,m)(n)}function p(e){return r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===null){i&&v(),_(0),e.consume(n);return}return i||=t.parser.flow(t.now()),e.enter(`chunkFlow`,{_tokenizer:i,contentType:`flow`,previous:a}),h(n)}function h(n){if(n===null){g(e.exit(`chunkFlow`),!0),_(0),e.consume(n);return}return Z(n)?(e.consume(n),g(e.exit(`chunkFlow`)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){if(s){c=t.events[a][1].end;break}s=!0}for(_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;gm(t.events,a+1,0,t.events.slice(n)),t.events.length=e}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],r[0].exit.call(t,e)}n.length=r}function v(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}function Vm(e,t,n){return $(e,e.attempt(this.parser.constructs.document,t,n),`linePrefix`,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)}function Hm(e){if(e===null||jm(e)||Nm(e))return 1;if(Mm(e))return 2}function Um(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var Wm={name:`attention`,resolveAll:Gm,tokenize:Km};function Gm(e,t){let n=-1,r,i,a,o,s,c,l,u;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){for(r=n;r--;)if(e[r][0]===`exit`&&e[r][1].type===`attentionSequence`&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;c=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let d={...e[r][1].end},f={...e[n][1].start};qm(d,-c),qm(f,c),o={type:c>1?`strongSequence`:`emphasisSequence`,start:d,end:{...e[r][1].end}},s={type:c>1?`strongSequence`:`emphasisSequence`,start:{...e[n][1].start},end:f},a={type:c>1?`strongText`:`emphasisText`,start:{...e[r][1].end},end:{...e[n][1].start}},i={type:c>1?`strong`:`emphasis`,start:{...o.start},end:{...s.end}},e[r][1].end={...o.start},e[n][1].start={...s.end},l=[],e[r][1].end.offset-e[r][1].start.offset&&(l=_m(l,[[`enter`,e[r][1],t],[`exit`,e[r][1],t]])),l=_m(l,[[`enter`,i,t],[`enter`,o,t],[`exit`,o,t],[`enter`,a,t]]),l=_m(l,Um(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),l=_m(l,[[`exit`,a,t],[`enter`,s,t],[`exit`,s,t],[`exit`,i,t]]),e[n][1].end.offset-e[n][1].start.offset?(u=2,l=_m(l,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])):u=0,gm(e,r-1,n-r+3,l),n=r+l.length-u-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e}function Km(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Hm(r),a;return o;function o(t){return a=t,e.enter(`attentionSequence`),s(t)}function s(o){if(o===a)return e.consume(o),s;let c=e.exit(`attentionSequence`),l=Hm(o),u=!l||l===2&&i||n.includes(o),d=!i||i===2&&l||n.includes(r);return c._open=!!(a===42?u:u&&(i||!d)),c._close=!!(a===42?d:d&&(l||!u)),t(o)}}function qm(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var Jm={name:`autolink`,tokenize:Ym};function Ym(e,t,n){let r=0;return i;function i(t){return e.enter(`autolink`),e.enter(`autolinkMarker`),e.consume(t),e.exit(`autolinkMarker`),e.enter(`autolinkProtocol`),a}function a(t){return wm(t)?(e.consume(t),o):t===64?n(t):l(t)}function o(e){return e===43||e===45||e===46||Tm(e)?(r=1,s(e)):l(e)}function s(t){return t===58?(e.consume(t),r=0,c):(t===43||t===45||t===46||Tm(t))&&r++<32?(e.consume(t),s):(r=0,l(t))}function c(r){return r===62?(e.exit(`autolinkProtocol`),e.enter(`autolinkMarker`),e.consume(r),e.exit(`autolinkMarker`),e.exit(`autolink`),t):r===null||r===32||r===60||Dm(r)?n(r):(e.consume(r),c)}function l(t){return t===64?(e.consume(t),u):Em(t)?(e.consume(t),l):n(t)}function u(e){return Tm(e)?d(e):n(e)}function d(n){return n===46?(e.consume(n),r=0,u):n===62?(e.exit(`autolinkProtocol`).type=`autolinkEmail`,e.enter(`autolinkMarker`),e.consume(n),e.exit(`autolinkMarker`),e.exit(`autolink`),t):f(n)}function f(t){if((t===45||Tm(t))&&r++<63){let n=t===45?f:d;return e.consume(t),n}return n(t)}}var Xm={partial:!0,tokenize:Zm};function Zm(e,t,n){return r;function r(t){return Q(t)?$(e,i,`linePrefix`)(t):i(t)}function i(e){return e===null||Z(e)?t(e):n(e)}}var Qm={continuation:{tokenize:eh},exit:th,name:`blockQuote`,tokenize:$m};function $m(e,t,n){let r=this;return i;function i(t){if(t===62){let n=r.containerState;return n.open||=(e.enter(`blockQuote`,{_container:!0}),!0),e.enter(`blockQuotePrefix`),e.enter(`blockQuoteMarker`),e.consume(t),e.exit(`blockQuoteMarker`),a}return n(t)}function a(n){return Q(n)?(e.enter(`blockQuotePrefixWhitespace`),e.consume(n),e.exit(`blockQuotePrefixWhitespace`),e.exit(`blockQuotePrefix`),t):(e.exit(`blockQuotePrefix`),t(n))}}function eh(e,t,n){let r=this;return i;function i(t){return Q(t)?$(e,a,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):a(t)}function a(r){return e.attempt(Qm,t,n)(r)}}function th(e){e.exit(`blockQuote`)}var nh={name:`characterEscape`,tokenize:rh};function rh(e,t,n){return r;function r(t){return e.enter(`characterEscape`),e.enter(`escapeMarker`),e.consume(t),e.exit(`escapeMarker`),i}function i(r){return Am(r)?(e.enter(`characterEscapeValue`),e.consume(r),e.exit(`characterEscapeValue`),e.exit(`characterEscape`),t):n(r)}}var ih={name:`characterReference`,tokenize:ah};function ah(e,t,n){let r=this,i=0,a,o;return s;function s(t){return e.enter(`characterReference`),e.enter(`characterReferenceMarker`),e.consume(t),e.exit(`characterReferenceMarker`),c}function c(t){return t===35?(e.enter(`characterReferenceMarkerNumeric`),e.consume(t),e.exit(`characterReferenceMarkerNumeric`),l):(e.enter(`characterReferenceValue`),a=31,o=Tm,u(t))}function l(t){return t===88||t===120?(e.enter(`characterReferenceMarkerHexadecimal`),e.consume(t),e.exit(`characterReferenceMarkerHexadecimal`),e.enter(`characterReferenceValue`),a=6,o=km,u):(e.enter(`characterReferenceValue`),a=7,o=Om,u(t))}function u(s){if(s===59&&i){let i=e.exit(`characterReferenceValue`);return o===Tm&&!hm(r.sliceSerialize(i))?n(s):(e.enter(`characterReferenceMarker`),e.consume(s),e.exit(`characterReferenceMarker`),e.exit(`characterReference`),t)}return o(s)&&i++<a?(e.consume(s),u):n(s)}}var oh={partial:!0,tokenize:lh},sh={concrete:!0,name:`codeFenced`,tokenize:ch};function ch(e,t,n){let r=this,i={partial:!0,tokenize:x},a=0,o=0,s;return c;function c(e){return l(e)}function l(t){let n=r.events[r.events.length-1];return a=n&&n[1].type===`linePrefix`?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(`codeFenced`),e.enter(`codeFencedFence`),e.enter(`codeFencedFenceSequence`),u(t)}function u(t){return t===s?(o++,e.consume(t),u):o<3?n(t):(e.exit(`codeFencedFenceSequence`),Q(t)?$(e,d,`whitespace`)(t):d(t))}function d(n){return n===null||Z(n)?(e.exit(`codeFencedFence`),r.interrupt?t(n):e.check(oh,h,b)(n)):(e.enter(`codeFencedFenceInfo`),e.enter(`chunkString`,{contentType:`string`}),f(n))}function f(t){return t===null||Z(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),d(t)):Q(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),$(e,p,`whitespace`)(t)):t===96&&t===s?n(t):(e.consume(t),f)}function p(t){return t===null||Z(t)?d(t):(e.enter(`codeFencedFenceMeta`),e.enter(`chunkString`,{contentType:`string`}),m(t))}function m(t){return t===null||Z(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceMeta`),d(t)):t===96&&t===s?n(t):(e.consume(t),m)}function h(t){return e.attempt(i,b,g)(t)}function g(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),_}function _(t){return a>0&&Q(t)?$(e,v,`linePrefix`,a+1)(t):v(t)}function v(t){return t===null||Z(t)?e.check(oh,h,b)(t):(e.enter(`codeFlowValue`),y(t))}function y(t){return t===null||Z(t)?(e.exit(`codeFlowValue`),v(t)):(e.consume(t),y)}function b(n){return e.exit(`codeFenced`),t(n)}function x(e,t,n){let i=0;return a;function a(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c}function c(t){return e.enter(`codeFencedFence`),Q(t)?$(e,l,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):l(t)}function l(t){return t===s?(e.enter(`codeFencedFenceSequence`),u(t)):n(t)}function u(t){return t===s?(i++,e.consume(t),u):i>=o?(e.exit(`codeFencedFenceSequence`),Q(t)?$(e,d,`whitespace`)(t):d(t)):n(t)}function d(r){return r===null||Z(r)?(e.exit(`codeFencedFence`),t(r)):n(r)}}}function lh(e,t,n){let r=this;return i;function i(t){return t===null?n(t):(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}var uh={name:`codeIndented`,tokenize:fh},dh={partial:!0,tokenize:ph};function fh(e,t,n){let r=this;return i;function i(t){return e.enter(`codeIndented`),$(e,a,`linePrefix`,5)(t)}function a(e){let t=r.events[r.events.length-1];return t&&t[1].type===`linePrefix`&&t[2].sliceSerialize(t[1],!0).length>=4?o(e):n(e)}function o(t){return t===null?c(t):Z(t)?e.attempt(dh,o,c)(t):(e.enter(`codeFlowValue`),s(t))}function s(t){return t===null||Z(t)?(e.exit(`codeFlowValue`),o(t)):(e.consume(t),s)}function c(n){return e.exit(`codeIndented`),t(n)}}function ph(e,t,n){let r=this;return i;function i(t){return r.parser.lazy[r.now().line]?n(t):Z(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),i):$(e,a,`linePrefix`,5)(t)}function a(e){let a=r.events[r.events.length-1];return a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(e):Z(e)?i(e):n(e)}}var mh={name:`codeText`,previous:gh,resolve:hh,tokenize:_h};function hh(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===`lineEnding`||e[n][1].type===`space`)&&(e[t][1].type===`lineEnding`||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===`codeTextData`){e[n][1].type=`codeTextPadding`,e[t][1].type=`codeTextPadding`,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==`lineEnding`&&(i=r):(r===t||e[r][1].type===`lineEnding`)&&(e[i][1].type=`codeTextData`,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function gh(e){return e!==96||this.events[this.events.length-1][1].type===`characterEscape`}function _h(e,t,n){let r=0,i,a;return o;function o(t){return e.enter(`codeText`),e.enter(`codeTextSequence`),s(t)}function s(t){return t===96?(e.consume(t),r++,s):(e.exit(`codeTextSequence`),c(t))}function c(t){return t===null?n(t):t===32?(e.enter(`space`),e.consume(t),e.exit(`space`),c):t===96?(a=e.enter(`codeTextSequence`),i=0,u(t)):Z(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c):(e.enter(`codeTextData`),l(t))}function l(t){return t===null||t===32||t===96||Z(t)?(e.exit(`codeTextData`),c(t)):(e.consume(t),l)}function u(n){return n===96?(e.consume(n),i++,u):i===r?(e.exit(`codeTextSequence`),e.exit(`codeText`),t(n)):(a.type=`codeTextData`,l(n))}}var vh=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&yh(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),yh(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),yh(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);yh(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);yh(this.left,t.reverse())}}}};function yh(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function bh(e){let t={},n=-1,r,i,a,o,s,c,l,u=new vh(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===`chunkFlow`&&u.get(n-1)[1].type===`listItemPrefix`&&(c=r[1]._tokenizer.events,a=0,a<c.length&&c[a][1].type===`lineEndingBlank`&&(a+=2),a<c.length&&c[a][1].type===`content`))for(;++a<c.length&&c[a][1].type!==`content`;)c[a][1].type===`chunkText`&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,xh(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type===`lineEnding`||o[1].type===`lineEndingBlank`)o[0]===`enter`&&(i&&(u.get(i)[1].type=`lineEndingBlank`),o[1].type=`lineEnding`,i=a);else if(o[1].type!==`linePrefix`&&o[1].type!==`listItemIndent`)break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s))}}return gm(e,0,1/0,u.slice(0)),!l}function xh(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(null),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var Sh={resolve:wh,tokenize:Th},Ch={partial:!0,tokenize:Eh};function wh(e){return bh(e),e}function Th(e,t){let n;return r;function r(t){return e.enter(`content`),n=e.enter(`chunkContent`,{contentType:`content`}),i(t)}function i(t){return t===null?a(t):Z(t)?e.check(Ch,o,a)(t):(e.consume(t),i)}function a(n){return e.exit(`chunkContent`),e.exit(`content`),t(n)}function o(t){return e.consume(t),e.exit(`chunkContent`),n.next=e.enter(`chunkContent`,{contentType:`content`,previous:n}),n=n.next,i}}function Eh(e,t,n){let r=this;return i;function i(t){return e.exit(`chunkContent`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),$(e,a,`linePrefix`)}function a(i){if(i===null||Z(i))return n(i);let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}function Dh(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return d;function d(t){return t===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),f):t===null||t===32||t===41||Dm(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(`chunkString`,{contentType:`string`}),h(t))}function f(n){return n===62?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(`chunkString`,{contentType:`string`}),p(n))}function p(t){return t===62?(e.exit(`chunkString`),e.exit(s),f(t)):t===null||t===60||Z(t)?n(t):(e.consume(t),t===92?m:p)}function m(t){return t===60||t===62||t===92?(e.consume(t),p):p(t)}function h(i){return!u&&(i===null||i===41||jm(i))?(e.exit(`chunkString`),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===40?(e.consume(i),u++,h):i===41?(e.consume(i),u--,h):i===null||i===32||i===40||Dm(i)?n(i):(e.consume(i),i===92?g:h)}function g(t){return t===40||t===41||t===92?(e.consume(t),h):h(t)}}function Oh(e,t,n,r,i,a){let o=this,s=0,c;return l;function l(t){return e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),u}function u(l){return s>999||l===null||l===91||l===93&&!c||l===94&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(l):l===93?(e.exit(a),e.enter(i),e.consume(l),e.exit(i),e.exit(r),t):Z(l)?(e.enter(`lineEnding`),e.consume(l),e.exit(`lineEnding`),u):(e.enter(`chunkString`,{contentType:`string`}),d(l))}function d(t){return t===null||t===91||t===93||Z(t)||s++>999?(e.exit(`chunkString`),u(t)):(e.consume(t),c||=!Q(t),t===92?f:d)}function f(t){return t===91||t===92||t===93?(e.consume(t),s++,d):d(t)}}function kh(e,t,n,r,i,a){let o;return s;function s(t){return t===34||t===39||t===40?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===40?41:t,c):n(t)}function c(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),l(n))}function l(t){return t===o?(e.exit(a),c(o)):t===null?n(t):Z(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),$(e,l,`linePrefix`)):(e.enter(`chunkString`,{contentType:`string`}),u(t))}function u(t){return t===o||t===null||Z(t)?(e.exit(`chunkString`),l(t)):(e.consume(t),t===92?d:u)}function d(t){return t===o||t===92?(e.consume(t),u):u(t)}}function Ah(e,t){let n;return r;function r(i){return Z(i)?(e.enter(`lineEnding`),e.consume(i),e.exit(`lineEnding`),n=!0,r):Q(i)?$(e,r,n?`linePrefix`:`lineSuffix`)(i):t(i)}}var jh={name:`definition`,tokenize:Nh},Mh={partial:!0,tokenize:Ph};function Nh(e,t,n){let r=this,i;return a;function a(t){return e.enter(`definition`),o(t)}function o(t){return Oh.call(r,e,s,n,`definitionLabel`,`definitionLabelMarker`,`definitionLabelString`)(t)}function s(t){return i=Cm(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),c):n(t)}function c(t){return jm(t)?Ah(e,l)(t):l(t)}function l(t){return Dh(e,u,n,`definitionDestination`,`definitionDestinationLiteral`,`definitionDestinationLiteralMarker`,`definitionDestinationRaw`,`definitionDestinationString`)(t)}function u(t){return e.attempt(Mh,d,d)(t)}function d(t){return Q(t)?$(e,f,`whitespace`)(t):f(t)}function f(a){return a===null||Z(a)?(e.exit(`definition`),r.parser.defined.push(i),t(a)):n(a)}}function Ph(e,t,n){return r;function r(t){return jm(t)?Ah(e,i)(t):n(t)}function i(t){return kh(e,a,n,`definitionTitle`,`definitionTitleMarker`,`definitionTitleString`)(t)}function a(t){return Q(t)?$(e,o,`whitespace`)(t):o(t)}function o(e){return e===null||Z(e)?t(e):n(e)}}var Fh={name:`hardBreakEscape`,tokenize:Ih};function Ih(e,t,n){return r;function r(t){return e.enter(`hardBreakEscape`),e.consume(t),i}function i(r){return Z(r)?(e.exit(`hardBreakEscape`),t(r)):n(r)}}var Lh={name:`headingAtx`,resolve:Rh,tokenize:zh};function Rh(e,t){let n=e.length-2,r=3,i,a;return e[r][1].type===`whitespace`&&(r+=2),n-2>r&&e[n][1].type===`whitespace`&&(n-=2),e[n][1].type===`atxHeadingSequence`&&(r===n-1||n-4>r&&e[n-2][1].type===`whitespace`)&&(n-=r+1===n?2:4),n>r&&(i={type:`atxHeadingText`,start:e[r][1].start,end:e[n][1].end},a={type:`chunkText`,start:e[r][1].start,end:e[n][1].end,contentType:`text`},gm(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])),e}function zh(e,t,n){let r=0;return i;function i(t){return e.enter(`atxHeading`),a(t)}function a(t){return e.enter(`atxHeadingSequence`),o(t)}function o(t){return t===35&&r++<6?(e.consume(t),o):t===null||jm(t)?(e.exit(`atxHeadingSequence`),s(t)):n(t)}function s(n){return n===35?(e.enter(`atxHeadingSequence`),c(n)):n===null||Z(n)?(e.exit(`atxHeading`),t(n)):Q(n)?$(e,s,`whitespace`)(n):(e.enter(`atxHeadingText`),l(n))}function c(t){return t===35?(e.consume(t),c):(e.exit(`atxHeadingSequence`),s(t))}function l(t){return t===null||t===35||jm(t)?(e.exit(`atxHeadingText`),s(t)):(e.consume(t),l)}}var Bh=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),Vh=[`pre`,`script`,`style`,`textarea`],Hh={concrete:!0,name:`htmlFlow`,resolveTo:Gh,tokenize:Kh},Uh={partial:!0,tokenize:Jh},Wh={partial:!0,tokenize:qh};function Gh(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==`htmlFlow`););return t>1&&e[t-2][1].type===`linePrefix`&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function Kh(e,t,n){let r=this,i,a,o,s,c;return l;function l(e){return u(e)}function u(t){return e.enter(`htmlFlow`),e.enter(`htmlFlowData`),e.consume(t),d}function d(s){return s===33?(e.consume(s),f):s===47?(e.consume(s),a=!0,h):s===63?(e.consume(s),i=3,r.interrupt?t:F):wm(s)?(e.consume(s),o=String.fromCharCode(s),g):n(s)}function f(a){return a===45?(e.consume(a),i=2,p):a===91?(e.consume(a),i=5,s=0,m):wm(a)?(e.consume(a),i=4,r.interrupt?t:F):n(a)}function p(i){return i===45?(e.consume(i),r.interrupt?t:F):n(i)}function m(i){return i===`CDATA[`.charCodeAt(s++)?(e.consume(i),s===6?r.interrupt?t:O:m):n(i)}function h(t){return wm(t)?(e.consume(t),o=String.fromCharCode(t),g):n(t)}function g(s){if(s===null||s===47||s===62||jm(s)){let c=s===47,l=o.toLowerCase();return!c&&!a&&Vh.includes(l)?(i=1,r.interrupt?t(s):O(s)):Bh.includes(o.toLowerCase())?(i=6,c?(e.consume(s),_):r.interrupt?t(s):O(s)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?v(s):y(s))}return s===45||Tm(s)?(e.consume(s),o+=String.fromCharCode(s),g):n(s)}function _(i){return i===62?(e.consume(i),r.interrupt?t:O):n(i)}function v(t){return Q(t)?(e.consume(t),v):E(t)}function y(t){return t===47?(e.consume(t),E):t===58||t===95||wm(t)?(e.consume(t),b):Q(t)?(e.consume(t),y):E(t)}function b(t){return t===45||t===46||t===58||t===95||Tm(t)?(e.consume(t),b):x(t)}function x(t){return t===61?(e.consume(t),S):Q(t)?(e.consume(t),x):y(t)}function S(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),c=t,C):Q(t)?(e.consume(t),S):w(t)}function C(t){return t===c?(e.consume(t),c=null,T):t===null||Z(t)?n(t):(e.consume(t),C)}function w(t){return t===null||t===34||t===39||t===47||t===60||t===61||t===62||t===96||jm(t)?x(t):(e.consume(t),w)}function T(e){return e===47||e===62||Q(e)?y(e):n(e)}function E(t){return t===62?(e.consume(t),D):n(t)}function D(t){return t===null||Z(t)?O(t):Q(t)?(e.consume(t),D):n(t)}function O(t){return t===45&&i===2?(e.consume(t),M):t===60&&i===1?(e.consume(t),N):t===62&&i===4?(e.consume(t),I):t===63&&i===3?(e.consume(t),F):t===93&&i===5?(e.consume(t),ee):Z(t)&&(i===6||i===7)?(e.exit(`htmlFlowData`),e.check(Uh,te,k)(t)):t===null||Z(t)?(e.exit(`htmlFlowData`),k(t)):(e.consume(t),O)}function k(t){return e.check(Wh,A,te)(t)}function A(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),j}function j(t){return t===null||Z(t)?k(t):(e.enter(`htmlFlowData`),O(t))}function M(t){return t===45?(e.consume(t),F):O(t)}function N(t){return t===47?(e.consume(t),o=``,P):O(t)}function P(t){if(t===62){let n=o.toLowerCase();return Vh.includes(n)?(e.consume(t),I):O(t)}return wm(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),P):O(t)}function ee(t){return t===93?(e.consume(t),F):O(t)}function F(t){return t===62?(e.consume(t),I):t===45&&i===2?(e.consume(t),F):O(t)}function I(t){return t===null||Z(t)?(e.exit(`htmlFlowData`),te(t)):(e.consume(t),I)}function te(n){return e.exit(`htmlFlow`),t(n)}}function qh(e,t,n){let r=this;return i;function i(t){return Z(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a):n(t)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}function Jh(e,t,n){return r;function r(r){return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),e.attempt(Xm,t,n)}}var Yh={name:`htmlText`,tokenize:Xh};function Xh(e,t,n){let r=this,i,a,o;return s;function s(t){return e.enter(`htmlText`),e.enter(`htmlTextData`),e.consume(t),c}function c(t){return t===33?(e.consume(t),l):t===47?(e.consume(t),x):t===63?(e.consume(t),y):wm(t)?(e.consume(t),w):n(t)}function l(t){return t===45?(e.consume(t),u):t===91?(e.consume(t),a=0,m):wm(t)?(e.consume(t),v):n(t)}function u(t){return t===45?(e.consume(t),p):n(t)}function d(t){return t===null?n(t):t===45?(e.consume(t),f):Z(t)?(o=d,N(t)):(e.consume(t),d)}function f(t){return t===45?(e.consume(t),p):d(t)}function p(e){return e===62?M(e):e===45?f(e):d(e)}function m(t){return t===`CDATA[`.charCodeAt(a++)?(e.consume(t),a===6?h:m):n(t)}function h(t){return t===null?n(t):t===93?(e.consume(t),g):Z(t)?(o=h,N(t)):(e.consume(t),h)}function g(t){return t===93?(e.consume(t),_):h(t)}function _(t){return t===62?M(t):t===93?(e.consume(t),_):h(t)}function v(t){return t===null||t===62?M(t):Z(t)?(o=v,N(t)):(e.consume(t),v)}function y(t){return t===null?n(t):t===63?(e.consume(t),b):Z(t)?(o=y,N(t)):(e.consume(t),y)}function b(e){return e===62?M(e):y(e)}function x(t){return wm(t)?(e.consume(t),S):n(t)}function S(t){return t===45||Tm(t)?(e.consume(t),S):C(t)}function C(t){return Z(t)?(o=C,N(t)):Q(t)?(e.consume(t),C):M(t)}function w(t){return t===45||Tm(t)?(e.consume(t),w):t===47||t===62||jm(t)?T(t):n(t)}function T(t){return t===47?(e.consume(t),M):t===58||t===95||wm(t)?(e.consume(t),E):Z(t)?(o=T,N(t)):Q(t)?(e.consume(t),T):M(t)}function E(t){return t===45||t===46||t===58||t===95||Tm(t)?(e.consume(t),E):D(t)}function D(t){return t===61?(e.consume(t),O):Z(t)?(o=D,N(t)):Q(t)?(e.consume(t),D):T(t)}function O(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),i=t,k):Z(t)?(o=O,N(t)):Q(t)?(e.consume(t),O):(e.consume(t),A)}function k(t){return t===i?(e.consume(t),i=void 0,j):t===null?n(t):Z(t)?(o=k,N(t)):(e.consume(t),k)}function A(t){return t===null||t===34||t===39||t===60||t===61||t===96?n(t):t===47||t===62||jm(t)?T(t):(e.consume(t),A)}function j(e){return e===47||e===62||jm(e)?T(e):n(e)}function M(r){return r===62?(e.consume(r),e.exit(`htmlTextData`),e.exit(`htmlText`),t):n(r)}function N(t){return e.exit(`htmlTextData`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),P}function P(t){return Q(t)?$(e,ee,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):ee(t)}function ee(t){return e.enter(`htmlTextData`),o(t)}}var Zh={name:`labelEnd`,resolveAll:tg,resolveTo:ng,tokenize:rg},Qh={tokenize:ig},$h={tokenize:ag},eg={tokenize:og};function tg(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===`labelImage`||r.type===`labelLink`||r.type===`labelEnd`){let e=r.type===`labelImage`?4:2;r.type=`data`,t+=e}}return e.length!==n.length&&gm(e,0,e.length,n),e}function ng(e,t){let n=e.length,r=0,i,a,o,s;for(;n--;)if(i=e[n][1],a){if(i.type===`link`||i.type===`labelLink`&&i._inactive)break;e[n][0]===`enter`&&i.type===`labelLink`&&(i._inactive=!0)}else if(o){if(e[n][0]===`enter`&&(i.type===`labelImage`||i.type===`labelLink`)&&!i._balanced&&(a=n,i.type!==`labelLink`)){r=2;break}}else i.type===`labelEnd`&&(o=n);let c={type:e[a][1].type===`labelLink`?`link`:`image`,start:{...e[a][1].start},end:{...e[e.length-1][1].end}},l={type:`label`,start:{...e[a][1].start},end:{...e[o][1].end}},u={type:`labelText`,start:{...e[a+r+2][1].end},end:{...e[o-2][1].start}};return s=[[`enter`,c,t],[`enter`,l,t]],s=_m(s,e.slice(a+1,a+r+3)),s=_m(s,[[`enter`,u,t]]),s=_m(s,Um(t.parser.constructs.insideSpan.null,e.slice(a+r+4,o-3),t)),s=_m(s,[[`exit`,u,t],e[o-2],e[o-1],[`exit`,l,t]]),s=_m(s,e.slice(o+1)),s=_m(s,[[`exit`,c,t]]),gm(e,a,e.length,s),e}function rg(e,t,n){let r=this,i=r.events.length,a,o;for(;i--;)if((r.events[i][1].type===`labelImage`||r.events[i][1].type===`labelLink`)&&!r.events[i][1]._balanced){a=r.events[i][1];break}return s;function s(t){return a?a._inactive?d(t):(o=r.parser.defined.includes(Cm(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(`labelEnd`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelEnd`),c):n(t)}function c(t){return t===40?e.attempt(Qh,u,o?u:d)(t):t===91?e.attempt($h,u,o?l:d)(t):o?u(t):d(t)}function l(t){return e.attempt(eg,u,d)(t)}function u(e){return t(e)}function d(e){return a._balanced=!0,n(e)}}function ig(e,t,n){return r;function r(t){return e.enter(`resource`),e.enter(`resourceMarker`),e.consume(t),e.exit(`resourceMarker`),i}function i(t){return jm(t)?Ah(e,a)(t):a(t)}function a(t){return t===41?u(t):Dh(e,o,s,`resourceDestination`,`resourceDestinationLiteral`,`resourceDestinationLiteralMarker`,`resourceDestinationRaw`,`resourceDestinationString`,32)(t)}function o(t){return jm(t)?Ah(e,c)(t):u(t)}function s(e){return n(e)}function c(t){return t===34||t===39||t===40?kh(e,l,n,`resourceTitle`,`resourceTitleMarker`,`resourceTitleString`)(t):u(t)}function l(t){return jm(t)?Ah(e,u)(t):u(t)}function u(r){return r===41?(e.enter(`resourceMarker`),e.consume(r),e.exit(`resourceMarker`),e.exit(`resource`),t):n(r)}}function ag(e,t,n){let r=this;return i;function i(t){return Oh.call(r,e,a,o,`reference`,`referenceMarker`,`referenceString`)(t)}function a(e){return r.parser.defined.includes(Cm(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}function og(e,t,n){return r;function r(t){return e.enter(`reference`),e.enter(`referenceMarker`),e.consume(t),e.exit(`referenceMarker`),i}function i(r){return r===93?(e.enter(`referenceMarker`),e.consume(r),e.exit(`referenceMarker`),e.exit(`reference`),t):n(r)}}var sg={name:`labelStartImage`,resolveAll:Zh.resolveAll,tokenize:cg};function cg(e,t,n){let r=this;return i;function i(t){return e.enter(`labelImage`),e.enter(`labelImageMarker`),e.consume(t),e.exit(`labelImageMarker`),a}function a(t){return t===91?(e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelImage`),o):n(t)}function o(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):t(e)}}var lg={name:`labelStartLink`,resolveAll:Zh.resolveAll,tokenize:ug};function ug(e,t,n){let r=this;return i;function i(t){return e.enter(`labelLink`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelLink`),a}function a(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):t(e)}}var dg={name:`lineEnding`,tokenize:fg};function fg(e,t){return n;function n(n){return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),$(e,t,`linePrefix`)}}var pg={name:`thematicBreak`,tokenize:mg};function mg(e,t,n){let r=0,i;return a;function a(t){return e.enter(`thematicBreak`),o(t)}function o(e){return i=e,s(e)}function s(a){return a===i?(e.enter(`thematicBreakSequence`),c(a)):r>=3&&(a===null||Z(a))?(e.exit(`thematicBreak`),t(a)):n(a)}function c(t){return t===i?(e.consume(t),r++,c):(e.exit(`thematicBreakSequence`),Q(t)?$(e,s,`whitespace`)(t):s(t))}}var hg={continuation:{tokenize:yg},exit:xg,name:`list`,tokenize:vg},gg={partial:!0,tokenize:Sg},_g={partial:!0,tokenize:bg};function vg(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===`linePrefix`?i[2].sliceSerialize(i[1],!0).length:0,o=0;return s;function s(t){let i=r.containerState.type||(t===42||t===43||t===45?`listUnordered`:`listOrdered`);if(i===`listUnordered`?!r.containerState.marker||t===r.containerState.marker:Om(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===`listUnordered`)return e.enter(`listItemPrefix`),t===42||t===45?e.check(pg,n,l)(t):l(t);if(!r.interrupt||t===49)return e.enter(`listItemPrefix`),e.enter(`listItemValue`),c(t)}return n(t)}function c(t){return Om(t)&&++o<10?(e.consume(t),c):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===41||t===46)?(e.exit(`listItemValue`),l(t)):n(t)}function l(t){return e.enter(`listItemMarker`),e.consume(t),e.exit(`listItemMarker`),r.containerState.marker=r.containerState.marker||t,e.check(Xm,r.interrupt?n:u,e.attempt(gg,f,d))}function u(e){return r.containerState.initialBlankLine=!0,a++,f(e)}function d(t){return Q(t)?(e.enter(`listItemPrefixWhitespace`),e.consume(t),e.exit(`listItemPrefixWhitespace`),f):n(t)}function f(n){return r.containerState.size=a+r.sliceSerialize(e.exit(`listItemPrefix`),!0).length,t(n)}}function yg(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Xm,i,a);function i(n){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,$(e,t,`listItemIndent`,r.containerState.size+1)(n)}function a(n){return r.containerState.furtherBlankLines||!Q(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(_g,t,o)(n))}function o(i){return r.containerState._closeFlow=!0,r.interrupt=void 0,$(e,e.attempt(hg,t,n),`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(i)}}function bg(e,t,n){let r=this;return $(e,i,`listItemIndent`,r.containerState.size+1);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`listItemIndent`&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)}}function xg(e){e.exit(this.containerState.type)}function Sg(e,t,n){let r=this;return $(e,i,`listItemPrefixWhitespace`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:5);function i(e){let i=r.events[r.events.length-1];return!Q(e)&&i&&i[1].type===`listItemPrefixWhitespace`?t(e):n(e)}}var Cg={name:`setextUnderline`,resolveTo:wg,tokenize:Tg};function wg(e,t){let n=e.length,r,i,a;for(;n--;)if(e[n][0]===`enter`){if(e[n][1].type===`content`){r=n;break}e[n][1].type===`paragraph`&&(i=n)}else e[n][1].type===`content`&&e.splice(n,1),!a&&e[n][1].type===`definition`&&(a=n);let o={type:`setextHeading`,start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type=`setextHeadingText`,a?(e.splice(i,0,[`enter`,o,t]),e.splice(a+1,0,[`exit`,e[r][1],t]),e[r][1].end={...e[a][1].end}):e[r][1]=o,e.push([`exit`,o,t]),e}function Tg(e,t,n){let r=this,i;return a;function a(t){let a=r.events.length,s;for(;a--;)if(r.events[a][1].type!==`lineEnding`&&r.events[a][1].type!==`linePrefix`&&r.events[a][1].type!==`content`){s=r.events[a][1].type===`paragraph`;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(`setextHeadingLine`),i=t,o(t)):n(t)}function o(t){return e.enter(`setextHeadingLineSequence`),s(t)}function s(t){return t===i?(e.consume(t),s):(e.exit(`setextHeadingLineSequence`),Q(t)?$(e,c,`lineSuffix`)(t):c(t))}function c(r){return r===null||Z(r)?(e.exit(`setextHeadingLine`),t(r)):n(r)}}var Eg={tokenize:Dg};function Dg(e){let t=this,n=e.attempt(Xm,r,e.attempt(this.parser.constructs.flowInitial,i,$(e,e.attempt(this.parser.constructs.flow,i,e.attempt(Sh,i)),`linePrefix`)));return n;function r(r){if(r===null){e.consume(r);return}return e.enter(`lineEndingBlank`),e.consume(r),e.exit(`lineEndingBlank`),t.currentConstruct=void 0,n}function i(r){if(r===null){e.consume(r);return}return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),t.currentConstruct=void 0,n}}var Og={resolveAll:Mg()},kg=jg(`string`),Ag=jg(`text`);function jg(e){return{resolveAll:Mg(e===`text`?Ng:void 0),tokenize:t};function t(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===null){t.consume(e);return}return t.enter(`data`),t.consume(e),s}function s(e){return c(e)?(t.exit(`data`),i(e)):(t.consume(e),s)}function c(e){if(e===null)return!0;let t=r[e],i=-1;if(t)for(;++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}function Mg(e){return t;function t(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===`data`&&(i=r,r++):(!t[r]||t[r][1].type!==`data`)&&(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function Ng(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type===`lineEnding`)&&e[n-1][1].type===`data`){let r=e[n-1][1],i=t.sliceStream(r),a=i.length,o=-1,s=0,c;for(;a--;){let e=i[a];if(typeof e==`string`){for(o=e.length;e.charCodeAt(o-1)===32;)s++,o--;if(o)break;o=-1}else if(e===-2)c=!0,s++;else if(e!==-1){a++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(s=0),s){let i={type:n===e.length||c||s<2?`lineSuffix`:`hardBreakTrailing`,start:{_bufferIndex:a?o:r.start._bufferIndex+o,_index:r.start._index+a,line:r.end.line,column:r.end.column-s,offset:r.end.offset-s},end:{...r.end}};r.end={...i.start},r.start.offset===r.end.offset?Object.assign(r,i):(e.splice(n,0,[`enter`,i,t],[`exit`,i,t]),n+=2)}n++}return e}var Pg=s({attentionMarkers:()=>Hg,contentInitial:()=>Ig,disable:()=>Ug,document:()=>Fg,flow:()=>Rg,flowInitial:()=>Lg,insideSpan:()=>Vg,string:()=>zg,text:()=>Bg}),Fg={42:hg,43:hg,45:hg,48:hg,49:hg,50:hg,51:hg,52:hg,53:hg,54:hg,55:hg,56:hg,57:hg,62:Qm},Ig={91:jh},Lg={[-2]:uh,[-1]:uh,32:uh},Rg={35:Lh,42:pg,45:[Cg,pg],60:Hh,61:Cg,95:pg,96:sh,126:sh},zg={38:ih,92:nh},Bg={[-5]:dg,[-4]:dg,[-3]:dg,33:sg,38:ih,42:Wm,60:[Jm,Yh],91:lg,92:[Fh,nh],93:Zh,95:Wm,96:mh},Vg={null:[Wm,Og]},Hg={null:[42,95]},Ug={null:[]};function Wg(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c={attempt:C(x),check:C(S),consume:v,enter:y,exit:b,interrupt:C(S,{interrupt:!0})},l={code:null,containerState:{},defineSkip:h,events:[],now:m,parser:e,previous:null,sliceSerialize:f,sliceStream:p,write:d},u=t.tokenize.call(l,c);return t.resolveAll&&a.push(t),l;function d(e){return o=_m(o,e),g(),o[o.length-1]===null?(w(t,0),l.events=Um(a,l.events,l),l.events):[]}function f(e,t){return Kg(p(e),t)}function p(e){return Gg(o,e)}function m(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function h(e){i[e.line]=e.column,E()}function g(){let e;for(;r._index<o.length;){let t=o[r._index];if(typeof t==`string`)for(e=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===e&&r._bufferIndex<t.length;)_(t.charCodeAt(r._bufferIndex));else _(t)}}function _(e){u=u(e)}function v(e){Z(e)?(r.line++,r.column=1,r.offset+=e===-3?2:1,E()):e!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=e}function y(e,t){let n=t||{};return n.type=e,n.start=m(),l.events.push([`enter`,n,l]),s.push(n),n}function b(e){let t=s.pop();return t.end=m(),l.events.push([`exit`,t,l]),t}function x(e,t){w(e,t.from)}function S(e,t){t.restore()}function C(e,t){return n;function n(n,r,i){let a,o,s,u;return Array.isArray(n)?f(n):`tokenize`in n?f([n]):d(n);function d(e){return t;function t(t){let n=t!==null&&e[t],r=t!==null&&e.null;return f([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}function f(e){return a=e,o=0,e.length===0?i:p(e[o])}function p(e){return n;function n(n){return u=T(),s=e,e.partial||(l.currentConstruct=e),e.name&&l.parser.constructs.disable.null.includes(e.name)?h(n):e.tokenize.call(t?Object.assign(Object.create(l),t):l,c,m,h)(n)}}function m(t){return e(s,u),r}function h(e){return u.restore(),++o<a.length?p(a[o]):i}}}function w(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&gm(l.events,t,l.events.length-t,e.resolve(l.events.slice(t),l)),e.resolveTo&&(l.events=e.resolveTo(l.events,l))}function T(){let e=m(),t=l.previous,n=l.currentConstruct,i=l.events.length,a=Array.from(s);return{from:i,restore:o};function o(){r=e,l.previous=t,l.currentConstruct=n,l.events.length=i,s=a,E()}}function E(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function Gg(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):o.shift()}a>0&&o.push(e[i].slice(0,a))}return o}function Kg(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case-5:o=`\r`;break;case-4:o=`
`;break;case-3:o=`\r
`;break;case-2:o=t?` `:`	`;break;case-1:if(!t&&i)continue;o=` `;break;default:o=String.fromCharCode(a)}i=a===-2,r.push(o)}return r.join(``)}function qg(e){let t={constructs:ym([Pg,...(e||{}).extensions||[]]),content:n(Im),defined:[],document:n(Rm),flow:n(Eg),lazy:{},string:n(kg),text:n(Ag)};return t;function n(e){return n;function n(n){return Wg(t,e,n)}}}function Jg(e){for(;!bh(e););return e}var Yg=/[\0\t\n\r]/g;function Xg(){let e=1,t=``,n=!0,r;return i;function i(i,a,o){let s=[],c,l,u,d,f;for(i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i)),u=0,t=``,n&&=(i.charCodeAt(0)===65279&&u++,void 0);u<i.length;){if(Yg.lastIndex=u,c=Yg.exec(i),d=c&&c.index!==void 0?c.index:i.length,f=i.charCodeAt(d),!c){t=i.slice(u);break}if(f===10&&u===d&&r)s.push(-3),r=void 0;else switch(r&&=(s.push(-5),void 0),u<d&&(s.push(i.slice(u,d)),e+=d-u),f){case 0:s.push(65533),e++;break;case 9:for(l=Math.ceil(e/4)*4,s.push(-2);e++<l;)s.push(-1);break;case 10:s.push(-4),e=1;break;default:r=!0,e=1}u=d+1}return o&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Zg=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Qg(e){return e.replace(Zg,$g)}function $g(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let e=n.charCodeAt(1),t=e===120||e===88;return Sm(n.slice(t?2:1),t?16:10)}return hm(n)||e}var e_={}.hasOwnProperty;function t_(e,t,n){return t&&typeof t==`object`&&(n=t,t=void 0),n_(n)(Jg(qg(n).document().write(Xg()(e,t,!0))))}function n_(e){let t={transforms:[],canContainEols:[`emphasis`,`fragment`,`heading`,`paragraph`,`strong`],enter:{autolink:a(ge),autolinkProtocol:T,autolinkEmail:T,atxHeading:a(fe),blockQuote:a(se),characterEscape:T,characterReference:T,codeFenced:a(ce),codeFencedFenceInfo:o,codeFencedFenceMeta:o,codeIndented:a(ce,o),codeText:a(le,o),codeTextData:T,data:T,codeFlowValue:T,definition:a(ue),definitionDestinationString:o,definitionLabelString:o,definitionTitleString:o,emphasis:a(de),hardBreakEscape:a(pe),hardBreakTrailing:a(pe),htmlFlow:a(me,o),htmlFlowData:T,htmlText:a(me,o),htmlTextData:T,image:a(he),label:o,link:a(ge),listItem:a(ve),listItemValue:f,listOrdered:a(_e,d),listUnordered:a(_e),paragraph:a(ye),reference:ne,referenceString:o,resourceDestinationString:o,resourceTitleString:o,setextHeading:a(fe),strong:a(be),thematicBreak:a(Se)},exit:{atxHeading:c(),atxHeadingSequence:x,autolink:c(),autolinkEmail:oe,autolinkProtocol:ae,blockQuote:c(),characterEscapeValue:E,characterReferenceMarkerHexadecimal:ie,characterReferenceMarkerNumeric:ie,characterReferenceValue:L,characterReference:R,codeFenced:c(g),codeFencedFence:h,codeFencedFenceInfo:p,codeFencedFenceMeta:m,codeFlowValue:E,codeIndented:c(_),codeText:c(j),codeTextData:E,data:E,definition:c(),definitionDestinationString:b,definitionLabelString:v,definitionTitleString:y,emphasis:c(),hardBreakEscape:c(O),hardBreakTrailing:c(O),htmlFlow:c(k),htmlFlowData:E,htmlText:c(A),htmlTextData:E,image:c(N),label:ee,labelText:P,lineEnding:D,link:c(M),listItem:c(),listOrdered:c(),listUnordered:c(),paragraph:c(),referenceString:re,resourceDestinationString:F,resourceTitleString:I,resource:te,setextHeading:c(w),setextHeadingLineSequence:C,setextHeadingText:S,strong:c(),thematicBreak:c()}};i_(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(e){let r={type:`root`,children:[]},a={stack:[r],tokenStack:[],config:t,enter:s,exit:l,buffer:o,resume:u,data:n},c=[],d=-1;for(;++d<e.length;)(e[d][1].type===`listOrdered`||e[d][1].type===`listUnordered`)&&(e[d][0]===`enter`?c.push(d):d=i(e,c.pop(),d));for(d=-1;++d<e.length;){let n=t[e[d][0]];e_.call(n,e[d][1].type)&&n[e[d][1].type].call(Object.assign({sliceSerialize:e[d][2].sliceSerialize},a),e[d][1])}if(a.tokenStack.length>0){let e=a.tokenStack[a.tokenStack.length-1];(e[1]||o_).call(a,void 0,e[0])}for(r.position={start:r_(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:r_(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},d=-1;++d<t.transforms.length;)r=t.transforms[d](r)||r;return r}function i(e,t,n){let r=t-1,i=-1,a=!1,o,s,c,l;for(;++r<=n;){let t=e[r];switch(t[1].type){case`listUnordered`:case`listOrdered`:case`blockQuote`:t[0]===`enter`?i++:i--,l=void 0;break;case`lineEndingBlank`:t[0]===`enter`&&(o&&!l&&!i&&!c&&(c=r),l=void 0);break;case`linePrefix`:case`listItemValue`:case`listItemMarker`:case`listItemPrefix`:case`listItemPrefixWhitespace`:break;default:l=void 0}if(!i&&t[0]===`enter`&&t[1].type===`listItemPrefix`||i===-1&&t[0]===`exit`&&(t[1].type===`listUnordered`||t[1].type===`listOrdered`)){if(o){let i=r;for(s=void 0;i--;){let t=e[i];if(t[1].type===`lineEnding`||t[1].type===`lineEndingBlank`){if(t[0]===`exit`)continue;s&&(e[s][1].type=`lineEndingBlank`,a=!0),t[1].type=`lineEnding`,s=i}else if(t[1].type!==`linePrefix`&&t[1].type!==`blockQuotePrefix`&&t[1].type!==`blockQuotePrefixWhitespace`&&t[1].type!==`blockQuoteMarker`&&t[1].type!==`listItemIndent`)break}c&&(!s||c<s)&&(o._spread=!0),o.end=Object.assign({},s?e[s][1].start:t[1].end),e.splice(s||r,0,[`exit`,o,t[2]]),r++,n++}if(t[1].type===`listItemPrefix`){let i={type:`listItem`,_spread:!1,start:Object.assign({},t[1].start),end:void 0};o=i,e.splice(r,0,[`enter`,i,t[2]]),r++,n++,c=void 0,l=!0}}}return e[t][1]._spread=a,n}function a(e,t){return n;function n(n){s.call(this,e(n),n),t&&t.call(this,n)}}function o(){this.stack.push({type:`fragment`,children:[]})}function s(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:r_(t.start),end:void 0}}function c(e){return t;function t(t){e&&e.call(this,t),l.call(this,t)}}function l(e,t){let n=this.stack.pop(),r=this.tokenStack.pop();if(r)r[0].type!==e.type&&(t?t.call(this,e,r[0]):(r[1]||o_).call(this,e,r[0]));else throw Error("Cannot close `"+e.type+"` ("+kp({start:e.start,end:e.end})+`): it’s not open`);n.position.end=r_(e.end)}function u(){return um(this.stack.pop())}function d(){this.data.expectingFirstListItemValue=!0}function f(e){if(this.data.expectingFirstListItemValue){let t=this.stack[this.stack.length-2];t.start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0}}function p(){let e=this.resume(),t=this.stack[this.stack.length-1];t.lang=e}function m(){let e=this.resume(),t=this.stack[this.stack.length-1];t.meta=e}function h(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function g(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,``),this.data.flowCodeInside=void 0}function _(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/(\r?\n|\r)$/g,``)}function v(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=Cm(this.sliceSerialize(e)).toLowerCase()}function y(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function b(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function x(e){let t=this.stack[this.stack.length-1];t.depth||=this.sliceSerialize(e).length}function S(){this.data.setextHeadingSlurpLineEnding=!0}function C(e){let t=this.stack[this.stack.length-1];t.depth=this.sliceSerialize(e).codePointAt(0)===61?1:2}function w(){this.data.setextHeadingSlurpLineEnding=void 0}function T(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];(!n||n.type!==`text`)&&(n=xe(),n.position={start:r_(e.start),end:void 0},t.push(n)),this.stack.push(n)}function E(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=r_(e.end)}function D(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){let t=n.children[n.children.length-1];t.position.end=r_(e.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(T.call(this,e),E.call(this,e))}function O(){this.data.atHardBreak=!0}function k(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function A(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function j(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function M(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function N(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function P(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=Qg(t),n.identifier=Cm(t).toLowerCase()}function ee(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];this.data.inReference=!0,n.type===`link`?n.children=e.children:n.alt=t}function F(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function I(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function te(){this.data.inReference=void 0}function ne(){this.data.referenceType=`collapsed`}function re(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=Cm(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType=`full`}function ie(e){this.data.characterReferenceType=e.type}function L(e){let t=this.sliceSerialize(e),n=this.data.characterReferenceType,r;n?(r=Sm(t,n===`characterReferenceMarkerNumeric`?10:16),this.data.characterReferenceType=void 0):r=hm(t);let i=this.stack[this.stack.length-1];i.value+=r}function R(e){let t=this.stack.pop();t.position.end=r_(e.end)}function ae(e){E.call(this,e);let t=this.stack[this.stack.length-1];t.url=this.sliceSerialize(e)}function oe(e){E.call(this,e);let t=this.stack[this.stack.length-1];t.url=`mailto:`+this.sliceSerialize(e)}function se(){return{type:`blockquote`,children:[]}}function ce(){return{type:`code`,lang:null,meta:null,value:``}}function le(){return{type:`inlineCode`,value:``}}function ue(){return{type:`definition`,identifier:``,label:null,title:null,url:``}}function de(){return{type:`emphasis`,children:[]}}function fe(){return{type:`heading`,depth:0,children:[]}}function pe(){return{type:`break`}}function me(){return{type:`html`,value:``}}function he(){return{type:`image`,title:null,url:``,alt:null}}function ge(){return{type:`link`,title:null,url:``,children:[]}}function _e(e){return{type:`list`,ordered:e.type===`listOrdered`,start:null,spread:e._spread,children:[]}}function ve(e){return{type:`listItem`,spread:e._spread,checked:null,children:[]}}function ye(){return{type:`paragraph`,children:[]}}function be(){return{type:`strong`,children:[]}}function xe(){return{type:`text`,value:``}}function Se(){return{type:`thematicBreak`}}}function r_(e){return{line:e.line,column:e.column,offset:e.offset}}function i_(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?i_(e,r):a_(e,r)}}function a_(e,t){let n;for(n in t)if(e_.call(t,n))switch(n){case`canContainEols`:{let r=t[n];r&&e[n].push(...r);break}case`transforms`:{let r=t[n];r&&e[n].push(...r);break}case`enter`:case`exit`:{let r=t[n];r&&Object.assign(e[n],r);break}}}function o_(e,t){throw Error(e?"Cannot close `"+e.type+"` ("+kp({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+kp({start:t.start,end:t.end})+`) is open`:"Cannot close document, a token (`"+t.type+"`, "+kp({start:t.start,end:t.end})+`) is still open`)}function s_(e){let t=this;t.parser=n;function n(n){return t_(n,{...t.data(`settings`),...e,extensions:t.data(`micromarkExtensions`)||[],mdastExtensions:t.data(`fromMarkdownExtensions`)||[]})}}function c_(e,t){let n={type:`element`,tagName:`blockquote`,properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)}function l_(e,t){let n={type:`element`,tagName:`br`,properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:`text`,value:`
`}]}function u_(e,t){let n=t.value?t.value+`
`:``,r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=[`language-`+i[0]]);let a={type:`element`,tagName:`code`,properties:r,children:[{type:`text`,value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:`element`,tagName:`pre`,properties:{},children:[a]},e.patch(t,a),a}function d_(e,t){let n={type:`element`,tagName:`del`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function f_(e,t){let n={type:`element`,tagName:`em`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function p_(e,t){let n=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,r=String(t.identifier).toUpperCase(),i=Fm(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,s+=1,e.footnoteCounts.set(r,s);let c={type:`element`,tagName:`a`,properties:{href:`#`+n+`fn-`+i,id:n+`fnref-`+i+(s>1?`-`+s:``),dataFootnoteRef:!0,ariaDescribedBy:[`footnote-label`]},children:[{type:`text`,value:String(o)}]};e.patch(t,c);let l={type:`element`,tagName:`sup`,properties:{},children:[c]};return e.patch(t,l),e.applyData(t,l)}function m_(e,t){let n={type:`element`,tagName:`h`+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function h_(e,t){if(e.options.allowDangerousHtml){let n={type:`raw`,value:t.value};return e.patch(t,n),e.applyData(t,n)}}function g_(e,t){let n=t.referenceType,r=`]`;if(n===`collapsed`?r+=`[]`:n===`full`&&(r+=`[`+(t.label||t.identifier)+`]`),t.type===`imageReference`)return[{type:`text`,value:`![`+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type===`text`?a.value=`[`+a.value:i.unshift({type:`text`,value:`[`});let o=i[i.length-1];return o&&o.type===`text`?o.value+=r:i.push({type:`text`,value:r}),i}function __(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return g_(e,t);let i={src:Fm(r.url||``),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`img`,properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function v_(e,t){let n={src:Fm(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`img`,properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function y_(e,t){let n={type:`text`,value:t.value.replace(/\r?\n|\r/g,` `)};e.patch(t,n);let r={type:`element`,tagName:`code`,properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function b_(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return g_(e,t);let i={href:Fm(r.url||``)};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`a`,properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function x_(e,t){let n={href:Fm(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`a`,properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function S_(e,t,n){let r=e.all(t),i=n?C_(n):w_(t),a={},o=[];if(typeof t.checked==`boolean`){let e=r[0],n;e&&e.type===`element`&&e.tagName===`p`?n=e:(n={type:`element`,tagName:`p`,properties:{},children:[]},r.unshift(n)),n.children.length>0&&n.children.unshift({type:`text`,value:` `}),n.children.unshift({type:`element`,tagName:`input`,properties:{type:`checkbox`,checked:t.checked,disabled:!0},children:[]}),a.className=[`task-list-item`]}let s=-1;for(;++s<r.length;){let e=r[s];(i||s!==0||e.type!==`element`||e.tagName!==`p`)&&o.push({type:`text`,value:`
`}),e.type===`element`&&e.tagName===`p`&&!i?o.push(...e.children):o.push(e)}let c=r[r.length-1];c&&(i||c.type!==`element`||c.tagName!==`p`)&&o.push({type:`text`,value:`
`});let l={type:`element`,tagName:`li`,properties:a,children:o};return e.patch(t,l),e.applyData(t,l)}function C_(e){let t=!1;if(e.type===`list`){t=e.spread||!1;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=w_(n[r])}return t}function w_(e){return e.spread??e.children.length>1}function T_(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start==`number`&&t.start!==1&&(n.start=t.start);++i<r.length;){let e=r[i];if(e.type===`element`&&e.tagName===`li`&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes(`task-list-item`)){n.className=[`contains-task-list`];break}}let a={type:`element`,tagName:t.ordered?`ol`:`ul`,properties:n,children:e.wrap(r,!0)};return e.patch(t,a),e.applyData(t,a)}function E_(e,t){let n={type:`element`,tagName:`p`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function D_(e,t){let n={type:`root`,children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function O_(e,t){let n={type:`element`,tagName:`strong`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function k_(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let n={type:`element`,tagName:`thead`,properties:{},children:e.wrap([r],!0)};e.patch(t.children[0],n),i.push(n)}if(n.length>0){let r={type:`element`,tagName:`tbody`,properties:{},children:e.wrap(n,!0)},a=Ep(t.children[1]),o=Tp(t.children[t.children.length-1]);a&&o&&(r.position={start:a,end:o}),i.push(r)}let a={type:`element`,tagName:`table`,properties:{},children:e.wrap(i,!0)};return e.patch(t,a),e.applyData(t,a)}function A_(e,t,n){let r=n?n.children:void 0,i=(r?r.indexOf(t):1)===0?`th`:`td`,a=n&&n.type===`table`?n.align:void 0,o=a?a.length:t.children.length,s=-1,c=[];for(;++s<o;){let n=t.children[s],r={},o=a?a[s]:void 0;o&&(r.align=o);let l={type:`element`,tagName:i,properties:r,children:[]};n&&(l.children=e.all(n),e.patch(n,l),l=e.applyData(n,l)),c.push(l)}let l={type:`element`,tagName:`tr`,properties:{},children:e.wrap(c,!0)};return e.patch(t,l),e.applyData(t,l)}function j_(e,t){let n={type:`element`,tagName:`td`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}var M_=9,N_=32;function P_(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(F_(t.slice(i,r.index),i>0,!0),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(F_(t.slice(i),i>0,!1)),a.join(``)}function F_(e,t,n){let r=0,i=e.length;if(t){let t=e.codePointAt(r);for(;t===M_||t===N_;)r++,t=e.codePointAt(r)}if(n){let t=e.codePointAt(i-1);for(;t===M_||t===N_;)i--,t=e.codePointAt(i-1)}return i>r?e.slice(r,i):``}function I_(e,t){let n={type:`text`,value:P_(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function L_(e,t){let n={type:`element`,tagName:`hr`,properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var R_={blockquote:c_,break:l_,code:u_,delete:d_,emphasis:f_,footnoteReference:p_,heading:m_,html:h_,imageReference:__,image:v_,inlineCode:y_,linkReference:b_,link:x_,listItem:S_,list:T_,paragraph:E_,root:D_,strong:O_,table:k_,tableCell:j_,tableRow:A_,text:I_,thematicBreak:L_,toml:z_,yaml:z_,definition:z_,footnoteDefinition:z_};function z_(){}var B_=typeof self==`object`?self:globalThis,V_=(e,t)=>{switch(e){case`Function`:case`SharedWorker`:case`Worker`:case`eval`:case`setInterval`:case`setTimeout`:throw TypeError(`unable to deserialize `+e)}return new B_[e](t)},H_=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case-1:return n(o,i);case 1:{let e=n([],i);for(let t of o)e.push(r(t));return e}case 2:{let e=n({},i);for(let[t,n]of o)e[r(t)]=r(n);return e}case 3:return n(new Date(o),i);case 4:{let{source:e,flags:t}=o;return n(new RegExp(e,t),i)}case 5:{let e=n(new Map,i);for(let[t,n]of o)e.set(r(t),r(n));return e}case 6:{let e=n(new Set,i);for(let t of o)e.add(r(t));return e}case 7:{let{name:e,message:t}=o;return n(typeof B_[e]==`function`?V_(e,t):Error(t),i)}case 8:return n(BigInt(o),i);case`BigInt`:return n(Object(BigInt(o)),i);case`ArrayBuffer`:return n(new Uint8Array(o).buffer,o);case`DataView`:{let{buffer:e}=new Uint8Array(o);return n(new DataView(e),o)}}return n(V_(a,o),i)};return r},U_=e=>H_(new Map,e)(0),W_=``,{toString:G_}={},{keys:K_}=Object,q_=e=>{let t=typeof e;if(t!==`object`||!e)return[0,t];let n=G_.call(e).slice(8,-1);switch(n){case`Array`:return[1,W_];case`Object`:return[2,W_];case`Date`:return[3,W_];case`RegExp`:return[4,W_];case`Map`:return[5,W_];case`Set`:return[6,W_];case`DataView`:return[1,n]}return n.includes(`Array`)?[1,n]:e instanceof Error?[7,e.name||`Error`]:[2,n]},J_=([e,t])=>e===0&&(t===`function`||t===`symbol`),Y_=(e,t,n,r)=>{let i=(e,t)=>{let i=r.push(e)-1;return n.set(t,i),i},a=r=>{if(n.has(r))return n.get(r);let[o,s]=q_(r);switch(o){case 0:{let t=r;switch(s){case`bigint`:o=8,t=r.toString();break;case`function`:case`symbol`:if(e)throw TypeError(`unable to serialize `+s);t=null;break;case`undefined`:return i([-1],r)}return i([o,t],r)}case 1:{if(s){let e=r;return s===`DataView`?e=new Uint8Array(r.buffer):s===`ArrayBuffer`&&(e=new Uint8Array(r)),i([s,[...e]],r)}let e=[],t=i([o,e],r);for(let t of r)e.push(a(t));return t}case 2:{if(s)switch(s){case`BigInt`:return i([s,r.toString()],r);case`Boolean`:case`Number`:case`String`:return i([s,r.valueOf()],r)}if(t&&`toJSON`in r)return a(r.toJSON());let n=[],c=i([o,n],r);for(let t of K_(r))(e||!J_(q_(r[t])))&&n.push([a(t),a(r[t])]);return c}case 3:return i([o,isNaN(r.getTime())?W_:r.toISOString()],r);case 4:{let{source:e,flags:t}=r;return i([o,{source:e,flags:t}],r)}case 5:{let t=[],n=i([o,t],r);for(let[n,i]of r)(e||!(J_(q_(n))||J_(q_(i))))&&t.push([a(n),a(i)]);return n}case 6:{let t=[],n=i([o,t],r);for(let n of r)(e||!J_(q_(n)))&&t.push(a(n));return n}}let{message:c}=r;return i([o,{name:s,message:c}],r)};return a},X_=(e,{json:t,lossy:n}={})=>{let r=[];return Y_(!(t||n),!!t,new Map,r)(e),r},Z_=typeof structuredClone==`function`?(e,t)=>t&&(`json`in t||`lossy`in t)?U_(X_(e,t)):structuredClone(e):(e,t)=>U_(X_(e,t));function Q_(e,t){let n=[{type:`text`,value:`↩`}];return t>1&&n.push({type:`element`,tagName:`sup`,properties:{},children:[{type:`text`,value:String(t)}]}),n}function $_(e,t){return`Back to reference `+(e+1)+(t>1?`-`+t:``)}function ev(e){let t=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,n=e.options.footnoteBackContent||Q_,r=e.options.footnoteBackLabel||$_,i=e.options.footnoteLabel||`Footnotes`,a=e.options.footnoteLabelTagName||`h2`,o=e.options.footnoteLabelProperties||{className:[`sr-only`]},s=[],c=-1;for(;++c<e.footnoteOrder.length;){let i=e.footnoteById.get(e.footnoteOrder[c]);if(!i)continue;let a=e.all(i),o=String(i.identifier).toUpperCase(),l=Fm(o.toLowerCase()),u=0,d=[],f=e.footnoteCounts.get(o);for(;f!==void 0&&++u<=f;){d.length>0&&d.push({type:`text`,value:` `});let e=typeof n==`string`?n:n(c,u);typeof e==`string`&&(e={type:`text`,value:e}),d.push({type:`element`,tagName:`a`,properties:{href:`#`+t+`fnref-`+l+(u>1?`-`+u:``),dataFootnoteBackref:``,ariaLabel:typeof r==`string`?r:r(c,u),className:[`data-footnote-backref`]},children:Array.isArray(e)?e:[e]})}let p=a[a.length-1];if(p&&p.type===`element`&&p.tagName===`p`){let e=p.children[p.children.length-1];e&&e.type===`text`?e.value+=` `:p.children.push({type:`text`,value:` `}),p.children.push(...d)}else a.push(...d);let m={type:`element`,tagName:`li`,properties:{id:t+`fn-`+l},children:e.wrap(a,!0)};e.patch(i,m),s.push(m)}if(s.length!==0)return{type:`element`,tagName:`section`,properties:{dataFootnotes:!0,className:[`footnotes`]},children:[{type:`element`,tagName:a,properties:{...Z_(o),id:`footnote-label`},children:[{type:`text`,value:i}]},{type:`text`,value:`
`},{type:`element`,tagName:`ol`,properties:{},children:e.wrap(s,!0)},{type:`text`,value:`
`}]}}var tv=(function(e){if(e==null)return ov;if(typeof e==`function`)return av(e);if(typeof e==`object`)return Array.isArray(e)?nv(e):rv(e);if(typeof e==`string`)return iv(e);throw Error(`Expected function, string, or object as test`)});function nv(e){let t=[],n=-1;for(;++n<e.length;)t[n]=tv(e[n]);return av(r);function r(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1}}function rv(e){let t=e;return av(n);function n(n){let r=n,i;for(i in e)if(r[i]!==t[i])return!1;return!0}}function iv(e){return av(t);function t(t){return t&&t.type===e}}function av(e){return t;function t(t,n,r){return!!(sv(t)&&e.call(this,t,typeof n==`number`?n:void 0,r||void 0))}}function ov(){return!0}function sv(e){return typeof e==`object`&&!!e&&`type`in e}function cv(e){return e}var lv=[];function uv(e,t,n,r){let i;typeof t==`function`&&typeof n!=`function`?(r=n,n=t):i=t;let a=tv(i),o=r?-1:1;s(e,void 0,[])();function s(e,i,c){let l=e&&typeof e==`object`?e:{};if(typeof l.type==`string`){let t=typeof l.tagName==`string`?l.tagName:typeof l.name==`string`?l.name:void 0;Object.defineProperty(u,"name",{value:`node (`+cv(e.type+(t?`<`+t+`>`:``))+`)`})}return u;function u(){let l=lv,u,d,f;if((!t||a(e,i,c[c.length-1]||void 0))&&(l=dv(n(e,c)),l[0]===!1))return l;if(`children`in e&&e.children){let t=e;if(t.children&&l[0]!==`skip`)for(d=(r?t.children.length:-1)+o,f=c.concat(t);d>-1&&d<t.children.length;){let e=t.children[d];if(u=s(e,d,f)(),u[0]===!1)return u;d=typeof u[1]==`number`?u[1]:d+o}}return l}}}function dv(e){return Array.isArray(e)?e:typeof e==`number`?[!0,e]:e==null?lv:[e]}function fv(e,t,n,r){let i,a,o;typeof t==`function`&&typeof n!=`function`?(a=void 0,o=t,i=n):(a=t,o=n,i=r),uv(e,a,s,i);function s(e,t){let n=t[t.length-1],r=n?n.children.indexOf(e):void 0;return o(e,r,n)}}var pv={}.hasOwnProperty,mv={};function hv(e,t){let n=t||mv,r=new Map,i=new Map,a={all:s,applyData:_v,definitionById:r,footnoteById:i,footnoteCounts:new Map,footnoteOrder:[],handlers:{...R_,...n.handlers},one:o,options:n,patch:gv,wrap:yv};return fv(e,function(e){if(e.type===`definition`||e.type===`footnoteDefinition`){let t=e.type===`definition`?r:i,n=String(e.identifier).toUpperCase();t.has(n)||t.set(n,e)}}),a;function o(e,t){let n=e.type,r=a.handlers[n];if(pv.call(a.handlers,n)&&r)return r(a,e,t);if(a.options.passThrough&&a.options.passThrough.includes(n)){if(`children`in e){let{children:t,...n}=e,r=Z_(n);return r.children=a.all(e),r}return Z_(e)}return(a.options.unknownHandler||vv)(a,e,t)}function s(e){let t=[];if(`children`in e){let n=e.children,r=-1;for(;++r<n.length;){let i=a.one(n[r],e);if(i){if(r&&n[r-1].type===`break`&&(!Array.isArray(i)&&i.type===`text`&&(i.value=bv(i.value)),!Array.isArray(i)&&i.type===`element`)){let e=i.children[0];e&&e.type===`text`&&(e.value=bv(e.value))}Array.isArray(i)?t.push(...i):t.push(i)}}}return t}}function gv(e,t){e.position&&(t.position=Op(e))}function _v(e,t){let n=t;if(e&&e.data){let t=e.data.hName,r=e.data.hChildren,i=e.data.hProperties;typeof t==`string`&&(n.type===`element`?n.tagName=t:n={type:`element`,tagName:t,properties:{},children:`children`in n?n.children:[n]}),n.type===`element`&&i&&Object.assign(n.properties,Z_(i)),`children`in n&&n.children&&r!=null&&(n.children=r)}return n}function vv(e,t){let n=t.data||{},r=`value`in t&&!(pv.call(n,`hProperties`)||pv.call(n,`hChildren`))?{type:`text`,value:t.value}:{type:`element`,tagName:`div`,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function yv(e,t){let n=[],r=-1;for(t&&n.push({type:`text`,value:`
`});++r<e.length;)r&&n.push({type:`text`,value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:`text`,value:`
`}),n}function bv(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function xv(e,t){let n=hv(e,t),r=n.one(e,void 0),i=ev(n),a=Array.isArray(r)?{type:`root`,children:r}:r||{type:`root`,children:[]};return i&&(`children`in a,a.children.push({type:`text`,value:`
`},i)),a}function Sv(e,t){return e&&`run`in e?async function(n,r){let i=xv(n,{file:r,...t});await e.run(i,r)}:function(n,r){return xv(n,{file:r,...e||t})}}function Cv(e){if(e)throw e}var wv=o(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=Object.prototype.toString,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=function(e){return typeof Array.isArray==`function`?Array.isArray(e):r.call(e)===`[object Array]`},s=function(e){if(!e||r.call(e)!==`[object Object]`)return!1;var t=n.call(e,`constructor`),i=e.constructor&&e.constructor.prototype&&n.call(e.constructor.prototype,`isPrototypeOf`);if(e.constructor&&!t&&!i)return!1;for(var a in e);return a===void 0||n.call(e,a)},c=function(e,t){i&&t.name===`__proto__`?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,t){if(t===`__proto__`){if(!n.call(e,t))return;if(a)return a(e,t).value}return e[t]};t.exports=function e(){var t,n,r,i,a,u,d=arguments[0],f=1,p=arguments.length,m=!1;for(typeof d==`boolean`&&(m=d,d=arguments[1]||{},f=2),(d==null||typeof d!=`object`&&typeof d!=`function`)&&(d={});f<p;++f)if(t=arguments[f],t!=null)for(n in t)r=l(d,n),i=l(t,n),d!==i&&(m&&i&&(s(i)||(a=o(i)))?(a?(a=!1,u=r&&o(r)?r:[]):u=r&&s(r)?r:{},c(d,{name:n,newValue:e(m,u,i)})):i!==void 0&&c(d,{name:n,newValue:i}));return d}}));function Tv(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Ev(){let e=[],t={run:n,use:r};return t;function n(...t){let n=-1,r=t.pop();if(typeof r!=`function`)throw TypeError(`Expected function as last argument, not `+r);i(null,...t);function i(a,...o){let s=e[++n],c=-1;if(a){r(a);return}for(;++c<t.length;)(o[c]===null||o[c]===void 0)&&(o[c]=t[c]);t=o,s?Dv(s,i)(...o):r(null,...o)}}function r(n){if(typeof n!=`function`)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}}function Dv(e,t){let n;return r;function r(...t){let r=e.length>t.length,o;r&&t.push(i);try{o=e.apply(this,t)}catch(e){let t=e;if(r&&n)throw t;return i(t)}r||(o&&o.then&&typeof o.then==`function`?o.then(a,i):o instanceof Error?i(o):a(o))}function i(e,...r){n||(n=!0,t(e,...r))}function a(e){i(null,e)}}var Ov={basename:kv,dirname:Av,extname:jv,join:Mv,sep:`/`};function kv(e,t){if(t!==void 0&&typeof t!=`string`)throw TypeError(`"ext" argument must be a string`);Fv(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=!0,r=i+1);return r<0?``:e.slice(n,r)}if(t===e)return``;let o=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=!0,o=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function Av(e){if(Fv(e),e.length===0)return`.`;let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||=!0;return t<0?e.codePointAt(0)===47?`/`:`.`:t===1&&e.codePointAt(0)===47?`//`:e.slice(0,t)}function jv(e){Fv(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let s=e.codePointAt(t);if(s===47){if(o){r=t+1;break}continue}n<0&&(o=!0,n=t+1),s===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1)}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?``:e.slice(i,n)}function Mv(...e){let t=-1,n;for(;++t<e.length;)Fv(e[t]),e[t]&&(n=n===void 0?e[t]:n+`/`+e[t]);return n===void 0?`.`:Nv(n)}function Nv(e){Fv(e);let t=e.codePointAt(0)===47,n=Pv(e,!t);return n.length===0&&!t&&(n=`.`),n.length>0&&e.codePointAt(e.length-1)===47&&(n+=`/`),t?`/`+n:n}function Pv(e,t){let n=``,r=0,i=-1,a=0,o=-1,s,c;for(;++o<=e.length;){if(o<e.length)s=e.codePointAt(o);else if(s===47)break;else s=47;if(s===47){if(i!==o-1&&a!==1){if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(c=n.lastIndexOf(`/`),c!==n.length-1){c<0?(n=``,r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf(`/`)),i=o,a=0;continue}}else if(n.length>0){n=``,r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+`/..`:`..`,r=2)}else n.length>0?n+=`/`+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1}i=o,a=0}else s===46&&a>-1?a++:a=-1}return n}function Fv(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received `+JSON.stringify(e))}var Iv={cwd:Lv};function Lv(){return`/`}function Rv(e){return!!(typeof e==`object`&&e&&`href`in e&&e.href&&`protocol`in e&&e.protocol&&e.auth===void 0)}function zv(e){if(typeof e==`string`)e=new URL(e);else if(!Rv(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code=`ERR_INVALID_ARG_TYPE`,t}if(e.protocol!==`file:`){let e=TypeError(`The URL must be of scheme file`);throw e.code=`ERR_INVALID_URL_SCHEME`,e}return Bv(e)}function Bv(e){if(e.hostname!==``){let e=TypeError(`File URL host must be "localhost" or empty on darwin`);throw e.code=`ERR_INVALID_FILE_URL_HOST`,e}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let e=t.codePointAt(n+2);if(e===70||e===102){let e=TypeError(`File URL path must not include encoded / characters`);throw e.code=`ERR_INVALID_FILE_URL_PATH`,e}}return decodeURIComponent(t)}var Vv=[`history`,`path`,`basename`,`stem`,`extname`,`dirname`],Hv=class{constructor(e){let t;t=e?Rv(e)?{path:e}:typeof e==`string`||Kv(e)?{value:e}:e:{},this.cwd=`cwd`in t?``:Iv.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1;for(;++n<Vv.length;){let e=Vv[n];e in t&&t[e]!==void 0&&t[e]!==null&&(this[e]=e===`history`?[...t[e]]:t[e])}let r;for(r in t)Vv.includes(r)||(this[r]=t[r])}get basename(){return typeof this.path==`string`?Ov.basename(this.path):void 0}set basename(e){Wv(e,`basename`),Uv(e,`basename`),this.path=Ov.join(this.dirname||``,e)}get dirname(){return typeof this.path==`string`?Ov.dirname(this.path):void 0}set dirname(e){Gv(this.basename,`dirname`),this.path=Ov.join(e||``,this.basename)}get extname(){return typeof this.path==`string`?Ov.extname(this.path):void 0}set extname(e){if(Uv(e,`extname`),Gv(this.dirname,`extname`),e){if(e.codePointAt(0)!==46)throw Error("`extname` must start with `.`");if(e.includes(`.`,1))throw Error("`extname` cannot contain multiple dots")}this.path=Ov.join(this.dirname,this.stem+(e||``))}get path(){return this.history[this.history.length-1]}set path(e){Rv(e)&&(e=zv(e)),Wv(e,`path`),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path==`string`?Ov.basename(this.path,this.extname):void 0}set stem(e){Wv(e,`stem`),Uv(e,`stem`),this.path=Ov.join(this.dirname||``,e+(this.extname||``))}fail(e,t,n){let r=this.message(e,t,n);throw r.fatal=!0,r}info(e,t,n){let r=this.message(e,t,n);return r.fatal=void 0,r}message(e,t,n){let r=new Np(e,t,n);return this.path&&(r.name=this.path+`:`+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?``:typeof this.value==`string`?this.value:new TextDecoder(e||void 0).decode(this.value)}};function Uv(e,t){if(e&&e.includes(Ov.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+Ov.sep+"`")}function Wv(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function Gv(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}function Kv(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var qv=(function(e){let t=this.constructor.prototype,n=t[e],r=function(){return n.apply(r,arguments)};return Object.setPrototypeOf(r,t),r}),Jv=l(wv(),1),Yv={}.hasOwnProperty,Xv=new class e extends qv{constructor(){super(`copy`),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Ev()}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let e=this.attachers[n];t.use(...e)}return t.data((0,Jv.default)(!0,{},this.namespace)),t}data(e,t){return typeof e==`string`?arguments.length===2?($v(`data`,this.frozen),this.namespace[e]=t,this):Yv.call(this.namespace,e)&&this.namespace[e]||void 0:e?($v(`data`,this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;let e=this;for(;++this.freezeIndex<this.attachers.length;){let[t,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let r=t.call(e,...n);typeof r==`function`&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=1/0,this}parse(e){this.freeze();let t=ny(e),n=this.parser||this.Parser;return Zv(`parse`,n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),Zv(`process`,this.parser||this.Parser),Qv(`process`,this.compiler||this.Compiler),t?r(void 0,t):new Promise(r);function r(r,i){let a=ny(e),o=n.parse(a);n.run(o,a,function(e,t,r){if(e||!t||!r)return s(e);let i=t,a=n.stringify(i,r);iy(a)?r.value=a:r.result=a,s(e,r)});function s(e,n){e||!n?i(e):r?r(n):t(void 0,n)}}}processSync(e){let t=!1,n;return this.freeze(),Zv(`processSync`,this.parser||this.Parser),Qv(`processSync`,this.compiler||this.Compiler),this.process(e,r),ty(`processSync`,`process`,t),n;function r(e,r){t=!0,Cv(e),n=r}}run(e,t,n){ey(e),this.freeze();let r=this.transformers;return!n&&typeof t==`function`&&(n=t,t=void 0),n?i(void 0,n):new Promise(i);function i(i,a){let o=ny(t);r.run(e,o,s);function s(t,r,o){let s=r||e;t?a(t):i?i(s):n(void 0,s,o)}}}runSync(e,t){let n=!1,r;return this.run(e,t,i),ty(`runSync`,`run`,n),r;function i(e,t){Cv(e),r=t,n=!0}}stringify(e,t){this.freeze();let n=ny(t),r=this.compiler||this.Compiler;return Qv(`stringify`,r),ey(e),r(e,n)}use(e,...t){let n=this.attachers,r=this.namespace;if($v(`use`,this.frozen),e!=null){if(typeof e==`function`)s(e,t);else if(typeof e==`object`)Array.isArray(e)?o(e):a(e);else throw TypeError("Expected usable value, not `"+e+"`")}return this;function i(e){if(typeof e==`function`)s(e,[]);else if(typeof e==`object`){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else a(e)}else throw TypeError("Expected usable value, not `"+e+"`")}function a(e){if(!(`plugins`in e)&&!(`settings`in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(r.settings=(0,Jv.default)(!0,r.settings,e.settings))}function o(e){let t=-1;if(e!=null){if(Array.isArray(e))for(;++t<e.length;){let n=e[t];i(n)}else throw TypeError("Expected a list of plugins, not `"+e+"`")}}function s(e,t){let r=-1,i=-1;for(;++r<n.length;)if(n[r][0]===e){i=r;break}if(i===-1)n.push([e,...t]);else if(t.length>0){let[r,...a]=t,o=n[i][1];Tv(o)&&Tv(r)&&(r=(0,Jv.default)(!0,o,r)),n[i]=[e,r,...a]}}}}().freeze();function Zv(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `parser`")}function Qv(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `compiler`")}function $v(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function ey(e){if(!Tv(e)||typeof e.type!=`string`)throw TypeError("Expected node, got `"+e+"`")}function ty(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function ny(e){return ry(e)?e:new Hv(e)}function ry(e){return!!(e&&typeof e==`object`&&`message`in e&&`messages`in e)}function iy(e){return typeof e==`string`||ay(e)}function ay(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var oy=[],sy={allowDangerousHtml:!0},cy=/^(https?|ircs?|mailto|xmpp)$/i,ly=[{from:`astPlugins`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowDangerousHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowNode`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowElement`},{from:`allowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowedElements`},{from:`className`,id:`remove-classname`},{from:`disallowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`disallowedElements`},{from:`escapeHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`includeElementIndex`,id:`#remove-includeelementindex`},{from:`includeNodeIndex`,id:`change-includenodeindex-to-includeelementindex`},{from:`linkTarget`,id:`remove-linktarget`},{from:`plugins`,id:`change-plugins-to-remarkplugins`,to:`remarkPlugins`},{from:`rawSourcePos`,id:`#remove-rawsourcepos`},{from:`renderers`,id:`change-renderers-to-components`,to:`components`},{from:`source`,id:`change-source-to-children`,to:`children`},{from:`sourcePos`,id:`#remove-sourcepos`},{from:`transformImageUri`,id:`#add-urltransform`,to:`urlTransform`},{from:`transformLinkUri`,id:`#add-urltransform`,to:`urlTransform`}];function uy(e){let t=dy(e),n=fy(e);return py(t.runSync(t.parse(n),n),e)}function dy(e){let t=e.rehypePlugins||oy,n=e.remarkPlugins||oy,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...sy}:sy;return Xv().use(s_).use(n).use(Sv,r).use(t)}function fy(e){let t=e.children||``,n=new Hv;return typeof t==`string`?n.value=t:``+t,n}function py(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,s=t.unwrapDisallowed,c=t.urlTransform||my;for(let e of ly)Object.hasOwn(t,e.from)&&``+e.from+(e.to?"use `"+e.to+"` instead":`remove it`)+e.id;return fv(e,l),Bp(e,{Fragment:B.Fragment,components:i,ignoreInvalidStyle:!0,jsx:B.jsx,jsxs:B.jsxs,passKeys:!0,passNode:!0});function l(e,t,i){if(e.type===`raw`&&i&&typeof t==`number`)return o?i.children.splice(t,1):i.children[t]={type:`text`,value:e.value},t;if(e.type===`element`){let t;for(t in cm)if(Object.hasOwn(cm,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],r=cm[t];(r===null||r.includes(e.tagName))&&(e.properties[t]=c(String(n||``),t,e))}}if(e.type===`element`){let o=n?!n.includes(e.tagName):a?a.includes(e.tagName):!1;if(!o&&r&&typeof t==`number`&&(o=!r(e,t,i)),o&&i&&typeof t==`number`)return s&&e.children?i.children.splice(t,1,...e.children):i.children.splice(t,1),t}}}function my(e){let t=e.indexOf(`:`),n=e.indexOf(`?`),r=e.indexOf(`#`),i=e.indexOf(`/`);return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||cy.test(e.slice(0,t))?e:``}function hy(e,t){let n=String(e);if(typeof t!=`string`)throw TypeError(`Expected character`);let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function gy(e){if(typeof e!=`string`)throw TypeError(`Expected a string`);return e.replace(/[|\\{}()[\]^$+*?.]/g,`\\$&`).replace(/-/g,`\\x2d`)}function _y(e,t,n){let r=tv((n||{}).ignore||[]),i=vy(t),a=-1;for(;++a<i.length;)uv(e,`text`,o);function o(e,t){let n=-1,i;for(;++n<t.length;){let e=t[n],a=i?i.children:void 0;if(r(e,a?a.indexOf(e):void 0,i))return;i=e}if(i)return s(e,t)}function s(e,t){let n=t[t.length-1],r=i[a][0],o=i[a][1],s=0,c=n.children.indexOf(e),l=!1,u=[];r.lastIndex=0;let d=r.exec(e.value);for(;d;){let n=d.index,i={index:d.index,input:d.input,stack:[...t,e]},a=o(...d,i);if(typeof a==`string`&&(a=a.length>0?{type:`text`,value:a}:void 0),a===!1?r.lastIndex=n+1:(s!==n&&u.push({type:`text`,value:e.value.slice(s,n)}),Array.isArray(a)?u.push(...a):a&&u.push(a),s=n+d[0].length,l=!0),!r.global)break;d=r.exec(e.value)}return l?(s<e.value.length&&u.push({type:`text`,value:e.value.slice(s)}),n.children.splice(c,1,...u)):u=[e],c+u.length}}function vy(e){let t=[];if(!Array.isArray(e))throw TypeError(`Expected find and replace tuple or list of tuples`);let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let e=n[r];t.push([yy(e[0]),by(e[1])])}return t}function yy(e){return typeof e==`string`?new RegExp(gy(e),`g`):e}function by(e){return typeof e==`function`?e:function(){return e}}var xy=`phrasing`,Sy=[`autolink`,`link`,`image`,`label`];function Cy(){return{transforms:[jy],enter:{literalAutolink:Ty,literalAutolinkEmail:Ey,literalAutolinkHttp:Ey,literalAutolinkWww:Ey},exit:{literalAutolink:Ay,literalAutolinkEmail:ky,literalAutolinkHttp:Dy,literalAutolinkWww:Oy}}}function wy(){return{unsafe:[{character:`@`,before:`[+\\-.\\w]`,after:`[\\-.\\w]`,inConstruct:xy,notInConstruct:Sy},{character:`.`,before:`[Ww]`,after:`[\\-.\\w]`,inConstruct:xy,notInConstruct:Sy},{character:`:`,before:`[ps]`,after:`\\/`,inConstruct:xy,notInConstruct:Sy}]}}function Ty(e){this.enter({type:`link`,title:null,url:``,children:[]},e)}function Ey(e){this.config.enter.autolinkProtocol.call(this,e)}function Dy(e){this.config.exit.autolinkProtocol.call(this,e)}function Oy(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url=`http://`+this.sliceSerialize(e)}function ky(e){this.config.exit.autolinkEmail.call(this,e)}function Ay(e){this.exit(e)}function jy(e){_y(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,My],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,Ny]],{ignore:[`link`,`linkReference`]})}function My(e,t,n,r,i){let a=``;if(!Iy(i)||(/^w/i.test(t)&&(n=t+n,t=``,a=`http://`),!Py(n)))return!1;let o=Fy(n+r);if(!o[0])return!1;let s={type:`link`,title:null,url:a+t+o[0],children:[{type:`text`,value:t+o[0]}]};return o[1]?[s,{type:`text`,value:o[1]}]:s}function Ny(e,t,n,r){return!Iy(r,!0)||/[-\d_]$/.test(n)?!1:{type:`link`,title:null,url:`mailto:`+t+`@`+n,children:[{type:`text`,value:t+`@`+n}]}}function Py(e){let t=e.split(`.`);return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function Fy(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return[e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(`)`),i=hy(e,`(`),a=hy(e,`)`);for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(`)`),a++;return[e,n]}function Iy(e,t){let n=e.input.charCodeAt(e.index-1);return(e.index===0||Nm(n)||Mm(n))&&(!t||n!==47)}Ky.peek=Gy;function Ly(){this.buffer()}function Ry(e){this.enter({type:`footnoteReference`,identifier:``,label:``},e)}function zy(){this.buffer()}function By(e){this.enter({type:`footnoteDefinition`,identifier:``,label:``,children:[]},e)}function Vy(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=Cm(this.sliceSerialize(e)).toLowerCase(),n.label=t}function Hy(e){this.exit(e)}function Uy(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=Cm(this.sliceSerialize(e)).toLowerCase(),n.label=t}function Wy(e){this.exit(e)}function Gy(){return`[`}function Ky(e,t,n,r){let i=n.createTracker(r),a=i.move(`[^`),o=n.enter(`footnoteReference`),s=n.enter(`reference`);return a+=i.move(n.safe(n.associationId(e),{after:`]`,before:a})),s(),o(),a+=i.move(`]`),a}function qy(){return{enter:{gfmFootnoteCallString:Ly,gfmFootnoteCall:Ry,gfmFootnoteDefinitionLabelString:zy,gfmFootnoteDefinition:By},exit:{gfmFootnoteCallString:Vy,gfmFootnoteCall:Hy,gfmFootnoteDefinitionLabelString:Uy,gfmFootnoteDefinition:Wy}}}function Jy(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:n,footnoteReference:Ky},unsafe:[{character:`[`,inConstruct:[`label`,`phrasing`,`reference`]}]};function n(e,n,r,i){let a=r.createTracker(i),o=a.move(`[^`),s=r.enter(`footnoteDefinition`),c=r.enter(`label`);return o+=a.move(r.safe(r.associationId(e),{before:o,after:`]`})),c(),o+=a.move(`]:`),e.children&&e.children.length>0&&(a.shift(4),o+=a.move((t?`
`:` `)+r.indentLines(r.containerFlow(e,a.current()),t?Xy:Yy))),s(),o}}function Yy(e,t,n){return t===0?e:Xy(e,t,n)}function Xy(e,t,n){return(n?``:`    `)+e}var Zy=[`autolink`,`destinationLiteral`,`destinationRaw`,`reference`,`titleQuote`,`titleApostrophe`];nb.peek=rb;function Qy(){return{canContainEols:[`delete`],enter:{strikethrough:eb},exit:{strikethrough:tb}}}function $y(){return{unsafe:[{character:`~`,inConstruct:`phrasing`,notInConstruct:Zy}],handlers:{delete:nb}}}function eb(e){this.enter({type:`delete`,children:[]},e)}function tb(e){this.exit(e)}function nb(e,t,n,r){let i=n.createTracker(r),a=n.enter(`strikethrough`),o=i.move(`~~`);return o+=n.containerPhrasing(e,{...i.current(),before:o,after:`~`}),o+=i.move(`~~`),a(),o}function rb(){return`~`}function ib(e){return e.length}function ab(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||ib,a=[],o=[],s=[],c=[],l=0,u=-1;for(;++u<e.length;){let t=[],r=[],a=-1;for(e[u].length>l&&(l=e[u].length);++a<e[u].length;){let o=ob(e[u][a]);if(n.alignDelimiters!==!1){let e=i(o);r[a]=e,(c[a]===void 0||e>c[a])&&(c[a]=e)}t.push(o)}o[u]=t,s[u]=r}let d=-1;if(typeof r==`object`&&`length`in r)for(;++d<l;)a[d]=sb(r[d]);else{let e=sb(r);for(;++d<l;)a[d]=e}d=-1;let f=[],p=[];for(;++d<l;){let e=a[d],t=``,r=``;e===99?(t=`:`,r=`:`):e===108?t=`:`:e===114&&(r=`:`);let i=n.alignDelimiters===!1?1:Math.max(1,c[d]-t.length-r.length),o=t+`-`.repeat(i)+r;n.alignDelimiters!==!1&&(i=t.length+i+r.length,i>c[d]&&(c[d]=i),p[d]=i),f[d]=o}o.splice(1,0,f),s.splice(1,0,p),u=-1;let m=[];for(;++u<o.length;){let e=o[u],t=s[u];d=-1;let r=[];for(;++d<l;){let i=e[d]||``,o=``,s=``;if(n.alignDelimiters!==!1){let e=c[d]-(t[d]||0),n=a[d];n===114?o=` `.repeat(e):n===99?e%2?(o=` `.repeat(e/2+.5),s=` `.repeat(e/2-.5)):(o=` `.repeat(e/2),s=o):s=` `.repeat(e)}n.delimiterStart!==!1&&!d&&r.push(`|`),n.padding!==!1&&(n.alignDelimiters!==!1||i!==``)&&(n.delimiterStart!==!1||d)&&r.push(` `),n.alignDelimiters!==!1&&r.push(o),r.push(i),n.alignDelimiters!==!1&&r.push(s),n.padding!==!1&&r.push(` `),(n.delimiterEnd!==!1||d!==l-1)&&r.push(`|`)}m.push(n.delimiterEnd===!1?r.join(``).replace(/ +$/,``):r.join(``))}return m.join(`
`)}function ob(e){return e==null?``:String(e)}function sb(e){let t=typeof e==`string`?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function cb(e,t,n,r){let i=n.enter(`blockquote`),a=n.createTracker(r);a.move(`> `),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),lb);return i(),o}function lb(e,t,n){return`>`+(n?``:` `)+e}function ub(e,t){return db(e,t.inConstruct,!0)&&!db(e,t.notInConstruct,!1)}function db(e,t,n){if(typeof t==`string`&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return!0;return!1}function fb(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&ub(n.stack,n.unsafe[i]))return/[ \t]/.test(r.before)?``:` `;return`\\
`}function pb(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!=`string`)throw TypeError(`Expected substring`);for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function mb(e,t){return!!(t.options.fences===!1&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function hb(e){let t=e.options.fence||"`";if(t!=="`"&&t!==`~`)throw Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function gb(e,t,n,r){let i=hb(n),a=e.value||``,o=i==="`"?`GraveAccent`:`Tilde`;if(mb(e,n)){let e=n.enter(`codeIndented`),t=n.indentLines(a,_b);return e(),t}let s=n.createTracker(r),c=i.repeat(Math.max(pb(a,i)+1,3)),l=n.enter(`codeFenced`),u=s.move(c);if(e.lang){let t=n.enter(`codeFencedLang${o}`);u+=s.move(n.safe(e.lang,{before:u,after:` `,encode:["`"],...s.current()})),t()}if(e.lang&&e.meta){let t=n.enter(`codeFencedMeta${o}`);u+=s.move(` `),u+=s.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...s.current()})),t()}return u+=s.move(`
`),a&&(u+=s.move(a+`
`)),u+=s.move(c),l(),u}function _b(e,t,n){return(n?``:`    `)+e}function vb(e){let t=e.options.quote||`"`;if(t!==`"`&&t!==`'`)throw Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function yb(e,t,n,r){let i=vb(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`definition`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`[`);return l+=c.move(n.safe(n.associationId(e),{before:l,after:`]`,...c.current()})),l+=c.move(`]: `),s(),!e.url||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`
`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),o(),l}function bb(e){let t=e.options.emphasis||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function xb(e){return`&#x`+e.toString(16).toUpperCase()+`;`}function Sb(e,t,n){let r=Hm(e),i=Hm(t);return r===void 0?i===void 0?n===`_`?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}Cb.peek=wb;function Cb(e,t,n,r){let i=bb(n),a=n.enter(`emphasis`),o=n.createTracker(r),s=o.move(i),c=o.move(n.containerPhrasing(e,{after:i,before:s,...o.current()})),l=c.charCodeAt(0),u=Sb(r.before.charCodeAt(r.before.length-1),l,i);u.inside&&(c=xb(l)+c.slice(1));let d=c.charCodeAt(c.length-1),f=Sb(r.after.charCodeAt(0),d,i);f.inside&&(c=c.slice(0,-1)+xb(d));let p=o.move(i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+c+p}function wb(e,t,n){return n.options.emphasis||`*`}function Tb(e,t){let n=!1;return fv(e,function(e){if(`value`in e&&/\r?\n|\r/.test(e.value)||e.type===`break`)return n=!0,!1}),!!((!e.depth||e.depth<3)&&um(e)&&(t.options.setext||n))}function Eb(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Tb(e,n)){let t=n.enter(`headingSetext`),r=n.enter(`phrasing`),o=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return r(),t(),o+`
`+(i===1?`=`:`-`).repeat(o.length-(Math.max(o.lastIndexOf(`\r`),o.lastIndexOf(`
`))+1))}let o=`#`.repeat(i),s=n.enter(`headingAtx`),c=n.enter(`phrasing`);a.move(o+` `);let l=n.containerPhrasing(e,{before:`# `,after:`
`,...a.current()});return/^[\t ]/.test(l)&&(l=xb(l.charCodeAt(0))+l.slice(1)),l=l?o+` `+l:o,n.options.closeAtx&&(l+=` `+o),c(),s(),l}Db.peek=Ob;function Db(e){return e.value||``}function Ob(){return`<`}kb.peek=Ab;function kb(e,t,n,r){let i=vb(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`image`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`![`);return l+=c.move(n.safe(e.alt,{before:l,after:`]`,...c.current()})),l+=c.move(`](`),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),l+=c.move(`)`),o(),l}function Ab(){return`!`}jb.peek=Mb;function jb(e,t,n,r){let i=e.referenceType,a=n.enter(`imageReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`![`),l=n.safe(e.alt,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=[],o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function Mb(){return`!`}Nb.peek=Pb;function Nb(e,t,n){let r=e.value||``,i="`",a=-1;for(;RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=` `+r+` `);++a<n.unsafe.length;){let e=n.unsafe[a],t=n.compilePattern(e),i;if(e.atBreak)for(;i=t.exec(r);){let e=i.index;r.charCodeAt(e)===10&&r.charCodeAt(e-1)===13&&e--,r=r.slice(0,e)+` `+r.slice(i.index+1)}}return i+r+i}function Pb(){return"`"}function Fb(e,t){let n=um(e);return!!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type===`text`&&(n===e.url||`mailto:`+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Ib.peek=Lb;function Ib(e,t,n,r){let i=vb(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.createTracker(r),s,c;if(Fb(e,n)){let t=n.stack;n.stack=[],s=n.enter(`autolink`);let r=o.move(`<`);return r+=o.move(n.containerPhrasing(e,{before:r,after:`>`,...o.current()})),r+=o.move(`>`),s(),n.stack=t,r}s=n.enter(`link`),c=n.enter(`label`);let l=o.move(`[`);return l+=o.move(n.containerPhrasing(e,{before:l,after:`](`,...o.current()})),l+=o.move(`](`),c(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(c=n.enter(`destinationLiteral`),l+=o.move(`<`),l+=o.move(n.safe(e.url,{before:l,after:`>`,...o.current()})),l+=o.move(`>`)):(c=n.enter(`destinationRaw`),l+=o.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...o.current()}))),c(),e.title&&(c=n.enter(`title${a}`),l+=o.move(` `+i),l+=o.move(n.safe(e.title,{before:l,after:i,...o.current()})),l+=o.move(i),c()),l+=o.move(`)`),s(),l}function Lb(e,t,n){return Fb(e,n)?`<`:`[`}Rb.peek=zb;function Rb(e,t,n,r){let i=e.referenceType,a=n.enter(`linkReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`[`),l=n.containerPhrasing(e,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=[],o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function zb(){return`[`}function Bb(e){let t=e.options.bullet||`*`;if(t!==`*`&&t!==`+`&&t!==`-`)throw Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Vb(e){let t=Bb(e),n=e.options.bulletOther;if(!n)return t===`*`?`-`:`*`;if(n!==`*`&&n!==`+`&&n!==`-`)throw Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Hb(e){let t=e.options.bulletOrdered||`.`;if(t!==`.`&&t!==`)`)throw Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function Ub(e){let t=e.options.rule||`*`;if(t!==`*`&&t!==`-`&&t!==`_`)throw Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function Wb(e,t,n,r){let i=n.enter(`list`),a=n.bulletCurrent,o=e.ordered?Hb(n):Bb(n),s=e.ordered?o===`.`?`)`:`.`:Vb(n),c=t&&n.bulletLastUsed?o===n.bulletLastUsed:!1;if(!e.ordered){let t=e.children?e.children[0]:void 0;if((o===`*`||o===`-`)&&t&&(!t.children||!t.children[0])&&n.stack[n.stack.length-1]===`list`&&n.stack[n.stack.length-2]===`listItem`&&n.stack[n.stack.length-3]===`list`&&n.stack[n.stack.length-4]===`listItem`&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(c=!0),Ub(n)===o&&t){let t=-1;for(;++t<e.children.length;){let n=e.children[t];if(n&&n.type===`listItem`&&n.children&&n.children[0]&&n.children[0].type===`thematicBreak`){c=!0;break}}}}c&&(o=s),n.bulletCurrent=o;let l=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),l}function Gb(e){let t=e.options.listItemIndent||`one`;if(t!==`tab`&&t!==`one`&&t!==`mixed`)throw Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function Kb(e,t,n,r){let i=Gb(n),a=n.bulletCurrent||Bb(n);t&&t.type===`list`&&t.ordered&&(a=(typeof t.start==`number`&&t.start>-1?t.start:1)+(n.options.incrementListMarker===!1?0:t.children.indexOf(e))+a);let o=a.length+1;(i===`tab`||i===`mixed`&&(t&&t.type===`list`&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let s=n.createTracker(r);s.move(a+` `.repeat(o-a.length)),s.shift(o);let c=n.enter(`listItem`),l=n.indentLines(n.containerFlow(e,s.current()),u);return c(),l;function u(e,t,n){return t?(n?``:` `.repeat(o))+e:(n?a:a+` `.repeat(o-a.length))+e}}function qb(e,t,n,r){let i=n.enter(`paragraph`),a=n.enter(`phrasing`),o=n.containerPhrasing(e,r);return a(),i(),o}var Jb=tv([`break`,`delete`,`emphasis`,`footnote`,`footnoteReference`,`image`,`imageReference`,`inlineCode`,`inlineMath`,`link`,`linkReference`,`mdxJsxTextElement`,`mdxTextExpression`,`strong`,`text`,`textDirective`]);function Yb(e,t,n,r){return(e.children.some(function(e){return Jb(e)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function Xb(e){let t=e.options.strong||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Zb.peek=Qb;function Zb(e,t,n,r){let i=Xb(n),a=n.enter(`strong`),o=n.createTracker(r),s=o.move(i+i),c=o.move(n.containerPhrasing(e,{after:i,before:s,...o.current()})),l=c.charCodeAt(0),u=Sb(r.before.charCodeAt(r.before.length-1),l,i);u.inside&&(c=xb(l)+c.slice(1));let d=c.charCodeAt(c.length-1),f=Sb(r.after.charCodeAt(0),d,i);f.inside&&(c=c.slice(0,-1)+xb(d));let p=o.move(i+i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+c+p}function Qb(e,t,n){return n.options.strong||`*`}function $b(e,t,n,r){return n.safe(e.value,r)}function ex(e){let t=e.options.ruleRepetition||3;if(t<3)throw Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function tx(e,t,n){let r=(Ub(n)+(n.options.ruleSpaces?` `:``)).repeat(ex(n));return n.options.ruleSpaces?r.slice(0,-1):r}var nx={blockquote:cb,break:fb,code:gb,definition:yb,emphasis:Cb,hardBreak:fb,heading:Eb,html:Db,image:kb,imageReference:jb,inlineCode:Nb,link:Ib,linkReference:Rb,list:Wb,listItem:Kb,paragraph:qb,root:Yb,strong:Zb,text:$b,thematicBreak:tx};function rx(){return{enter:{table:ix,tableData:cx,tableHeader:cx,tableRow:ox},exit:{codeText:lx,table:ax,tableData:sx,tableHeader:sx,tableRow:sx}}}function ix(e){let t=e._align;this.enter({type:`table`,align:t.map(function(e){return e===`none`?null:e}),children:[]},e),this.data.inTable=!0}function ax(e){this.exit(e),this.data.inTable=void 0}function ox(e){this.enter({type:`tableRow`,children:[]},e)}function sx(e){this.exit(e)}function cx(e){this.enter({type:`tableCell`,children:[]},e)}function lx(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,ux));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e)}function ux(e,t){return t===`|`?t:e}function dx(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,a=n?` `:`|`;return{unsafe:[{character:`\r`,inConstruct:`tableCell`},{character:`
`,inConstruct:`tableCell`},{atBreak:!0,character:`|`,after:`[	 :-]`},{character:`|`,inConstruct:`tableCell`},{atBreak:!0,character:`:`,after:`-`},{atBreak:!0,character:`-`,after:`[:|-]`}],handlers:{inlineCode:f,table:o,tableCell:c,tableRow:s}};function o(e,t,n,r){return l(u(e,n,r),e.align)}function s(e,t,n,r){let i=l([d(e,n,r)]);return i.slice(0,i.indexOf(`
`))}function c(e,t,n,r){let i=n.enter(`tableCell`),o=n.enter(`phrasing`),s=n.containerPhrasing(e,{...r,before:a,after:a});return o(),i(),s}function l(e,t){return ab(e,{align:t,alignDelimiters:r,padding:n,stringLength:i})}function u(e,t,n){let r=e.children,i=-1,a=[],o=t.enter(`table`);for(;++i<r.length;)a[i]=d(r[i],t,n);return o(),a}function d(e,t,n){let r=e.children,i=-1,a=[],o=t.enter(`tableRow`);for(;++i<r.length;)a[i]=c(r[i],e,t,n);return o(),a}function f(e,t,n){let r=nx.inlineCode(e,t,n);return n.stack.includes(`tableCell`)&&(r=r.replace(/\|/g,`\\$&`)),r}}function fx(){return{exit:{taskListCheckValueChecked:mx,taskListCheckValueUnchecked:mx,paragraph:hx}}}function px(){return{unsafe:[{atBreak:!0,character:`-`,after:`[:|-]`}],handlers:{listItem:gx}}}function mx(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type===`taskListCheckValueChecked`}function hx(e){let t=this.stack[this.stack.length-2];if(t&&t.type===`listItem`&&typeof t.checked==`boolean`){let e=this.stack[this.stack.length-1];e.type;let n=e.children[0];if(n&&n.type===`text`){let r=t.children,i=-1,a;for(;++i<r.length;){let e=r[i];if(e.type===`paragraph`){a=e;break}}a===e&&(n.value=n.value.slice(1),n.value.length===0?e.children.shift():e.position&&n.position&&typeof n.position.start.offset==`number`&&(n.position.start.column++,n.position.start.offset++,e.position.start=Object.assign({},n.position.start)))}}this.exit(e)}function gx(e,t,n,r){let i=e.children[0],a=typeof e.checked==`boolean`&&i&&i.type===`paragraph`,o=`[`+(e.checked?`x`:` `)+`] `,s=n.createTracker(r);a&&s.move(o);let c=nx.listItem(e,t,n,{...r,...s.current()});return a&&(c=c.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,l)),c;function l(e){return e+o}}function _x(){return[Cy(),qy(),Qy(),rx(),fx()]}function vx(e){return{extensions:[wy(),Jy(e),$y(),dx(e),px()]}}var yx={tokenize:Nx,partial:!0},bx={tokenize:Px,partial:!0},xx={tokenize:Fx,partial:!0},Sx={tokenize:Ix,partial:!0},Cx={tokenize:Lx,partial:!0},wx={name:`wwwAutolink`,tokenize:jx,previous:Rx},Tx={name:`protocolAutolink`,tokenize:Mx,previous:zx},Ex={name:`emailAutolink`,tokenize:Ax,previous:Bx},Dx={};function Ox(){return{text:Dx}}for(var kx=48;kx<123;)Dx[kx]=Ex,kx++,kx===58?kx=65:kx===91&&(kx=97);Dx[43]=Ex,Dx[45]=Ex,Dx[46]=Ex,Dx[95]=Ex,Dx[72]=[Ex,Tx],Dx[104]=[Ex,Tx],Dx[87]=[Ex,wx],Dx[119]=[Ex,wx];function Ax(e,t,n){let r=this,i,a;return o;function o(t){return!Vx(t)||!Bx.call(r,r.previous)||Hx(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkEmail`),s(t))}function s(t){return Vx(t)?(e.consume(t),s):t===64?(e.consume(t),c):n(t)}function c(t){return t===46?e.check(Cx,u,l)(t):t===45||t===95||Tm(t)?(a=!0,e.consume(t),c):u(t)}function l(t){return e.consume(t),i=!0,c}function u(o){return a&&i&&wm(r.previous)?(e.exit(`literalAutolinkEmail`),e.exit(`literalAutolink`),t(o)):n(o)}}function jx(e,t,n){let r=this;return i;function i(t){return t!==87&&t!==119||!Rx.call(r,r.previous)||Hx(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkWww`),e.check(yx,e.attempt(bx,e.attempt(xx,a),n),n)(t))}function a(n){return e.exit(`literalAutolinkWww`),e.exit(`literalAutolink`),t(n)}}function Mx(e,t,n){let r=this,i=``,a=!1;return o;function o(t){return(t===72||t===104)&&zx.call(r,r.previous)&&!Hx(r.events)?(e.enter(`literalAutolink`),e.enter(`literalAutolinkHttp`),i+=String.fromCodePoint(t),e.consume(t),s):n(t)}function s(t){if(wm(t)&&i.length<5)return i+=String.fromCodePoint(t),e.consume(t),s;if(t===58){let n=i.toLowerCase();if(n===`http`||n===`https`)return e.consume(t),c}return n(t)}function c(t){return t===47?(e.consume(t),a?l:(a=!0,c)):n(t)}function l(t){return t===null||Dm(t)||jm(t)||Nm(t)||Mm(t)?n(t):e.attempt(bx,e.attempt(xx,u),n)(t)}function u(n){return e.exit(`literalAutolinkHttp`),e.exit(`literalAutolink`),t(n)}}function Nx(e,t,n){let r=0;return i;function i(t){return(t===87||t===119)&&r<3?(r++,e.consume(t),i):t===46&&r===3?(e.consume(t),a):n(t)}function a(e){return e===null?n(e):t(e)}}function Px(e,t,n){let r,i,a;return o;function o(t){return t===46||t===95?e.check(Sx,c,s)(t):t===null||jm(t)||Nm(t)||t!==45&&Mm(t)?c(t):(a=!0,e.consume(t),o)}function s(t){return t===95?r=!0:(i=r,r=void 0),e.consume(t),o}function c(e){return i||r||!a?n(e):t(e)}}function Fx(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(Sx,t,a)(o):o===null||jm(o)||Nm(o)?t(o):(e.consume(o),i)}function a(t){return t===41&&r++,e.consume(t),i}}function Ix(e,t,n){return r;function r(o){return o===33||o===34||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===63||o===95||o===126?(e.consume(o),r):o===38?(e.consume(o),a):o===93?(e.consume(o),i):o===60||o===null||jm(o)||Nm(o)?t(o):n(o)}function i(e){return e===null||e===40||e===91||jm(e)||Nm(e)?t(e):r(e)}function a(e){return wm(e)?o(e):n(e)}function o(t){return t===59?(e.consume(t),r):wm(t)?(e.consume(t),o):n(t)}}function Lx(e,t,n){return r;function r(t){return e.consume(t),i}function i(e){return Tm(e)?n(e):t(e)}}function Rx(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||jm(e)}function zx(e){return!wm(e)}function Bx(e){return!(e===47||Vx(e))}function Vx(e){return e===43||e===45||e===46||e===95||Tm(e)}function Hx(e){let t=e.length,n=!1;for(;t--;){let r=e[t][1];if((r.type===`labelLink`||r.type===`labelImage`)&&!r._balanced){n=!0;break}if(r._gfmAutolinkLiteralWalkedInto){n=!1;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}var Ux={tokenize:Zx,partial:!0};function Wx(){return{document:{91:{name:`gfmFootnoteDefinition`,tokenize:Jx,continuation:{tokenize:Yx},exit:Xx}},text:{91:{name:`gfmFootnoteCall`,tokenize:qx},93:{name:`gfmPotentialFootnoteCall`,add:`after`,tokenize:Gx,resolveTo:Kx}}}}function Gx(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let e=r.events[i][1];if(e.type===`labelImage`){o=e;break}if(e.type===`gfmFootnoteCall`||e.type===`labelLink`||e.type===`label`||e.type===`image`||e.type===`link`)break}return s;function s(i){if(!o||!o._balanced)return n(i);let s=Cm(r.sliceSerialize({start:o.end,end:r.now()}));return s.codePointAt(0)!==94||!a.includes(s.slice(1))?n(i):(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(i),e.exit(`gfmFootnoteCallLabelMarker`),t(i))}}function Kx(e,t){let n=e.length;for(;n--;)if(e[n][1].type===`labelImage`&&e[n][0]===`enter`){e[n][1];break}e[n+1][1].type=`data`,e[n+3][1].type=`gfmFootnoteCallLabelMarker`;let r={type:`gfmFootnoteCall`,start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:`gfmFootnoteCallMarker`,start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let a={type:`gfmFootnoteCallString`,start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},o={type:`chunkString`,contentType:`string`,start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],[`enter`,r,t],e[n+3],e[n+4],[`enter`,i,t],[`exit`,i,t],[`enter`,a,t],[`enter`,o,t],[`exit`,o,t],[`exit`,a,t],e[e.length-2],e[e.length-1],[`exit`,r,t]];return e.splice(n,e.length-n+1,...s),e}function qx(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return s;function s(t){return e.enter(`gfmFootnoteCall`),e.enter(`gfmFootnoteCallLabelMarker`),e.consume(t),e.exit(`gfmFootnoteCallLabelMarker`),c}function c(t){return t===94?(e.enter(`gfmFootnoteCallMarker`),e.consume(t),e.exit(`gfmFootnoteCallMarker`),e.enter(`gfmFootnoteCallString`),e.enter(`chunkString`).contentType=`string`,l):n(t)}function l(s){if(a>999||s===93&&!o||s===null||s===91||jm(s))return n(s);if(s===93){e.exit(`chunkString`);let a=e.exit(`gfmFootnoteCallString`);return i.includes(Cm(r.sliceSerialize(a)))?(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(s),e.exit(`gfmFootnoteCallLabelMarker`),e.exit(`gfmFootnoteCall`),t):n(s)}return jm(s)||(o=!0),a++,e.consume(s),s===92?u:l}function u(t){return t===91||t===92||t===93?(e.consume(t),a++,l):l(t)}}function Jx(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,s;return c;function c(t){return e.enter(`gfmFootnoteDefinition`)._container=!0,e.enter(`gfmFootnoteDefinitionLabel`),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),l}function l(t){return t===94?(e.enter(`gfmFootnoteDefinitionMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionMarker`),e.enter(`gfmFootnoteDefinitionLabelString`),e.enter(`chunkString`).contentType=`string`,u):n(t)}function u(t){if(o>999||t===93&&!s||t===null||t===91||jm(t))return n(t);if(t===93){e.exit(`chunkString`);let n=e.exit(`gfmFootnoteDefinitionLabelString`);return a=Cm(r.sliceSerialize(n)),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),e.exit(`gfmFootnoteDefinitionLabel`),f}return jm(t)||(s=!0),o++,e.consume(t),t===92?d:u}function d(t){return t===91||t===92||t===93?(e.consume(t),o++,u):u(t)}function f(t){return t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),i.includes(a)||i.push(a),$(e,p,`gfmFootnoteDefinitionWhitespace`)):n(t)}function p(e){return t(e)}}function Yx(e,t,n){return e.check(Xm,t,e.attempt(Ux,t,n))}function Xx(e){e.exit(`gfmFootnoteDefinition`)}function Zx(e,t,n){let r=this;return $(e,i,`gfmFootnoteDefinitionIndent`,5);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`gfmFootnoteDefinitionIndent`&&i[2].sliceSerialize(i[1],!0).length===4?t(e):n(e)}}function Qx(e){let t=(e||{}).singleTilde,n={name:`strikethrough`,tokenize:i,resolveAll:r};return t??=!0,{text:{126:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}};function r(e,t){let n=-1;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`strikethroughSequenceTemporary`&&e[n][1]._close){let r=n;for(;r--;)if(e[r][0]===`exit`&&e[r][1].type===`strikethroughSequenceTemporary`&&e[r][1]._open&&e[n][1].end.offset-e[n][1].start.offset===e[r][1].end.offset-e[r][1].start.offset){e[n][1].type=`strikethroughSequence`,e[r][1].type=`strikethroughSequence`;let i={type:`strikethrough`,start:Object.assign({},e[r][1].start),end:Object.assign({},e[n][1].end)},a={type:`strikethroughText`,start:Object.assign({},e[r][1].end),end:Object.assign({},e[n][1].start)},o=[[`enter`,i,t],[`enter`,e[r][1],t],[`exit`,e[r][1],t],[`enter`,a,t]],s=t.parser.constructs.insideSpan.null;s&&gm(o,o.length,0,Um(s,e.slice(r+1,n),t)),gm(o,o.length,0,[[`exit`,a,t],[`enter`,e[n][1],t],[`exit`,e[n][1],t],[`exit`,i,t]]),gm(e,r-1,n-r+3,o),n=r+o.length-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`strikethroughSequenceTemporary`&&(e[n][1].type=`data`);return e}function i(e,n,r){let i=this.previous,a=this.events,o=0;return s;function s(t){return i===126&&a[a.length-1][1].type!==`characterEscape`?r(t):(e.enter(`strikethroughSequenceTemporary`),c(t))}function c(a){let s=Hm(i);if(a===126)return o>1?r(a):(e.consume(a),o++,c);if(o<2&&!t)return r(a);let l=e.exit(`strikethroughSequenceTemporary`),u=Hm(a);return l._open=!u||u===2&&!!s,l._close=!s||s===2&&!!u,n(a)}}}var $x=class{constructor(){this.map=[]}add(e,t,n){eS(this,e,t,n)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0}};function eS(e,t,n,r){let i=0;if(n!==0||r.length!==0){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1}e.map.push([t,n,r])}}function tS(e,t){let n=!1,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]===`enter`)i[1].type===`tableContent`&&r.push(e[t+1][1].type===`tableDelimiterMarker`?`left`:`none`);else if(i[1].type===`tableContent`){if(e[t-1][1].type===`tableDelimiterMarker`){let e=r.length-1;r[e]=r[e]===`left`?`center`:`right`}}else if(i[1].type===`tableDelimiterRow`)break}else i[0]===`enter`&&i[1].type===`tableDelimiterRow`&&(n=!0);t+=1}return r}function nS(){return{flow:{null:{name:`table`,tokenize:rS,resolveAll:iS}}}}function rS(e,t,n){let r=this,i=0,a=0,o;return s;function s(e){let t=r.events.length-1;for(;t>-1;){let e=r.events[t][1].type;if(e===`lineEnding`||e===`linePrefix`)t--;else break}let i=t>-1?r.events[t][1].type:null,a=i===`tableHead`||i===`tableRow`?S:c;return a===S&&r.parser.lazy[r.now().line]?n(e):a(e)}function c(t){return e.enter(`tableHead`),e.enter(`tableRow`),l(t)}function l(e){return e===124?u(e):(o=!0,a+=1,u(e))}function u(t){return t===null?n(t):Z(t)?a>1?(a=0,r.interrupt=!0,e.exit(`tableRow`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),p):n(t):Q(t)?$(e,u,`whitespace`)(t):(a+=1,o&&(o=!1,i+=1),t===124?(e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),o=!0,u):(e.enter(`data`),d(t)))}function d(t){return t===null||t===124||jm(t)?(e.exit(`data`),u(t)):(e.consume(t),t===92?f:d)}function f(t){return t===92||t===124?(e.consume(t),d):d(t)}function p(t){return r.interrupt=!1,r.parser.lazy[r.now().line]?n(t):(e.enter(`tableDelimiterRow`),o=!1,Q(t)?$(e,m,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):m(t))}function m(t){return t===45||t===58?g(t):t===124?(o=!0,e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),h):x(t)}function h(t){return Q(t)?$(e,g,`whitespace`)(t):g(t)}function g(t){return t===58?(a+=1,o=!0,e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),_):t===45?(a+=1,_(t)):t===null||Z(t)?b(t):x(t)}function _(t){return t===45?(e.enter(`tableDelimiterFiller`),v(t)):x(t)}function v(t){return t===45?(e.consume(t),v):t===58?(o=!0,e.exit(`tableDelimiterFiller`),e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),y):(e.exit(`tableDelimiterFiller`),y(t))}function y(t){return Q(t)?$(e,b,`whitespace`)(t):b(t)}function b(n){return n===124?m(n):n===null||Z(n)?!o||i!==a?x(n):(e.exit(`tableDelimiterRow`),e.exit(`tableHead`),t(n)):x(n)}function x(e){return n(e)}function S(t){return e.enter(`tableRow`),C(t)}function C(n){return n===124?(e.enter(`tableCellDivider`),e.consume(n),e.exit(`tableCellDivider`),C):n===null||Z(n)?(e.exit(`tableRow`),t(n)):Q(n)?$(e,C,`whitespace`)(n):(e.enter(`data`),w(n))}function w(t){return t===null||t===124||jm(t)?(e.exit(`data`),C(t)):(e.consume(t),t===92?T:w)}function T(t){return t===92||t===124?(e.consume(t),w):w(t)}}function iS(e,t){let n=-1,r=!0,i=0,a=[0,0,0,0],o=[0,0,0,0],s=!1,c=0,l,u,d,f=new $x;for(;++n<e.length;){let p=e[n],m=p[1];p[0]===`enter`?m.type===`tableHead`?(s=!1,c!==0&&(oS(f,t,c,l,u),u=void 0,c=0),l={type:`table`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,l,t]])):m.type===`tableRow`||m.type===`tableDelimiterRow`?(r=!0,d=void 0,a=[0,0,0,0],o=[0,n+1,0,0],s&&(s=!1,u={type:`tableBody`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,u,t]])),i=m.type===`tableDelimiterRow`?2:u?3:1):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)?(r=!1,o[2]===0&&(a[1]!==0&&(o[0]=o[1],d=aS(f,t,a,i,void 0,d),a=[0,0,0,0]),o[2]=n)):m.type===`tableCellDivider`&&(r?r=!1:(a[1]!==0&&(o[0]=o[1],d=aS(f,t,a,i,void 0,d)),a=o,o=[a[1],n,0,0])):m.type===`tableHead`?(s=!0,c=n):m.type===`tableRow`||m.type===`tableDelimiterRow`?(c=n,a[1]===0?o[1]!==0&&(d=aS(f,t,o,i,n,d)):(o[0]=o[1],d=aS(f,t,a,i,n,d)),i=0):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)&&(o[3]=n)}for(c!==0&&oS(f,t,c,l,u),f.consume(t.events),n=-1;++n<t.events.length;){let e=t.events[n];e[0]===`enter`&&e[1].type===`table`&&(e[1]._align=tS(t.events,n))}return e}function aS(e,t,n,r,i,a){let o=r===1?`tableHeader`:r===2?`tableDelimiter`:`tableData`;n[0]!==0&&(a.end=Object.assign({},sS(t.events,n[0])),e.add(n[0],0,[[`exit`,a,t]]));let s=sS(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[[`enter`,a,t]]),n[2]!==0){let i=sS(t.events,n[2]),a=sS(t.events,n[3]),o={type:`tableContent`,start:Object.assign({},i),end:Object.assign({},a)};if(e.add(n[2],0,[[`enter`,o,t]]),r!==2){let r=t.events[n[2]],i=t.events[n[3]];if(r[1].end=Object.assign({},i[1].end),r[1].type=`chunkText`,r[1].contentType=`text`,n[3]>n[2]+1){let t=n[2]+1,r=n[3]-n[2]-1;e.add(t,r,[])}}e.add(n[3]+1,0,[[`exit`,o,t]])}return i!==void 0&&(a.end=Object.assign({},sS(t.events,i)),e.add(i,0,[[`exit`,a,t]]),a=void 0),a}function oS(e,t,n,r,i){let a=[],o=sS(t.events,n);i&&(i.end=Object.assign({},o),a.push([`exit`,i,t])),r.end=Object.assign({},o),a.push([`exit`,r,t]),e.add(n+1,0,a)}function sS(e,t){let n=e[t],r=n[0]===`enter`?`start`:`end`;return n[1][r]}var cS={name:`tasklistCheck`,tokenize:uS};function lS(){return{text:{91:cS}}}function uS(e,t,n){let r=this;return i;function i(t){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(t):(e.enter(`taskListCheck`),e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),a)}function a(t){return jm(t)?(e.enter(`taskListCheckValueUnchecked`),e.consume(t),e.exit(`taskListCheckValueUnchecked`),o):t===88||t===120?(e.enter(`taskListCheckValueChecked`),e.consume(t),e.exit(`taskListCheckValueChecked`),o):n(t)}function o(t){return t===93?(e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),e.exit(`taskListCheck`),s):n(t)}function s(r){return Z(r)?t(r):Q(r)?e.check({tokenize:dS},t,n)(r):n(r)}}function dS(e,t,n){return $(e,r,`whitespace`);function r(e){return e===null?n(e):t(e)}}function fS(e){return ym([Ox(),Wx(),Qx(e),nS(),lS()])}var pS={};function mS(e){let t=this,n=e||pS,r=t.data(),i=r.micromarkExtensions||=[],a=r.fromMarkdownExtensions||=[],o=r.toMarkdownExtensions||=[];i.push(fS(n)),a.push(_x()),o.push(vx(n))}var hS=1e3;function gS(e,t){(0,v.useEffect)(()=>{if(!e||!Number.isFinite(t)||t<=0)return()=>{};let n=t*60*1e3,r=0,i=document.visibilityState===`visible`?Date.now():null,a=!1,o=()=>{i!==null&&(r+=Date.now()-i,i=null)},s=()=>{a||r<n||(a=!0,nd(e))},c=()=>{document.visibilityState===`visible`?i=Date.now():(o(),s())},l=window.setInterval(()=>{if(document.visibilityState===`visible`&&i!==null){let e=Date.now();r+=e-i,i=e}s()},hS);return document.addEventListener(`visibilitychange`,c),()=>{window.clearInterval(l),document.removeEventListener(`visibilitychange`,c),o(),s()}},[e,t])}function _S({path:e,title:t}){let n=Td().filter(t=>t.path===e),[r,i]=(0,v.useState)(``),[a,o]=(0,v.useState)(``),[s,c]=(0,v.useState)(``);return(0,B.jsxs)(`section`,{className:`article-comments`,"aria-labelledby":`article-comments-title`,children:[(0,B.jsxs)(`h2`,{className:`article-comments__title`,id:`article-comments-title`,children:[(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`✎`}),` 评论`,(0,B.jsx)(`span`,{className:`article-comments__count`,children:n.length})]}),(0,B.jsxs)(`p`,{className:`article-comments__hint`,children:[`《`,t,`》的评论仅保存在本机浏览器，不会上传；左侧栏「投稿/评论 → 评论」可查看全部文章的评论汇总。`]}),(0,B.jsxs)(`form`,{className:`article-comments__form`,onSubmit:t=>{t.preventDefault();let n=a.trim();if(!n){c(`写点什么再发表吧`);return}Ad({path:e,author:r,text:n}),o(``),c(``)},children:[(0,B.jsx)(`label`,{className:`article-comments__label`,htmlFor:`comment-author`,children:`昵称（可选）`}),(0,B.jsx)(`input`,{id:`comment-author`,className:`article-comments__input`,type:`text`,value:r,maxLength:24,placeholder:`匿名读者`,autoComplete:`off`,onChange:e=>i(e.target.value)}),(0,B.jsx)(`label`,{className:`article-comments__label`,htmlFor:`comment-text`,children:`评论内容`}),(0,B.jsx)(`textarea`,{id:`comment-text`,className:`article-comments__textarea`,rows:3,value:a,maxLength:dd,placeholder:`写下你的想法、补充或纠错…`,onChange:e=>{o(e.target.value),s&&c(``)}}),(0,B.jsxs)(`div`,{className:`article-comments__foot`,children:[(0,B.jsxs)(`span`,{className:`article-comments__counter`,children:[a.length,` / `,dd]}),(0,B.jsx)(`button`,{type:`submit`,className:`article-comments__submit`,children:`发表评论`})]}),s&&(0,B.jsx)(`p`,{className:`article-comments__error`,role:`alert`,"aria-live":`polite`,children:s})]}),(0,B.jsx)(`ul`,{className:`article-comments__list`,children:n.length===0?(0,B.jsx)(`li`,{className:`article-comments__empty`,children:`还没有评论，来写第一条吧。`}):n.map(e=>(0,B.jsxs)(`li`,{className:`article-comments__item`,children:[(0,B.jsxs)(`div`,{className:`article-comments__meta`,children:[(0,B.jsx)(`span`,{className:`article-comments__author`,children:e.author}),(0,B.jsx)(`time`,{dateTime:e.at,children:kd(e.at)}),(0,B.jsx)(`button`,{type:`button`,className:`article-comments__remove`,"aria-label":`删除这条评论`,onClick:()=>jd(e.id),children:`删除`})]}),(0,B.jsx)(`p`,{className:`article-comments__text`,children:e.text})]},e.id))})]})}function vS(){let{category:e,title:t}=ft(),n=(0,v.useMemo)(()=>Hu.find(n=>n.category===e&&n.title===t),[e,t]);gS(n?.title,n?.minutes);let r=qd(),i=n?r.includes(n.path):!1;if(!n)return(0,B.jsx)(bu,{no:`05`,id:`popular`,title:`文章未找到`,en:`Not Found`,lede:`这篇文章可能已被移动或重命名。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`正文`}],children:(0,B.jsx)(z,{className:`article__back`,to:`/popular`,children:`← 返回知识普及`})});let a=$d(n.file);return(0,B.jsx)(bu,{no:n.category,id:`article`,title:n.title,en:`${n.minutes} min read`,lede:``,accent:`eco`,displayTitle:!1,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`正文`}],children:(0,B.jsxs)(`div`,{className:`article__layout`,children:[(0,B.jsx)(vf,{activeTitle:t}),(0,B.jsxs)(`div`,{className:`article__main`,children:[(0,B.jsxs)(`div`,{className:`article__toolbar`,children:[(0,B.jsx)(z,{className:`article__back`,to:`/popular`,children:`← 返回知识普及`}),(0,B.jsxs)(`button`,{type:`button`,className:`article__fav${i?` is-active`:``}`,"aria-pressed":i,"aria-label":i?`取消收藏《${n.title}》`:`收藏《${n.title}》`,title:i?`取消收藏（可在左侧栏「收藏」查看）`:`收藏（可在左侧栏「收藏」查看）`,onClick:()=>Jd(n.path),children:[(0,B.jsx)(`span`,{className:`article__fav-star`,"aria-hidden":`true`,children:i?`★`:`☆`}),(0,B.jsx)(`span`,{className:`article__fav-text`,children:i?`已收藏`:`收藏`})]})]}),(0,B.jsx)(`article`,{className:`article__body`,children:(0,B.jsx)(uy,{remarkPlugins:[mS],children:a})}),(0,B.jsx)(_S,{path:n.path,title:n.title})]})]})})}function yS(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}function bS(){let e=qd(),t=(0,v.useMemo)(()=>e.map(e=>Hu.find(t=>t.path===e)).filter(Boolean),[e]);return(0,B.jsx)(bu,{no:`05`,id:`favorites`,title:`我的收藏`,en:`Favorites`,lede:`把想反复看的笔记收进这里。收藏只保存在这台设备的浏览器里，不会上传，也不会同步到账号。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`收藏`}],children:(0,B.jsxs)(`div`,{className:`favorites__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`favorites__content`,children:[(0,B.jsxs)(`div`,{className:`favorites__head`,children:[(0,B.jsx)(`h2`,{className:`favorites__heading`,children:`★ 我的收藏`}),(0,B.jsxs)(`p`,{className:`favorites__note`,children:[`共 `,t.length,` 篇 · 最近收藏排在最前 · 仅保存在本机浏览器`]}),t.length>0&&(0,B.jsx)(`button`,{type:`button`,className:`favorites__clear`,onClick:()=>{window.confirm(`确定清空全部收藏吗？此操作不可撤销。`)&&Xd()},children:`清空收藏`})]}),t.length===0?(0,B.jsxs)(`div`,{className:`favorites__empty`,children:[(0,B.jsx)(`span`,{className:`favorites__empty-star`,"aria-hidden":`true`,children:`☆`}),(0,B.jsx)(`p`,{className:`favorites__empty-title`,children:`还没有收藏任何笔记`}),(0,B.jsx)(`p`,{className:`favorites__empty-hint`,children:`打开任意一篇文章，点右上角的星形按钮即可加入这里。`}),(0,B.jsx)(z,{className:`favorites__cta`,to:`/popular`,children:`去逛逛知识普及 →`})]}):(0,B.jsx)(`ol`,{className:`favorites__list`,children:t.map(e=>{let t=Tf(e.file);return(0,B.jsxs)(`li`,{className:`favorites__item`,children:[(0,B.jsxs)(`div`,{className:`favorites__row-main`,children:[(0,B.jsx)(`h3`,{className:`favorites__title`,children:(0,B.jsx)(z,{className:`favorites__title-link`,to:yS(e.category,e.title),children:e.title})}),e.excerpt?(0,B.jsx)(`p`,{className:`favorites__excerpt`,children:e.excerpt}):null,(0,B.jsxs)(`div`,{className:`favorites__meta`,children:[(0,B.jsx)(`span`,{className:`favorites__cat`,children:e.category}),(0,B.jsx)(`time`,{className:`favorites__date`,dateTime:t?t.slice(0,10):void 0,children:Ef(t)})]})]}),(0,B.jsxs)(`button`,{type:`button`,className:`favorites__remove`,"aria-label":`取消收藏《${e.title}》`,title:`取消收藏`,onClick:()=>Yd(e.path),children:[(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`★`}),(0,B.jsx)(`span`,{className:`favorites__remove-text`,children:`取消收藏`})]})]},e.path)})}),(0,B.jsx)(z,{className:`favorites__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}function xS(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}function SS(){let e=Td(),t=Ed(),n=(0,v.useMemo)(()=>{let t=new Map;return e.forEach(e=>{t.has(e.path)||t.set(e.path,[]),t.get(e.path).push(e)}),[...t.entries()].map(([e,t])=>({path:e,article:Hu.find(t=>t.path===e)??null,items:t,latest:t[0]?.at??``})).sort((e,t)=>t.latest.localeCompare(e.latest))},[e]);return(0,B.jsx)(bu,{no:`05`,id:`comments`,title:`投稿 / 评论`,en:`Feedback`,lede:`来自每篇笔记底部的读者评论汇总在这里。评论仅保存在本机浏览器，不会上传。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`评论`}],children:(0,B.jsxs)(`div`,{className:`feedback__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`feedback__content`,children:[(0,B.jsxs)(`nav`,{className:`feedback__tabs`,"aria-label":`投稿与评论`,children:[(0,B.jsxs)(z,{className:`feedback__tab is-active`,to:`/comments`,"aria-current":`page`,children:[`评论 `,(0,B.jsx)(`span`,{className:`feedback__tab-count`,children:e.length})]}),(0,B.jsxs)(z,{className:`feedback__tab`,to:`/contribute`,children:[`投稿 `,(0,B.jsx)(`span`,{className:`feedback__tab-count`,children:t.length})]})]}),(0,B.jsxs)(`div`,{className:`feedback__head`,children:[(0,B.jsx)(`h2`,{className:`feedback__heading`,children:`✎ 全部评论`}),(0,B.jsxs)(`p`,{className:`feedback__note`,children:[`共 `,e.length,` 条 · 分布在 `,n.length,` 篇笔记 · 最近评论的文章排在最前`]}),e.length>0&&(0,B.jsx)(`button`,{type:`button`,className:`feedback__clear`,onClick:()=>{window.confirm(`确定清空全部评论吗？此操作不可撤销。`)&&Md()},children:`清空评论`})]}),n.length===0?(0,B.jsxs)(`div`,{className:`feedback__empty`,children:[(0,B.jsx)(`span`,{className:`feedback__empty-icon`,"aria-hidden":`true`,children:`✎`}),(0,B.jsx)(`p`,{className:`feedback__empty-title`,children:`还没有任何评论`}),(0,B.jsx)(`p`,{className:`feedback__empty-hint`,children:`打开任意一篇笔记，在正文底部写下评论，就会自动汇总到这里。`}),(0,B.jsx)(z,{className:`feedback__cta`,to:`/popular`,children:`去逛逛知识普及 →`})]}):(0,B.jsx)(`div`,{className:`feedback__groups`,children:n.map(e=>(0,B.jsxs)(`section`,{className:`feedback__group`,children:[(0,B.jsxs)(`div`,{className:`feedback__group-head`,children:[(0,B.jsx)(`h3`,{className:`feedback__group-title`,children:e.article?(0,B.jsx)(z,{to:xS(e.article.category,e.article.title),children:e.article.title}):(0,B.jsxs)(`span`,{children:[e.path,`（笔记已移除）`]})}),(0,B.jsxs)(`span`,{className:`feedback__group-count`,children:[e.items.length,` 条`]})]}),e.article&&(0,B.jsxs)(`p`,{className:`feedback__group-meta`,children:[e.article.category,` · `,e.article.minutes,` min read`]}),(0,B.jsx)(`ul`,{className:`feedback__comments`,children:e.items.map(e=>(0,B.jsxs)(`li`,{className:`feedback__comment`,children:[(0,B.jsxs)(`div`,{className:`feedback__comment-meta`,children:[(0,B.jsx)(`span`,{className:`feedback__comment-author`,children:e.author}),(0,B.jsx)(`time`,{dateTime:e.at,children:kd(e.at)}),(0,B.jsx)(`button`,{type:`button`,className:`feedback__comment-remove`,"aria-label":`删除这条评论`,onClick:()=>jd(e.id),children:`删除`})]}),(0,B.jsx)(`p`,{className:`feedback__comment-text`,children:e.text})]},e.id))})]},e.path))}),(0,B.jsx)(z,{className:`feedback__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}var CS={title:``,category:rd[rd.length-1]?.name??`科普栏目`,summary:``,author:``,text:``};function wS(){let e=Td(),t=Ed(),[n]=An(),[r,i]=(0,v.useState)(()=>{let e=(n.get(`topic`)??``).trim().slice(0,80),t=n.get(`category`),r=rd.some(e=>e.name===t)?t:CS.category;return{...CS,title:e?`【选题】${e}`.slice(0,80):``,category:r,summary:e?`围绕「${e}」写一篇科普笔记，补齐这个知识点的缺口。`:``}}),[a,o]=(0,v.useState)(``),[s,c]=(0,v.useState)(``),l=e=>t=>{i(n=>({...n,[e]:t.target.value})),a&&o(``),s&&c(``)};return(0,B.jsx)(bu,{no:`05`,id:`contribute`,title:`投稿 / 评论`,en:`Feedback`,lede:`写下你的科普笔记或选题想法。投稿目前作为本机草稿保存，不会上传。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`投稿`}],children:(0,B.jsxs)(`div`,{className:`feedback__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`feedback__content`,children:[(0,B.jsxs)(`nav`,{className:`feedback__tabs`,"aria-label":`投稿与评论`,children:[(0,B.jsxs)(z,{className:`feedback__tab`,to:`/comments`,children:[`评论 `,(0,B.jsx)(`span`,{className:`feedback__tab-count`,children:e.length})]}),(0,B.jsxs)(z,{className:`feedback__tab is-active`,to:`/contribute`,"aria-current":`page`,children:[`投稿 `,(0,B.jsx)(`span`,{className:`feedback__tab-count`,children:t.length})]})]}),(0,B.jsxs)(`div`,{className:`feedback__head`,children:[(0,B.jsx)(`h2`,{className:`feedback__heading`,children:`✎ 我要投稿`}),(0,B.jsx)(`p`,{className:`feedback__note`,children:`标题与正文必填，其余选填 · 分类沿用知识体系的 6 个分组`})]}),(0,B.jsxs)(`p`,{className:`feedback__warning`,role:`note`,children:[`注意：本站暂无投稿接口，这里的表单只把内容保存在你这台设备的浏览器里，`,(0,B.jsx)(`strong`,{children:`不会上传、不会审核、也不会发布到网站`}),`。请不要在此填写敏感信息。`]}),(0,B.jsxs)(`form`,{className:`feedback__form`,onSubmit:e=>{if(e.preventDefault(),!r.title.trim()){o(`请填写投稿标题`);return}if(!r.text.trim()){o(`请填写正文内容`);return}Nd(r),i({...CS}),o(``),c(`已保存到本机「我的投稿」。这是本地草稿，不会上传到服务器，也不会出现在网站上。`)},children:[(0,B.jsxs)(`div`,{className:`feedback__grid`,children:[(0,B.jsxs)(`div`,{className:`feedback__field`,children:[(0,B.jsx)(`label`,{className:`feedback__label`,htmlFor:`submit-title`,children:`标题 *`}),(0,B.jsx)(`input`,{id:`submit-title`,className:`feedback__input`,type:`text`,value:r.title,maxLength:80,placeholder:`给笔记起个名字`,onChange:l(`title`)})]}),(0,B.jsxs)(`div`,{className:`feedback__field`,children:[(0,B.jsx)(`label`,{className:`feedback__label`,htmlFor:`submit-category`,children:`投稿栏目`}),(0,B.jsx)(`select`,{id:`submit-category`,className:`feedback__input feedback__select`,value:r.category,onChange:l(`category`),children:rd.map(e=>(0,B.jsx)(`option`,{value:e.name,children:e.name},e.name))})]})]}),(0,B.jsxs)(`div`,{className:`feedback__grid`,children:[(0,B.jsxs)(`div`,{className:`feedback__field`,children:[(0,B.jsx)(`label`,{className:`feedback__label`,htmlFor:`submit-author`,children:`笔名（可选）`}),(0,B.jsx)(`input`,{id:`submit-author`,className:`feedback__input`,type:`text`,value:r.author,maxLength:24,placeholder:`匿名投稿`,autoComplete:`off`,onChange:l(`author`)})]}),(0,B.jsxs)(`div`,{className:`feedback__field`,children:[(0,B.jsx)(`label`,{className:`feedback__label`,htmlFor:`submit-summary`,children:`一句话简介（可选）`}),(0,B.jsx)(`input`,{id:`submit-summary`,className:`feedback__input`,type:`text`,value:r.summary,maxLength:160,placeholder:`这篇笔记讲什么`,onChange:l(`summary`)})]})]}),(0,B.jsxs)(`div`,{className:`feedback__field`,children:[(0,B.jsx)(`label`,{className:`feedback__label`,htmlFor:`submit-text`,children:`正文 *`}),(0,B.jsx)(`textarea`,{id:`submit-text`,className:`feedback__input feedback__textarea`,rows:8,value:r.text,maxLength:fd,placeholder:`支持纯文本，换行会原样保留…`,onChange:l(`text`)})]}),(0,B.jsxs)(`div`,{className:`feedback__form-foot`,children:[(0,B.jsxs)(`span`,{className:`feedback__counter`,children:[r.text.length,` / `,fd]}),(0,B.jsx)(`button`,{type:`submit`,className:`feedback__submit`,children:`保存到本机草稿`})]}),a&&(0,B.jsx)(`p`,{className:`feedback__error`,role:`alert`,"aria-live":`polite`,children:a}),s&&(0,B.jsx)(`p`,{className:`feedback__ok`,role:`status`,"aria-live":`polite`,children:s})]}),(0,B.jsxs)(`section`,{className:`feedback__drafts`,"aria-labelledby":`drafts-title`,children:[(0,B.jsxs)(`h3`,{className:`feedback__drafts-title`,id:`drafts-title`,children:[`我的投稿 `,(0,B.jsx)(`span`,{children:t.length})]}),t.length===0?(0,B.jsx)(`p`,{className:`feedback__drafts-empty`,children:`还没有投稿草稿，写完后会出现在这里。`}):(0,B.jsx)(`ul`,{className:`feedback__drafts-list`,children:t.map(e=>(0,B.jsxs)(`li`,{className:`feedback__draft`,children:[(0,B.jsxs)(`div`,{className:`feedback__draft-head`,children:[(0,B.jsx)(`h4`,{className:`feedback__draft-title`,children:e.title}),(0,B.jsx)(`span`,{className:`feedback__draft-cat`,children:e.category}),(0,B.jsx)(`button`,{type:`button`,className:`feedback__draft-remove`,"aria-label":`删除草稿《${e.title}》`,onClick:()=>Pd(e.id),children:`删除`})]}),(0,B.jsxs)(`p`,{className:`feedback__draft-meta`,children:[e.author,` · `,kd(e.at)]}),e.summary&&(0,B.jsx)(`p`,{className:`feedback__draft-summary`,children:e.summary}),(0,B.jsxs)(`details`,{className:`feedback__draft-details`,children:[(0,B.jsx)(`summary`,{children:`查看正文`}),(0,B.jsx)(`pre`,{className:`feedback__draft-body`,children:e.text})]})]},e.id))})]}),(0,B.jsx)(z,{className:`feedback__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}var TS={com:`计算机基础`,tool:`开发工具`,linuxP:`Linux`,AI:`AI 工具`,web:`Web`,myproj:`项目实践`},ES={covered:{label:`已有笔记`,hint:`站内已有对应笔记，点下方链接直接读正文；本页不重复内容。`},partial:{label:`部分覆盖`,hint:`已有相关笔记，但只覆盖了其中一部分，缺口见下方说明。`},gap:{label:`待补充`,hint:`站内还没有对应笔记，可以从投稿页把这个选题写成草稿。`}},DS=[{id:`beginner`,ordinal:`一`,name:`入门层`,tagline:`有 C 语言基础就能上手，重点是建立全局认知`,items:[{id:`t01`,title:`C 代码编译四阶段`,categories:[`com`,`tool`],group:`C语言`,detail:"源码到可执行文件要经过**预处理**（展开 `#include`、替换 `#define`、删注释）、**编译**（C 转汇编）、**汇编**（汇编转机器码 `.o`）、**链接**（合并库与目标文件，生成可执行文件）。这是理解后面所有工具的基础，能解释「为什么 `.o` 不能直接运行」「为什么改头文件会全量重编译」。对应命令 `gcc -E / -S / -c`。",keys:[`预处理`,`编译`,`汇编`,`链接`,`gcc -E / -S / -c`,`.o 目标文件`],status:`covered`,notes:[`一段 C 代码是怎么跑起来的？拆解 GCC 编译流程`]},{id:`t02`,title:`GCC 常用参数`,categories:[`com`],group:`C语言`,detail:"`-g` 生成调试信息，让 GDB 能看到行号和变量名；`-O0` 关闭优化，避免变量被优化掉、单步跳过源码行；`-Wall -Wextra` 打开警告；`-o` 指定输出名；`-c` 只编译不链接。掌握这几个参数，调试时就能少一半莫名其妙的困惑。",keys:[`-g`,`-O0`,`-Wall -Wextra`,`-o`,`-c`],status:`covered`,notes:[`gcc`,`一段 C 代码是怎么跑起来的？拆解 GCC 编译流程`]},{id:`t03`,title:`Makefile 基础`,categories:[`tool`],group:`CMake`,detail:"用「目标: 依赖」的规则描述文件之间的依赖关系，`make` 只重新编译改动过的部分。核心概念是**目标、依赖、命令、变量、伪目标 `.PHONY`**。它比 CMake 更原始也更透明，看懂 Makefile 才能理解 CMake 生成的到底是什么。",keys:[`目标`,`依赖`,`命令`,`变量`,`.PHONY`,`增量编译`],status:`covered`,notes:[`Make`,`make and Cmake`]},{id:`t04`,title:`Shell 与环境变量`,categories:[`linuxP`,`tool`],group:`Linux`,detail:"Shell 是命令解释器（bash/zsh）；环境变量是程序运行时读取的配置，`PATH` 决定命令去哪找，`export` 只对当前会话生效，写进 `.bashrc`/`.zshrc` 才长期保留。这是理解「装完程序为什么要配环境变量」「AI 工具怎么通过 `ANTHROPIC_BASE_URL` 换接口」的钥匙。",keys:[`bash / zsh`,`PATH`,`export`,`.bashrc / .zshrc`,`Base URL`],status:`covered`,notes:[`claude`,`Shell 与环境变量：PATH、export 与持久化`]},{id:`t05`,title:`包管理器`,categories:[`tool`],group:`开发工具`,detail:`apt/yum 管系统软件，npm 管 JS 依赖，pip 管 Python 包。核心是**仓库、依赖树、版本约束、锁文件**。能解释「为什么装一个包会带出一堆依赖」「版本冲突怎么来的」。`,keys:[`仓库`,`依赖树`,`版本约束`,`锁文件`,`Conda / npm / pip`],status:`covered`,notes:[`yolov10`,`claude`,`包管理器：依赖树、版本约束与锁文件`]},{id:`t06`,title:`Git 基础`,categories:[`web`,`myproj`],group:`开发工具`,detail:`提交（commit）是快照，分支（branch）是并行开发线，合并（merge）把两条线接起来，PR 是「请求把分支合进主干」。重点是理解**工作区→暂存区→仓库**三段式，以及为什么先提交再切换分支。`,keys:[`commit 快照`,`branch`,`merge`,`PR`,`工作区 / 暂存区 / 仓库`],status:`covered`,notes:[`git`]},{id:`t07`,title:`命令行 AI 助手`,categories:[`AI`],group:`Linux`,detail:`装在终端的 AI 工具，能读本地项目、执行命令、改代码。关键概念是 **API Key（身份凭证）、Base URL（服务地址）、上下文窗口（一次能看多少内容）**。和网页聊天最大区别是它能直接接触你的真实代码。`,keys:[`API Key`,`Base URL`,`上下文窗口`,`本地项目访问`],status:`covered`,notes:[`claude`]},{id:`t08`,title:`文本三件套与管道`,categories:[`linuxP`],group:`Linux`,detail:"`grep` 找内容、`sed` 做替换、`awk` 按列处理，`|` 把上一条输出接给下一条，`>`/`>>` 重定向。这是「在终端里高效干活」的基本功，也是写脚本、看日志的前提。",keys:[`grep`,`sed`,`awk`,`管道 |`,`重定向 > / >>`,`正则表达式`],status:`covered`,notes:[`opition`,`pipe`,`正则表达`,`sed 与 awk：按行替换和按列统计`]}]},{id:`intermediate`,ordinal:`二`,name:`进阶层`,tagline:`需要理解内存与二进制，开始接触底层`,items:[{id:`t09`,title:`x86_64 寄存器与 AT&T 语法`,categories:[`linuxP`],group:`汇编`,detail:"通用寄存器 `rax/rbx/rcx/rdx/rsi/rdi/rbp/rsp`，其中 `rsp` 是栈指针、`rbp` 是栈帧基址。AT&T 语法特点：寄存器带 `%`、立即数带 `$`、操作数顺序是「源→目标」，如 `mov $1, %rax`；Intel 语法正好相反。搞清楚两套语法差异，看 GDB 输出和教材才不打架。",keys:[`rax…rsp`,`rsp 栈指针`,`rbp 栈帧基址`,`AT&T 与 Intel 语法`],status:`covered`,notes:[`汇编`]},{id:`t10`,title:`GDB 调试实操`,categories:[`linuxP`],group:`C语言`,detail:"断点 `break`、单步 `step/next`、打印 `print`、查看调用栈 `backtrace`、反汇编 `disassemble`、观察点 `watch` 监控变量何时被改写。进阶概念是 **core dump**（程序崩溃时保存的内存快照，可事后调试）。会用 GDB，才能从「猜哪里错了」变成「看见哪里错了」。",keys:[`break / step / next`,`print / backtrace`,`disassemble / watch`,`core dump`],status:`covered`,notes:[`gcc`,`并发`,`汇编`,`GDB 实操：断点、观察点与 core dump`]},{id:`t11`,title:`函数调用与栈帧`,categories:[`linuxP`],group:`汇编`,detail:"每次调用函数，都在栈上压一个**栈帧**：参数、返回地址、旧的 `rbp`、局部变量。调用约定（System V AMD64）规定前 6 个整型参数走寄存器 `rdi/rsi/rdx/rcx/r8/r9`，其余压栈。理解栈帧，才能解释递归为什么会栈溢出、返回地址被覆盖为什么会导致崩溃。",keys:[`栈帧`,`返回地址`,`System V AMD64 调用约定`,`递归与栈溢出`],status:`covered`,notes:[`汇编`,`函数调用与栈帧：参数、返回地址与 System V AMD64`]},{id:`t12`,title:`CMake 构建`,categories:[`tool`],group:`CMake`,detail:"写 `CMakeLists.txt` 描述项目，CMake 生成 Makefile 或 Ninja 等实际构建文件。核心命令：`cmake_minimum_required`、`project()`、`add_executable()`、`target_include_directories()`、`target_link_libraries()`。关键理解是**外部构建**（在 `build/` 目录里生成，不污染源码）和 **toolchain file**（交叉编译时指定编译器与目标架构）。",keys:[`CMakeLists.txt`,`add_executable`,`target_link_libraries`,`外部构建`,`toolchain file`],status:`covered`,notes:[`CMake-理解与实践`,`make and Cmake`]},{id:`t13`,title:`静态库与动态库`,categories:[`com`],group:`C语言`,detail:"静态库 `.a` 在链接时把代码复制进可执行文件，体积大但独立；动态库 `.so` 运行时才加载，多个程序可共享、便于升级，但会带来「找不到库」的依赖问题。涉及 `-I` 头文件路径、`-L` 库路径、`-l` 库名三个参数。",keys:[`.a 与 .so`,`链接期 / 运行期`,`-I / -L / -l`,`动态库依赖`],status:`covered`,notes:[`静态库与动态库：.a、.so 与三个路径参数`]},{id:`t14`,title:`进程与内存布局`,categories:[`linuxP`],group:`C语言`,detail:"程序是磁盘上的静态文件，进程是运行中的实例。一个进程的地址空间分：代码段（只读指令）、数据段（全局/静态变量）、堆（`malloc` 申请，向上增长）、栈（局部变量，向下增长）。这个模型能解释「局部变量为什么不能返回指针」「全局变量为什么一直在」。",keys:[`代码段 / 数据段`,`堆与栈`,`malloc`,`进程 vs 程序`],status:`covered`,notes:[`pthreads`,`并发`,`进程地址空间四段式：代码段、数据段、堆与栈`]},{id:`t15`,title:`目标文件与 ELF 格式`,categories:[`com`],group:`C语言`,detail:"ELF 是可执行文件/目标文件的标准格式，由**段（segment，加载用）和节（section，链接用）**组成，如 `.text` 代码、`.data` 已初始化数据、`.bss` 未初始化数据、`.symtab` 符号表。工具对应：`readelf` 看结构、`nm` 看符号、`objdump` 反汇编。",keys:[`segment / section`,`.text / .data / .bss`,`.symtab`,`readelf / nm / objdump`],status:`covered`,notes:[`目标文件与 ELF：section、segment 与符号表`]},{id:`t16`,title:`交叉编译`,categories:[`tool`],group:`CMake`,detail:"在 x86 PC 上编译出能在 ARM 单片机/开发板运行的代码，靠的是另一套工具链（如 `arm-none-eabi-gcc`）。关键概念是**目标三元组（arch-vendor-os）**、`sysroot`、链接脚本。这是嵌入式开发的入门门槛。",keys:[`arm-none-eabi-gcc`,`目标三元组`,`sysroot`,`链接脚本`],status:`covered`,notes:[`CMake-理解与实践`,`交叉编译：目标三元组与 sysroot`]},{id:`t17`,title:`单片机与外设基础`,categories:[`myproj`],group:`科普栏目`,detail:`STM32 这类 MCU 把内核、Flash、RAM、外设集成在一颗芯片里。入门流程：时钟配置→GPIO 初始化→点灯；进阶是**中断**（事件打断主程序去处理，有优先级）、**定时器**（定时中断、PWM、输入捕获）、**通信协议**（UART 串口、I2C、SPI）。开发方式三种：直接读写寄存器、标准外设库、HAL 库，越往后越抽象但越易移植。`,keys:[`时钟 / GPIO`,`中断与优先级`,`定时器 / PWM`,`UART / I2C / SPI`,`寄存器 / 标准库 / HAL`],status:`covered`,notes:[`Pi`,`STM32 外设入门：时钟、GPIO 与三种开发方式`]},{id:`t18`,title:`cpio/tar 归档`,categories:[`linuxP`],group:`Linux`,detail:"归档是把多个文件打成一个包（tar、cpio），压缩（gzip、xz）是另一回事。initramfs 用的是 **cpio 格式**，因为它能被内核流式解包到内存。分清「打包」和「压缩」，很多命令组合就清楚了，比如 `tar czf` 是打包+gzip 压缩。",keys:[`打包 vs 压缩`,`tar / cpio`,`gzip / xz`,`initramfs 用 cpio`],status:`covered`,notes:[`lsinitramfs`,`归档与压缩：tar、cpio 与 gzip 的分工`]}]},{id:`advanced`,ordinal:`三`,name:`高阶层`,tagline:`涉及操作系统内核机制与工程化`,items:[{id:`t19`,title:`initramfs 与启动流程`,categories:[`linuxP`],group:`Linux`,detail:"完整启动链：UEFI/BIOS → 引导加载器（GRUB）→ 内核解压启动 → **initramfs（内存中的临时根文件系统）** → 挂载真实根分区 → 移交 `systemd`。initramfs 的作用是：真实根分区所需的磁盘/文件系统驱动往往是模块，必须先有个小环境把驱动装进来。`lsinitramfs` 列内容、`unmkinitramfs` 解包。",keys:[`UEFI / GRUB`,`initramfs`,`驱动模块`,`systemd`,`lsinitramfs / unmkinitramfs`],status:`covered`,notes:[`lsinitramfs`,`从加电到 systemd：initramfs 为什么存在`]},{id:`t20`,title:`系统调用`,categories:[`linuxP`],group:`Linux`,detail:"用户程序不能直接操作硬件，必须通过**系统调用**请内核代劳（读文件、申请内存、创建进程）。C 库函数（`fopen`、`malloc`）大多是对系统调用（`open`、`brk/mmap`）的封装。`strace` 能跟踪一个程序到底调了哪些系统调用，是排查「为什么打不开文件」的利器。",keys:[`用户态 / 内核态`,`open / brk / mmap`,`C 库封装`,`strace`],status:`covered`,notes:[`系统调用：用户态如何请内核代劳`]},{id:`t21`,title:`虚拟内存与分页`,categories:[`linuxP`],group:`Linux`,detail:`每个进程都以为自己独占整块地址空间，实际由 MMU 做虚拟地址→物理地址映射，以**页（通常 4KB）**为单位。概念包括页表、缺页中断（访问未映射页时内核补上）、写时复制（fork 后父子共享页，写时才复制）、交换分区。这是「内存看起来比实际大」「进程之间不互相踩内存」的原理。`,keys:[`MMU`,`页表 / 4KB 页`,`缺页中断`,`写时复制`,`交换分区`],status:`covered`,notes:[`虚拟内存与分页：MMU、页表与写时复制`]},{id:`t22`,title:`栈溢出与防护机制`,categories:[`linuxP`],group:`C语言`,detail:`栈向下增长，局部数组越界会覆盖返回地址，攻击者可借此劫持执行流。现代系统有**栈保护（canary，函数返回前校验哨兵值）、NX/DEP（栈不可执行）、ASLR（地址随机化）**。理解这些才能看懂「stack smashing detected」这类报错。`,keys:[`返回地址覆盖`,`canary`,`NX / DEP`,`ASLR`,`stack smashing detected`],status:`covered`,notes:[`栈溢出与三种防护：canary、NX、ASLR`]},{id:`t23`,title:`链接器与重定位`,categories:[`com`],group:`C语言`,detail:`链接不只是拼接，还要做**符号解析**（找到每个未定义符号的最终定义）和**重定位**（把占位地址改成真实地址）。链接脚本控制段放在内存的哪个位置，这在嵌入式里极其重要——Flash 和 RAM 的地址分配全靠它。`,keys:[`符号解析`,`重定位`,`链接脚本`,`Flash / RAM 地址分配`],status:`covered`,notes:[`链接器与重定位：符号解析和链接脚本`]},{id:`t24`,title:`内核模块与设备节点`,categories:[`linuxP`],group:`Linux`,detail:"`/dev` 下的文件是**设备节点**，分字符设备（逐字节读写，如串口）和块设备（按块读写，如硬盘）。驱动注册后由内核分配主/次设备号，用户空间通过 `open/read/write/ioctl` 访问硬件。这是「Linux 一切皆文件」的落地方式。",keys:[`/dev`,`字符设备 / 块设备`,`主次设备号`,`open / read / write / ioctl`],status:`covered`,notes:[`设备节点：字符设备、块设备与主次设备号`]},{id:`t25`,title:`中断与实时性`,categories:[`myproj`],group:`科普栏目`,detail:"中断服务程序（ISR）要求极短，长任务要丢给主循环或任务队列。关键概念：中断向量表、优先级与嵌套、临界区、`volatile`（防止编译器把硬件寄存器变量优化掉）。做电机控制、串口通信必踩的坑都在这里。",keys:[`ISR 要短`,`中断向量表`,`优先级与嵌套`,`临界区`,`volatile`],status:`covered`,notes:[`中断与实时性：ISR 为什么要短`]},{id:`t26`,title:`反汇编与逆向入门`,categories:[`linuxP`],group:`汇编`,detail:"`objdump -d` 把机器码还原成汇编。阅读方法：先认函数**序言**（`push %rbp; mov %rsp,%rbp`）和**尾声**（`leave; ret`），再看参数装入、局部变量、返回值。不必逐条背指令，先能定位「这段在算加法」。是 CTF、漏洞分析的起点。",keys:[`objdump -d`,`函数序言 / 尾声`,`参数与返回值`,`CTF / 漏洞分析`],status:`covered`,notes:[`汇编`,`RISC-V`,`读反汇编：从函数序言定位参数与返回值`]},{id:`t27`,title:`LSP 与编辑器原理`,categories:[`tool`],group:`开发工具`,detail:`语言服务器协议让编辑器获得跳转定义、补全、实时报错，原理是编辑器与后台语言服务通过 JSON-RPC 通信，服务端解析语法树与符号索引。理解它就能明白「为什么补全有时准有时不准」「为什么大项目索引要等」。`,keys:[`JSON-RPC`,`语法树`,`符号索引`,`跳转定义 / 补全 / 诊断`],status:`covered`,notes:[`Vim光标移动与跳转速查`,`LSP 是怎么让编辑器懂代码的`]}]}],OS=DS.flatMap(e=>e.items.map(t=>({...t,levelId:e.id,levelName:e.name}))),kS=(()=>{let e={covered:0,partial:0,gap:0};for(let t of OS)e[t.status]+=1;return{total:OS.length,...e}})(),AS=[{levelId:`beginner`,label:`入门层`,text:`**入门层先走「C 编译四阶段 → GCC 参数 → Makefile」这条主线**，因为它同时点亮了编译器、构建工具、调试三块认知，性价比最高；Shell 和 Git 可以并行当日常练习。`},{levelId:`intermediate`,label:`进阶层`,text:`**进阶层按「寄存器与栈帧 → GDB → 静态/动态库 → CMake」推进**，正好对应「看懂底层 → 会查问题 → 会组织多文件项目」三步，单片机方向则在交叉编译后接入。`},{levelId:`advanced`,label:`高阶层`,text:`**高阶层不必按顺序全学**，按你的方向挑：想深入 Linux 选 initramfs、系统调用、虚拟内存；想做嵌入式选链接脚本、中断与实时性；想做安全选栈溢出与反汇编。`}],jS=[{id:`linux`,name:`Linux 深入`,intro:`想深入 Linux 选 initramfs、系统调用、虚拟内存`,topics:[`t19`,`t20`,`t21`,`t24`]},{id:`embedded`,name:`嵌入式`,intro:`想做嵌入式选链接脚本、中断与实时性`,topics:[`t16`,`t23`,`t25`,`t17`]},{id:`security`,name:`安全 / 逆向`,intro:`想做安全选栈溢出与反汇编`,topics:[`t22`,`t26`,`t11`,`t15`]}],MS=[{key:`all`,label:`全部`,count:kS.total},{key:`covered`,label:ES.covered.label,count:kS.covered},{key:`partial`,label:ES.partial.label,count:kS.partial},{key:`gap`,label:ES.gap.label,count:kS.gap}],NS=new Map(OS.map((e,t)=>[e.id,t+1])),PS=new Map(OS.map(e=>[e.id,e]));function FS(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}function IS(e){return`/contribute?${new URLSearchParams({topic:e.title,category:e.group}).toString()}`}var LS=/(\*\*[^*]+\*\*|`[^`]+`)/g;function RS(e){let t=[],n=0,r;for(LS.lastIndex=0;(r=LS.exec(e))!==null;){r.index>n&&t.push(e.slice(n,r.index));let i=r[0],a=String(r.index);i.startsWith(`**`)?t.push((0,B.jsx)(`strong`,{children:i.slice(2,-2)},a)):t.push((0,B.jsx)(`code`,{className:`roadmap__code`,children:i.slice(1,-1)},a)),n=LS.lastIndex}return n<e.length&&t.push(e.slice(n)),t}function zS(e){let t=document.getElementById(e);if(!t)return;let n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView({behavior:n?`auto`:`smooth`,block:`center`})}function BS({notes:e}){return e.length?(0,B.jsxs)(`div`,{className:`roadmap__notes`,children:[(0,B.jsx)(`span`,{className:`roadmap__notes-label`,children:`站内笔记`}),e.map(e=>{let t=Hu.find(t=>t.title===e);return t?(0,B.jsxs)(z,{className:`roadmap__note`,to:FS(t.category,t.title),children:[`↗ `,t.title]},e):null})]}):null}function VS({topic:e}){return(0,B.jsxs)(`li`,{className:`roadmap__topic is-${e.status}`,id:`topic-${e.id}`,children:[(0,B.jsxs)(`div`,{className:`roadmap__topic-head`,children:[(0,B.jsx)(`span`,{className:`roadmap__topic-no`,"aria-hidden":`true`,children:String(NS.get(e.id)).padStart(2,`0`)}),(0,B.jsx)(`h4`,{className:`roadmap__topic-title`,children:e.title}),(0,B.jsx)(`span`,{className:`roadmap__badge is-${e.status}`,title:ES[e.status].hint,children:ES[e.status].label})]}),(0,B.jsx)(`div`,{className:`roadmap__cats`,children:e.categories.map(e=>(0,B.jsxs)(`span`,{className:`roadmap__cat`,children:[e,TS[e]&&(0,B.jsx)(`small`,{children:TS[e]})]},e))}),(0,B.jsx)(`p`,{className:`roadmap__detail`,children:RS(e.detail)}),(0,B.jsx)(`div`,{className:`roadmap__keys`,"aria-label":`关键概念`,children:e.keys.map(e=>(0,B.jsx)(`span`,{className:`roadmap__key`,children:e},e))}),(0,B.jsx)(BS,{notes:e.notes}),e.status!==`covered`&&(0,B.jsxs)(`div`,{className:`roadmap__gap`,children:[(0,B.jsx)(`p`,{className:`roadmap__gap-text`,children:e.gapHint}),(0,B.jsx)(z,{className:`roadmap__contribute`,to:IS(e),children:`✎ 去投稿补这个选题`})]})]})}function HS(){let[e,t]=An(),n=e.get(`status`),r=[`covered`,`partial`,`gap`].includes(n)?n:`all`,i=(0,v.useMemo)(()=>{let e=r===`all`?OS:OS.filter(e=>e.status===r);return new Set(e.map(e=>e.id))},[r]),a=n=>{let r=new URLSearchParams(e);n===`all`?r.delete(`status`):r.set(`status`,n),t(r,{push:!0})},o=n=>{if(i.has(n)){zS(`topic-${n}`);return}let r=new URLSearchParams(e);r.delete(`status`),t(r,{push:!0}),requestAnimationFrame(()=>requestAnimationFrame(()=>zS(`topic-${n}`)))};return(0,B.jsx)(bu,{no:`05`,id:`roadmap`,title:`学习路线`,en:`Learning Roadmap`,lede:`从 C 语言基础到内核机制：三层 27 个知识点，每条都链到站内对应笔记。`,accent:`eco`,crumbs:[{label:`首页`,to:`/`},{label:`知识普及`,to:`/popular`},{label:`学习路线`}],children:(0,B.jsxs)(`div`,{className:`roadmap__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`roadmap__content`,children:[(0,B.jsxs)(`div`,{className:`roadmap__head`,children:[(0,B.jsx)(`h2`,{className:`roadmap__heading`,children:`◇ 学习路线 · 编程 / 嵌入式选题地图`}),(0,B.jsx)(`p`,{className:`roadmap__lede`,children:`面向有 C 语言基础的大一 / 大二学生，按入门 → 进阶 → 高阶三层整理 27 个知识点， 每条都写明「是什么 + 为什么值得学 + 关键概念」。`}),(0,B.jsxs)(`p`,{className:`roadmap__disclaimer`,role:`note`,children:[`本页是`,(0,B.jsx)(`strong`,{children:`路线与索引`}),`，不重复站内笔记的正文：27 个知识点已按路线补齐专门笔记， 点「站内笔记」即可读全文；20 篇补充笔记只写原有笔记没覆盖到的部分，开头都标明了分工。 投稿草稿仅保存在本机浏览器，不会上传。`]})]}),(0,B.jsxs)(`section`,{className:`roadmap__stats`,"aria-label":`知识点覆盖情况`,children:[(0,B.jsxs)(`div`,{className:`roadmap__stat`,children:[(0,B.jsx)(`b`,{children:kS.total}),(0,B.jsx)(`span`,{children:`知识点`})]}),(0,B.jsxs)(`div`,{className:`roadmap__stat is-covered`,children:[(0,B.jsx)(`b`,{children:kS.covered}),(0,B.jsx)(`span`,{children:ES.covered.label})]}),(0,B.jsxs)(`div`,{className:`roadmap__stat is-partial`,children:[(0,B.jsx)(`b`,{children:kS.partial}),(0,B.jsx)(`span`,{children:ES.partial.label})]}),(0,B.jsxs)(`div`,{className:`roadmap__stat is-gap`,children:[(0,B.jsx)(`b`,{children:kS.gap}),(0,B.jsx)(`span`,{children:ES.gap.label})]}),(0,B.jsxs)(`div`,{className:`roadmap__bar`,"aria-hidden":`true`,children:[(0,B.jsx)(`span`,{className:`roadmap__bar-seg is-covered`,style:{flex:kS.covered}}),(0,B.jsx)(`span`,{className:`roadmap__bar-seg is-partial`,style:{flex:kS.partial}}),(0,B.jsx)(`span`,{className:`roadmap__bar-seg is-gap`,style:{flex:kS.gap}})]})]}),(0,B.jsxs)(`div`,{className:`roadmap__toolbar`,children:[(0,B.jsx)(`div`,{className:`roadmap__filters`,role:`group`,"aria-label":`按覆盖状态筛选`,children:MS.map(e=>{let t=e.key!==`all`&&e.count===0;return(0,B.jsxs)(`button`,{type:`button`,className:`roadmap__filter${r===e.key?` is-active`:``}`,"aria-pressed":r===e.key,disabled:t,title:t?`该状态已全部补齐，暂无对应知识点`:void 0,onClick:()=>a(e.key),children:[e.label,` `,(0,B.jsx)(`span`,{children:e.count})]},e.key)})}),(0,B.jsx)(`div`,{className:`roadmap__levels`,role:`group`,"aria-label":`跳到难度层`,children:DS.map(e=>(0,B.jsxs)(`button`,{type:`button`,className:`roadmap__level-jump`,onClick:()=>zS(`level-${e.id}`),children:[e.ordinal,` · `,e.name]},e.id))})]}),DS.map(e=>{let t=e.items.filter(e=>i.has(e.id));return(0,B.jsxs)(`section`,{className:`roadmap__level`,id:`level-${e.id}`,children:[(0,B.jsxs)(`header`,{className:`roadmap__level-head`,children:[(0,B.jsxs)(`h3`,{className:`roadmap__level-title`,children:[(0,B.jsx)(`span`,{className:`roadmap__level-ordinal`,children:e.ordinal}),e.name]}),(0,B.jsx)(`p`,{className:`roadmap__level-tagline`,children:e.tagline}),(0,B.jsxs)(`span`,{className:`roadmap__level-count`,children:[t.length,` / `,e.items.length,` 条`]})]}),t.length>0?(0,B.jsx)(`ol`,{className:`roadmap__topics`,children:t.map(e=>(0,B.jsx)(VS,{topic:e},e.id))}):(0,B.jsx)(`p`,{className:`roadmap__level-empty`,children:`当前筛选条件下，这一层没有匹配的知识点。`})]},e.id)}),(0,B.jsxs)(`section`,{className:`roadmap__advice`,"aria-labelledby":`advice-title`,children:[(0,B.jsx)(`h3`,{className:`roadmap__advice-title`,id:`advice-title`,children:`学习路线建议`}),(0,B.jsx)(`ol`,{className:`roadmap__advice-list`,children:AS.map(e=>(0,B.jsxs)(`li`,{children:[(0,B.jsxs)(`button`,{type:`button`,className:`roadmap__advice-level`,onClick:()=>zS(`level-${e.levelId}`),children:[e.label,` ↗`]}),(0,B.jsx)(`p`,{children:RS(e.text)})]},e.levelId))}),(0,B.jsx)(`h4`,{className:`roadmap__dirs-title`,children:`按方向挑（原文建议 + 补齐的选题清单）`}),(0,B.jsx)(`div`,{className:`roadmap__dir-grid`,children:jS.map(e=>(0,B.jsxs)(`div`,{className:`roadmap__dir`,children:[(0,B.jsx)(`h5`,{className:`roadmap__dir-name`,children:e.name}),(0,B.jsx)(`p`,{className:`roadmap__dir-intro`,children:e.intro}),(0,B.jsx)(`ul`,{className:`roadmap__dir-list`,children:e.topics.map(e=>{let t=PS.get(e);return t?(0,B.jsx)(`li`,{children:(0,B.jsxs)(`button`,{type:`button`,className:`roadmap__dir-topic`,onClick:()=>o(e),children:[t.title,` →`]})},e):null})})]},e.id))})]}),(0,B.jsx)(z,{className:`roadmap__back`,to:`/popular`,children:`← 返回知识普及`})]})]})})}var US=new Map(Ku.map((e,t)=>[e.id,t+1])),WS=new Set(Gu.map(e=>e.slug));function GS(e,t){return`/popular/${e}/${encodeURIComponent(t)}`}var KS=/(\*\*[^*]+\*\*|`[^`]+`)/g;function qS(e){let t=[],n=0,r;for(KS.lastIndex=0;(r=KS.exec(e))!==null;){r.index>n&&t.push(e.slice(n,r.index));let i=r[0],a=String(r.index);i.startsWith(`**`)?t.push((0,B.jsx)(`strong`,{children:i.slice(2,-2)},a)):t.push((0,B.jsx)(`code`,{className:`frontier__code`,children:i.slice(1,-1)},a)),n=KS.lastIndex}return n<e.length&&t.push(e.slice(n)),t}function JS(){let e=document.getElementById(`frontier-directions`);if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollIntoView({behavior:t?`auto`:`smooth`,block:`start`})}function YS({notes:e}){return(0,B.jsxs)(`div`,{className:`frontier__notes`,children:[(0,B.jsx)(`span`,{className:`frontier__notes-label`,children:`站内笔记`}),e.length===0?(0,B.jsx)(`span`,{className:`frontier__notes-empty`,children:`暂无对应实操笔记（本条只做概念科普）`}):e.map(e=>{let t=Hu.find(t=>t.title===e);return t?(0,B.jsxs)(z,{className:`frontier__note`,to:GS(t.category,t.title),children:[`↗ `,t.title]},e):null})]})}function XS({topic:e}){return(0,B.jsxs)(`li`,{className:`frontier__topic`,id:`frontier-topic-${e.id}`,children:[(0,B.jsxs)(`div`,{className:`frontier__topic-head`,children:[(0,B.jsx)(`span`,{className:`frontier__topic-no`,"aria-hidden":`true`,children:String(US.get(e.id)).padStart(2,`0`)}),(0,B.jsx)(`h4`,{className:`frontier__topic-title`,children:e.title})]}),(0,B.jsxs)(`dl`,{className:`frontier__parts`,children:[(0,B.jsxs)(`div`,{className:`frontier__part`,children:[(0,B.jsx)(`dt`,{children:`是什么`}),(0,B.jsx)(`dd`,{children:qS(e.what)})]}),(0,B.jsxs)(`div`,{className:`frontier__part`,children:[(0,B.jsx)(`dt`,{children:`核心概念`}),(0,B.jsx)(`dd`,{children:(0,B.jsx)(`ul`,{className:`frontier__concepts`,children:e.concepts.map((t,n)=>(0,B.jsxs)(`li`,{children:[t.term&&(0,B.jsx)(`strong`,{className:`frontier__term`,children:t.term}),t.term&&`：`,qS(t.desc)]},`${e.id}-${n}`))})})]}),(0,B.jsxs)(`div`,{className:`frontier__part`,children:[(0,B.jsx)(`dt`,{children:`为什么重要`}),(0,B.jsx)(`dd`,{children:qS(e.why)})]}),(0,B.jsxs)(`div`,{className:`frontier__part`,children:[(0,B.jsx)(`dt`,{children:`入门要点`}),(0,B.jsx)(`dd`,{children:qS(e.start)})]})]}),(0,B.jsx)(YS,{notes:e.notes})]})}function ZS({direction:e}){return(0,B.jsxs)(`section`,{className:`frontier__direction`,id:`frontier-dir-${e.slug}`,children:[(0,B.jsxs)(`header`,{className:`frontier__dir-head`,children:[(0,B.jsxs)(`h3`,{className:`frontier__dir-title`,children:[(0,B.jsx)(`span`,{className:`frontier__dir-ordinal`,children:e.ordinal}),e.name]}),(0,B.jsxs)(`span`,{className:`frontier__dir-count`,children:[e.topics.length,` 个选题`]})]}),(0,B.jsx)(`p`,{className:`frontier__dir-intro`,children:qS(e.intro)}),(0,B.jsx)(`ol`,{className:`frontier__topics`,children:e.topics.map(e=>(0,B.jsx)(XS,{topic:e},e.id))})]})}function QS(){let[e,t]=An(),n=e.get(`dir`),r=n&&WS.has(n)?n:`all`,i=(0,v.useMemo)(()=>r===`all`?Gu:Gu.filter(e=>e.slug===r),[r]),a=n=>{let r=new URLSearchParams(e);n===`all`?r.delete(`dir`):r.set(`dir`,n),t(r,{push:!0}),requestAnimationFrame(()=>requestAnimationFrame(JS))};return(0,B.jsx)(bu,{no:`05`,id:`frontier`,title:`前沿科普`,en:`Frontier Briefs`,lede:`六个方向、25 个概念选题：讲清它是什么、为什么值得了解，动手部分链回站内实操笔记。`,accent:`eco`,crumbs:[{label:`协会首页`,to:`/`},{label:`知识普及 · 前沿科普`}],children:(0,B.jsxs)(`div`,{className:`frontier__layout`,children:[(0,B.jsx)(vf,{}),(0,B.jsxs)(`div`,{className:`frontier__content`,children:[(0,B.jsxs)(`div`,{className:`frontier__head`,children:[(0,B.jsx)(`h2`,{className:`frontier__heading`,children:`◈ 前沿科普 · 六个方向的概念地图`}),(0,B.jsx)(`p`,{className:`frontier__lede`,children:`面向大学生的科普向选题池：每个方向先讲它在关注什么，再按 「是什么 → 核心概念 → 为什么重要 → 入门要点」四段展开。 只讲概念与趋势，不堆命令、不写实操教程。`}),(0,B.jsxs)(`p`,{className:`frontier__disclaimer`,role:`note`,children:[`本页是`,(0,B.jsx)(`strong`,{children:`概念科普与选题池`}),`，不重复站内 52 篇实操笔记的正文： 有对应笔记的选题，底部「站内笔记」直接链到原文；没有的如实留白。 原文未按单条选题标注「入门 / 进阶」，本页统一按概念科普呈现，写稿时可再自行分层。`]})]}),(0,B.jsxs)(`section`,{className:`frontier__stats`,"aria-label":`前沿科普选题统计`,children:[(0,B.jsxs)(`div`,{className:`frontier__stat`,children:[(0,B.jsx)(`b`,{children:Yu.directions}),(0,B.jsx)(`span`,{children:`方向`})]}),(0,B.jsxs)(`div`,{className:`frontier__stat`,children:[(0,B.jsx)(`b`,{children:Yu.topics}),(0,B.jsx)(`span`,{children:`选题`})]}),(0,B.jsxs)(`div`,{className:`frontier__stat is-linked`,children:[(0,B.jsx)(`b`,{children:Yu.withNotes}),(0,B.jsx)(`span`,{children:`已关联实操笔记`})]}),(0,B.jsxs)(`div`,{className:`frontier__stat`,children:[(0,B.jsx)(`b`,{children:Yu.linkedNotes}),(0,B.jsx)(`span`,{children:`篇站内笔记`})]}),(0,B.jsxs)(`div`,{className:`frontier__bar`,"aria-hidden":`true`,children:[(0,B.jsx)(`span`,{className:`frontier__bar-seg`,style:{flex:Yu.withNotes}}),(0,B.jsx)(`span`,{className:`frontier__bar-empty`,style:{flex:Yu.topics-Yu.withNotes}})]})]}),(0,B.jsxs)(`div`,{className:`frontier__toolbar`,children:[(0,B.jsxs)(`div`,{className:`frontier__filters`,role:`group`,"aria-label":`按方向筛选`,children:[(0,B.jsxs)(`button`,{type:`button`,className:`frontier__filter${r===`all`?` is-active`:``}`,"aria-pressed":r===`all`,onClick:()=>a(`all`),children:[`全部 `,(0,B.jsx)(`span`,{children:Yu.topics})]}),Gu.map(e=>(0,B.jsxs)(`button`,{type:`button`,className:`frontier__filter${r===e.slug?` is-active`:``}`,"aria-pressed":r===e.slug,onClick:()=>a(e.slug),children:[e.name,` `,(0,B.jsx)(`span`,{children:e.topics.length})]},e.slug))]}),(0,B.jsx)(`span`,{className:`frontier__filter-hint`,children:r===`all`?`六个方向全部展开`:`筛选状态记录在 URL 中，后退可恢复`})]}),(0,B.jsx)(`div`,{id:`frontier-directions`,className:`frontier__directions`,children:i.map(e=>(0,B.jsx)(ZS,{direction:e},e.slug))}),(0,B.jsxs)(`section`,{className:`frontier__usage`,"aria-labelledby":`frontier-usage-title`,children:[(0,B.jsx)(`h3`,{className:`frontier__usage-title`,id:`frontier-usage-title`,children:`怎么用这份拓展内容`}),(0,B.jsx)(`ul`,{className:`frontier__usage-list`,children:qu.map(e=>(0,B.jsxs)(`li`,{children:[(0,B.jsx)(`strong`,{children:e.term}),`：`,qS(e.text)]},e.term))}),(0,B.jsx)(`p`,{className:`frontier__usage-note`,children:`原文末尾另提议「整理成 Markdown 文档 / 挑一个方向写完整范文」，本页已把内容落进网站，故未再生成独立文档。`})]}),(0,B.jsx)(z,{className:`frontier__back`,to:`/archive`,children:`← 查看全部笔记`})]})]})})}function $S(){let{id:e}=ft(),{articles:t,loading:n,error:r}=dl(),i=qn(),a=(0,v.useMemo)(()=>t.find(t=>t.id===e||t.slug===e),[t,e]),o=a?t.findIndex(e=>e.id===a.id):-1,[s,c]=(0,v.useState)(0);(0,v.useEffect)(()=>{document.title=a?`${a.title} - 生物启扉协会`:n?`新闻详情 - 生物启扉协会`:`新闻未找到 - 生物启扉协会`},[a,n]),(0,v.useEffect)(()=>{if(!a)return;let e=!0;return ul(a.id).then(t=>{e&&t&&c(1)}).catch(()=>void 0),()=>{e=!1}},[a]);let l=a?ml(a):`leaf`,u=o>0?t[o-1]:void 0,d=o>=0&&o<t.length-1?t[o+1]:void 0;return(0,B.jsxs)(`div`,{className:`qif-news-detail`,children:[(0,B.jsx)(Fc,{mode:`subpage`}),(0,B.jsx)(vu,{}),(0,B.jsx)(yu,{items:[{label:`首页`,to:`/`},{label:`启扉快讯`,anchor:`news`},{label:`正文`}]}),(0,B.jsx)(`main`,{className:`qif-news-detail__main`,children:n?(0,B.jsxs)(`div`,{className:`qif-empty qif-news-detail__state`,children:[(0,B.jsx)(`h2`,{children:`正在调焦`}),(0,B.jsx)(`p`,{children:`正在连接标本库，请稍候。`})]}):r||!a?(0,B.jsxs)(`div`,{className:`qif-news-detail__missing`,children:[(0,B.jsx)(`h1`,{className:`qif-news-detail__missing-title`,children:`新闻未找到`}),(0,B.jsx)(`p`,{className:`qif-news-detail__missing-text`,children:r?`标本库暂时不可用`:`这篇新闻可能尚未发布、已经归档，或者链接有误。`}),(0,B.jsx)(`a`,{className:`qif-news-detail__back`,href:`#/`,onClick:i(`news`),children:`返回启扉快讯`})]}):(0,B.jsxs)(`article`,{className:`qif-news-detail__article`,children:[(0,B.jsxs)(`header`,{children:[(0,B.jsxs)(`p`,{className:`qif-news-detail__kicker`,style:{color:hl[l].hex},children:[a.category,` · DOC-`,a.id.padStart(3,`0`)]}),(0,B.jsx)(`h1`,{className:`qif-news-detail__title`,children:a.title}),(0,B.jsxs)(`p`,{className:`qif-news-detail__meta`,children:[(0,B.jsxs)(`time`,{dateTime:a.date,children:[`发布 `,a.date.replaceAll(`-`,`.`)]}),(0,B.jsxs)(`span`,{children:[`来源 `,a.source]}),(0,B.jsxs)(`span`,{children:[`浏览 `,a.views+s]})]}),(0,B.jsx)(Il,{className:`qif-news-detail__scale`})]}),a.summary&&(0,B.jsxs)(`section`,{className:`qif-news-detail__summary`,children:[(0,B.jsx)(`p`,{className:`qif-news-detail__summary-label`,children:`摘要 · ABSTRACT`}),(0,B.jsx)(`p`,{className:`qif-news-detail__summary-text`,children:a.summary})]}),(0,B.jsxs)(`figure`,{className:`qif-news-detail__figure`,children:[(0,B.jsx)(`div`,{className:`qif-field-mask qif-news-detail__cover`,children:(0,B.jsx)(`img`,{src:a.image,alt:``})}),(0,B.jsx)(`figcaption`,{children:`FIG. A — 封面视野`})]}),(0,B.jsx)(`div`,{className:`qif-article-body`,dangerouslySetInnerHTML:{__html:a.contentHtml}}),(0,B.jsxs)(`div`,{className:`qif-specimen qif-news-detail__credit`,children:[`采集人 COLL. `,a.author,(0,B.jsx)(`br`,{}),`鉴定人 DET. `,a.editor,(0,B.jsx)(`br`,{}),`入库人 REG. `,a.reviewer]}),(0,B.jsxs)(`footer`,{className:`qif-news-detail__pager`,children:[u?(0,B.jsxs)(z,{className:`qif-news-detail__pager-link`,to:`/news/${encodeURIComponent(u.id)}`,children:[(0,B.jsx)(`small`,{children:`‹ 上一篇 PREV`}),(0,B.jsx)(`p`,{children:u.title})]}):(0,B.jsx)(`span`,{}),d&&(0,B.jsxs)(z,{className:`qif-news-detail__pager-link qif-news-detail__pager-link--next`,to:`/news/${encodeURIComponent(d.id)}`,children:[(0,B.jsx)(`small`,{children:`下一篇 NEXT ›`}),(0,B.jsx)(`p`,{children:d.title})]})]})]})})]})}function eC(){let[e]=An(),t=e.toString();return(0,B.jsx)(Pt,{to:t?`/popular?${t}`:`/popular`,replace:!0})}function tC(){return(0,B.jsxs)(wn,{children:[(0,B.jsx)(Wn,{}),(0,B.jsxs)(Lt,{children:[(0,B.jsx)(Ft,{path:`/`,element:(0,B.jsx)(_u,{})}),(0,B.jsx)(Ft,{path:`/about`,element:(0,B.jsx)(Ou,{})}),(0,B.jsx)(Ft,{path:`/studios`,element:(0,B.jsx)(ju,{})}),(0,B.jsx)(Ft,{path:`/join`,element:(0,B.jsx)(Mu,{})}),(0,B.jsx)(Ft,{path:`/science`,element:(0,B.jsx)(Ru,{})}),(0,B.jsx)(Ft,{path:`/events`,element:(0,B.jsx)(Vu,{})}),(0,B.jsx)(Ft,{path:`/popular`,element:(0,B.jsx)(QS,{})}),(0,B.jsx)(Ft,{path:`/hot`,element:(0,B.jsx)(Cf,{})}),(0,B.jsx)(Ft,{path:`/archive`,element:(0,B.jsx)(Mf,{})}),(0,B.jsx)(Ft,{path:`/favorites`,element:(0,B.jsx)(bS,{})}),(0,B.jsx)(Ft,{path:`/comments`,element:(0,B.jsx)(SS,{})}),(0,B.jsx)(Ft,{path:`/contribute`,element:(0,B.jsx)(wS,{})}),(0,B.jsx)(Ft,{path:`/roadmap`,element:(0,B.jsx)(HS,{})}),(0,B.jsx)(Ft,{path:`/frontier`,element:(0,B.jsx)(eC,{})}),(0,B.jsx)(Ft,{path:`/popular/:category/:title`,element:(0,B.jsx)(vS,{})}),(0,B.jsx)(Ft,{path:`/news/:id`,element:(0,B.jsx)($S,{})}),!1]})]})}(0,y.createRoot)(document.getElementById(`root`)).render((0,B.jsx)(v.StrictMode,{children:(0,B.jsx)(tC,{})}));