(function(){var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},u=(n,r,o)=>(o=n==null?{}:e(i(n)),l(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),d=e=>a.call(e,`module.exports`)?e[`module.exports`]:l(t({},`__esModule`,{value:!0}),e),f=s((e=>{var t=Symbol.for(`react.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.provider`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.iterator;function p(e){return typeof e!=`object`||!e?null:(e=f&&e[f]||e[`@@iterator`],typeof e==`function`?e:null)}var m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h=Object.assign,g={};function _(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}_.prototype.isReactComponent={},_.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},_.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function v(){}v.prototype=_.prototype;function y(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||m}var b=y.prototype=new v;b.constructor=y,h(b,_.prototype),b.isPureReactComponent=!0;var x=Array.isArray,S=Object.prototype.hasOwnProperty,C={current:null},w={key:!0,ref:!0,__self:!0,__source:!0};function T(e,n,r){var i,a={},o=null,s=null;if(n!=null)for(i in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(o=``+n.key),n)S.call(n,i)&&!w.hasOwnProperty(i)&&(a[i]=n[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps,c)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:t,type:e,key:o,ref:s,props:a,_owner:C.current}}function ee(e,n){return{$$typeof:t,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var E=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ie(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+re(c,0):a,x(o)?(i=``,e!=null&&(i=e.replace(E,`$&/`)+`/`),ie(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=ee(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(E,`$&/`)+`/`)+e)),r.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,x(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+re(s,l);c+=ie(s,r,i,u,o)}else if(u=p(e),typeof u==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+re(s,l++),c+=ie(s,r,i,u,o);else if(s===`object`)throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`);return c}function ae(e,t,n){if(e==null)return e;var r=[],i=0;return ie(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function oe(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var D={current:null},se={transition:null},O={ReactCurrentDispatcher:D,ReactCurrentBatchConfig:se,ReactCurrentOwner:C};function ce(){throw Error(`act(...) is not supported in production builds of React.`)}e.Children={map:ae,forEach:function(e,t,n){ae(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ae(e,function(){t++}),t},toArray:function(e){return ae(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}},e.Component=_,e.Fragment=r,e.Profiler=a,e.PureComponent=y,e.StrictMode=i,e.Suspense=l,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=O,e.act=ce,e.cloneElement=function(e,n,r){if(e==null)throw Error(`React.cloneElement(...): The argument must be a React element, but you passed `+e+`.`);var i=h({},e.props),a=e.key,o=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(o=n.ref,s=C.current),n.key!==void 0&&(a=``+n.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in n)S.call(n,l)&&!w.hasOwnProperty(l)&&(i[l]=n[l]===void 0&&c!==void 0?c[l]:n[l])}var l=arguments.length-2;if(l===1)i.children=r;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];i.children=c}return{$$typeof:t,type:e.type,key:a,ref:o,props:i,_owner:s}},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:o,_context:e},e.Consumer=e},e.createElement=T,e.createFactory=function(e){var t=T.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:oe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=se.transition;se.transition={};try{e()}finally{se.transition=t}},e.unstable_act=ce,e.useCallback=function(e,t){return D.current.useCallback(e,t)},e.useContext=function(e){return D.current.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e){return D.current.useDeferredValue(e)},e.useEffect=function(e,t){return D.current.useEffect(e,t)},e.useId=function(){return D.current.useId()},e.useImperativeHandle=function(e,t,n){return D.current.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return D.current.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return D.current.useLayoutEffect(e,t)},e.useMemo=function(e,t){return D.current.useMemo(e,t)},e.useReducer=function(e,t,n){return D.current.useReducer(e,t,n)},e.useRef=function(e){return D.current.useRef(e)},e.useState=function(e){return D.current.useState(e)},e.useSyncExternalStore=function(e,t,n){return D.current.useSyncExternalStore(e,t,n)},e.useTransition=function(){return D.current.useTransition()},e.version=`18.3.1`})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=typeof setTimeout==`function`?setTimeout:null,_=typeof clearTimeout==`function`?clearTimeout:null,v=typeof setImmediate<`u`?setImmediate:null;typeof navigator<`u`&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function b(e){if(h=!1,y(e),!m){if(n(c)!==null)m=!0,ae(x);else{var t=n(l);t!==null&&oe(b,t.startTime-e)}}}function x(t,i){m=!1,h&&(h=!1,_(w),w=-1),p=!0;var a=f;try{for(y(i),d=n(c);d!==null&&(!(d.expirationTime>i)||t&&!te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?d.callback=s:d===n(c)&&r(c),y(i)}else r(c);d=n(c)}if(d!==null)var u=!0;else{var g=n(l);g!==null&&oe(b,g.startTime-i),u=!1}return u}finally{d=null,f=a,p=!1}}var S=!1,C=null,w=-1,T=5,ee=-1;function te(){return!(e.unstable_now()-ee<T)}function ne(){if(C!==null){var t=e.unstable_now();ee=t;var n=!0;try{n=C(!0,t)}finally{n?E():(S=!1,C=null)}}else S=!1}var E;if(typeof v==`function`)E=function(){v(ne)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=ne,E=function(){ie.postMessage(null)}}else E=function(){g(ne,0)};function ae(e){C=e,S||(S=!0,E())}function oe(t,n){w=g(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){m||p||(m=!0,ae(x))},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):T=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(_(w),w=-1):h=!0,oe(b,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ae(x))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),h=s(((e,t)=>{t.exports=m()})),g=s((e=>{var t=p(),n=h();function r(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var i=new Set,a={};function o(e,t){s(e,t),s(e+`Capture`,t)}function s(e,t){for(a[e]=t,e=0;e<t.length;e++)i.add(t[e])}var c=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,l=Object.prototype.hasOwnProperty,u=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,d={},f={};function m(e){return l.call(f,e)?!0:l.call(d,e)?!1:u.test(e)?f[e]=!0:(d[e]=!0,!1)}function g(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5),e!==`data-`&&e!==`aria-`):!n.acceptsBooleans;default:return!1}}function _(e,t,n,r){if(t==null||g(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function v(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var y={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){y[e]=new v(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];y[t]=new v(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){y[e]=new v(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){y[e]=new v(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){y[e]=new v(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){y[e]=new v(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){y[e]=new v(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){y[e]=new v(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){y[e]=new v(e,5,!1,e.toLowerCase(),null,!1,!1)});var b=/[\-:]([a-z])/g;function x(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(b,x);y[t]=new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!1,!1)}),y.xlinkHref=new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){y[e]=new v(e,1,!1,e.toLowerCase(),null,!0,!0)});function S(e,t,n,r){var i=y.hasOwnProperty(t)?y[t]:null;(i===null?r||!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`:i.type!==0)&&(_(t,n,i,r)&&(n=null),r||i===null?m(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type!==3&&``:n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var C=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,w=Symbol.for(`react.element`),T=Symbol.for(`react.portal`),ee=Symbol.for(`react.fragment`),te=Symbol.for(`react.strict_mode`),ne=Symbol.for(`react.profiler`),E=Symbol.for(`react.provider`),re=Symbol.for(`react.context`),ie=Symbol.for(`react.forward_ref`),ae=Symbol.for(`react.suspense`),oe=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),se=Symbol.for(`react.lazy`),O=Symbol.for(`react.offscreen`),ce=Symbol.iterator;function le(e){return typeof e!=`object`||!e?null:(e=ce&&e[ce]||e[`@@iterator`],typeof e==`function`?e:null)}var k=Object.assign,ue;function de(e){if(ue===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ue=t&&t[1]||``}return`
`+ue+e}var fe=!1;function pe(e,t){if(!e||fe)return``;fe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t){if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}}else{try{throw Error()}catch(e){r=e}e()}}catch(t){if(t&&r&&typeof t.stack==`string`){for(var i=t.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var c=`
`+i[o].replace(` at new `,` at `);return e.displayName&&c.includes(`<anonymous>`)&&(c=c.replace(`<anonymous>`,e.displayName)),c}while(1<=o&&0<=s);break}}}finally{fe=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?de(e):``}function me(e){switch(e.tag){case 5:return de(e.type);case 16:return de(`Lazy`);case 13:return de(`Suspense`);case 19:return de(`SuspenseList`);case 0:case 2:case 15:return e=pe(e.type,!1),e;case 11:return e=pe(e.type.render,!1),e;case 1:return e=pe(e.type,!0),e;default:return``}}function he(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ee:return`Fragment`;case T:return`Portal`;case ne:return`Profiler`;case te:return`StrictMode`;case ae:return`Suspense`;case oe:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case re:return(e.displayName||`Context`)+`.Consumer`;case E:return(e._context.displayName||`Context`)+`.Provider`;case ie:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?he(e.type)||`Memo`:t;case se:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}function ge(e){var t=e.type;switch(e.tag){case 24:return`Cache`;case 9:return(t.displayName||`Context`)+`.Consumer`;case 10:return(t._context.displayName||`Context`)+`.Provider`;case 18:return`DehydratedFragment`;case 11:return e=t.render,e=e.displayName||e.name||``,t.displayName||(e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case 7:return`Fragment`;case 5:return t;case 4:return`Portal`;case 3:return`Root`;case 6:return`Text`;case 16:return he(t);case 8:return t===te?`StrictMode`:`Mode`;case 22:return`Offscreen`;case 12:return`Profiler`;case 21:return`Scope`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 25:return`TracingMarker`;case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t==`function`)return t.displayName||t.name||null;if(typeof t==`string`)return t}return null}function _e(e){switch(typeof e){case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function ve(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ye(e){var t=ve(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function be(e){e._valueTracker||=ye(e)}function xe(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ve(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Se(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ce(e,t){var n=t.checked;return k({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function we(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=_e(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function Te(e,t){t=t.checked,t!=null&&S(e,`checked`,t,!1)}function Ee(e,t){Te(e,t);var n=_e(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?Oe(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&Oe(e,t.type,_e(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function De(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function Oe(e,t,n){(t!==`number`||Se(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}var ke=Array.isArray;function Ae(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+_e(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function je(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(r(91));return k({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function Me(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(r(92));if(ke(n)){if(1<n.length)throw Error(r(93));n=n[0]}t=n}t??=``,n=t}e._wrapperState={initialValue:_e(n)}}function Ne(e,t){var n=_e(t.value),r=_e(t.defaultValue);n!=null&&(n=``+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function Pe(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}function Fe(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function Ie(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?Fe(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var Le,Re=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==`http://www.w3.org/2000/svg`||`innerHTML`in e)e.innerHTML=t;else{for(Le||=document.createElement(`div`),Le.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=Le.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ze(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(Be).forEach(function(e){Ve.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Be[t]=Be[e]})});function He(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||Be.hasOwnProperty(e)&&Be[e]?(``+t).trim():t+`px`}function Ue(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=He(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var We=k({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ge(e,t){if(t){if(We[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(r(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(r(60));if(typeof t.dangerouslySetInnerHTML!=`object`||!(`__html`in t.dangerouslySetInnerHTML))throw Error(r(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(r(62))}}function Ke(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var qe=null;function Je(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ye=null,Xe=null,Ze=null;function Qe(e){if(e=Gi(e)){if(typeof Ye!=`function`)throw Error(r(280));var t=e.stateNode;t&&(t=qi(t),Ye(e.stateNode,e.type,t))}}function $e(e){Xe?Ze?Ze.push(e):Ze=[e]:Xe=e}function A(){if(Xe){var e=Xe,t=Ze;if(Ze=Xe=null,Qe(e),t)for(e=0;e<t.length;e++)Qe(t[e])}}function et(e,t){return e(t)}function tt(){}var nt=!1;function rt(e,t,n){if(nt)return e(t,n);nt=!0;try{return et(e,t,n)}finally{nt=!1,(Xe!==null||Ze!==null)&&(tt(),A())}}function it(e,t){var n=e.stateNode;if(n===null)return null;var i=qi(n);if(i===null)return null;n=i[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(i=!i.disabled)||(e=e.type,i=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!i;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(r(231,t,typeof n));return n}var at=!1;if(c)try{var ot={};Object.defineProperty(ot,"passive",{get:function(){at=!0}}),window.addEventListener(`test`,ot,ot),window.removeEventListener(`test`,ot,ot)}catch{at=!1}function st(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var ct=!1,lt=null,ut=!1,dt=null,ft={onError:function(e){ct=!0,lt=e}};function pt(e,t,n,r,i,a,o,s,c){ct=!1,lt=null,st.apply(ft,arguments)}function mt(e,t,n,i,a,o,s,c,l){if(pt.apply(this,arguments),ct){if(ct){var u=lt;ct=!1,lt=null}else throw Error(r(198));ut||(ut=!0,dt=u)}}function ht(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function gt(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _t(e){if(ht(e)!==e)throw Error(r(188))}function vt(e){var t=e.alternate;if(!t){if(t=ht(e),t===null)throw Error(r(188));return t===e?e:null}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return _t(a),e;if(o===i)return _t(a),t;o=o.sibling}throw Error(r(188))}if(n.return!==i.return)n=a,i=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,i=o;break}if(c===i){s=!0,i=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,i=a;break}if(c===i){s=!0,i=o,n=a;break}c=c.sibling}if(!s)throw Error(r(189))}}if(n.alternate!==i)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function yt(e){return e=vt(e),e===null?null:bt(e)}function bt(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bt(e);if(t!==null)return t;e=e.sibling}return null}var xt=n.unstable_scheduleCallback,St=n.unstable_cancelCallback,Ct=n.unstable_shouldYield,wt=n.unstable_requestPaint,j=n.unstable_now,Tt=n.unstable_getCurrentPriorityLevel,Et=n.unstable_ImmediatePriority,Dt=n.unstable_UserBlockingPriority,Ot=n.unstable_NormalPriority,kt=n.unstable_LowPriority,At=n.unstable_IdlePriority,jt=null,Mt=null;function Nt(e){if(Mt&&typeof Mt.onCommitFiberRoot==`function`)try{Mt.onCommitFiberRoot(jt,e,void 0,(e.current.flags&128)==128)}catch{}}var Pt=Math.clz32?Math.clz32:Lt,Ft=Math.log,It=Math.LN2;function Lt(e){return e>>>=0,e===0?32:31-(Ft(e)/It|0)|0}var Rt=64,zt=4194304;function Bt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vt(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~i;s===0?(a&=o,a!==0&&(r=Bt(a))):r=Bt(s)}else o=n&~i,o===0?a!==0&&(r=Bt(a)):r=Bt(o);if(r===0)return 0;if(t!==0&&t!==r&&(t&i)===0&&(i=r&-r,a=t&-t,i>=a||i===16&&a&4194240))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Pt(t),i=1<<n,r|=e[n],t&=~i;return r}function Ht(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ut(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-Pt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function Wt(e){return e=e.pendingLanes&-1073741825,e===0?e&1073741824?1073741824:0:e}function Gt(){var e=Rt;return Rt<<=1,!(Rt&4194240)&&(Rt=64),e}function Kt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function qt(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Pt(t),e[t]=n}function Jt(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Pt(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function Yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Pt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var M=0;function Xt(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Zt,Qt,$t,en,tn,nn=!1,rn=[],an=null,on=null,sn=null,cn=new Map,ln=new Map,un=[],dn=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function fn(e,t){switch(e){case`focusin`:case`focusout`:an=null;break;case`dragenter`:case`dragleave`:on=null;break;case`mouseover`:case`mouseout`:sn=null;break;case`pointerover`:case`pointerout`:cn.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:ln.delete(t.pointerId)}}function pn(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Gi(t),t!==null&&Qt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function mn(e,t,n,r,i){switch(t){case`focusin`:return an=pn(an,e,t,n,r,i),!0;case`dragenter`:return on=pn(on,e,t,n,r,i),!0;case`mouseover`:return sn=pn(sn,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return cn.set(a,pn(cn.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,ln.set(a,pn(ln.get(a)||null,e,t,n,r,i)),!0}return!1}function hn(e){var t=Wi(e.target);if(t!==null){var n=ht(t);if(n!==null){if(t=n.tag,t===13){if(t=gt(n),t!==null){e.blockedOn=t,tn(e.priority,function(){$t(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dn(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);qe=r,n.target.dispatchEvent(r),qe=null}else return t=Gi(n),t!==null&&Qt(t),e.blockedOn=n,!1;t.shift()}return!0}function _n(e,t,n){gn(e)&&n.delete(t)}function vn(){nn=!1,an!==null&&gn(an)&&(an=null),on!==null&&gn(on)&&(on=null),sn!==null&&gn(sn)&&(sn=null),cn.forEach(_n),ln.forEach(_n)}function yn(e,t){e.blockedOn===t&&(e.blockedOn=null,nn||(nn=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,vn)))}function bn(e){function t(t){return yn(t,e)}if(0<rn.length){yn(rn[0],e);for(var n=1;n<rn.length;n++){var r=rn[n];r.blockedOn===e&&(r.blockedOn=null)}}for(an!==null&&yn(an,e),on!==null&&yn(on,e),sn!==null&&yn(sn,e),cn.forEach(t),ln.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)hn(n),n.blockedOn===null&&un.shift()}var xn=C.ReactCurrentBatchConfig,Sn=!0;function Cn(e,t,n,r){var i=M,a=xn.transition;xn.transition=null;try{M=1,Tn(e,t,n,r)}finally{M=i,xn.transition=a}}function wn(e,t,n,r){var i=M,a=xn.transition;xn.transition=null;try{M=4,Tn(e,t,n,r)}finally{M=i,xn.transition=a}}function Tn(e,t,n,r){if(Sn){var i=Dn(e,t,n,r);if(i===null)_i(e,t,r,En,n),fn(e,r);else if(mn(i,e,t,n,r))r.stopPropagation();else if(fn(e,r),t&4&&-1<dn.indexOf(e)){for(;i!==null;){var a=Gi(i);if(a!==null&&Zt(a),a=Dn(e,t,n,r),a===null&&_i(e,t,r,En,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else _i(e,t,r,null,n)}}var En=null;function Dn(e,t,n,r){if(En=null,e=Je(r),e=Wi(e),e!==null){if(t=ht(e),t===null)e=null;else if(n=t.tag,n===13){if(e=gt(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}return En=e,null}function On(e){switch(e){case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 1;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`toggle`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 4;case`message`:switch(Tt()){case Et:return 1;case Dt:return 4;case Ot:case kt:return 16;case At:return 536870912;default:return 16}default:return 16}}var kn=null,An=null,jn=null;function Mn(){if(jn)return jn;var e,t=An,n=t.length,r,i=`value`in kn?kn.value:kn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return jn=i.slice(e,1<r?1-r:void 0)}function Nn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pn(){return!0}function Fn(){return!1}function In(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Pn:Fn,this.isPropagationStopped=Fn,this}return k(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Pn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Pn)},persist:function(){},isPersistent:Pn}),t}var Ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rn=In(Ln),zn=k({},Ln,{view:0,detail:0}),Bn=In(zn),Vn,N,Hn,Un=k({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:er,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Hn&&(Hn&&e.type===`mousemove`?(Vn=e.screenX-Hn.screenX,N=e.screenY-Hn.screenY):N=Vn=0,Hn=e),Vn)},movementY:function(e){return`movementY`in e?e.movementY:N}}),Wn=In(Un),Gn=In(k({},Un,{dataTransfer:0})),Kn=In(k({},zn,{relatedTarget:0})),qn=In(k({},Ln,{animationName:0,elapsedTime:0,pseudoElement:0})),Jn=In(k({},Ln,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Yn=In(k({},Ln,{data:0})),Xn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Zn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Qn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function $n(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qn[e])?!!t[e]:!1}function er(){return $n}var tr=In(k({},zn,{key:function(e){if(e.key){var t=Xn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Nn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Zn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:er,charCode:function(e){return e.type===`keypress`?Nn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Nn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),nr=In(k({},Un,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),rr=In(k({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:er})),ir=In(k({},Ln,{propertyName:0,elapsedTime:0,pseudoElement:0})),ar=In(k({},Un,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),or=[9,13,27,32],sr=c&&`CompositionEvent`in window,cr=null;c&&`documentMode`in document&&(cr=document.documentMode);var lr=c&&`TextEvent`in window&&!cr,ur=c&&(!sr||cr&&8<cr&&11>=cr),dr=` `,fr=!1;function P(e,t){switch(e){case`keyup`:return or.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function pr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var F=!1;function mr(e,t){switch(e){case`compositionend`:return pr(t);case`keypress`:return t.which===32?(fr=!0,dr):null;case`textInput`:return e=t.data,e===dr&&fr?null:e;default:return null}}function hr(e,t){if(F)return e===`compositionend`||!sr&&P(e,t)?(e=Mn(),jn=An=kn=null,F=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ur&&t.locale!==`ko`?null:t.data;default:return null}}var gr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _r(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!gr[e.type]:t===`textarea`}function vr(e,t,n,r){$e(r),t=yi(t,`onChange`),0<t.length&&(n=new Rn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var yr=null,br=null;function xr(e){fi(e,0)}function Sr(e){if(xe(Ki(e)))return e}function Cr(e,t){if(e===`change`)return t}var wr=!1;if(c){var Tr;if(c){var Er=`oninput`in document;if(!Er){var Dr=document.createElement(`div`);Dr.setAttribute(`oninput`,`return;`),Er=typeof Dr.oninput==`function`}Tr=Er}else Tr=!1;wr=Tr&&(!document.documentMode||9<document.documentMode)}function Or(){yr&&(yr.detachEvent(`onpropertychange`,kr),br=yr=null)}function kr(e){if(e.propertyName===`value`&&Sr(br)){var t=[];vr(t,br,e,Je(e)),rt(xr,t)}}function Ar(e,t,n){e===`focusin`?(Or(),yr=t,br=n,yr.attachEvent(`onpropertychange`,kr)):e===`focusout`&&Or()}function jr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Sr(br)}function Mr(e,t){if(e===`click`)return Sr(t)}function Nr(e,t){if(e===`input`||e===`change`)return Sr(t)}function Pr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Fr=typeof Object.is==`function`?Object.is:Pr;function Ir(e,t){if(Fr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!l.call(t,i)||!Fr(e[i],t[i]))return!1}return!0}function Lr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rr(e,t){var n=Lr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Lr(n)}}function zr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Br(){for(var e=window,t=Se();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Se(e.document)}return t}function Vr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}function Hr(e){var t=Br(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&zr(n.ownerDocument.documentElement,n)){if(r!==null&&Vr(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),`selectionStart`in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Rr(n,a);var o=Rr(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus==`function`&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ur=c&&`documentMode`in document&&11>=document.documentMode,Wr=null,Gr=null,Kr=null,qr=!1;function Jr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qr||Wr==null||Wr!==Se(r)||(r=Wr,`selectionStart`in r&&Vr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Kr&&Ir(Kr,r)||(Kr=r,r=yi(Gr,`onSelect`),0<r.length&&(t=new Rn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Wr)))}function Yr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Xr={animationend:Yr(`Animation`,`AnimationEnd`),animationiteration:Yr(`Animation`,`AnimationIteration`),animationstart:Yr(`Animation`,`AnimationStart`),transitionend:Yr(`Transition`,`TransitionEnd`)},Zr={},Qr={};c&&(Qr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),`TransitionEvent`in window||delete Xr.transitionend.transition);function $r(e){if(Zr[e])return Zr[e];if(!Xr[e])return e;var t=Xr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Qr)return Zr[e]=t[n];return e}var ei=$r(`animationend`),ti=$r(`animationiteration`),ni=$r(`animationstart`),ri=$r(`transitionend`),ii=new Map,ai=`abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);function oi(e,t){ii.set(e,t),o(t,[e])}for(var si=0;si<ai.length;si++){var ci=ai[si];oi(ci.toLowerCase(),`on`+(ci[0].toUpperCase()+ci.slice(1)))}oi(ei,`onAnimationEnd`),oi(ti,`onAnimationIteration`),oi(ni,`onAnimationStart`),oi(`dblclick`,`onDoubleClick`),oi(`focusin`,`onFocus`),oi(`focusout`,`onBlur`),oi(ri,`onTransitionEnd`),s(`onMouseEnter`,[`mouseout`,`mouseover`]),s(`onMouseLeave`,[`mouseout`,`mouseover`]),s(`onPointerEnter`,[`pointerout`,`pointerover`]),s(`onPointerLeave`,[`pointerout`,`pointerover`]),o(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),o(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),o(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),o(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),o(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var li=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),ui=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(li));function di(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,mt(r,t,void 0,e),e.currentTarget=null}function fi(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;di(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;di(i,s,l),a=c}}}if(ut)throw e=dt,ut=!1,dt=null,e}function I(e,t){var n=t[Vi];n===void 0&&(n=t[Vi]=new Set);var r=e+`__bubble`;n.has(r)||(gi(t,e,2,!1),n.add(r))}function pi(e,t,n){var r=0;t&&(r|=4),gi(n,e,r,t)}var mi=`_reactListening`+Math.random().toString(36).slice(2);function hi(e){if(!e[mi]){e[mi]=!0,i.forEach(function(t){t!==`selectionchange`&&(ui.has(t)||pi(t,!1,e),pi(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mi]||(t[mi]=!0,pi(`selectionchange`,!1,t))}}function gi(e,t,n,r){switch(On(t)){case 1:var i=Cn;break;case 4:i=wn;break;default:i=Tn}n=i.bind(null,t,n,e),i=void 0,!at||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function _i(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Wi(s),o===null)return;if(c=o.tag,c===5||c===6){r=a=o;continue a}s=s.parentNode}}r=r.return}rt(function(){var r=a,i=Je(n),o=[];a:{var s=ii.get(e);if(s!==void 0){var c=Rn,l=e;switch(e){case`keypress`:if(Nn(n)===0)break a;case`keydown`:case`keyup`:c=tr;break;case`focusin`:l=`focus`,c=Kn;break;case`focusout`:l=`blur`,c=Kn;break;case`beforeblur`:case`afterblur`:c=Kn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Wn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Gn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=rr;break;case ei:case ti:case ni:c=qn;break;case ri:c=ir;break;case`scroll`:c=Bn;break;case`wheel`:c=ar;break;case`copy`:case`cut`:case`paste`:c=Jn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=nr}var u=!!(t&4),d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=it(p,f),h!=null&&u.push(vi(p,h,m)))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==qe&&(l=n.relatedTarget||n.fromElement)&&(Wi(l)||l[Bi]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Wi(l):null,l!==null&&(d=ht(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=Wn,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=nr,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:Ki(c),m=l==null?s:Ki(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,Wi(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)b:{for(u=c,f=l,p=0,m=u;m;m=bi(m))p++;for(m=0,h=f;h;h=bi(h))m++;for(;0<p-m;)u=bi(u),p--;for(;0<m-p;)f=bi(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break b;u=bi(u),f=bi(f)}u=null}else u=null;c!==null&&xi(o,s,c,u,!1),l!==null&&d!==null&&xi(o,d,l,u,!0)}}a:{if(s=r?Ki(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var g=Cr;else if(_r(s)){if(wr)g=Nr;else{g=jr;var _=Ar}}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=Mr);if(g&&=g(e,r)){vr(o,g,n,i);break a}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&Oe(s,`number`,s.value)}switch(_=r?Ki(r):window,e){case`focusin`:(_r(_)||_.contentEditable===`true`)&&(Wr=_,Gr=r,Kr=null);break;case`focusout`:Kr=Gr=Wr=null;break;case`mousedown`:qr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:qr=!1,Jr(o,n,i);break;case`selectionchange`:if(Ur)break;case`keydown`:case`keyup`:Jr(o,n,i)}var v;if(sr)b:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break b;case`compositionend`:y=`onCompositionEnd`;break b;case`compositionupdate`:y=`onCompositionUpdate`;break b}y=void 0}else F?P(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(ur&&n.locale!==`ko`&&(F||y!==`onCompositionStart`?y===`onCompositionEnd`&&F&&(v=Mn()):(kn=i,An=`value`in kn?kn.value:kn.textContent,F=!0)),_=yi(r,y),0<_.length&&(y=new Yn(y,e,null,n,i),o.push({event:y,listeners:_}),v?y.data=v:(v=pr(n),v!==null&&(y.data=v)))),(v=lr?mr(e,n):hr(e,n))&&(r=yi(r,`onBeforeInput`),0<r.length&&(i=new Yn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}fi(o,t)})}function vi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function yi(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=it(e,n),a!=null&&r.unshift(vi(e,a,i)),a=it(e,t),a!=null&&r.push(vi(e,a,i))),e=e.return}return r}function bi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function xi(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=it(n,a),c!=null&&o.unshift(vi(n,c,s))):i||(c=it(n,a),c!=null&&o.push(vi(n,c,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Si=/\r\n?/g,Ci=/\u0000|\uFFFD/g;function wi(e){return(typeof e==`string`?e:``+e).replace(Si,`
`).replace(Ci,``)}function Ti(e,t,n){if(t=wi(t),wi(e)!==t&&n)throw Error(r(425))}function L(){}var Ei=null,Di=null;function Oi(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ki=typeof setTimeout==`function`?setTimeout:void 0,Ai=typeof clearTimeout==`function`?clearTimeout:void 0,ji=typeof Promise==`function`?Promise:void 0,Mi=typeof queueMicrotask==`function`?queueMicrotask:ji===void 0?ki:function(e){return ji.resolve(null).then(e).catch(Ni)};function Ni(e){setTimeout(function(){throw e})}function Pi(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`){if(r===0){e.removeChild(i),bn(t);return}r--}else n!==`$`&&n!==`$?`&&n!==`$!`||r++}n=i}while(n);bn(t)}function Fi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`)break;if(t===`/$`)return null}}return e}function Ii(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var Li=Math.random().toString(36).slice(2),Ri=`__reactFiber$`+Li,zi=`__reactProps$`+Li,Bi=`__reactContainer$`+Li,Vi=`__reactEvents$`+Li,Hi=`__reactListeners$`+Li,Ui=`__reactHandles$`+Li;function Wi(e){var t=e[Ri];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Bi]||n[Ri]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ii(e);e!==null;){if(n=e[Ri])return n;e=Ii(e)}return t}e=n,n=e.parentNode}return null}function Gi(e){return e=e[Ri]||e[Bi],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ki(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(r(33))}function qi(e){return e[zi]||null}var Ji=[],Yi=-1;function Xi(e){return{current:e}}function R(e){0>Yi||(e.current=Ji[Yi],Ji[Yi]=null,Yi--)}function z(e,t){Yi++,Ji[Yi]=e.current,e.current=t}var Zi={},Qi=Xi(Zi),$i=Xi(!1),ea=Zi;function ta(e,t){var n=e.type.contextTypes;if(!n)return Zi;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function na(e){return e=e.childContextTypes,e!=null}function ra(){R($i),R(Qi)}function ia(e,t,n){if(Qi.current!==Zi)throw Error(r(168));z(Qi,t),z($i,n)}function aa(e,t,n){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!=`function`)return n;for(var a in i=i.getChildContext(),i)if(!(a in t))throw Error(r(108,ge(e)||`Unknown`,a));return k({},n,i)}function oa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Zi,ea=Qi.current,z(Qi,e),z($i,$i.current),!0}function sa(e,t,n){var i=e.stateNode;if(!i)throw Error(r(169));n?(e=aa(e,t,ea),i.__reactInternalMemoizedMergedChildContext=e,R($i),R(Qi),z(Qi,e)):R($i),z($i,n)}var ca=null,la=!1,ua=!1;function da(e){ca===null?ca=[e]:ca.push(e)}function fa(e){la=!0,da(e)}function pa(){if(!ua&&ca!==null){ua=!0;var e=0,t=M;try{var n=ca;for(M=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}ca=null,la=!1}catch(t){throw ca!==null&&(ca=ca.slice(e+1)),xt(Et,pa),t}finally{M=t,ua=!1}}return null}var ma=[],ha=0,ga=null,_a=0,va=[],ya=0,ba=null,xa=1,Sa=``;function Ca(e,t){ma[ha++]=_a,ma[ha++]=ga,ga=e,_a=t}function wa(e,t,n){va[ya++]=xa,va[ya++]=Sa,va[ya++]=ba,ba=e;var r=xa;e=Sa;var i=32-Pt(r)-1;r&=~(1<<i),n+=1;var a=32-Pt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,xa=1<<32-Pt(t)+i|n<<i|r,Sa=a+e}else xa=1<<a|n<<i|r,Sa=e}function Ta(e){e.return!==null&&(Ca(e,1),wa(e,1,0))}function Ea(e){for(;e===ga;)ga=ma[--ha],ma[ha]=null,_a=ma[--ha],ma[ha]=null;for(;e===ba;)ba=va[--ya],va[ya]=null,Sa=va[--ya],va[ya]=null,xa=va[--ya],va[ya]=null}var Da=null,B=null,V=!1,Oa=null;function ka(e,t){var n=Xl(5,null,null,0);n.elementType=`DELETED`,n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Aa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null&&(e.stateNode=t,Da=e,B=Fi(t.firstChild),!0);case 6:return t=e.pendingProps===``||t.nodeType!==3?null:t,t!==null&&(e.stateNode=t,Da=e,B=null,!0);case 13:return t=t.nodeType===8?t:null,t!==null&&(n=ba===null?null:{id:xa,overflow:Sa},e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Xl(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Da=e,B=null,!0);default:return!1}}function ja(e){return!!(e.mode&1)&&!(e.flags&128)}function Ma(e){if(V){var t=B;if(t){var n=t;if(!Aa(e,t)){if(ja(e))throw Error(r(418));t=Fi(n.nextSibling);var i=Da;t&&Aa(e,t)?ka(i,n):(e.flags=e.flags&-4097|2,V=!1,Da=e)}}else{if(ja(e))throw Error(r(418));e.flags=e.flags&-4097|2,V=!1,Da=e}}}function Na(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Da=e}function Pa(e){if(e!==Da)return!1;if(!V)return Na(e),V=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!==`head`&&t!==`body`&&!Oi(e.type,e.memoizedProps)),t&&=B){if(ja(e))throw Fa(),Error(r(418));for(;t;)ka(e,t),t=Fi(t.nextSibling)}if(Na(e),e.tag===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(r(317));a:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){B=Fi(e.nextSibling);break a}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}B=null}}else B=Da?Fi(e.stateNode.nextSibling):null;return!0}function Fa(){for(var e=B;e;)e=Fi(e.nextSibling)}function Ia(){B=Da=null,V=!1}function La(e){Oa===null?Oa=[e]:Oa.push(e)}var Ra=C.ReactCurrentBatchConfig;function za(e,t,n){if(e=n.ref,e!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(r(309));var i=n.stateNode}if(!i)throw Error(r(147,e));var a=i,o=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===o?t.ref:(t=function(e){var t=a.refs;e===null?delete t[o]:t[o]=e},t._stringRef=o,t)}if(typeof e!=`string`)throw Error(r(284));if(!n._owner)throw Error(r(290,e))}return e}function Ba(e,t){throw e=Object.prototype.toString.call(t),Error(r(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e))}function Va(e){var t=e._init;return t(e._payload)}function Ha(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function i(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=$l(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=2,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=2),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ru(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ee?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===se&&Va(i)===t.type)?(r=a(t,n.props),r.ref=za(e,t,n),r.return=e,r):(r=eu(n.type,n.key,n.props,null,e.mode,r),r.ref=za(e,t,n),r.return=e,r)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=iu(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=tu(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`)return t=ru(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=eu(t.type,t.key,t.props,null,e.mode,n),n.ref=za(e,null,t),n.return=e,n;case T:return t=iu(t,e.mode,n),t.return=e,t;case se:var r=t._init;return f(e,r(t._payload),n)}if(ke(t)||le(t))return t=tu(t,e.mode,n,null),t.return=e,t;Ba(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case T:return n.key===i?u(e,t,n,r):null;case se:return i=n._init,p(e,t,i(n._payload),r)}if(ke(n)||le(n))return i===null?d(e,t,n,r,null):null;Ba(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case T:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case se:var a=r._init;return m(e,t,n,a(r._payload),i)}if(ke(r)||le(r))return e=e.get(n)||null,d(t,e,r,i,null);Ba(t,r)}return null}function h(r,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(r,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(r,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(r,d),V&&Ca(r,h),l;if(d===null){for(;h<s.length;h++)d=f(r,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return V&&Ca(r,h),l}for(d=i(r,d);h<s.length;h++)g=m(d,r,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(r,e)}),V&&Ca(r,h),l}function g(a,s,c,l){var u=le(c);if(typeof u!=`function`)throw Error(r(150));if(c=u.call(c),c==null)throw Error(r(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),V&&Ca(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return V&&Ca(a,g),u}for(h=i(a,h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),V&&Ca(a,g),u}function _(e,r,i,o){if(typeof i==`object`&&i&&i.type===ee&&i.key===null&&(i=i.props.children),typeof i==`object`&&i){switch(i.$$typeof){case w:a:{for(var c=i.key,l=r;l!==null;){if(l.key===c){if(c=i.type,c===ee){if(l.tag===7){n(e,l.sibling),r=a(l,i.props.children),r.return=e,e=r;break a}}else if(l.elementType===c||typeof c==`object`&&c&&c.$$typeof===se&&Va(c)===l.type){n(e,l.sibling),r=a(l,i.props),r.ref=za(e,l,i),r.return=e,e=r;break a}n(e,l);break}t(e,l),l=l.sibling}i.type===ee?(r=tu(i.props.children,e.mode,o,i.key),r.return=e,e=r):(o=eu(i.type,i.key,i.props,null,e.mode,o),o.ref=za(e,r,i),o.return=e,e=o)}return s(e);case T:a:{for(l=i.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===i.containerInfo&&r.stateNode.implementation===i.implementation){n(e,r.sibling),r=a(r,i.children||[]),r.return=e,e=r;break a}n(e,r);break}t(e,r),r=r.sibling}r=iu(i,e.mode,o),r.return=e,e=r}return s(e);case se:return l=i._init,_(e,r,l(i._payload),o)}if(ke(i))return h(e,r,i,o);if(le(i))return g(e,r,i,o);Ba(e,i)}return typeof i==`string`&&i!==``||typeof i==`number`?(i=``+i,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,i),r.return=e,e=r):(n(e,r),r=ru(i,e.mode,o),r.return=e,e=r),s(e)):n(e,r)}return _}var Ua=Ha(!0),Wa=Ha(!1),Ga=Xi(null),Ka=null,qa=null,Ja=null;function Ya(){Ja=qa=Ka=null}function Xa(e){var t=Ga.current;R(Ga),e._currentValue=t}function Za(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Qa(e,t){Ka=e,Ja=qa=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Rs=!0),e.firstContext=null)}function $a(e){var t=e._currentValue;if(Ja!==e){if(e={context:e,memoizedValue:t,next:null},qa===null){if(Ka===null)throw Error(r(308));qa=e,Ka.dependencies={lanes:0,firstContext:e}}else qa=qa.next=e}return t}var eo=null;function to(e){eo===null?eo=[e]:eo.push(e)}function no(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,to(t)):(n.next=i.next,i.next=n),t.interleaved=n,ro(e,r)}function ro(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var io=!1;function ao(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function so(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,ro(e,n)}return i=r.interleaved,i===null?(t.next=t,to(r)):(t.next=i.next,i.next=t),r.interleaved=t,ro(e,n)}function lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194240)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Yt(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function fo(e,t,n,r){var i=e.updateQueue;io=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane,p=s.eventTime;if((r&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});a:{var m=e,h=s;switch(f=t,p=n,h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(p,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(p,d,f):m,f==null)break a;d=k({},d,f);break a;case 2:io=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=i.effects,f===null?i.effects=[s]:f.push(s))}else p={eventTime:p,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(1);if(u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);$c|=o,e.lanes=o,e.memoizedState=d}}function po(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],a=i.callback;if(a!==null){if(i.callback=null,i=n,typeof a!=`function`)throw Error(r(191,a));a.call(i)}}}var mo={},ho=Xi(mo),go=Xi(mo),_o=Xi(mo);function vo(e){if(e===mo)throw Error(r(174));return e}function yo(e,t){switch(z(_o,t),z(go,e),z(ho,mo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ie(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ie(t,e)}R(ho),z(ho,t)}function bo(){R(ho),R(go),R(_o)}function xo(e){vo(_o.current);var t=vo(ho.current),n=Ie(t,e.type);t!==n&&(z(go,e),z(ho,n))}function So(e){go.current===e&&(R(ho),R(go))}var H=Xi(0);function Co(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var wo=[];function To(){for(var e=0;e<wo.length;e++)wo[e]._workInProgressVersionPrimary=null;wo.length=0}var Eo=C.ReactCurrentDispatcher,Do=C.ReactCurrentBatchConfig,Oo=0,U=null,ko=null,Ao=null,jo=!1,Mo=!1,No=0,Po=0;function W(){throw Error(r(321))}function Fo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Fr(e[n],t[n]))return!1;return!0}function Io(e,t,n,i,a,o){if(Oo=o,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Eo.current=e===null||e.memoizedState===null?ys:bs,e=n(i,a),Mo){o=0;do{if(Mo=!1,No=0,25<=o)throw Error(r(301));o+=1,Ao=ko=null,t.updateQueue=null,Eo.current=xs,e=n(i,a)}while(Mo)}if(Eo.current=vs,t=ko!==null&&ko.next!==null,Oo=0,Ao=ko=U=null,jo=!1,t)throw Error(r(300));return e}function Lo(){var e=No!==0;return No=0,e}function Ro(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ao===null?U.memoizedState=Ao=e:Ao=Ao.next=e,Ao}function zo(){if(ko===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=ko.next;var t=Ao===null?U.memoizedState:Ao.next;if(t!==null)Ao=t,ko=e;else{if(e===null)throw Error(r(310));ko=e,e={memoizedState:ko.memoizedState,baseState:ko.baseState,baseQueue:ko.baseQueue,queue:ko.queue,next:null},Ao===null?U.memoizedState=Ao=e:Ao=Ao.next=e}return Ao}function Bo(e,t){return typeof t==`function`?t(e):t}function Vo(e){var t=zo(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=ko,a=i.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}i.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,i=i.baseState;var c=s=null,l=null,u=o;do{var d=u.lane;if((Oo&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:e(i,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=f,s=i):l=l.next=f,U.lanes|=d,$c|=d}u=u.next}while(u!==null&&u!==o);l===null?s=i:l.next=c,Fr(i,t.memoizedState)||(Rs=!0),t.memoizedState=i,t.baseState=s,t.baseQueue=l,n.lastRenderedState=i}if(e=n.interleaved,e!==null){a=e;do o=a.lane,U.lanes|=o,$c|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ho(e){var t=zo(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Fr(o,t.memoizedState)||(Rs=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,i]}function Uo(){}function Wo(e,t){var n=U,i=zo(),a=t(),o=!Fr(i.memoizedState,a);if(o&&(i.memoizedState=a,Rs=!0),i=i.queue,ns(qo.bind(null,n,i,e),[e]),i.getSnapshot!==t||o||Ao!==null&&Ao.memoizedState.tag&1){if(n.flags|=2048,Zo(9,Ko.bind(null,n,i,a,t),void 0,null),Kc===null)throw Error(r(349));Oo&30||Go(n,t,a)}return a}function Go(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ko(e,t,n,r){t.value=n,t.getSnapshot=r,Jo(t)&&Yo(e)}function qo(e,t,n){return n(function(){Jo(t)&&Yo(e)})}function Jo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fr(e,n)}catch{return!0}}function Yo(e){var t=ro(e,1);t!==null&&yl(t,e,1,-1)}function Xo(e){var t=Ro();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:e},t.queue=e,e=e.dispatch=ms.bind(null,U,e),[t.memoizedState,e]}function Zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Qo(){return zo().memoizedState}function $o(e,t,n,r){var i=Ro();U.flags|=e,i.memoizedState=Zo(1|t,n,void 0,r===void 0?null:r)}function es(e,t,n,r){var i=zo();r=r===void 0?null:r;var a=void 0;if(ko!==null){var o=ko.memoizedState;if(a=o.destroy,r!==null&&Fo(r,o.deps)){i.memoizedState=Zo(t,n,a,r);return}}U.flags|=e,i.memoizedState=Zo(1|t,n,a,r)}function ts(e,t){return $o(8390656,8,e,t)}function ns(e,t){return es(2048,8,e,t)}function rs(e,t){return es(4,2,e,t)}function is(e,t){return es(4,4,e,t)}function as(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function os(e,t,n){return n=n==null?null:n.concat([e]),es(4,4,as.bind(null,t,e),n)}function ss(){}function cs(e,t){var n=zo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Fo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ls(e,t){var n=zo();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Fo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function us(e,t,n){return Oo&21?(Fr(n,t)||(n=Gt(),U.lanes|=n,$c|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Rs=!0),e.memoizedState=n)}function ds(e,t){var n=M;M=n!==0&&4>n?n:4,e(!0);var r=Do.transition;Do.transition={};try{e(!1),t()}finally{M=n,Do.transition=r}}function fs(){return zo().memoizedState}function ps(e,t,n){var r=vl(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},hs(e))gs(t,n);else if(n=no(e,t,n,r),n!==null){var i=_l();yl(n,e,r,i),_s(n,t,r)}}function ms(e,t,n){var r=vl(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(hs(e))gs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Fr(s,o)){var c=t.interleaved;c===null?(i.next=i,to(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}n=no(e,t,i,r),n!==null&&(i=_l(),yl(n,e,r,i),_s(n,t,r))}}function hs(e){var t=e.alternate;return e===U||t!==null&&t===U}function gs(e,t){Mo=jo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _s(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Yt(e,n)}}var vs={readContext:$a,useCallback:W,useContext:W,useEffect:W,useImperativeHandle:W,useInsertionEffect:W,useLayoutEffect:W,useMemo:W,useReducer:W,useRef:W,useState:W,useDebugValue:W,useDeferredValue:W,useTransition:W,useMutableSource:W,useSyncExternalStore:W,useId:W,unstable_isNewReconciler:!1},ys={readContext:$a,useCallback:function(e,t){return Ro().memoizedState=[e,t===void 0?null:t],e},useContext:$a,useEffect:ts,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),$o(4194308,4,as.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $o(4194308,4,e,t)},useInsertionEffect:function(e,t){return $o(4,2,e,t)},useMemo:function(e,t){var n=Ro();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ro();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=ps.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Ro();return e={current:e},t.memoizedState=e},useState:Xo,useDebugValue:ss,useDeferredValue:function(e){return Ro().memoizedState=e},useTransition:function(){var e=Xo(!1),t=e[0];return e=ds.bind(null,e[1]),Ro().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var i=U,a=Ro();if(V){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),Kc===null)throw Error(r(349));Oo&30||Go(i,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ts(qo.bind(null,i,o,e),[e]),i.flags|=2048,Zo(9,Ko.bind(null,i,o,n,t),void 0,null),n},useId:function(){var e=Ro(),t=Kc.identifierPrefix;if(V){var n=Sa,r=xa;n=(r&~(1<<32-Pt(r)-1)).toString(32)+n,t=`:`+t+`R`+n,n=No++,0<n&&(t+=`H`+n.toString(32)),t+=`:`}else n=Po++,t=`:`+t+`r`+n.toString(32)+`:`;return e.memoizedState=t},unstable_isNewReconciler:!1},bs={readContext:$a,useCallback:cs,useContext:$a,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Vo,useRef:Qo,useState:function(){return Vo(Bo)},useDebugValue:ss,useDeferredValue:function(e){return us(zo(),ko.memoizedState,e)},useTransition:function(){return[Vo(Bo)[0],zo().memoizedState]},useMutableSource:Uo,useSyncExternalStore:Wo,useId:fs,unstable_isNewReconciler:!1},xs={readContext:$a,useCallback:cs,useContext:$a,useEffect:ns,useImperativeHandle:os,useInsertionEffect:rs,useLayoutEffect:is,useMemo:ls,useReducer:Ho,useRef:Qo,useState:function(){return Ho(Bo)},useDebugValue:ss,useDeferredValue:function(e){var t=zo();return ko===null?t.memoizedState=e:us(t,ko.memoizedState,e)},useTransition:function(){return[Ho(Bo)[0],zo().memoizedState]},useMutableSource:Uo,useSyncExternalStore:Wo,useId:fs,unstable_isNewReconciler:!1};function Ss(e,t){if(e&&e.defaultProps){for(var n in t=k({},t),e=e.defaultProps,e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Cs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:k({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ws={isMounted:function(e){return(e=e._reactInternals)?ht(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_l(),i=vl(e),a=so(r,i);a.payload=t,n!=null&&(a.callback=n),t=co(e,a,i),t!==null&&(yl(t,e,i,r),lo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_l(),i=vl(e),a=so(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=co(e,a,i),t!==null&&(yl(t,e,i,r),lo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_l(),r=vl(e),i=so(n,r);i.tag=2,t!=null&&(i.callback=t),t=co(e,i,r),t!==null&&(yl(t,e,r,n),lo(t,e,r))}};function Ts(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ir(n,r)||!Ir(i,a):!0}function Es(e,t,n){var r=!1,i=Zi,a=t.contextType;return typeof a==`object`&&a?a=$a(a):(i=na(t)?ea:Qi.current,r=t.contextTypes,a=(r=r!=null)?ta(e,i):Zi),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ws,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ds(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ws.enqueueReplaceState(t,t.state,null)}function Os(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ao(e);var a=t.contextType;typeof a==`object`&&a?i.context=$a(a):(a=na(t)?ea:Qi.current,i.context=ta(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a==`function`&&(Cs(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&ws.enqueueReplaceState(i,i.state,null),fo(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4194308)}function ks(e,t){try{var n=``,r=t;do n+=me(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i,digest:null}}function As(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function js(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var Ms=typeof WeakMap==`function`?WeakMap:Map;function Ns(e,t,n){n=so(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){sl||(sl=!0,cl=r),js(e,t)},n}function G(e,t,n){n=so(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){js(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){js(e,t),typeof r!=`function`&&(ll===null?ll=new Set([this]):ll.add(this));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}function Ps(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ms;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Ul.bind(null,e,t,n),t.then(e,e))}function Fs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t===null||t.dehydrated!==null),t)return e;e=e.return}while(e!==null);return null}function Is(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=so(-1,1),t.tag=2,co(n,t,1))),n.lanes|=1),e)}var Ls=C.ReactCurrentOwner,Rs=!1;function zs(e,t,n,r){t.child=e===null?Wa(t,null,n,r):Ua(t,e.child,n,r)}function Bs(e,t,n,r,i){n=n.render;var a=t.ref;return Qa(t,i),r=Io(e,t,n,r,a,i),n=Lo(),e!==null&&!Rs?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ac(e,t,i)):(V&&n&&Ta(t),t.flags|=1,zs(e,t,r,i),t.child)}function Vs(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Zl(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Hs(e,t,a,r,i)):(e=eu(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&i)===0){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ir:n,n(o,r)&&e.ref===t.ref)return ac(e,t,i)}return t.flags|=1,e=$l(a,r),e.ref=t.ref,e.return=t,t.child=e}function Hs(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ir(a,r)&&e.ref===t.ref){if(Rs=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(Rs=!0);else return t.lanes=e.lanes,ac(e,t,i)}}return Gs(e,t,n,r,i)}function Us(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`){if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},z(Xc,Yc),Yc|=n;else{if(!(n&1073741824))return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,z(Xc,Yc),Yc|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a===null?n:a.baseLanes,z(Xc,Yc),Yc|=r}}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),z(Xc,Yc),Yc|=r;return zs(e,t,i,n),t.child}function Ws(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gs(e,t,n,r,i){var a=na(n)?ea:Qi.current;return a=ta(t,a),Qa(t,i),n=Io(e,t,n,r,a,i),r=Lo(),e!==null&&!Rs?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ac(e,t,i)):(V&&r&&Ta(t),t.flags|=1,zs(e,t,n,i),t.child)}function Ks(e,t,n,r,i){if(na(n)){var a=!0;oa(t)}else a=!1;if(Qa(t,i),t.stateNode===null)ic(e,t),Es(t,n,r),Os(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=$a(l):(l=na(n)?ea:Qi.current,l=ta(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&Ds(t,o,r,l),io=!1;var f=t.memoizedState;o.state=f,fo(t,r,o,i),c=t.memoizedState,s!==r||f!==c||$i.current||io?(typeof u==`function`&&(Cs(t,n,u,r),c=t.memoizedState),(s=io||Ts(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4194308)):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,oo(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:Ss(t.type,s),o.props=l,d=t.pendingProps,f=o.context,c=n.contextType,typeof c==`object`&&c?c=$a(c):(c=na(n)?ea:Qi.current,c=ta(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&Ds(t,o,r,c),io=!1,f=t.memoizedState,o.state=f,fo(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||$i.current||io?(typeof p==`function`&&(Cs(t,n,p,r),m=t.memoizedState),(l=io||Ts(t,n,l,r,f,m,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return qs(e,t,n,r,a,i)}function qs(e,t,n,r,i,a){Ws(e,t);var o=!!(t.flags&128);if(!r&&!o)return i&&sa(t,n,!1),ac(e,t,a);r=t.stateNode,Ls.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Ua(t,e.child,null,a),t.child=Ua(t,null,s,a)):zs(e,t,s,a),t.memoizedState=r.state,i&&sa(t,n,!0),t.child}function Js(e){var t=e.stateNode;t.pendingContext?ia(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ia(e,t.context,!1),yo(e,t.containerInfo)}function Ys(e,t,n,r,i){return Ia(),La(i),t.flags|=256,zs(e,t,n,r),t.child}var Xs={dehydrated:null,treeContext:null,retryLane:0};function Zs(e){return{baseLanes:e,cachePool:null,transitions:null}}function Qs(e,t,n){var r=t.pendingProps,i=H.current,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(i&2)),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),z(H,i&1),e===null)return Ma(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.lanes=t.mode&1?e.data===`$!`?8:1073741824:1,null):(o=r.children,e=r.fallback,a?(r=t.mode,a=t.child,o={mode:`hidden`,children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=nu(o,r,0,null),e=tu(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Zs(n),t.memoizedState=Xs,e):$s(t,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return K(e,t,o,r,s,i,n);if(a){a=r.fallback,o=t.mode,i=e.child,s=i.sibling;var c={mode:`hidden`,children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=$l(i,c),r.subtreeFlags=i.subtreeFlags&14680064),s===null?(a=tu(a,o,n,null),a.flags|=2):a=$l(s,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,o=e.child.memoizedState,o=o===null?Zs(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~n,t.memoizedState=Xs,r}return a=e.child,e=a.sibling,r=$l(a,{mode:`visible`,children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function $s(e,t){return t=nu({mode:`visible`,children:t},e.mode,0,null),t.return=e,e.child=t}function ec(e,t,n,r){return r!==null&&La(r),Ua(t,e.child,null,n),e=$s(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function K(e,t,n,i,a,o,s){if(n)return t.flags&256?(t.flags&=-257,i=As(Error(r(422))),ec(e,t,s,i)):t.memoizedState===null?(o=i.fallback,a=t.mode,i=nu({mode:`visible`,children:i.children},a,0,null),o=tu(o,a,s,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,t.mode&1&&Ua(t,e.child,null,s),t.child.memoizedState=Zs(s),t.memoizedState=Xs,o):(t.child=e.child,t.flags|=128,null);if(!(t.mode&1))return ec(e,t,s,null);if(a.data===`$!`){if(i=a.nextSibling&&a.nextSibling.dataset,i)var c=i.dgst;return i=c,o=Error(r(419)),i=As(o,i,void 0),ec(e,t,s,i)}if(c=(s&e.childLanes)!==0,Rs||c){if(i=Kc,i!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(i.suspendedLanes|s))===0?a:0,a!==0&&a!==o.retryLane&&(o.retryLane=a,ro(e,a),yl(i,e,a,-1))}return Nl(),i=As(Error(r(421))),ec(e,t,s,i)}return a.data===`$?`?(t.flags|=128,t.child=e.child,t=Gl.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,B=Fi(a.nextSibling),Da=t,V=!0,Oa=null,e!==null&&(va[ya++]=xa,va[ya++]=Sa,va[ya++]=ba,xa=e.id,Sa=e.overflow,ba=t),t=$s(t,i.children),t.flags|=4096,t)}function tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Za(e.return,t,n)}function nc(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function rc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(zs(e,t,r.children,n),r=H.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tc(e,n,t);else if(e.tag===19)tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(z(H,r),!(t.mode&1))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Co(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),nc(t,!1,i,n,a);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Co(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}nc(t,!0,n,null,a);break;case`together`:nc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ic(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),$c|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=$l(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=$l(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function oc(e,t,n){switch(t.tag){case 3:Js(t),Ia();break;case 5:xo(t);break;case 1:na(t.type)&&oa(t);break;case 4:yo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;z(Ga,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(z(H,H.current&1),e=ac(e,t,n),e===null?null:e.sibling):Qs(e,t,n):(z(H,H.current&1),t.flags|=128,null);z(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return rc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),z(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Us(e,t,n)}return ac(e,t,n)}var sc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},cc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,vo(ho.current);var o=null;switch(n){case`input`:i=Ce(e,i),r=Ce(e,r),o=[];break;case`select`:i=k({},i,{value:void 0}),r=k({},r,{value:void 0}),o=[];break;case`textarea`:i=je(e,i),r=je(e,r),o=[];break;default:typeof i.onClick!=`function`&&typeof r.onClick==`function`&&(e.onclick=L)}Ge(n,r);var s;for(u in n=null,i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null){if(u===`style`){var c=i[u];for(s in c)c.hasOwnProperty(s)&&(n||={},n[s]=``)}else u!==`dangerouslySetInnerHTML`&&u!==`children`&&u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&u!==`autoFocus`&&(a.hasOwnProperty(u)?o||=[]:(o||=[]).push(u,null))}for(u in r){var l=r[u];if(c=i?.[u],r.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null)){if(u===`style`){if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||={},n[s]=``);for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(n||={},n[s]=l[s])}else n||(o||=[],o.push(u,n)),n=l}else u===`dangerouslySetInnerHTML`?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(o||=[]).push(u,l)):u===`children`?typeof l!=`string`&&typeof l!=`number`||(o||=[]).push(u,``+l):u!==`suppressContentEditableWarning`&&u!==`suppressHydrationWarning`&&(a.hasOwnProperty(u)?(l!=null&&u===`onScroll`&&I(`scroll`,e),o||c===l||(o=[])):(o||=[]).push(u,l))}}n&&(o||=[]).push(`style`,n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}},lc=function(e,t,n,r){n!==r&&(t.flags|=4)};function uc(e,t){if(!V)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function dc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function fc(e,t,n){var i=t.pendingProps;switch(Ea(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dc(t),null;case 1:return na(t.type)&&ra(),dc(t),null;case 3:return i=t.stateNode,bo(),R($i),R(Qi),To(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Pa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Oa!==null&&(Cl(Oa),Oa=null))),dc(t),null;case 5:So(t);var o=vo(_o.current);if(n=t.type,e!==null&&t.stateNode!=null)cc(e,t,n,i,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(r(166));return dc(t),null}if(e=vo(ho.current),Pa(t)){i=t.stateNode,n=t.type;var s=t.memoizedProps;switch(i[Ri]=t,i[zi]=s,e=!!(t.mode&1),n){case`dialog`:I(`cancel`,i),I(`close`,i);break;case`iframe`:case`object`:case`embed`:I(`load`,i);break;case`video`:case`audio`:for(o=0;o<li.length;o++)I(li[o],i);break;case`source`:I(`error`,i);break;case`img`:case`image`:case`link`:I(`error`,i),I(`load`,i);break;case`details`:I(`toggle`,i);break;case`input`:we(i,s),I(`invalid`,i);break;case`select`:i._wrapperState={wasMultiple:!!s.multiple},I(`invalid`,i);break;case`textarea`:Me(i,s),I(`invalid`,i)}for(var c in Ge(n,s),o=null,s)if(s.hasOwnProperty(c)){var l=s[c];c===`children`?typeof l==`string`?i.textContent!==l&&(!0!==s.suppressHydrationWarning&&Ti(i.textContent,l,e),o=[`children`,l]):typeof l==`number`&&i.textContent!==``+l&&(!0!==s.suppressHydrationWarning&&Ti(i.textContent,l,e),o=[`children`,``+l]):a.hasOwnProperty(c)&&l!=null&&c===`onScroll`&&I(`scroll`,i)}switch(n){case`input`:be(i),De(i,s,!0);break;case`textarea`:be(i),Pe(i);break;case`select`:case`option`:break;default:typeof s.onClick==`function`&&(i.onclick=L)}i=o,t.updateQueue=i,i!==null&&(t.flags|=4)}else{c=o.nodeType===9?o:o.ownerDocument,e===`http://www.w3.org/1999/xhtml`&&(e=Fe(n)),e===`http://www.w3.org/1999/xhtml`?n===`script`?(e=c.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof i.is==`string`?e=c.createElement(n,{is:i.is}):(e=c.createElement(n),n===`select`&&(c=e,i.multiple?c.multiple=!0:i.size&&(c.size=i.size))):e=c.createElementNS(e,n),e[Ri]=t,e[zi]=i,sc(e,t,!1,!1),t.stateNode=e;a:{switch(c=Ke(n,i),n){case`dialog`:I(`cancel`,e),I(`close`,e),o=i;break;case`iframe`:case`object`:case`embed`:I(`load`,e),o=i;break;case`video`:case`audio`:for(o=0;o<li.length;o++)I(li[o],e);o=i;break;case`source`:I(`error`,e),o=i;break;case`img`:case`image`:case`link`:I(`error`,e),I(`load`,e),o=i;break;case`details`:I(`toggle`,e),o=i;break;case`input`:we(e,i),o=Ce(e,i),I(`invalid`,e);break;case`option`:o=i;break;case`select`:e._wrapperState={wasMultiple:!!i.multiple},o=k({},i,{value:void 0}),I(`invalid`,e);break;case`textarea`:Me(e,i),o=je(e,i),I(`invalid`,e);break;default:o=i}for(s in Ge(n,o),l=o,l)if(l.hasOwnProperty(s)){var u=l[s];s===`style`?Ue(e,u):s===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0,u!=null&&Re(e,u)):s===`children`?typeof u==`string`?(n!==`textarea`||u!==``)&&ze(e,u):typeof u==`number`&&ze(e,``+u):s!==`suppressContentEditableWarning`&&s!==`suppressHydrationWarning`&&s!==`autoFocus`&&(a.hasOwnProperty(s)?u!=null&&s===`onScroll`&&I(`scroll`,e):u!=null&&S(e,s,u,c))}switch(n){case`input`:be(e),De(e,i,!1);break;case`textarea`:be(e),Pe(e);break;case`option`:i.value!=null&&e.setAttribute(`value`,``+_e(i.value));break;case`select`:e.multiple=!!i.multiple,s=i.value,s==null?i.defaultValue!=null&&Ae(e,!!i.multiple,i.defaultValue,!0):Ae(e,!!i.multiple,s,!1);break;default:typeof o.onClick==`function`&&(e.onclick=L)}switch(n){case`button`:case`input`:case`select`:case`textarea`:i=!!i.autoFocus;break a;case`img`:i=!0;break a;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return dc(t),null;case 6:if(e&&t.stateNode!=null)lc(e,t,e.memoizedProps,i);else{if(typeof i!=`string`&&t.stateNode===null)throw Error(r(166));if(n=vo(_o.current),vo(ho.current),Pa(t)){if(i=t.stateNode,n=t.memoizedProps,i[Ri]=t,(s=i.nodeValue!==n)&&(e=Da,e!==null))switch(e.tag){case 3:Ti(i.nodeValue,n,!!(e.mode&1));break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&Ti(i.nodeValue,n,!!(e.mode&1))}s&&(t.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ri]=t,t.stateNode=i}return dc(t),null;case 13:if(R(H),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&B!==null&&t.mode&1&&!(t.flags&128))Fa(),Ia(),t.flags|=98560,s=!1;else if(s=Pa(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(r(318));if(s=t.memoizedState,s=s===null?null:s.dehydrated,!s)throw Error(r(317));s[Ri]=t}else Ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;dc(t),s=!1}else Oa!==null&&(Cl(Oa),Oa=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||H.current&1?Zc===0&&(Zc=3):Nl())),t.updateQueue!==null&&(t.flags|=4),dc(t),null);case 4:return bo(),e===null&&hi(t.stateNode.containerInfo),dc(t),null;case 10:return Xa(t.type._context),dc(t),null;case 17:return na(t.type)&&ra(),dc(t),null;case 19:if(R(H),s=t.memoizedState,s===null)return dc(t),null;if(i=!!(t.flags&128),c=s.rendering,c===null){if(i)uc(s,!1);else{if(Zc!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(c=Co(e),c!==null){for(t.flags|=128,uc(s,!1),i=c.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=n,n=t.child;n!==null;)s=n,e=i,s.flags&=14680066,c=s.alternate,c===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=c.childLanes,s.lanes=c.lanes,s.child=c.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=c.memoizedProps,s.memoizedState=c.memoizedState,s.updateQueue=c.updateQueue,s.type=c.type,e=c.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return z(H,H.current&1|2),t.child}e=e.sibling}s.tail!==null&&j()>al&&(t.flags|=128,i=!0,uc(s,!1),t.lanes=4194304)}}else{if(!i){if(e=Co(c),e!==null){if(t.flags|=128,i=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),uc(s,!0),s.tail===null&&s.tailMode===`hidden`&&!c.alternate&&!V)return dc(t),null}else 2*j()-s.renderingStartTime>al&&n!==1073741824&&(t.flags|=128,i=!0,uc(s,!1),t.lanes=4194304)}s.isBackwards?(c.sibling=t.child,t.child=c):(n=s.last,n===null?t.child=c:n.sibling=c,s.last=c)}return s.tail===null?(dc(t),null):(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=j(),t.sibling=null,n=H.current,z(H,i?n&1|2:n&1),t);case 22:case 23:return kl(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?Yc&1073741824&&(dc(t),t.subtreeFlags&6&&(t.flags|=8192)):dc(t),null;case 24:return null;case 25:return null}throw Error(r(156,t.tag))}function pc(e,t){switch(Ea(t),t.tag){case 1:return na(t.type)&&ra(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return bo(),R($i),R(Qi),To(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return So(t),null;case 13:if(R(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return R(H),null;case 4:return bo(),null;case 10:return Xa(t.type._context),null;case 22:case 23:return kl(),null;case 24:return null;default:return null}}var mc=!1,hc=!1,gc=typeof WeakSet==`function`?WeakSet:Set,q=null;function _c(e,t){var n=e.ref;if(n!==null){if(typeof n==`function`)try{n(null)}catch(n){Y(e,t,n)}else n.current=null}}function vc(e,t,n){try{n()}catch(n){Y(e,t,n)}}var yc=!1;function bc(e,t){if(Ei=Sn,e=Br(),Vr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(Di={focusedElem:e,selectionRange:n},Sn=!1,q=t;q!==null;)if(t=q,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,q=e;else for(;q!==null;){t=q;try{var h=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var g=h.memoizedProps,_=h.memoizedState,v=t.stateNode;v.__reactInternalSnapshotBeforeUpdate=v.getSnapshotBeforeUpdate(t.elementType===t.type?g:Ss(t.type,g),_)}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent=``:y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(r(163))}}catch(e){Y(t,t.return,e)}if(e=t.sibling,e!==null){e.return=t.return,q=e;break}q=t.return}return h=yc,yc=!1,h}function xc(e,t,n){var r=t.updateQueue;if(r=r===null?null:r.lastEffect,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&vc(t,n,a)}i=i.next}while(i!==r)}}function Sc(e,t){if(t=t.updateQueue,t=t===null?null:t.lastEffect,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Cc(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t==`function`?t(e):t.current=e}}function wc(e){var t=e.alternate;t!==null&&(e.alternate=null,wc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ri],delete t[zi],delete t[Vi],delete t[Hi],delete t[Ui])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Tc(e){return e.tag===5||e.tag===3||e.tag===4}function Ec(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Tc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=L));else if(r!==4&&(e=e.child,e!==null))for(Dc(e,t,n),e=e.sibling;e!==null;)Dc(e,t,n),e=e.sibling}function Oc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Oc(e,t,n),e=e.sibling;e!==null;)Oc(e,t,n),e=e.sibling}var kc=null,Ac=!1;function jc(e,t,n){for(n=n.child;n!==null;)Mc(e,t,n),n=n.sibling}function Mc(e,t,n){if(Mt&&typeof Mt.onCommitFiberUnmount==`function`)try{Mt.onCommitFiberUnmount(jt,n)}catch{}switch(n.tag){case 5:hc||_c(n,t);case 6:var r=kc,i=Ac;kc=null,jc(e,t,n),kc=r,Ac=i,kc!==null&&(Ac?(e=kc,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):kc.removeChild(n.stateNode));break;case 18:kc!==null&&(Ac?(e=kc,n=n.stateNode,e.nodeType===8?Pi(e.parentNode,n):e.nodeType===1&&Pi(e,n),bn(e)):Pi(kc,n.stateNode));break;case 4:r=kc,i=Ac,kc=n.stateNode.containerInfo,Ac=!0,jc(e,t,n),kc=r,Ac=i;break;case 0:case 11:case 14:case 15:if(!hc&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&vc(n,t,o),i=i.next}while(i!==r)}jc(e,t,n);break;case 1:if(!hc&&(_c(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(e){Y(n,t,e)}jc(e,t,n);break;case 21:jc(e,t,n);break;case 22:n.mode&1?(hc=(r=hc)||n.memoizedState!==null,jc(e,t,n),hc=r):jc(e,t,n);break;default:jc(e,t,n)}}function Nc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new gc),t.forEach(function(t){var r=Kl.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function Pc(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];try{var o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 5:kc=c.stateNode,Ac=!1;break a;case 3:kc=c.stateNode.containerInfo,Ac=!0;break a;case 4:kc=c.stateNode.containerInfo,Ac=!0;break a}c=c.return}if(kc===null)throw Error(r(160));Mc(o,s,a),kc=null,Ac=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(e){Y(a,t,e)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Fc(t,e),t=t.sibling}function Fc(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pc(t,e),Ic(e),i&4){try{xc(3,e,e.return),Sc(3,e)}catch(t){Y(e,e.return,t)}try{xc(5,e,e.return)}catch(t){Y(e,e.return,t)}}break;case 1:Pc(t,e),Ic(e),i&512&&n!==null&&_c(n,n.return);break;case 5:if(Pc(t,e),Ic(e),i&512&&n!==null&&_c(n,n.return),e.flags&32){var a=e.stateNode;try{ze(a,``)}catch(t){Y(e,e.return,t)}}if(i&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,s=n===null?o:n.memoizedProps,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c===`input`&&o.type===`radio`&&o.name!=null&&Te(a,o),Ke(c,s);var u=Ke(c,o);for(s=0;s<l.length;s+=2){var d=l[s],f=l[s+1];d===`style`?Ue(a,f):d===`dangerouslySetInnerHTML`?Re(a,f):d===`children`?ze(a,f):S(a,d,f,u)}switch(c){case`input`:Ee(a,o);break;case`textarea`:Ne(a,o);break;case`select`:var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var m=o.value;m==null?p!==!!o.multiple&&(o.defaultValue==null?Ae(a,!!o.multiple,o.multiple?[]:``,!1):Ae(a,!!o.multiple,o.defaultValue,!0)):Ae(a,!!o.multiple,m,!1)}a[zi]=o}catch(t){Y(e,e.return,t)}}break;case 6:if(Pc(t,e),Ic(e),i&4){if(e.stateNode===null)throw Error(r(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(t){Y(e,e.return,t)}}break;case 3:if(Pc(t,e),Ic(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{bn(t.containerInfo)}catch(t){Y(e,e.return,t)}break;case 4:Pc(t,e),Ic(e);break;case 13:Pc(t,e),Ic(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(il=j())),i&4&&Nc(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(hc=(u=hc)||d,Pc(t,e),hc=u):Pc(t,e),Ic(e),i&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(q=e,d=e.child;d!==null;){for(f=q=d;q!==null;){switch(p=q,m=p.child,p.tag){case 0:case 11:case 14:case 15:xc(4,p,p.return);break;case 1:_c(p,p.return);var h=p.stateNode;if(typeof h.componentWillUnmount==`function`){i=p,n=p.return;try{t=i,h.props=t.memoizedProps,h.state=t.memoizedState,h.componentWillUnmount()}catch(e){Y(i,n,e)}}break;case 5:_c(p,p.return);break;case 22:if(p.memoizedState!==null){Bc(f);continue}}m===null?Bc(f):(m.return=p,q=m)}d=d.sibling}a:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{a=f.stateNode,u?(o=a.style,typeof o.setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`):(c=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty(`display`)?l.display:null,c.style.display=He(`display`,s))}catch(t){Y(e,e.return,t)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?``:f.memoizedProps}catch(t){Y(e,e.return,t)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Pc(t,e),Ic(e),i&4&&Nc(e);break;case 21:break;default:Pc(t,e),Ic(e)}}function Ic(e){var t=e.flags;if(t&2){try{a:{for(var n=e.return;n!==null;){if(Tc(n)){var i=n;break a}n=n.return}throw Error(r(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(ze(a,``),i.flags&=-33),Oc(e,Ec(e),a);break;case 3:case 4:var o=i.stateNode.containerInfo;Dc(e,Ec(e),o);break;default:throw Error(r(161))}}catch(t){Y(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lc(e,t,n){q=e,Rc(e,t,n)}function Rc(e,t,n){for(var r=!!(e.mode&1);q!==null;){var i=q,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||mc;if(!o){var s=i.alternate,c=s!==null&&s.memoizedState!==null||hc;s=mc;var l=hc;if(mc=o,(hc=c)&&!l)for(q=i;q!==null;)o=q,c=o.child,o.tag===22&&o.memoizedState!==null||c===null?Vc(i):(c.return=o,q=c);for(;a!==null;)q=a,Rc(a,t,n),a=a.sibling;q=i,mc=s,hc=l}zc(e,t,n)}else i.subtreeFlags&8772&&a!==null?(a.return=i,q=a):zc(e,t,n)}}function zc(e){for(;q!==null;){var t=q;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:hc||Sc(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!hc){if(n===null)i.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:Ss(t.type,n.memoizedProps);i.componentDidUpdate(a,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}}var o=t.updateQueue;o!==null&&po(t,o,i);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}po(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case`button`:case`input`:case`select`:case`textarea`:l.autoFocus&&n.focus();break;case`img`:l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&bn(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(r(163))}hc||t.flags&512&&Cc(t)}catch(e){Y(t,t.return,e)}}if(t===e){q=null;break}if(n=t.sibling,n!==null){n.return=t.return,q=n;break}q=t.return}}function Bc(e){for(;q!==null;){var t=q;if(t===e){q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,q=n;break}q=t.return}}function Vc(e){for(;q!==null;){var t=q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Sc(4,t)}catch(e){Y(t,n,e)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount==`function`){var i=t.return;try{r.componentDidMount()}catch(e){Y(t,i,e)}}var a=t.return;try{Cc(t)}catch(e){Y(t,a,e)}break;case 5:var o=t.return;try{Cc(t)}catch(e){Y(t,o,e)}}}catch(e){Y(t,t.return,e)}if(t===e){q=null;break}var s=t.sibling;if(s!==null){s.return=t.return,q=s;break}q=t.return}}var Hc=Math.ceil,Uc=C.ReactCurrentDispatcher,Wc=C.ReactCurrentOwner,Gc=C.ReactCurrentBatchConfig,J=0,Kc=null,qc=null,Jc=0,Yc=0,Xc=Xi(0),Zc=0,Qc=null,$c=0,el=0,tl=0,nl=null,rl=null,il=0,al=1/0,ol=null,sl=!1,cl=null,ll=null,ul=!1,dl=null,fl=0,pl=0,ml=null,hl=-1,gl=0;function _l(){return J&6?j():hl===-1?hl=j():hl}function vl(e){return e.mode&1?J&2&&Jc!==0?Jc&-Jc:Ra.transition===null?(e=M,e===0&&(e=window.event,e=e===void 0?16:On(e.type)),e):(gl===0&&(gl=Gt()),gl):1}function yl(e,t,n,i){if(50<pl)throw pl=0,ml=null,Error(r(185));qt(e,n,i),(!(J&2)||e!==Kc)&&(e===Kc&&(!(J&2)&&(el|=n),Zc===4&&Tl(e,Jc)),bl(e,i),n===1&&J===0&&!(t.mode&1)&&(al=j()+500,la&&pa()))}function bl(e,t){var n=e.callbackNode;Ut(e,t);var r=Vt(e,e===Kc?Jc:0);if(r===0)n!==null&&St(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&St(n),t===1)e.tag===0?fa(El.bind(null,e)):da(El.bind(null,e)),Mi(function(){!(J&6)&&pa()}),n=null;else{switch(Xt(r)){case 1:n=Et;break;case 4:n=Dt;break;case 16:n=Ot;break;case 536870912:n=At;break;default:n=Ot}n=Jl(n,xl.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function xl(e,t){if(hl=-1,gl=0,J&6)throw Error(r(327));var n=e.callbackNode;if(Vl()&&e.callbackNode!==n)return null;var i=Vt(e,e===Kc?Jc:0);if(i===0)return null;if(i&30||(i&e.expiredLanes)!==0||t)t=Pl(e,i);else{t=i;var a=J;J|=2;var o=Ml();(Kc!==e||Jc!==t)&&(ol=null,al=j()+500,Al(e,t));do try{Il();break}catch(t){jl(e,t)}while(1);Ya(),Uc.current=o,J=a,qc===null?(Kc=null,Jc=0,t=Zc):t=0}if(t!==0){if(t===2&&(a=Wt(e),a!==0&&(i=a,t=Sl(e,a))),t===1)throw n=Qc,Al(e,0),Tl(e,i),bl(e,j()),n;if(t===6)Tl(e,i);else{if(a=e.current.alternate,!(i&30)&&!wl(a)&&(t=Pl(e,i),t===2&&(o=Wt(e),o!==0&&(i=o,t=Sl(e,o))),t===1))throw n=Qc,Al(e,0),Tl(e,i),bl(e,j()),n;switch(e.finishedWork=a,e.finishedLanes=i,t){case 0:case 1:throw Error(r(345));case 2:zl(e,rl,ol);break;case 3:if(Tl(e,i),(i&130023424)===i&&(t=il+500-j(),10<t)){if(Vt(e,0)!==0)break;if(a=e.suspendedLanes,(a&i)!==i){_l(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=ki(zl.bind(null,e,rl,ol),t);break}zl(e,rl,ol);break;case 4:if(Tl(e,i),(i&4194240)===i)break;for(t=e.eventTimes,a=-1;0<i;){var s=31-Pt(i);o=1<<s,s=t[s],s>a&&(a=s),i&=~o}if(i=a,i=j()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Hc(i/1960))-i,10<i){e.timeoutHandle=ki(zl.bind(null,e,rl,ol),i);break}zl(e,rl,ol);break;case 5:zl(e,rl,ol);break;default:throw Error(r(329))}}}return bl(e,j()),e.callbackNode===n?xl.bind(null,e):null}function Sl(e,t){var n=nl;return e.current.memoizedState.isDehydrated&&(Al(e,t).flags|=256),e=Pl(e,t),e!==2&&(t=rl,rl=n,t!==null&&Cl(t)),e}function Cl(e){rl===null?rl=e:rl.push.apply(rl,e)}function wl(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Fr(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Tl(e,t){for(t&=~tl,t&=~el,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Pt(t),r=1<<n;e[n]=-1,t&=~r}}function El(e){if(J&6)throw Error(r(327));Vl();var t=Vt(e,0);if(!(t&1))return bl(e,j()),null;var n=Pl(e,t);if(e.tag!==0&&n===2){var i=Wt(e);i!==0&&(t=i,n=Sl(e,i))}if(n===1)throw n=Qc,Al(e,0),Tl(e,t),bl(e,j()),n;if(n===6)throw Error(r(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,zl(e,rl,ol),bl(e,j()),null}function Dl(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&(al=j()+500,la&&pa())}}function Ol(e){dl!==null&&dl.tag===0&&!(J&6)&&Vl();var t=J;J|=1;var n=Gc.transition,r=M;try{if(Gc.transition=null,M=1,e)return e()}finally{M=r,Gc.transition=n,J=t,!(J&6)&&pa()}}function kl(){Yc=Xc.current,R(Xc)}function Al(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Ai(n)),qc!==null)for(n=qc.return;n!==null;){var r=n;switch(Ea(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ra();break;case 3:bo(),R($i),R(Qi),To();break;case 5:So(r);break;case 4:bo();break;case 13:R(H);break;case 19:R(H);break;case 10:Xa(r.type._context);break;case 22:case 23:kl()}n=n.return}if(Kc=e,qc=e=$l(e.current,null),Jc=Yc=t,Zc=0,Qc=null,tl=el=$c=0,rl=nl=null,eo!==null){for(t=0;t<eo.length;t++)if(n=eo[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}n.pending=r}eo=null}return e}function jl(e,t){do{var n=qc;try{if(Ya(),Eo.current=vs,jo){for(var i=U.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}jo=!1}if(Oo=0,Ao=ko=U=null,Mo=!1,No=0,Wc.current=null,n===null||n.return===null){Zc=1,Qc=t,qc=null;break}a:{var o=e,s=n.return,c=n,l=t;if(t=Jc,c.flags|=32768,typeof l==`object`&&l&&typeof l.then==`function`){var u=l,d=c,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Fs(s);if(m!==null){m.flags&=-257,Is(m,s,c,o,t),m.mode&1&&Ps(o,u,t),t=m,l=u;var h=t.updateQueue;if(h===null){var g=new Set;g.add(l),t.updateQueue=g}else h.add(l);break a}if(!(t&1)){Ps(o,u,t),Nl();break a}l=Error(r(426))}else if(V&&c.mode&1){var _=Fs(s);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Is(_,s,c,o,t),La(ks(l,c));break a}}o=l=ks(l,c),Zc!==4&&(Zc=2),nl===null?nl=[o]:nl.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=Ns(o,l,t);uo(o,v);break a;case 1:c=l;var y=o.type,b=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError==`function`||b!==null&&typeof b.componentDidCatch==`function`&&(ll===null||!ll.has(b)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=G(o,c,t);uo(o,x);break a}}o=o.return}while(o!==null)}Rl(n)}catch(e){t=e,qc===n&&n!==null&&(qc=n=n.return);continue}break}while(1)}function Ml(){var e=Uc.current;return Uc.current=vs,e===null?vs:e}function Nl(){(Zc===0||Zc===3||Zc===2)&&(Zc=4),Kc===null||!($c&268435455)&&!(el&268435455)||Tl(Kc,Jc)}function Pl(e,t){var n=J;J|=2;var i=Ml();(Kc!==e||Jc!==t)&&(ol=null,Al(e,t));do try{Fl();break}catch(t){jl(e,t)}while(1);if(Ya(),J=n,Uc.current=i,qc!==null)throw Error(r(261));return Kc=null,Jc=0,Zc}function Fl(){for(;qc!==null;)Ll(qc)}function Il(){for(;qc!==null&&!Ct();)Ll(qc)}function Ll(e){var t=ql(e.alternate,e,Yc);e.memoizedProps=e.pendingProps,t===null?Rl(e):qc=t,Wc.current=null}function Rl(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=pc(n,t),n!==null){n.flags&=32767,qc=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Zc=6,qc=null;return}}else if(n=fc(n,t,Yc),n!==null){qc=n;return}if(t=t.sibling,t!==null){qc=t;return}qc=t=e}while(t!==null);Zc===0&&(Zc=5)}function zl(e,t,n){var r=M,i=Gc.transition;try{Gc.transition=null,M=1,Bl(e,t,n,r)}finally{Gc.transition=i,M=r}return null}function Bl(e,t,n,i){do Vl();while(dl!==null);if(J&6)throw Error(r(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(r(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Jt(e,o),e===Kc&&(qc=Kc=null,Jc=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ul||(ul=!0,Jl(Ot,function(){return Vl(),null})),o=!!(n.flags&15990),n.subtreeFlags&15990||o){o=Gc.transition,Gc.transition=null;var s=M;M=1;var c=J;J|=4,Wc.current=null,bc(e,n),Fc(n,e),Hr(Di),Sn=!!Ei,Di=Ei=null,e.current=n,Lc(n,e,a),wt(),J=c,M=s,Gc.transition=o}else e.current=n;if(ul&&(ul=!1,dl=e,fl=a),o=e.pendingLanes,o===0&&(ll=null),Nt(n.stateNode,i),bl(e,j()),t!==null)for(i=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],i(a.value,{componentStack:a.stack,digest:a.digest});if(sl)throw sl=!1,e=cl,cl=null,e;return fl&1&&e.tag!==0&&Vl(),o=e.pendingLanes,o&1?e===ml?pl++:(pl=0,ml=e):pl=0,pa(),null}function Vl(){if(dl!==null){var e=Xt(fl),t=Gc.transition,n=M;try{if(Gc.transition=null,M=16>e?16:e,dl===null)var i=!1;else{if(e=dl,dl=null,fl=0,J&6)throw Error(r(331));var a=J;for(J|=4,q=e.current;q!==null;){var o=q,s=o.child;if(q.flags&16){var c=o.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(q=u;q!==null;){var d=q;switch(d.tag){case 0:case 11:case 15:xc(8,d,o)}var f=d.child;if(f!==null)f.return=d,q=f;else for(;q!==null;){d=q;var p=d.sibling,m=d.return;if(wc(d),d===u){q=null;break}if(p!==null){p.return=m,q=p;break}q=m}}}var h=o.alternate;if(h!==null){var g=h.child;if(g!==null){h.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}q=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,q=s;else b:for(;q!==null;){if(o=q,o.flags&2048)switch(o.tag){case 0:case 11:case 15:xc(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,q=v;break b}q=o.return}}var y=e.current;for(q=y;q!==null;){s=q;var b=s.child;if(s.subtreeFlags&2064&&b!==null)b.return=s,q=b;else b:for(s=y;q!==null;){if(c=q,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Sc(9,c)}}catch(e){Y(c,c.return,e)}if(c===s){q=null;break b}var x=c.sibling;if(x!==null){x.return=c.return,q=x;break b}q=c.return}}if(J=a,pa(),Mt&&typeof Mt.onPostCommitFiberRoot==`function`)try{Mt.onPostCommitFiberRoot(jt,e)}catch{}i=!0}return i}finally{M=n,Gc.transition=t}}return!1}function Hl(e,t,n){t=ks(n,t),t=Ns(e,t,1),e=co(e,t,1),t=_l(),e!==null&&(qt(e,1,t),bl(e,t))}function Y(e,t,n){if(e.tag===3)Hl(e,e,n);else for(;t!==null;){if(t.tag===3){Hl(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ll===null||!ll.has(r))){e=ks(n,e),e=G(t,e,1),t=co(t,e,1),e=_l(),t!==null&&(qt(t,1,e),bl(t,e));break}}t=t.return}}function Ul(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=_l(),e.pingedLanes|=e.suspendedLanes&n,Kc===e&&(Jc&n)===n&&(Zc===4||Zc===3&&(Jc&130023424)===Jc&&500>j()-il?Al(e,0):tl|=n),bl(e,t)}function Wl(e,t){t===0&&(e.mode&1?(t=zt,zt<<=1,!(zt&130023424)&&(zt=4194304)):t=1);var n=_l();e=ro(e,t),e!==null&&(qt(e,t,n),bl(e,n))}function Gl(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Wl(e,n)}function Kl(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(r(314))}i!==null&&i.delete(t),Wl(e,n)}var ql=function(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps||$i.current)Rs=!0;else{if((e.lanes&n)===0&&!(t.flags&128))return Rs=!1,oc(e,t,n);Rs=!!(e.flags&131072)}}else Rs=!1,V&&t.flags&1048576&&wa(t,_a,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;ic(e,t),e=t.pendingProps;var a=ta(t,Qi.current);Qa(t,n),a=Io(null,t,i,e,a,n);var o=Lo();return t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,na(i)?(o=!0,oa(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ao(t),a.updater=ws,t.stateNode=a,a._reactInternals=t,Os(t,i,e,n),t=qs(null,t,i,!0,o,n)):(t.tag=0,V&&o&&Ta(t),zs(null,t,a,n),t=t.child),t;case 16:i=t.elementType;a:{switch(ic(e,t),e=t.pendingProps,a=i._init,i=a(i._payload),t.type=i,a=t.tag=Ql(i),e=Ss(i,e),a){case 0:t=Gs(null,t,i,e,n);break a;case 1:t=Ks(null,t,i,e,n);break a;case 11:t=Bs(null,t,i,e,n);break a;case 14:t=Vs(null,t,i,Ss(i.type,e),n);break a}throw Error(r(306,i,``))}return t;case 0:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:Ss(i,a),Gs(e,t,i,a,n);case 1:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:Ss(i,a),Ks(e,t,i,a,n);case 3:a:{if(Js(t),e===null)throw Error(r(387));i=t.pendingProps,o=t.memoizedState,a=o.element,oo(e,t),fo(t,i,null,n);var s=t.memoizedState;if(i=s.element,o.isDehydrated){if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=ks(Error(r(423)),t),t=Ys(e,t,i,n,a);break a}if(i!==a){a=ks(Error(r(424)),t),t=Ys(e,t,i,n,a);break a}for(B=Fi(t.stateNode.containerInfo.firstChild),Da=t,V=!0,Oa=null,n=Wa(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ia(),i===a){t=ac(e,t,n);break a}zs(e,t,i,n)}t=t.child}return t;case 5:return xo(t),e===null&&Ma(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,Oi(i,a)?s=null:o!==null&&Oi(i,o)&&(t.flags|=32),Ws(e,t),zs(e,t,s,n),t.child;case 6:return e===null&&Ma(t),null;case 13:return Qs(e,t,n);case 4:return yo(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ua(t,null,i,n):zs(e,t,i,n),t.child;case 11:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:Ss(i,a),Bs(e,t,i,a,n);case 7:return zs(e,t,t.pendingProps,n),t.child;case 8:return zs(e,t,t.pendingProps.children,n),t.child;case 12:return zs(e,t,t.pendingProps.children,n),t.child;case 10:a:{if(i=t.type._context,a=t.pendingProps,o=t.memoizedProps,s=a.value,z(Ga,i._currentValue),i._currentValue=s,o!==null){if(Fr(o.value,s)){if(o.children===a.children&&!$i.current){t=ac(e,t,n);break a}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var c=o.dependencies;if(c!==null){s=o.child;for(var l=c.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=so(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Za(o.return,n,t),c.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(r(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Za(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}}zs(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,i=t.pendingProps.children,Qa(t,n),a=$a(a),i=i(a),t.flags|=1,zs(e,t,i,n),t.child;case 14:return i=t.type,a=Ss(i,t.pendingProps),a=Ss(i.type,a),Vs(e,t,i,a,n);case 15:return Hs(e,t,t.type,t.pendingProps,n);case 17:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:Ss(i,a),ic(e,t),t.tag=1,na(i)?(e=!0,oa(t)):e=!1,Qa(t,n),Es(t,i,a),Os(t,i,a,n),qs(null,t,i,!0,e,n);case 19:return rc(e,t,n);case 22:return Us(e,t,n)}throw Error(r(156,t.tag))};function Jl(e,t){return xt(e,t)}function Yl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xl(e,t,n,r){return new Yl(e,t,n,r)}function Zl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ql(e){if(typeof e==`function`)return+!!Zl(e);if(e!=null){if(e=e.$$typeof,e===ie)return 11;if(e===D)return 14}return 2}function $l(e,t){var n=e.alternate;return n===null?(n=Xl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function eu(e,t,n,i,a,o){var s=2;if(i=e,typeof e==`function`)Zl(e)&&(s=1);else if(typeof e==`string`)s=5;else a:switch(e){case ee:return tu(n.children,a,o,t);case te:s=8,a|=8;break;case ne:return e=Xl(12,n,t,a|2),e.elementType=ne,e.lanes=o,e;case ae:return e=Xl(13,n,t,a),e.elementType=ae,e.lanes=o,e;case oe:return e=Xl(19,n,t,a),e.elementType=oe,e.lanes=o,e;case O:return nu(n,a,o,t);default:if(typeof e==`object`&&e)switch(e.$$typeof){case E:s=10;break a;case re:s=9;break a;case ie:s=11;break a;case D:s=14;break a;case se:s=16,i=null;break a}throw Error(r(130,e==null?e:typeof e,``))}return t=Xl(s,n,t,a),t.elementType=e,t.type=i,t.lanes=o,t}function tu(e,t,n,r){return e=Xl(7,e,r,t),e.lanes=n,e}function nu(e,t,n,r){return e=Xl(22,e,r,t),e.elementType=O,e.lanes=n,e.stateNode={isHidden:!1},e}function ru(e,t,n){return e=Xl(6,e,null,t),e.lanes=n,e}function iu(e,t,n){return t=Xl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function au(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kt(0),this.expirationTimes=Kt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kt(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ou(e,t,n,r,i,a,o,s,c){return e=new au(e,t,n,s,c),t===1?(t=1,!0===a&&(t|=8)):t=0,a=Xl(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ao(a),e}function su(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}function cu(e){if(!e)return Zi;e=e._reactInternals;a:{if(ht(e)!==e||e.tag!==1)throw Error(r(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break a;case 1:if(na(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break a}}t=t.return}while(t!==null);throw Error(r(171))}if(e.tag===1){var n=e.type;if(na(n))return aa(e,n,t)}return t}function lu(e,t,n,r,i,a,o,s,c){return e=ou(n,r,!0,e,i,a,o,s,c),e.context=cu(null),n=e.current,r=_l(),i=vl(n),a=so(r,i),a.callback=t??null,co(n,a,i),e.current.lanes=i,qt(e,i,r),bl(e,r),e}function uu(e,t,n,r){var i=t.current,a=_l(),o=vl(i);return n=cu(n),t.context===null?t.context=n:t.pendingContext=n,t=so(a,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=co(i,t,o),e!==null&&(yl(e,i,o,a),lo(e,i,o)),o}function du(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function fu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function pu(e,t){fu(e,t),(e=e.alternate)&&fu(e,t)}function mu(){return null}var hu=typeof reportError==`function`?reportError:function(e){console.error(e)};function gu(e){this._internalRoot=e}_u.prototype.render=gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));uu(e,t,null,null)},_u.prototype.unmount=gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ol(function(){uu(null,e,null,null)}),t[Bi]=null}};function _u(e){this._internalRoot=e}_u.prototype.unstable_scheduleHydration=function(e){if(e){var t=en();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&hn(e)}};function vu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==` react-mount-point-unstable `))}function bu(){}function xu(e,t,n,r,i){if(i){if(typeof r==`function`){var a=r;r=function(){var e=du(o);a.call(e)}}var o=lu(t,r,e,0,null,!1,!1,``,bu);return e._reactRootContainer=o,e[Bi]=o.current,hi(e.nodeType===8?e.parentNode:e),Ol(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r==`function`){var s=r;r=function(){var e=du(c);s.call(e)}}var c=ou(e,0,!1,null,null,!1,!1,``,bu);return e._reactRootContainer=c,e[Bi]=c.current,hi(e.nodeType===8?e.parentNode:e),Ol(function(){uu(t,c,n,r)}),c}function Su(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if(typeof i==`function`){var s=i;i=function(){var e=du(o);s.call(e)}}uu(t,o,e,i)}else o=xu(n,t,e,i,r);return du(o)}Zt=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Bt(t.pendingLanes);n!==0&&(Yt(t,n|1),bl(t,j()),!(J&6)&&(al=j()+500,pa()))}break;case 13:Ol(function(){var t=ro(e,1);t!==null&&yl(t,e,1,_l())}),pu(e,1)}},Qt=function(e){if(e.tag===13){var t=ro(e,134217728);t!==null&&yl(t,e,134217728,_l()),pu(e,134217728)}},$t=function(e){if(e.tag===13){var t=vl(e),n=ro(e,t);n!==null&&yl(n,e,t,_l()),pu(e,t)}},en=function(){return M},tn=function(e,t){var n=M;try{return M=e,t()}finally{M=n}},Ye=function(e,t,n){switch(t){case`input`:if(Ee(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=qi(i);if(!a)throw Error(r(90));xe(i),Ee(i,a)}}}break;case`textarea`:Ne(e,n);break;case`select`:t=n.value,t!=null&&Ae(e,!!n.multiple,t,!1)}},et=Dl,tt=Ol;var Cu={usingClientEntryPoint:!1,Events:[Gi,Ki,qi,$e,A,Dl]},wu={findFiberByHostInstance:Wi,bundleType:0,version:`18.3.1`,rendererPackageName:`react-dom`},Tu={bundleType:wu.bundleType,version:wu.version,rendererPackageName:wu.rendererPackageName,rendererConfig:wu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=yt(e),e===null?null:e.stateNode},findFiberByHostInstance:wu.findFiberByHostInstance||mu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:`18.3.1-next-f1338f8080-20240426`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eu.isDisabled&&Eu.supportsFiber)try{jt=Eu.inject(Tu),Mt=Eu}catch{}}e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cu,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(t))throw Error(r(200));return su(e,t,null,n)},e.createRoot=function(e,t){if(!vu(e))throw Error(r(299));var n=!1,i=``,a=hu;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=ou(e,1,!1,null,null,n,!1,i,a),e[Bi]=t.current,hi(e.nodeType===8?e.parentNode:e),new gu(t)},e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(r(188)):(e=Object.keys(e).join(`,`),Error(r(268,e)));return e=yt(t),e=e===null?null:e.stateNode,e},e.flushSync=function(e){return Ol(e)},e.hydrate=function(e,t,n){if(!yu(t))throw Error(r(200));return Su(null,e,t,!0,n)},e.hydrateRoot=function(e,t,n){if(!vu(e))throw Error(r(405));var i=n!=null&&n.hydratedSources||null,a=!1,o=``,s=hu;if(n!=null&&(!0===n.unstable_strictMode&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=lu(t,null,e,1,n??null,a,!1,o,s),e[Bi]=t.current,hi(e),i)for(e=0;e<i.length;e++)n=i[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new _u(t)},e.render=function(e,t,n){if(!yu(t))throw Error(r(200));return Su(null,e,t,!1,n)},e.unmountComponentAtNode=function(e){if(!yu(e))throw Error(r(40));return e._reactRootContainer?(Ol(function(){Su(null,null,e,!1,function(){e._reactRootContainer=null,e[Bi]=null})}),!0):!1},e.unstable_batchedUpdates=Dl,e.unstable_renderSubtreeIntoContainer=function(e,t,n,i){if(!yu(n))throw Error(r(200));if(e==null||e._reactInternals===void 0)throw Error(r(38));return Su(e,t,n,!1,i)},e.version=`18.3.1-next-f1338f8080-20240426`})),_=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=s((e=>{var t=_();e.createRoot=t.createRoot,e.hydrateRoot=t.hydrateRoot})),y=s((e=>{var t=p(),n=Symbol.for(`react.element`),r=Symbol.for(`react.fragment`),i=Object.prototype.hasOwnProperty,a=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,r){var s,c={},l=null,u=null;for(s in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)i.call(t,s)&&!o.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)c[s]===void 0&&(c[s]=t[s]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:a.current}}e.Fragment=r,e.jsx=s,e.jsxs=s})),b=s(((e,t)=>{t.exports=y()})),x=u(p(),1),S=b(),C=x.createContext(void 0),w=({client:e,children:t})=>(x.useEffect(()=>(e.mount(),()=>{e.unmount()}),[e]),(0,S.jsx)(C.Provider,{value:e,children:t})),T={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:e=>clearInterval(e)},ee=new class{#e=T;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}};function te(e){setTimeout(e,0)}var ne=typeof window>`u`||`Deno`in globalThis;function E(){}function re(e,t){return typeof e==`function`?e(t):e}function ie(e){return typeof e==`number`&&e>=0&&e!==1/0}function ae(e,t){return Math.max(e+(t||0)-Date.now(),0)}function oe(e,t){return typeof e==`function`?e(t):e}function D(e,t){let{type:n=`all`,exact:r,fetchStatus:i,predicate:a,queryKey:o,stale:s}=e;if(o){if(r){if(t.queryHash!==O(o,t.options))return!1}else if(!le(t.queryKey,o))return!1}if(n!==`all`){let e=t.isActive();if(n===`active`&&!e||n===`inactive`&&e)return!1}return!(typeof s==`boolean`&&t.isStale()!==s||i&&i!==t.state.fetchStatus||a&&!a(t))}function se(e,t){let{exact:n,status:r,predicate:i,mutationKey:a}=e;if(a){if(!t.options.mutationKey)return!1;if(n){if(ce(t.options.mutationKey)!==ce(a))return!1}else if(!le(t.options.mutationKey,a))return!1}return!(r&&t.state.status!==r||i&&!i(t))}function O(e,t){return(t?.queryKeyHashFn||ce)(e)}function ce(e){return JSON.stringify(e,(e,t)=>fe(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t)}function le(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(e&&t&&typeof e==`object`&&typeof t==`object`){if(Array.isArray(e)&&Array.isArray(t)){if(t.length>e.length)return!1;for(let n=0;n<t.length;n++)if(!le(e[n],t[n]))return!1;return!0}let n=Object.keys(t);for(let r of n)if(!le(e[r],t[r]))return!1;return!0}return!1}var k=Object.prototype.hasOwnProperty;function ue(e,t,n=0){if(e===t)return e;if(n>500)return t;let r=de(e)&&de(t);if(!r&&!(fe(e)&&fe(t)))return t;let i=(r?e:Object.keys(e)).length,a=r?t:Object.keys(t),o=a.length,s=r?Array(o):{},c=0;for(let l=0;l<o;l++){let o=r?l:a[l],u=e[o],d=t[o];if(u===d){s[o]=u,(r?l<i:k.call(e,o))&&c++;continue}if(u===null||d===null||typeof u!=`object`||typeof d!=`object`){s[o]=d;continue}let f=ue(u,d,n+1);s[o]=f,f===u&&c++}return i===o&&c===i?e:s}function de(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function fe(e){if(!pe(e))return!1;let t=Object.getPrototypeOf(e),n=t?.constructor;if(n===void 0)return!0;if(typeof n!=`function`)return!1;let r=n.prototype;return!(!pe(r)||!r.hasOwnProperty(`isPrototypeOf`)||t!==Object.prototype)}function pe(e){return Object.prototype.toString.call(e)===`[object Object]`}function me(e){return new Promise(t=>{ee.setTimeout(t,e)})}function he(e,t,n){return typeof n.structuralSharing==`function`?n.structuralSharing(e,t):n.structuralSharing===!1?t:ue(e,t)}function ge(e,t,n=0){let r=[...e,t];return n&&r.length>n?r.slice(1):r}function _e(e,t,n=0){let r=[t,...e];return n&&r.length>n?r.slice(0,-1):r}var ve=Symbol();function ye(e,t){return!e.queryFn&&t?.initialPromise?()=>t.initialPromise:!e.queryFn||e.queryFn===ve?()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`)):e.queryFn}function be(e,t,n){let r=!1,i;return Object.defineProperty(e,"signal",{enumerable:!0,get:()=>(i??=t(),r||(r=!0,i.aborted?n():i.addEventListener(`abort`,n,{once:!0})),i)}),e}var xe=()=>ne,Se=()=>xe(),Ce=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}},we=new class extends Ce{#e;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e();return window.addEventListener(`visibilitychange`,t,!1),()=>{window.removeEventListener(`visibilitychange`,t)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(e=>{typeof e==`boolean`?this.setFocused(e):this.onFocus()})}setFocused(e){this.#e!==e&&(this.#e=e,this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(t=>{t(e)})}isFocused(){return typeof this.#e==`boolean`?this.#e:globalThis.document?.visibilityState!==`hidden`}},Te=te;function Ee(){let e=[],t=0,n=e=>{e()},r=e=>{e()},i=Te,a=r=>{t?e.push(r):i(()=>{n(r)})},o=()=>{let t=e;e=[],t.length&&i(()=>{r(()=>{t.forEach(e=>{n(e)})})})};return{batch:e=>{let n;t++;try{n=e()}finally{t--,t||o()}return n},batchCalls:e=>(...t)=>{a(()=>{e(...t)})},schedule:a,setNotifyFunction:e=>{n=e},setBatchNotifyFunction:e=>{r=e},setScheduler:e=>{i=e}}}var De=Ee(),Oe=new class extends Ce{#e=!0;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e(!0),n=()=>e(!1);return window.addEventListener(`online`,t,!1),window.addEventListener(`offline`,n,!1),()=>{window.removeEventListener(`online`,t),window.removeEventListener(`offline`,n)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){this.#e!==e&&(this.#e=e,this.listeners.forEach(t=>{t(e)}))}isOnline(){return this.#e}};function ke(e){return Math.min(1e3*2**e,3e4)}function Ae(e){return(e??`online`)!==`online`||Oe.isOnline()}var je=class extends Error{constructor(e){super(`CancelledError`),this.revert=e?.revert,this.silent=e?.silent}};function Me(e){let t=!1,n=0,r,i=`pending`,a,o,s=new Promise((e,t)=>{a=e,o=t});s.catch(E);let c=()=>i!==`pending`,l=t=>{if(!c()){let n=new je(t);h(n),e.onCancel?.(n)}},u=()=>{t=!0},d=()=>{t=!1},f=()=>we.isFocused()&&(e.networkMode===`always`||Oe.isOnline())&&e.canRun(),p=()=>Ae(e.networkMode)&&e.canRun(),m=e=>{c()||(r?.(),i=`resolved`,a(e))},h=e=>{c()||(r?.(),i=`rejected`,o(e))},g=t=>new Promise(n=>{r=e=>{(c()||t())&&n(e)},e.onPause?.()}).then(()=>{r=void 0,c()||e.onContinue?.()}),_=()=>{if(c())return;let r,i=n===0?e.initialPromise:void 0;try{r=i??e.fn()}catch(e){r=Promise.reject(e)}Promise.resolve(r).then(m).catch(r=>{if(c())return;let i=e.retry??(Se()?0:3),a=e.retryDelay??ke,o=typeof a==`function`?a(n,r):a,s=i===!0||typeof i==`number`&&n<i||typeof i==`function`&&i(n,r);t||!s?h(r):(n++,e.onFail?.(n,r),me(o).then(()=>f()?void 0:g(f)).then(()=>{t?h(r):_()}))})};return{promise:s,status:()=>i,cancel:l,continue:()=>(r?.(),s),cancelRetry:u,continueRetry:d,canStart:p,start:()=>(p()?_():g(p).then(_),s)}}var Ne=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),ie(this.gcTime)&&(this.#e=ee.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(Se()?1/0:3e5))}clearGcTimeout(){this.#e!==void 0&&(ee.clearTimeout(this.#e),this.#e=void 0)}};function Pe(e){return{onFetch:(t,n)=>{let r=t.options,i=t.fetchOptions?.meta?.fetchMore?.direction,a=t.state.data?.pages||[],o=t.state.data?.pageParams||[],s={pages:[],pageParams:[]},c=0,l=async()=>{let n=!1,l=e=>{be(e,()=>t.signal,()=>n=!0)},u=ye(t.options,t.fetchOptions),d=async(e,r,i)=>{if(n)return Promise.reject(t.signal.reason);if(r==null&&e.pages.length)return Promise.resolve(e);let a=(()=>{let e={client:t.client,queryKey:t.queryKey,pageParam:r,direction:i?`backward`:`forward`,meta:t.options.meta};return l(e),e})(),o=await u(a),{maxPages:s}=t.options,c=i?_e:ge;return{pages:c(e.pages,o,s),pageParams:c(e.pageParams,r,s)}};if(i&&a.length){let e=i===`backward`,t=e?Ie:Fe,n={pages:a,pageParams:o};s=await d(n,t(r,n),e)}else{let t=e??a.length;do{let e=c===0?o[0]??r.initialPageParam:Fe(r,s);if(c>0&&e==null)break;s=await d(s,e),c++}while(c<t)}return s};t.fetchFn=t.options.persister?()=>t.options.persister?.(l,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n):l}}}function Fe(e,{pages:t,pageParams:n}){let r=t.length-1;return t.length>0?e.getNextPageParam(t[r],t,n[r],n):void 0}function Ie(e,{pages:t,pageParams:n}){return t.length>0?e.getPreviousPageParam?.(t[0],t,n[0],n):void 0}var Le=class extends Ne{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e){super(),this.#s=!1,this.#o=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#r=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=Be(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#a?.promise}setOptions(e){if(this.options={...this.#o,...e},e?._type&&(this.#e=e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Be(this.options);e.data!==void 0&&(this.setState(ze(e.data,e.dataUpdatedAt)),this.#t=e)}}optionalRemove(){!this.observers.length&&this.state.fetchStatus===`idle`&&this.#r.remove(this)}setData(e,t){let n=he(this.state.data,e,this.options);return this.#c({data:n,type:`success`,dataUpdatedAt:t?.updatedAt,manual:t?.manual}),n}setState(e){this.#c({type:`setState`,state:e})}cancel(e){let t=this.#a?.promise;return this.#a?.cancel(e),t?t.then(E).catch(E):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>oe(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===ve||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.getObserversCount()>0&&this.observers.some(e=>oe(e.options.staleTime,this)===`static`)}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e===`static`?!1:this.state.isInvalidated?!0:!ae(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find(e=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find(e=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),this.#r.notify({type:`observerAdded`,query:this,observer:e}))}removeObserver(e){let t=this.observers.indexOf(e);t!==-1&&(this.observers.splice(t,1),this.observers.length||(this.#a&&(this.#s||this.state.fetchStatus===`paused`&&this.state.status===`pending`?this.#a.cancel({revert:!0}):this.#a.cancelRetry()),this.scheduleGc()),this.#r.notify({type:`observerRemoved`,query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||this.#c({type:`invalidate`})}async fetch(e,t){if(this.state.fetchStatus!==`idle`&&this.#a?.status()!==`rejected`){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#a)return this.#a.continueRetry(),this.#a.promise}if(e&&this.setOptions(e),!this.options.queryFn){let e=this.observers.find(e=>e.options.queryFn);e&&this.setOptions(e.options)}let n=new AbortController,r=e=>{Object.defineProperty(e,"signal",{enumerable:!0,get:()=>(this.#s=!0,n.signal)})},i=()=>{let e=ye(this.options,t),n=(()=>{let e={client:this.#i,queryKey:this.queryKey,meta:this.meta};return r(e),e})();return this.#s=!1,this.options.persister?this.options.persister(e,n,this):e(n)},a=(()=>{let e={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:i};return r(e),e})();(this.#e===`infinite`?Pe(this.options.pages):this.options.behavior)?.onFetch(a,this),this.#n=this.state,(this.state.fetchStatus===`idle`||this.state.fetchMeta!==a.fetchOptions?.meta)&&this.#c({type:`fetch`,meta:a.fetchOptions?.meta});let o=this.#a=Me({initialPromise:t?.initialPromise,fn:a.fetchFn,onCancel:e=>{e instanceof je&&e.revert&&this.setState({...this.#n,fetchStatus:`idle`}),n.abort()},onFail:(e,t)=>{this.#c({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#c({type:`pause`})},onContinue:()=>{this.#c({type:`continue`})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0});try{let e=await o.start();if(e===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(e),this.#r.config.onSuccess?.(e,this),this.#r.config.onSettled?.(e,this.state.error,this),e}catch(e){if(e instanceof je){if(e.silent)return this.#a.promise;if(e.revert){if(this.state.data===void 0)throw e;return this.state.data}}throw this.#c({type:`error`,error:e}),this.#r.config.onError?.(e,this),this.#r.config.onSettled?.(this.state.data,e,this),e}finally{this.#a===o&&(this.#a=void 0),this.scheduleGc()}}#c(e){let t=t=>{switch(e.type){case`failed`:return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case`pause`:return{...t,fetchStatus:`paused`};case`continue`:return{...t,fetchStatus:`fetching`};case`fetch`:return{...t,...Re(t.data,this.options),fetchMeta:e.meta??null};case`success`:let n={...t,...ze(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:`idle`,fetchFailureCount:0,fetchFailureReason:null}};return this.#n=e.manual?n:void 0,n;case`error`:let r=e.error;return{...t,error:r,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:r,fetchStatus:`idle`,status:`error`,isInvalidated:!0};case`invalidate`:return{...t,isInvalidated:!0};case`setState`:return{...t,...e.state}}};this.state=t(this.state),De.batch(()=>{this.observers.slice().forEach(e=>{e.onQueryUpdate()}),this.#r.notify({query:this,type:`updated`,action:e})})}};function Re(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Ae(t.networkMode)?`fetching`:`paused`,...e===void 0&&{error:null,status:`pending`}}}function ze(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:`success`}}function Be(e){let t=typeof e.initialData==`function`?e.initialData():e.initialData,n=t!==void 0,r=n?typeof e.initialDataUpdatedAt==`function`?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?r??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?`success`:`pending`,fetchStatus:`idle`}}var Ve=class extends Ne{#e;#t;#n;#r;constructor(e){super(),this.#e=e.client,this.mutationId=e.mutationId,this.#n=e.mutationCache,this.#t=[],this.state=e.state||He(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){this.#t.includes(e)||(this.#t.push(e),this.clearGcTimeout(),this.#n.notify({type:`observerAdded`,mutation:this,observer:e}))}removeObserver(e){this.#t=this.#t.filter(t=>t!==e),this.scheduleGc(),this.#n.notify({type:`observerRemoved`,mutation:this,observer:e})}optionalRemove(){this.#t.length||(this.state.status===`pending`?this.scheduleGc():this.#n.remove(this))}continue(){return this.#r?.continue()??(this.state.status===`pending`?this.execute(this.state.variables):Promise.resolve())}async execute(e){let t=()=>{this.#i({type:`continue`})},n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey},r=this.#r=Me({fn:()=>this.options.mutationFn?this.options.mutationFn(e,n):Promise.reject(Error(`No mutationFn found`)),onFail:(e,t)=>{this.#i({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#i({type:`pause`})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)}),i=this.state.status===`pending`,a=!r.canStart();try{if(i)t();else{this.#i({type:`pending`,variables:e,isPaused:a}),this.#n.config.onMutate&&await this.#n.config.onMutate(e,this,n);let t=await this.options.onMutate?.(e,n);t!==this.state.context&&this.#i({type:`pending`,context:t,variables:e,isPaused:a})}let o=await r.start();return await this.#n.config.onSuccess?.(o,e,this.state.context,this,n),await this.options.onSuccess?.(o,e,this.state.context,n),await this.#n.config.onSettled?.(o,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(o,null,e,this.state.context,n),this.#i({type:`success`,data:o}),o}catch(t){try{await this.#n.config.onError?.(t,e,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onError?.(t,e,this.state.context,n)}catch(e){Promise.reject(e)}try{await this.#n.config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onSettled?.(void 0,t,e,this.state.context,n)}catch(e){Promise.reject(e)}throw this.#i({type:`error`,error:t}),t}finally{this.#r===r&&(this.#r=void 0),this.#n.runNext(this)}}#i(e){let t=t=>{switch(e.type){case`failed`:return{...t,failureCount:e.failureCount,failureReason:e.error};case`pause`:return{...t,isPaused:!0};case`continue`:return{...t,isPaused:!1};case`pending`:return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:`pending`,variables:e.variables,submittedAt:Date.now()};case`success`:return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:`success`,isPaused:!1};case`error`:return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:`error`}}};this.state=t(this.state),De.batch(()=>{this.#t.forEach(t=>{t.onMutationUpdate(e)}),this.#n.notify({mutation:this,type:`updated`,action:e})})}};function He(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:`idle`,variables:void 0,submittedAt:0}}var Ue=class extends Ce{#e;#t;#n;constructor(e={}){super(),this.config=e,this.#e=new Set,this.#t=new Map,this.#n=0}build(e,t,n){let r=new Ve({client:e,mutationCache:this,mutationId:++this.#n,options:e.defaultMutationOptions(t),state:n});return this.add(r),r}add(e){this.#e.add(e);let t=We(e);if(typeof t==`string`){let n=this.#t.get(t);n?n.push(e):this.#t.set(t,[e])}this.notify({type:`added`,mutation:e})}remove(e){if(this.#e.delete(e)){let t=We(e);if(typeof t==`string`){let n=this.#t.get(t);if(n){if(n.length>1){let t=n.indexOf(e);t!==-1&&n.splice(t,1)}else n[0]===e&&this.#t.delete(t)}}}this.notify({type:`removed`,mutation:e})}canRun(e){let t=We(e);if(typeof t==`string`){let n=this.#t.get(t)?.find(e=>e.state.status===`pending`);return!n||n===e}return!0}runNext(e){let t=We(e);return typeof t==`string`?(this.#t.get(t)?.find(t=>t!==e&&t.state.isPaused))?.continue()??Promise.resolve():Promise.resolve()}clear(){De.batch(()=>{this.#e.forEach(e=>{this.notify({type:`removed`,mutation:e})}),this.#e.clear(),this.#t.clear()})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find(e=>se(t,e))}findAll(e={}){return this.getAll().filter(t=>se(e,t))}notify(e){De.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return De.batch(()=>Promise.all(e.map(e=>e.continue().catch(E))))}};function We(e){return e.options.scope?.id}var Ge=class extends Ce{#e;constructor(e={}){super(),this.config=e,this.#e=new Map}build(e,t,n){let r=t.queryKey,i=t.queryHash??O(r,t),a=this.get(i);return a||(a=new Le({client:e,queryKey:r,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(r)}),this.add(a)),a}add(e){this.#e.has(e.queryHash)||(this.#e.set(e.queryHash,e),this.notify({type:`added`,query:e}))}remove(e){this.#e.get(e.queryHash)===e&&(e.destroy(),this.#e.delete(e.queryHash),this.notify({type:`removed`,query:e}))}clear(){De.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>D(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>D(e,t)):t}notify(e){De.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){De.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){De.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},Ke=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e={}){this.#e=e.queryCache||new Ge,this.#t=e.mutationCache||new Ue,this.#n=e.defaultOptions||{},this.#r=new Map,this.#i=new Map,this.#a=0}mount(){this.#a++,this.#a===1&&(this.#o=we.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#s=Oe.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#a--,this.#a===0&&(this.#o?.(),this.#o=void 0,this.#s?.(),this.#s=void 0)}isFetching(e){return this.#e.findAll({...e,fetchStatus:`fetching`}).length}isMutating(e){return this.#t.findAll({...e,status:`pending`}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=this.#e.build(this,t),r=n.state.data;return r===void 0?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(oe(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(r))}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){let r=this.defaultQueryOptions({queryKey:e}),i=this.#e.get(r.queryHash)?.state.data,a=re(t,i);if(a!==void 0)return this.#e.build(this,r).setData(a,{...n,manual:!0})}setQueriesData(e,t,n){return De.batch(()=>this.#e.findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;De.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let n=this.#e;return De.batch(()=>{let r=n.findAll(e),i=new Set(r);return r.forEach(e=>{e.reset()}),this.refetchQueries({type:`active`,predicate:e=>i.has(e)},t)})}cancelQueries(e,t={}){let n={revert:!0,...t},r=De.batch(()=>this.#e.findAll(e).map(e=>e.cancel(n)));return Promise.all(r).then(E).catch(E)}invalidateQueries(e,t={}){return De.batch(()=>(this.#e.findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType===`none`?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??`active`},t)))}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},r=De.batch(()=>this.#e.findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n);return n.throwOnError||(t=t.catch(E)),e.state.fetchStatus===`paused`?Promise.resolve():t}));return Promise.all(r).then(E)}async query(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t),r=n.isStaleByTime(oe(t.staleTime,n))?await n.fetch(t):n.state.data,i=t.select;return i?i(r):r}fetchQuery(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t);return n.isStaleByTime(oe(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(E).catch(E)}infiniteQuery(e){return e._type=`infinite`,this.query(e)}fetchInfiniteQuery(e){return e._type=`infinite`,this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(E).catch(E)}ensureInfiniteQueryData(e){return e._type=`infinite`,this.ensureQueryData(e)}resumePausedMutations(){return Oe.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#n}setDefaultOptions(e){this.#n=e}setQueryDefaults(e,t){this.#r.set(ce(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#r.values()],n={};return t.forEach(t=>{le(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){this.#i.set(ce(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#i.values()],n={};return t.forEach(t=>{le(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#n.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||=O(t.queryKey,t),t.refetchOnReconnect===void 0&&(t.refetchOnReconnect=t.networkMode!==`always`),t.throwOnError===void 0&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode=`offlineFirst`),t.queryFn===ve&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...this.#n.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}},qe=u(v(),1),Je=new Ke({defaultOptions:{queries:{refetchOnWindowFocus:!1,retry:1}}});_();function Ye(){return Ye=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ye.apply(null,arguments)}var Xe;(function(e){e.Pop=`POP`,e.Push=`PUSH`,e.Replace=`REPLACE`})(Xe||={});var Ze=`popstate`;function Qe(e){e===void 0&&(e={});function t(e,t){let{pathname:n,search:r,hash:i}=e.location;return rt(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){return typeof t==`string`?t:it(t)}return ot(t,n,null,e)}function $e(e){e===void 0&&(e={});function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=at(e.location.hash.substr(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),rt(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:it(t))}function r(e,t){et(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(`+JSON.stringify(t)+`)`)}return ot(t,n,r,e)}function A(e,t){if(e===!1||e==null)throw Error(t)}function et(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function tt(){return Math.random().toString(36).substr(2,8)}function nt(e,t){return{usr:e.state,key:e.key,idx:t}}function rt(e,t,n,r){return n===void 0&&(n=null),Ye({pathname:typeof e==`string`?e:e.pathname,search:``,hash:``},typeof t==`string`?at(t):t,{state:n,key:t&&t.key||r||tt()})}function it(e){let{pathname:t=`/`,search:n=``,hash:r=``}=e;return n&&n!==`?`&&(t+=n.charAt(0)===`?`?n:`?`+n),r&&r!==`#`&&(t+=r.charAt(0)===`#`?r:`#`+r),t}function at(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function ot(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=Xe.Pop,c=null,l=u();l??(l=0,o.replaceState(Ye({},o.state,{idx:l}),``));function u(){return(o.state||{idx:null}).idx}function d(){s=Xe.Pop;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=Xe.Push;let r=rt(h.location,e,t);n&&n(r,e),l=u()+1;let d=nt(r,l),f=h.createHref(r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=Xe.Replace;let r=rt(h.location,e,t);n&&n(r,e),l=u();let i=nt(r,l),d=h.createHref(r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){let t=i.location.origin===`null`?i.location.href:i.location.origin,n=typeof e==`string`?e:it(e);return n=n.replace(/ $/,`%20`),A(t,`No window.location.(origin|href) available to create URL for href: `+n),new URL(n,t)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(Ze,d),c=e,()=>{i.removeEventListener(Ze,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}var st;(function(e){e.data=`data`,e.deferred=`deferred`,e.redirect=`redirect`,e.error=`error`})(st||={});function ct(e,t,n){return n===void 0&&(n=`/`),lt(e,t,n,!1)}function lt(e,t,n,r){let i=Tt((typeof t==`string`?at(t):t).pathname||`/`,n);if(i==null)return null;let a=ut(e);ft(a);let o=null,s=j(i);for(let e=0;o==null&&e<a.length;++e)o=St(a[e],s,r);return o}function ut(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r=``);let i=(e,i,a)=>{let o={relativePath:a===void 0?e.path||``:a,caseSensitive:e.caseSensitive===!0,childrenIndex:i,route:e};o.relativePath.startsWith(`/`)&&(A(o.relativePath.startsWith(r),`Absolute route path "`+o.relativePath+`" nested under path `+(`"`+r+`" is not valid. An absolute child route path `)+`must start with the combined path of all its parent routes.`),o.relativePath=o.relativePath.slice(r.length));let s=Nt([r,o.relativePath]),c=n.concat(o);e.children&&e.children.length>0&&(A(e.index!==!0,`Index routes must not have child routes. Please remove `+(`all child routes from route path "`+s+`".`)),ut(e.children,t,c,s)),(e.path!=null||e.index)&&t.push({path:s,score:bt(s,e.index),routesMeta:c})};return e.forEach((e,t)=>{var n;if(e.path===``||!((n=e.path)!=null&&n.includes(`?`)))i(e,t);else for(let n of dt(e.path))i(e,t,n)}),t}function dt(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=dt(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ft(e){e.sort((e,t)=>e.score===t.score?xt(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var pt=/^:[\w-]+$/,mt=3,ht=2,gt=1,_t=10,vt=-2,yt=e=>e===`*`;function bt(e,t){let n=e.split(`/`),r=n.length;return n.some(yt)&&(r+=vt),t&&(r+=ht),n.filter(e=>!yt(e)).reduce((e,t)=>e+(pt.test(t)?mt:t===``?gt:_t),r)}function xt(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function St(e,t,n){n===void 0&&(n=!1);let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=Ct({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=Ct({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:Nt([a,u.pathname]),pathnameBase:Pt(Nt([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=Nt([a,u.pathnameBase]))}return o}function Ct(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=wt(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,t,n)=>{let{paramName:r,isOptional:i}=t;if(r===`*`){let e=s[n]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let c=s[n];return e[r]=i&&!c?void 0:(c||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function wt(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),et(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "`+e+`" will be treated as if it were `+(`"`+e.replace(/\*$/,`/*`)+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+(`please change the route path to "`+e.replace(/\*$/,`/*`)+`".`));let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n)=>(r.push({paramName:t,isOptional:n!=null}),n?`/?([^\\/]+)?`:`/([^\\/]+)`));return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function j(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return et(!1,`The URL path "`+e+`" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent `+(`encoding (`+t+`).`)),e}}function Tt(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Et(e,t){t===void 0&&(t=`/`);let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?at(e):e,a;return n?(n=Mt(n),a=n.startsWith(`/`)?Dt(n.substring(1),`/`):Dt(n,t)):a=t,{pathname:a,search:Ft(r),hash:It(i)}}function Dt(e,t){let n=t.replace(/\/+$/,``).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ot(e,t,n,r){return`Cannot include a '`+e+`' character in a manually specified `+("`to."+t+"` field ["+JSON.stringify(r)+`].  Please separate it out to the `)+("`to."+n+"` field. Alternatively you may provide the full path as ")+`a string in <Link to="..."> and the router will parse it for you.`}function kt(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function At(e,t){let n=kt(e);return t?n.map((e,t)=>t===n.length-1?e.pathname:e.pathnameBase):n.map(e=>e.pathnameBase)}function jt(e,t,n,r){r===void 0&&(r=!1);let i;typeof e==`string`?i=at(e):(i=Ye({},e),A(!i.pathname||!i.pathname.includes(`?`),Ot(`?`,`pathname`,`search`,i)),A(!i.pathname||!i.pathname.includes(`#`),Ot(`#`,`pathname`,`hash`,i)),A(!i.search||!i.search.includes(`#`),Ot(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Et(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Mt=e=>e.replace(/\/\/+/g,`/`),Nt=e=>Mt(e.join(`/`)),Pt=e=>e.replace(/\/+$/,``).replace(/^\/*/,`/`),Ft=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,It=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e;function Lt(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}var Rt=[`post`,`put`,`patch`,`delete`];new Set(Rt);var zt=[`get`,...Rt];new Set(zt);function Bt(){return Bt=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Bt.apply(null,arguments)}var Vt=x.createContext(null),Ht=x.createContext(null),Ut=x.createContext(null),Wt=x.createContext(null),Gt=x.createContext({outlet:null,matches:[],isDataRoute:!1}),Kt=x.createContext(null);function qt(e,t){let{relative:n}=t===void 0?{}:t;!Jt()&&A(!1);let{basename:r,navigator:i}=x.useContext(Ut),{hash:a,pathname:o,search:s}=nn(e,{relative:n}),c=o;return r!==`/`&&(c=o===`/`?r:Nt([r,o])),i.createHref({pathname:c,search:s,hash:a})}function Jt(){return x.useContext(Wt)!=null}function Yt(){return!Jt()&&A(!1),x.useContext(Wt).location}function M(){return x.useContext(Wt).navigationType}function Xt(e){x.useContext(Ut).static||x.useLayoutEffect(e)}function Zt(){let{isDataRoute:e}=x.useContext(Gt);return e?vn():Qt()}function Qt(){!Jt()&&A(!1);let e=x.useContext(Vt),{basename:t,future:n,navigator:r}=x.useContext(Ut),{matches:i}=x.useContext(Gt),{pathname:a}=Yt(),o=JSON.stringify(At(i,n.v7_relativeSplatPath)),s=x.useRef(!1);return Xt(()=>{s.current=!0}),x.useCallback(function(n,i){if(i===void 0&&(i={}),!s.current)return;if(typeof n==`number`){r.go(n);return}let c=jt(n,JSON.parse(o),a,i.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Nt([t,c.pathname])),(i.replace?r.replace:r.push)(c,i.state,i)},[t,r,o,a,e])}var $t=x.createContext(null);function en(e){let t=x.useContext(Gt).outlet;return t&&x.createElement($t.Provider,{value:e},t)}function tn(){let{matches:e}=x.useContext(Gt),t=e[e.length-1];return t?t.params:{}}function nn(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=x.useContext(Ut),{matches:i}=x.useContext(Gt),{pathname:a}=Yt(),o=JSON.stringify(At(i,r.v7_relativeSplatPath));return x.useMemo(()=>jt(e,JSON.parse(o),a,n===`path`),[e,o,a,n])}function rn(e,t){return an(e,t)}function an(e,t,n,r){!Jt()&&A(!1);let{navigator:i}=x.useContext(Ut),{matches:a}=x.useContext(Gt),o=a[a.length-1],s=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:`/`;o&&o.route;let l=Yt(),u;if(t){var d;let e=typeof t==`string`?at(t):t;!(c===`/`||(d=e.pathname)!=null&&d.startsWith(c))&&A(!1),u=e}else u=l;let f=u.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=ct(e,{pathname:p}),h=un(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},s,e.params),pathname:Nt([c,i.encodeLocation?i.encodeLocation(e.pathname).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Nt([c,i.encodeLocation?i.encodeLocation(e.pathnameBase).pathname:e.pathnameBase])})),a,n,r);return t&&h?x.createElement(Wt.Provider,{value:{location:Bt({pathname:`/`,search:``,hash:``,state:null,key:`default`},u),navigationType:Xe.Pop}},h):h}function on(){let e=_n(),t=Lt(e)?e.status+` `+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null;return x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:{padding:`0.5rem`,backgroundColor:`rgba(200,200,200, 0.5)`}},n):null,null)}var sn=x.createElement(on,null),cn=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error(`React Router caught the following error during render`,e,t)}render(){return this.state.error===void 0?this.props.children:x.createElement(Gt.Provider,{value:this.props.routeContext},x.createElement(Kt.Provider,{value:this.state.error,children:this.props.component}))}};function ln(e){let{routeContext:t,match:n,children:r}=e,i=x.useContext(Vt);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),x.createElement(Gt.Provider,{value:t},r)}function un(e,t,n,r){if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let a=e,o=n?.errors;if(o!=null){let e=a.findIndex(e=>e.route.id&&o?.[e.route.id]!==void 0);!(e>=0)&&A(!1),a=a.slice(0,Math.min(a.length,e+1))}let s=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let e=0;e<a.length;e++){let t=a[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(c=e),t.route.id){let{loaderData:e,errors:r}=n,i=t.route.loader&&e[t.route.id]===void 0&&(!r||r[t.route.id]===void 0);if(t.route.lazy||i){s=!0,a=c>=0?a.slice(0,c+1):[a[0]];break}}}return a.reduceRight((e,r,i)=>{let l,u=!1,d=null,f=null;n&&(l=o&&r.route.id?o[r.route.id]:void 0,d=r.route.errorElement||sn,s&&(c<0&&i===0?(bn(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),u=!0,f=null):c===i&&(u=!0,f=r.route.hydrateFallbackElement||null)));let p=t.concat(a.slice(0,i+1)),m=()=>{let t;return t=l?d:u?f:r.route.Component?x.createElement(r.route.Component,null):r.route.element?r.route.element:e,x.createElement(ln,{match:r,routeContext:{outlet:e,matches:p,isDataRoute:n!=null},children:t})};return n&&(r.route.ErrorBoundary||r.route.errorElement||i===0)?x.createElement(cn,{location:n.location,revalidation:n.revalidation,component:d,error:l,children:m(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):m()},null)}var dn=function(e){return e.UseBlocker=`useBlocker`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e}(dn||{}),fn=function(e){return e.UseBlocker=`useBlocker`,e.UseLoaderData=`useLoaderData`,e.UseActionData=`useActionData`,e.UseRouteError=`useRouteError`,e.UseNavigation=`useNavigation`,e.UseRouteLoaderData=`useRouteLoaderData`,e.UseMatches=`useMatches`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e.UseRouteId=`useRouteId`,e}(fn||{});function pn(e){let t=x.useContext(Vt);return!t&&A(!1),t}function mn(e){let t=x.useContext(Ht);return!t&&A(!1),t}function hn(e){let t=x.useContext(Gt);return!t&&A(!1),t}function gn(e){let t=hn(e),n=t.matches[t.matches.length-1];return!n.route.id&&A(!1),n.route.id}function _n(){let e=x.useContext(Kt),t=mn(fn.UseRouteError),n=gn(fn.UseRouteError);return e===void 0?t.errors?.[n]:e}function vn(){let{router:e}=pn(dn.UseNavigateStable),t=gn(fn.UseNavigateStable),n=x.useRef(!1);return Xt(()=>{n.current=!0}),x.useCallback(function(r,i){i===void 0&&(i={}),n.current&&(typeof r==`number`?e.navigate(r):e.navigate(r,Bt({fromRouteId:t},i)))},[e,t])}var yn={};function bn(e,t,n){!t&&!yn[e]&&(yn[e]=!0)}var xn=(e,t,n)=>(``+t+("You can use the `"+e+"` future flag to opt-in early. ")+(`For more information, see `+n+`.`),void 0);function Sn(e,t){e?.v7_startTransition===void 0&&xn(`v7_startTransition`,"React Router will begin wrapping state updates in `React.startTransition` in v7",`https://reactrouter.com/v6/upgrading/future#v7_starttransition`),e?.v7_relativeSplatPath===void 0&&(!t||t.v7_relativeSplatPath===void 0)&&xn(`v7_relativeSplatPath`,`Relative route resolution within Splat routes is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath`),t&&(t.v7_fetcherPersist===void 0&&xn(`v7_fetcherPersist`,`The persistence behavior of fetchers is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist`),t.v7_normalizeFormMethod===void 0&&xn(`v7_normalizeFormMethod`,"Casing of `formMethod` fields is being normalized to uppercase in v7",`https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod`),t.v7_partialHydration===void 0&&xn(`v7_partialHydration`,"`RouterProvider` hydration behavior is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_partialhydration`),t.v7_skipActionErrorRevalidation===void 0&&xn(`v7_skipActionErrorRevalidation`,"The revalidation behavior after 4xx/5xx `action` responses is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation`))}function Cn(e){return en(e.context)}function wn(e){A(!1)}function Tn(e){let{basename:t=`/`,children:n=null,location:r,navigationType:i=Xe.Pop,navigator:a,static:o=!1,future:s}=e;Jt()&&A(!1);let c=t.replace(/^\/*/,`/`),l=x.useMemo(()=>({basename:c,navigator:a,static:o,future:Bt({v7_relativeSplatPath:!1},s)}),[c,s,a,o]);typeof r==`string`&&(r=at(r));let{pathname:u=`/`,search:d=``,hash:f=``,state:p=null,key:m=`default`}=r,h=x.useMemo(()=>{let e=Tt(u,c);return e==null?null:{location:{pathname:e,search:d,hash:f,state:p,key:m},navigationType:i}},[c,u,d,f,p,m,i]);return h==null?null:x.createElement(Ut.Provider,{value:l},x.createElement(Wt.Provider,{children:n,value:h}))}function En(e){let{children:t,location:n}=e;return rn(On(t),n)}var Dn=function(e){return e[e.pending=0]=`pending`,e[e.success=1]=`success`,e[e.error=2]=`error`,e}(Dn||{});new Promise(()=>{}),x.Component;function On(e,t){t===void 0&&(t=[]);let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,On(e.props.children,i));return}e.type!==wn&&A(!1),e.props.index&&e.props.children&&A(!1);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=On(e.props.children,i)),n.push(a)}),n}function kn(){return kn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},kn.apply(null,arguments)}function An(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function jn(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Mn(e,t){return e.button===0&&(!t||t===`_self`)&&!jn(e)}function Nn(e){return e===void 0&&(e=``),new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function Pn(e,t){let n=Nn(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Fn=[`onClick`,`relative`,`reloadDocument`,`replace`,`state`,`target`,`to`,`preventScrollReset`,`viewTransition`],In=`6`;try{window.__reactRouterVersion=In}catch{}var Ln=x.startTransition;function Rn(e){let{basename:t,children:n,future:r,window:i}=e,a=x.useRef();a.current??=Qe({window:i,v5Compat:!0});let o=a.current,[s,c]=x.useState({action:o.action,location:o.location}),{v7_startTransition:l}=r||{},u=x.useCallback(e=>{l&&Ln?Ln(()=>c(e)):c(e)},[c,l]);return x.useLayoutEffect(()=>o.listen(u),[o,u]),x.useEffect(()=>Sn(r),[r]),x.createElement(Tn,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:o,future:r})}function zn(e){let{basename:t,children:n,future:r,window:i}=e,a=x.useRef();a.current??=$e({window:i,v5Compat:!0});let o=a.current,[s,c]=x.useState({action:o.action,location:o.location}),{v7_startTransition:l}=r||{},u=x.useCallback(e=>{l&&Ln?Ln(()=>c(e)):c(e)},[c,l]);return x.useLayoutEffect(()=>o.listen(u),[o,u]),x.useEffect(()=>Sn(r),[r]),x.createElement(Tn,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:o,future:r})}var Bn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Vn=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,N=x.forwardRef(function(e,t){let{onClick:n,relative:r,reloadDocument:i,replace:a,state:o,target:s,to:c,preventScrollReset:l,viewTransition:u}=e,d=An(e,Fn),{basename:f}=x.useContext(Ut),p,m=!1;if(typeof c==`string`&&Vn.test(c)&&(p=c,Bn))try{let e=new URL(window.location.href),t=c.startsWith(`//`)?new URL(e.protocol+c):new URL(c),n=Tt(t.pathname,f);t.origin===e.origin&&n!=null?c=n+t.search+t.hash:m=!0}catch{}let h=qt(c,{relative:r}),g=Wn(c,{replace:a,state:o,target:s,preventScrollReset:l,relative:r,viewTransition:u});function _(e){n&&n(e),e.defaultPrevented||g(e)}return x.createElement(`a`,kn({},d,{href:p||h,onClick:m||i?n:_,ref:t,target:s}))}),Hn;(function(e){e.UseScrollRestoration=`useScrollRestoration`,e.UseSubmit=`useSubmit`,e.UseSubmitFetcher=`useSubmitFetcher`,e.UseFetcher=`useFetcher`,e.useViewTransitionState=`useViewTransitionState`})(Hn||={});var Un;(function(e){e.UseFetcher=`useFetcher`,e.UseFetchers=`useFetchers`,e.UseScrollRestoration=`useScrollRestoration`})(Un||={});function Wn(e,t){let{target:n,replace:r,state:i,preventScrollReset:a,relative:o,viewTransition:s}=t===void 0?{}:t,c=Zt(),l=Yt(),u=nn(e,{relative:o});return x.useCallback(t=>{if(Mn(t,n)){t.preventDefault();let n=r===void 0?it(l)===it(u):r;c(e,{replace:n,state:i,preventScrollReset:a,relative:o,viewTransition:s})}},[l,c,u,r,i,n,e,a,o,s])}function Gn(e){let t=x.useRef(Nn(e)),n=x.useRef(!1),r=Yt(),i=x.useMemo(()=>Pn(r.search,n.current?null:t.current),[r.search]),a=Zt();return[i,x.useCallback((e,t)=>{let r=Nn(typeof e==`function`?e(i):e);n.current=!0,a(`?`+r,t)},[a,i])]}var Kn=e=>{let t=e.slice(1);try{return decodeURIComponent(t)}catch{return t}};function qn(){let{pathname:e,hash:t}=Yt(),n=M();return(0,x.useEffect)(()=>{if(n!==`POP`){if(t){let e=Kn(t),n=window.setTimeout(()=>{document.getElementById(e)?.scrollIntoView({behavior:`smooth`})},50);return()=>window.clearTimeout(n)}window.scrollTo({top:0,left:0,behavior:`instant`})}},[e,t,n]),null}var Jn=(0,x.createContext)({});function Yn(e){let t=(0,x.useRef)(null);return t.current===null&&(t.current=e()),t.current}var Xn=(0,x.createContext)(null),Zn=(0,x.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function Qn(e=!0){let t=(0,x.useContext)(Xn);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,x.useId)();(0,x.useEffect)(()=>{e&&i(a)},[e]);let o=(0,x.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var $n=typeof window<`u`,er=$n?x.useLayoutEffect:x.useEffect,tr=e=>e,nr=tr,rr=tr;function ir(e){let t;return()=>(t===void 0&&(t=e()),t)}var ar=(e,t,n)=>{let r=t-e;return r===0?1:(n-e)/r},or=e=>e*1e3,sr=e=>e/1e3,cr={skipAnimations:!1,useManualTiming:!1};function lr(e){let t=new Set,n=new Set,r=!1,i=!1,a=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function s(t){a.has(t)&&(c.schedule(t),e()),t(o)}let c={schedule:(e,i=!1,o=!1)=>{let s=o&&r?t:n;return i&&a.add(e),s.has(e)||s.add(e),e},cancel:e=>{n.delete(e),a.delete(e)},process:e=>{o=e,r?i=!0:(r=!0,[t,n]=[n,t],t.forEach(s),t.clear(),r=!1,i&&(i=!1,c.process(e)))}};return c}var ur=[`read`,`resolveKeyframes`,`update`,`preRender`,`render`,`postRender`],dr=40;function fr(e,t){let n=!1,r=!0,i={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,o=ur.reduce((e,t)=>(e[t]=lr(a),e),{}),{read:s,resolveKeyframes:c,update:l,preRender:u,render:d,postRender:f}=o,p=()=>{let a=cr.useManualTiming?i.timestamp:performance.now();n=!1,i.delta=r?1e3/60:Math.max(Math.min(a-i.timestamp,dr),1),i.timestamp=a,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),u.process(i),d.process(i),f.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(p))},m=()=>{n=!0,r=!0,i.isProcessing||e(p)};return{schedule:ur.reduce((e,t)=>{let r=o[t];return e[t]=(e,t=!1,i=!1)=>(n||m(),r.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<ur.length;t++)o[ur[t]].cancel(e)},state:i,steps:o}}var{schedule:P,cancel:pr,state:F,steps:mr}=fr(typeof requestAnimationFrame<`u`?requestAnimationFrame:tr,!0),hr=(0,x.createContext)({strict:!1}),gr={animation:[`animate`,`variants`,`whileHover`,`whileTap`,`exit`,`whileInView`,`whileFocus`,`whileDrag`],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},_r={};for(let e in gr)_r[e]={isEnabled:t=>gr[e].some(e=>!!t[e])};function vr(e){for(let t in e)_r[t]={..._r[t],...e[t]}}var yr=new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.ignoreStrict.viewport`.split(`.`));function br(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||yr.has(e)}var xr=c({default:()=>Sr}),Sr,Cr=o((()=>{throw Sr={},Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`)})),wr=e=>!br(e);function Tr(e){e&&(wr=t=>t.startsWith(`on`)?!br(t):e(t))}try{Tr((Cr(),d(xr)).default)}catch{}function Er(e,t,n){let r={};for(let i in e)(i!==`values`||typeof e.values!=`object`)&&(wr(i)||n===!0&&br(i)||!t&&!br(i)||e.draggable&&i.startsWith(`onDrag`))&&(r[i]=e[i]);return r}function Dr({children:e,isValidProp:t,...n}){t&&Tr(t),n={...(0,x.useContext)(Zn),...n},n.isStatic=Yn(()=>n.isStatic);let r=(0,x.useMemo)(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion]);return(0,S.jsx)(Zn.Provider,{value:r,children:e})}function Or(e){if(typeof Proxy>`u`)return e;let t=new Map;return new Proxy((...t)=>e(...t),{get:(n,r)=>r===`create`?e:(t.has(r)||t.set(r,e(r)),t.get(r))})}var kr=(0,x.createContext)({});function Ar(e){return typeof e==`string`||Array.isArray(e)}function jr(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}var Mr=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`exit`],Nr=[`initial`,...Mr];function Pr(e){return jr(e.animate)||Nr.some(t=>Ar(e[t]))}function Fr(e){return!!(Pr(e)||e.variants)}function Ir(e,t){if(Pr(e)){let{initial:t,animate:n}=e;return{initial:t===!1||Ar(t)?t:void 0,animate:Ar(n)?n:void 0}}return e.inherit===!1?{}:t}function Lr(e){let{initial:t,animate:n}=Ir(e,(0,x.useContext)(kr));return(0,x.useMemo)(()=>({initial:t,animate:n}),[Rr(t),Rr(n)])}function Rr(e){return Array.isArray(e)?e.join(` `):e}var zr=Symbol.for(`motionComponentSymbol`);function Br(e){return e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`current`)}function Vr(e,t,n){return(0,x.useCallback)(r=>{r&&e.onMount&&e.onMount(r),t&&(r?t.mount(r):t.unmount()),n&&(typeof n==`function`?n(r):Br(n)&&(n.current=r))},[t])}var Hr=e=>e.replace(/([a-z])([A-Z])/gu,`$1-$2`).toLowerCase(),Ur=`data-`+Hr(`framerAppearId`),{schedule:Wr,cancel:Gr}=fr(queueMicrotask,!1),Kr=(0,x.createContext)({});function qr(e,t,n,r,i){let{visualElement:a}=(0,x.useContext)(kr),o=(0,x.useContext)(hr),s=(0,x.useContext)(Xn),c=(0,x.useContext)(Zn).reducedMotion,l=(0,x.useRef)(null);r||=o.renderer,!l.current&&r&&(l.current=r(e,{visualState:t,parent:a,props:n,presenceContext:s,blockInitialAnimation:s?s.initial===!1:!1,reducedMotionConfig:c}));let u=l.current,d=(0,x.useContext)(Kr);u&&!u.projection&&i&&(u.type===`html`||u.type===`svg`)&&Jr(l.current,n,i,d);let f=(0,x.useRef)(!1);(0,x.useInsertionEffect)(()=>{u&&f.current&&u.update(n,s)});let p=n[Ur],m=(0,x.useRef)(!!p&&!window.MotionHandoffIsComplete?.call(window,p)&&window.MotionHasOptimisedAnimation?.call(window,p));return er(()=>{u&&(f.current=!0,window.MotionIsMounted=!0,u.updateFeatures(),Wr.render(u.render),m.current&&u.animationState&&u.animationState.animateChanges())}),(0,x.useEffect)(()=>{u&&(!m.current&&u.animationState&&u.animationState.animateChanges(),m.current&&=(queueMicrotask(()=>{var e;(e=window.MotionHandoffMarkAsComplete)==null||e.call(window,p)}),!1))}),u}function Jr(e,t,n,r){let{layoutId:i,layout:a,drag:o,dragConstraints:s,layoutScroll:c,layoutRoot:l}=t;e.projection=new n(e.latestValues,t[`data-framer-portal-id`]?void 0:Yr(e.parent)),e.projection.setOptions({layoutId:i,layout:a,alwaysMeasureLayout:!!o||s&&Br(s),visualElement:e,animationType:typeof a==`string`?a:`both`,initialPromotionConfig:r,layoutScroll:c,layoutRoot:l})}function Yr(e){if(e)return e.options.allowProjection===!1?Yr(e.parent):e.projection}function Xr({preloadedFeatures:e,createVisualElement:t,useRender:n,useVisualState:r,Component:i}){e&&vr(e);function a(a,o){let s,c={...(0,x.useContext)(Zn),...a,layoutId:Zr(a)},{isStatic:l}=c,u=Lr(a),d=r(a,l);if(!l&&$n){Qr(c,e);let n=$r(c);s=n.MeasureLayout,u.visualElement=qr(i,d,c,t,n.ProjectionNode)}return(0,S.jsxs)(kr.Provider,{value:u,children:[s&&u.visualElement?(0,S.jsx)(s,{visualElement:u.visualElement,...c}):null,n(i,a,Vr(d,u.visualElement,o),d,l,u.visualElement)]})}a.displayName=`motion.${typeof i==`string`?i:`create(${i.displayName??i.name??``})`}`;let o=(0,x.forwardRef)(a);return o[zr]=i,o}function Zr({layoutId:e}){let t=(0,x.useContext)(Jn).id;return t&&e!==void 0?t+`-`+e:e}function Qr(e,t){(0,x.useContext)(hr).strict}function $r(e){let{drag:t,layout:n}=_r;if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:t?.isEnabled(e)||n?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}var ei=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function ti(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(ei.indexOf(e)>-1||/[A-Z]/u.test(e))}function ni(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function ri(e,t,n,r){if(typeof t==`function`){let[i,a]=ni(r);t=t(n===void 0?e.custom:n,i,a)}if(typeof t==`string`&&(t=e.variants&&e.variants[t]),typeof t==`function`){let[i,a]=ni(r);t=t(n===void 0?e.custom:n,i,a)}return t}var ii=e=>Array.isArray(e),ai=e=>!!(e&&typeof e==`object`&&e.mix&&e.toValue),oi=e=>ii(e)?e[e.length-1]||0:e,si=e=>!!(e&&e.getVelocity);function ci(e){let t=si(e)?e.get():e;return ai(t)?t.toValue():t}function li({scrapeMotionValuesFromProps:e,createRenderState:t,onUpdate:n},r,i,a){let o={latestValues:di(r,i,a,e),renderState:t()};return n&&(o.onMount=e=>n({props:r,current:e,...o}),o.onUpdate=e=>n(e)),o}var ui=e=>(t,n)=>{let r=(0,x.useContext)(kr),i=(0,x.useContext)(Xn),a=()=>li(e,t,r,i);return n?a():Yn(a)};function di(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=ci(a[e]);let{initial:o,animate:s}=e,c=Pr(e),l=Fr(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!jr(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=ri(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var fi=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],I=new Set(fi),pi=e=>t=>typeof t==`string`&&t.startsWith(e),mi=pi(`--`),hi=pi(`var(--`),gi=e=>hi(e)?_i.test(e.split(`/*`)[0].trim()):!1,_i=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,vi=(e,t)=>t&&typeof e==`number`?t.transform(e):e,yi=(e,t,n)=>n>t?t:n<e?e:n,bi={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},xi={...bi,transform:e=>yi(0,1,e)},Si={...bi,default:1},Ci=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),wi=Ci(`deg`),Ti=Ci(`%`),L=Ci(`px`),Ei=Ci(`vh`),Di=Ci(`vw`),Oi={...Ti,parse:e=>Ti.parse(e)/100,transform:e=>Ti.transform(e*100)},ki={borderWidth:L,borderTopWidth:L,borderRightWidth:L,borderBottomWidth:L,borderLeftWidth:L,borderRadius:L,radius:L,borderTopLeftRadius:L,borderTopRightRadius:L,borderBottomRightRadius:L,borderBottomLeftRadius:L,width:L,maxWidth:L,height:L,maxHeight:L,top:L,right:L,bottom:L,left:L,padding:L,paddingTop:L,paddingRight:L,paddingBottom:L,paddingLeft:L,margin:L,marginTop:L,marginRight:L,marginBottom:L,marginLeft:L,backgroundPositionX:L,backgroundPositionY:L},Ai={rotate:wi,rotateX:wi,rotateY:wi,rotateZ:wi,scale:Si,scaleX:Si,scaleY:Si,scaleZ:Si,skew:wi,skewX:wi,skewY:wi,distance:L,translateX:L,translateY:L,translateZ:L,x:L,y:L,z:L,perspective:L,transformPerspective:L,opacity:xi,originX:Oi,originY:Oi,originZ:L},ji={...bi,transform:Math.round},Mi={...ki,...Ai,zIndex:ji,size:L,fillOpacity:xi,strokeOpacity:xi,numOctaves:ji},Ni={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},Pi=fi.length;function Fi(e,t,n){let r=``,i=!0;for(let a=0;a<Pi;a++){let o=fi[a],s=e[o];if(s===void 0)continue;let c=!0;if(c=typeof s==`number`?s===+!!o.startsWith(`scale`):parseFloat(s)===0,!c||n){let e=vi(s,Mi[o]);if(!c){i=!1;let t=Ni[o]||o;r+=`${t}(${e}) `}n&&(t[o]=e)}}return r=r.trim(),n?r=n(t,i?``:r):i&&(r=`none`),r}function Ii(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(I.has(e))o=!0;else if(mi(e))i[e]=n;else{let t=vi(n,Mi[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=Fi(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}var Li={offset:`stroke-dashoffset`,array:`stroke-dasharray`},Ri={offset:`strokeDashoffset`,array:`strokeDasharray`};function zi(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?Li:Ri;e[a.offset]=L.transform(-r);let o=L.transform(t),s=L.transform(n);e[a.array]=`${o} ${s}`}function Bi(e,t,n){return typeof e==`string`?e:L.transform(t+n*e)}function Vi(e,t,n){return`${Bi(t,e.x,e.width)} ${Bi(n,e.y,e.height)}`}function Hi(e,{attrX:t,attrY:n,attrScale:r,originX:i,originY:a,pathLength:o,pathSpacing:s=1,pathOffset:c=0,...l},u,d){if(Ii(e,l,d),u){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:f,style:p,dimensions:m}=e;f.transform&&(m&&(p.transform=f.transform),delete f.transform),m&&(i!==void 0||a!==void 0||p.transform)&&(p.transformOrigin=Vi(m,i===void 0?.5:i,a===void 0?.5:a)),t!==void 0&&(f.x=t),n!==void 0&&(f.y=n),r!==void 0&&(f.scale=r),o!==void 0&&zi(f,o,s,c,!1)}var Ui=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),Wi=()=>({...Ui(),attrs:{}}),Gi=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function Ki(e,{style:t,vars:n},r,i){Object.assign(e.style,t,i&&i.getProjectionStyles(r));for(let t in n)e.style.setProperty(t,n[t])}var qi=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]);function Ji(e,t,n,r){Ki(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(qi.has(n)?n:Hr(n),t.attrs[n])}var Yi={};function Xi(e){Object.assign(Yi,e)}function R(e,{layout:t,layoutId:n}){return I.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!Yi[e]||e===`opacity`)}function z(e,t,n){let{style:r}=e,i={};for(let a in r)(si(r[a])||t.style&&si(t.style[a])||R(a,e)||n?.getValue(a)?.liveStyle!==void 0)&&(i[a]=r[a]);return i}function Zi(e,t,n){let r=z(e,t,n);for(let n in e)if(si(e[n])||si(t[n])){let t=fi.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}function Qi(e,t){try{t.dimensions=typeof e.getBBox==`function`?e.getBBox():e.getBoundingClientRect()}catch{t.dimensions={x:0,y:0,width:0,height:0}}}var $i=[`x`,`y`,`width`,`height`,`cx`,`cy`,`r`],ea={useVisualState:ui({scrapeMotionValuesFromProps:Zi,createRenderState:Wi,onUpdate:({props:e,prevProps:t,current:n,renderState:r,latestValues:i})=>{if(!n)return;let a=!!e.drag;if(!a){for(let e in i)if(I.has(e)){a=!0;break}}if(!a)return;let o=!t;if(t)for(let n=0;n<$i.length;n++){let r=$i[n];e[r]!==t[r]&&(o=!0)}o&&P.read(()=>{Qi(n,r),P.render(()=>{Hi(r,i,Gi(n.tagName),e.transformTemplate),Ji(n,r)})})}})},ta={useVisualState:ui({scrapeMotionValuesFromProps:z,createRenderState:Ui})};function na(e,t,n){for(let r in t)!si(t[r])&&!R(r,n)&&(e[r]=t[r])}function ra({transformTemplate:e},t){return(0,x.useMemo)(()=>{let n=Ui();return Ii(n,t,e),Object.assign({},n.vars,n.style)},[t])}function ia(e,t){let n=e.style||{},r={};return na(r,n,e),Object.assign(r,ra(e,t)),r}function aa(e,t){let n={},r=ia(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}function oa(e,t,n,r){let i=(0,x.useMemo)(()=>{let n=Wi();return Hi(n,t,Gi(r),e.transformTemplate),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};na(t,e.style,e),i.style={...t,...i.style}}return i}function sa(e=!1){return(t,n,r,{latestValues:i},a)=>{let o=(ti(t)?oa:aa)(n,i,a,t),s=Er(n,typeof t==`string`,e),c=t===x.Fragment?{}:{...s,...o,ref:r},{children:l}=n,u=(0,x.useMemo)(()=>si(l)?l.get():l,[l]);return(0,x.createElement)(t,{...c,children:u})}}function ca(e,t){return function(n,{forwardMotionProps:r}={forwardMotionProps:!1}){return Xr({...ti(n)?ea:ta,preloadedFeatures:e,useRender:sa(r),createVisualElement:t,Component:n})}}function la(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}function ua(e,t,n){let r=e.getProps();return ri(r,t,n===void 0?r.custom:n,e)}var da=ir(()=>window.ScrollTimeline!==void 0),fa=class{constructor(e){this.stop=()=>this.runAll(`stop`),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>`finished`in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e,t){let n=this.animations.map(n=>{if(da()&&n.attachTimeline)return n.attachTimeline(e);if(typeof t==`function`)return t(n)});return()=>{n.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){this.setAll(`time`,e)}get speed(){return this.getAll(`speed`)}set speed(e){this.setAll(`speed`,e)}get startTime(){return this.getAll(`startTime`)}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll(`flatten`)}play(){this.runAll(`play`)}pause(){this.runAll(`pause`)}cancel(){this.runAll(`cancel`)}complete(){this.runAll(`complete`)}},pa=class extends fa{then(e,t){return Promise.all(this.animations).then(e).catch(t)}};function ma(e,t){return e?e[t]||e.default||e:void 0}var ha=2e4;function ga(e){let t=0,n=e.next(t);for(;!n.done&&t<2e4;)t+=50,n=e.next(t);return t>=2e4?1/0:t}function _a(e){return typeof e==`function`}function va(e,t){e.timeline=t,e.onfinish=null}var ya=e=>Array.isArray(e)&&typeof e[0]==`number`,ba={linearEasing:void 0};function xa(e,t){let n=ir(e);return()=>ba[t]??n()}var Sa=xa(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),Ca=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=e(ar(0,i-1,t))+`, `;return`linear(${r.substring(0,r.length-2)})`};function wa(e){return!!(typeof e==`function`&&Sa()||!e||typeof e==`string`&&(e in Ea||Sa())||ya(e)||Array.isArray(e)&&e.every(wa))}var Ta=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,Ea={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:Ta([0,.65,.55,1]),circOut:Ta([.55,0,1,.45]),backIn:Ta([.31,.01,.66,-.59]),backOut:Ta([.33,1.53,.69,.99])};function Da(e,t){if(e)return typeof e==`function`&&Sa()?Ca(e,t):ya(e)?Ta(e):Array.isArray(e)?e.map(e=>Da(e,t)||Ea.easeOut):Ea[e]}var B={x:!1,y:!1};function V(){return B.x||B.y}function Oa(e,t,n){if(e instanceof Element)return[e];if(typeof e==`string`){let r=document;t&&(r=t.current);let i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e)}function ka(e,t){let n=Oa(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function Aa(e){return t=>{t.pointerType===`touch`||V()||e(t)}}function ja(e,t,n={}){let[r,i,a]=ka(e,n),o=Aa(e=>{let{target:n}=e,r=t(e);if(typeof r!=`function`||!n)return;let a=Aa(e=>{r(e),n.removeEventListener(`pointerleave`,a)});n.addEventListener(`pointerleave`,a,i)});return r.forEach(e=>{e.addEventListener(`pointerenter`,o,i)}),a}var Ma=(e,t)=>t?e===t||Ma(e,t.parentElement):!1,Na=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,Pa=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function Fa(e){return Pa.has(e.tagName)||e.tabIndex!==-1}var Ia=new WeakSet;function La(e){return t=>{t.key===`Enter`&&e(t)}}function Ra(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var za=(e,t)=>{let n=e.currentTarget;if(!n)return;let r=La(()=>{if(Ia.has(n))return;Ra(n,`down`);let e=La(()=>{Ra(n,`up`)});n.addEventListener(`keyup`,e,t),n.addEventListener(`blur`,()=>Ra(n,`cancel`),t)});n.addEventListener(`keydown`,r,t),n.addEventListener(`blur`,()=>n.removeEventListener(`keydown`,r),t)};function Ba(e){return Na(e)&&!V()}function Va(e,t,n={}){let[r,i,a]=ka(e,n),o=e=>{let r=e.currentTarget;if(!Ba(e)||Ia.has(r))return;Ia.add(r);let a=t(e),o=(e,t)=>{window.removeEventListener(`pointerup`,s),window.removeEventListener(`pointercancel`,c),Ba(e)&&Ia.has(r)&&(Ia.delete(r),typeof a==`function`&&a(e,{success:t}))},s=e=>{o(e,n.useGlobalTarget||Ma(r,e.target))},c=e=>{o(e,!1)};window.addEventListener(`pointerup`,s,i),window.addEventListener(`pointercancel`,c,i)};return r.forEach(e=>{!Fa(e)&&e.getAttribute(`tabindex`)===null&&(e.tabIndex=0),(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,o,i),e.addEventListener(`focus`,e=>za(e,i),i)}),a}function Ha(e){return e===`x`||e===`y`?B[e]?null:(B[e]=!0,()=>{B[e]=!1}):B.x||B.y?null:(B.x=B.y=!0,()=>{B.x=B.y=!1})}var Ua=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...fi]),Wa;function Ga(){Wa=void 0}var Ka={now:()=>(Wa===void 0&&Ka.set(F.isProcessing||cr.useManualTiming?F.timestamp:performance.now()),Wa),set:e=>{Wa=e,queueMicrotask(Ga)}};function qa(e,t){e.indexOf(t)===-1&&e.push(t)}function Ja(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var Ya=class{constructor(){this.subscriptions=[]}add(e){return qa(this.subscriptions,e),()=>Ja(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};function Xa(e,t){return t?1e3/t*e:0}var Za=30,Qa=e=>!isNaN(parseFloat(e)),$a={current:void 0},eo=class{constructor(e,t={}){this.version=`11.18.2`,this.canTrackVelocity=null,this.events={},this.updateAndNotify=(e,t=!0)=>{let n=Ka.now();this.updatedAt!==n&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),t&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Ka.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Qa(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){this.events[e]||(this.events[e]=new Ya);let n=this.events[e].add(t);return e===`change`?()=>{n(),P.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return $a.current&&$a.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=Ka.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Za)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Za);return Xa(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function to(e,t){return new eo(e,t)}function no(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,to(n))}function ro(e,t){let{transitionEnd:n={},transition:r={},...i}=ua(e,t)||{};i={...i,...n};for(let t in i)no(e,t,oi(i[t]))}function io(e){return!!(si(e)&&e.add)}function ao(e,t){let n=e.getValue(`willChange`);if(io(n))return n.add(t)}function oo(e){return e.props[Ur]}var so={current:!1},co=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,lo=1e-7,uo=12;function fo(e,t,n,r,i){let a,o,s=0;do o=t+(n-t)/2,a=co(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>lo&&++s<uo);return o}function po(e,t,n,r){if(e===t&&n===r)return tr;let i=t=>fo(t,0,1,e,n);return e=>e===0||e===1?e:co(i(e),t,r)}var mo=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ho=e=>t=>1-e(1-t),go=po(.33,1.53,.69,.99),_o=ho(go),vo=mo(_o),yo=e=>(e*=2)<1?.5*_o(e):.5*(2-2**(-10*(e-1))),bo=e=>1-Math.sin(Math.acos(e)),xo=ho(bo),So=mo(bo),H=e=>/^0[^.\s]+$/u.test(e);function Co(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||H(e)}var wo=e=>Math.round(e*1e5)/1e5,To=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Eo(e){return e==null}var Do=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Oo=(e,t)=>n=>!!(typeof n==`string`&&Do.test(n)&&n.startsWith(e)||t&&!Eo(n)&&Object.prototype.hasOwnProperty.call(n,t)),U=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(To);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},ko=e=>yi(0,255,e),Ao={...bi,transform:e=>Math.round(ko(e))},jo={test:Oo(`rgb`,`red`),parse:U(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+Ao.transform(e)+`, `+Ao.transform(t)+`, `+Ao.transform(n)+`, `+wo(xi.transform(r))+`)`};function Mo(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var No={test:Oo(`#`),parse:Mo,transform:jo.transform},Po={test:Oo(`hsl`,`hue`),parse:U(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+Ti.transform(wo(t))+`, `+Ti.transform(wo(n))+`, `+wo(xi.transform(r))+`)`},W={test:e=>jo.test(e)||No.test(e)||Po.test(e),parse:e=>jo.test(e)?jo.parse(e):Po.test(e)?Po.parse(e):No.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?jo.transform(e):Po.transform(e)},Fo=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Io(e){return isNaN(e)&&typeof e==`string`&&(e.match(To)?.length||0)+(e.match(Fo)?.length||0)>0}var Lo=`number`,Ro=`color`,zo=`var`,Bo=`var(`,Vo="${}",Ho=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Uo(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(Ho,e=>(W.test(e)?(r.color.push(a),i.push(Ro),n.push(W.parse(e))):e.startsWith(Bo)?(r.var.push(a),i.push(zo),n.push(e)):(r.number.push(a),i.push(Lo),n.push(parseFloat(e))),++a,Vo)).split(Vo),indexes:r,types:i}}function Wo(e){return Uo(e).values}function Go(e){let{split:t,types:n}=Uo(e),r=t.length;return e=>{let i=``;for(let a=0;a<r;a++)if(i+=t[a],e[a]!==void 0){let t=n[a];i+=t===Lo?wo(e[a]):t===Ro?W.transform(e[a]):e[a]}return i}}var Ko=e=>typeof e==`number`?0:e;function qo(e){let t=Wo(e);return Go(e)(t.map(Ko))}var Jo={test:Io,parse:Wo,createTransformer:Go,getAnimatableNone:qo},Yo=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function Xo(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(To)||[];if(!r)return e;let i=n.replace(r,``),a=+!!Yo.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var Zo=/\b([a-z-]*)\(.*?\)/gu,Qo={...Jo,getAnimatableNone:e=>{let t=e.match(Zo);return t?t.map(Xo).join(` `):e}},$o={...Mi,color:W,backgroundColor:W,outlineColor:W,fill:W,stroke:W,borderColor:W,borderTopColor:W,borderRightColor:W,borderBottomColor:W,borderLeftColor:W,filter:Qo,WebkitFilter:Qo},es=e=>$o[e];function ts(e,t){let n=es(e);return n!==Qo&&(n=Jo),n.getAnimatableNone?n.getAnimatableNone(t):void 0}var ns=new Set([`auto`,`none`,`0`]);function rs(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!ns.has(t)&&Uo(t).values.length&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]=ts(n,i)}var is=e=>e===bi||e===L,as=(e,t)=>parseFloat(e.split(`, `)[t]),os=(e,t)=>(n,{transform:r})=>{if(r===`none`||!r)return 0;let i=r.match(/^matrix3d\((.+)\)$/u);if(i)return as(i[1],t);{let t=r.match(/^matrix\((.+)\)$/u);return t?as(t[1],e):0}},ss=new Set([`x`,`y`,`z`]),cs=fi.filter(e=>!ss.has(e));function ls(e){let t=[];return cs.forEach(n=>{let r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(+!!n.startsWith(`scale`)))}),t}var us={width:({x:e},{paddingLeft:t=`0`,paddingRight:n=`0`})=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({y:e},{paddingTop:t=`0`,paddingBottom:n=`0`})=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:os(4,13),y:os(5,14)};us.translateX=us.x,us.translateY=us.y;var ds=new Set,fs=!1,ps=!1;function ms(){if(ps){let e=Array.from(ds).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{let t=ls(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=n.get(e);t&&t.forEach(([t,n])=>{var r;(r=e.getValue(t))==null||r.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}ps=!1,fs=!1,ds.forEach(e=>e.complete()),ds.clear()}function hs(){ds.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(ps=!0)})}function gs(){hs(),ms()}var _s=class{constructor(e,t,n,r,i,a=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.isScheduled=!0,this.isAsync?(ds.add(this),fs||(fs=!0,P.read(hs),P.resolveKeyframes(ms))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;for(let i=0;i<e.length;i++)if(e[i]===null){if(i===0){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=n.readValue(t,a);r!=null&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}else e[i]=e[i-1]}}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),ds.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,ds.delete(this))}resume(){this.isComplete||this.scheduleResolve()}},vs=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),ys=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function bs(e){let t=ys.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}var xs=4;function Ss(e,t,n=1){rr(n<=xs,`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);let[r,i]=bs(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return vs(e)?parseFloat(e):e}return gi(i)?Ss(i,t,n+1):i}var Cs=e=>t=>t.test(e),ws=[bi,L,Ti,wi,Di,Ei,{test:e=>e===`auto`,parse:e=>e}],Ts=e=>ws.find(Cs(e)),Es=class extends _s{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),gi(r))){let i=Ss(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!Ua.has(n)||e.length!==2)return;let[r,i]=e,a=Ts(r),o=Ts(i);if(a!==o){if(is(a)&&is(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else this.needsMeasurement=!0}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)Co(e[t])&&n.push(t);n.length&&rs(e,n,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=us[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(n,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:n}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let i=n.length-1,a=n[i];n[i]=us[t](e.measureViewportBox(),window.getComputedStyle(e.current)),a!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=a),this.removedTransforms?.length&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}},Ds=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(Jo.test(e)||e===`0`)&&!e.startsWith(`url(`));function Os(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function ks(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=Ds(i,t),s=Ds(a,t);return nr(o===s,`You are trying to animate ${t} from "${i}" to "${a}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${a} via the \`style\` property.`),!o||!s?!1:Os(e)||(n===`spring`||_a(n))&&r}var As=e=>e!==null;function js(e,{repeat:t,repeatType:n=`loop`},r){let i=e.filter(As),a=t&&n!==`loop`&&t%2==1?0:i.length-1;return!a||r===void 0?i[a]:r}var Ms=40,Ns=class{constructor({autoplay:e=!0,delay:t=0,type:n=`keyframes`,repeat:r=0,repeatDelay:i=0,repeatType:a=`loop`,...o}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Ka.now(),this.options={autoplay:e,delay:t,type:n,repeat:r,repeatDelay:i,repeatType:a,...o},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt&&this.resolvedAt-this.createdAt>Ms?this.resolvedAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&gs(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Ka.now(),this.hasAttemptedResolve=!0;let{name:n,type:r,velocity:i,delay:a,onComplete:o,onUpdate:s,isGenerator:c}=this.options;if(!c&&!ks(e,n,r,i)){if(so.current||!a){s&&s(js(e,this.options,t)),o&&o(),this.resolveFinishedPromise();return}this.options.duration=0}let l=this.initPlayback(e,t);l!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...l},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type=`keyframes`,this.options.ease=`linear`}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}},G=(e,t,n)=>e+(t-e)*n;function Ps(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Fs({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Ps(s,r,e+1/3),a=Ps(s,r,e),o=Ps(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function Is(e,t){return n=>n>0?t:e}var Ls=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},Rs=[No,jo,Po],zs=e=>Rs.find(t=>t.test(e));function Bs(e){let t=zs(e);if(nr(!!t,`'${e}' is not an animatable color. Use the equivalent color code instead.`),!t)return!1;let n=t.parse(e);return t===Po&&(n=Fs(n)),n}var Vs=(e,t)=>{let n=Bs(e),r=Bs(t);if(!n||!r)return Is(e,t);let i={...n};return e=>(i.red=Ls(n.red,r.red,e),i.green=Ls(n.green,r.green,e),i.blue=Ls(n.blue,r.blue,e),i.alpha=G(n.alpha,r.alpha,e),jo.transform(i))},Hs=(e,t)=>n=>t(e(n)),Us=(...e)=>e.reduce(Hs),Ws=new Set([`none`,`hidden`]);function Gs(e,t){return Ws.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Ks(e,t){return n=>G(e,t,n)}function qs(e){return typeof e==`number`?Ks:typeof e==`string`?gi(e)?Is:W.test(e)?Vs:Zs:Array.isArray(e)?Js:typeof e==`object`?W.test(e)?Vs:Ys:Is}function Js(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>qs(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function Ys(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=qs(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function Xs(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}var Zs=(e,t)=>{let n=Jo.createTransformer(t),r=Uo(e),i=Uo(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Ws.has(e)&&!i.values.length||Ws.has(t)&&!r.values.length?Gs(e,t):Us(Js(Xs(r,i),i.values),n):(nr(!0,`Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`),Is(e,t))};function Qs(e,t,n){return typeof e==`number`&&typeof t==`number`&&typeof n==`number`?G(e,t,n):qs(e)(e,t)}var $s=5;function ec(e,t,n){let r=Math.max(t-$s,0);return Xa(n-e(r),t-r)}var K={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},tc=.001;function nc({duration:e=K.duration,bounce:t=K.bounce,velocity:n=K.velocity,mass:r=K.mass}){let i,a;nr(e<=or(K.maxDuration),`Spring duration must be 10 seconds or less`);let o=1-t;o=yi(K.minDamping,K.maxDamping,o),e=yi(K.minDuration,K.maxDuration,sr(e)),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=ac(t,o),c=Math.exp(-i);return tc-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o**2*t**2*e,c=Math.exp(-r),l=ac(t**2,o);return(-i(t)+tc>0?-1:1)*((a-s)*c)/l}):(i=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=ic(i,a,s);if(e=or(e),isNaN(c))return{stiffness:K.stiffness,damping:K.damping,duration:e};{let t=c**2*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var rc=12;function ic(e,t,n){let r=n;for(let n=1;n<rc;n++)r-=e(r)/t(r);return r}function ac(e,t){return e*Math.sqrt(1-t*t)}var oc=[`duration`,`bounce`],sc=[`stiffness`,`damping`,`mass`];function cc(e,t){return t.some(t=>e[t]!==void 0)}function lc(e){let t={velocity:K.velocity,stiffness:K.stiffness,damping:K.damping,mass:K.mass,isResolvedFromDuration:!1,...e};if(!cc(e,sc)&&cc(e,oc)){if(e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,a=2*yi(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:K.mass,stiffness:i,damping:a}}else{let n=nc(e);t={...t,...n,mass:K.mass},t.isResolvedFromDuration=!0}}return t}function uc(e=K.visualDuration,t=K.bounce){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},{restSpeed:r,restDelta:i}=n,a=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:a},{stiffness:c,damping:l,mass:u,duration:d,velocity:f,isResolvedFromDuration:p}=lc({...n,velocity:-sr(n.velocity||0)}),m=f||0,h=l/(2*Math.sqrt(c*u)),g=o-a,_=sr(Math.sqrt(c/u)),v=Math.abs(g)<5;r||=v?K.restSpeed.granular:K.restSpeed.default,i||=v?K.restDelta.granular:K.restDelta.default;let y;if(h<1){let e=ac(_,h);y=t=>{let n=Math.exp(-h*_*t);return o-n*((m+h*_*g)/e*Math.sin(e*t)+g*Math.cos(e*t))}}else if(h===1)y=e=>o-Math.exp(-_*e)*(g+(m+_*g)*e);else{let e=_*Math.sqrt(h*h-1);y=t=>{let n=Math.exp(-h*_*t),r=Math.min(e*t,300);return o-n*((m+h*_*g)*Math.sinh(r)+e*g*Math.cosh(r))/e}}let b={calculatedDuration:p&&d||null,next:e=>{let t=y(e);if(p)s.done=e>=d;else{let n=0;h<1&&(n=e===0?or(m):ec(y,e,t));let a=Math.abs(n)<=r,c=Math.abs(o-t)<=i;s.done=a&&c}return s.value=s.done?o:t,s},toString:()=>{let e=Math.min(ga(b),ha),t=Ca(t=>b.next(e*t).value,e,30);return e+`ms `+t}};return b}function dc({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>s!==void 0&&e<s||c!==void 0&&e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o===void 0?g:o(g);_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>_+v(e),b=e=>{let t=v(e),n=y(e);f.done=Math.abs(t)<=l,f.value=f.done?_:n},x,S,C=e=>{p(f.value)&&(x=e,S=uc({keyframes:[f.value,m(f.value)],velocity:ec(y,e,f.value),damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return C(0),{calculatedDuration:null,next:e=>{let t=!1;return!S&&x===void 0&&(t=!0,b(e),C(e)),x!==void 0&&e>=x?S.next(e-x):(!t&&b(e),f)}}}var fc=po(.42,0,1,1),pc=po(0,0,.58,1),mc=po(.42,0,.58,1),hc=e=>Array.isArray(e)&&typeof e[0]!=`number`,gc={linear:tr,easeIn:fc,easeInOut:mc,easeOut:pc,circIn:bo,circInOut:So,circOut:xo,backIn:_o,backInOut:vo,backOut:go,anticipate:yo},q=e=>{if(ya(e)){rr(e.length===4,`Cubic bezier arrays must contain four numerical values.`);let[t,n,r,i]=e;return po(t,n,r,i)}return typeof e==`string`?(rr(gc[e]!==void 0,`Invalid easing type '${e}'`),gc[e]):e};function _c(e,t,n){let r=[],i=n||Qs,a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=Us(Array.isArray(t)?t[n]||tr:t,a)),r.push(a)}return r}function vc(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(rr(a===t.length,`Both input and output ranges must be the same length`),a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=_c(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=ar(e[r],e[r+1],n);return s[r](i)};return n?t=>l(yi(e[0],e[a-1],t)):l}function yc(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=ar(0,t,r);e.push(G(n,1,i))}}function bc(e){let t=[0];return yc(t,e.length-1),t}function xc(e,t){return e.map(e=>e*t)}function Sc(e,t){return e.map(()=>t||mc).splice(0,e.length-1)}function Cc({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`}){let i=hc(r)?r.map(q):q(r),a={done:!1,value:t[0]},o=vc(xc(n&&n.length===t.length?n:bc(t),e),t,{ease:Array.isArray(i)?i:Sc(t,i)});return{calculatedDuration:e,next:t=>(a.value=o(t),a.done=t>=e,a)}}var wc=e=>{let t=({timestamp:t})=>e(t);return{start:()=>P.update(t,!0),stop:()=>pr(t),now:()=>F.isProcessing?F.timestamp:Ka.now()}},Tc={decay:dc,inertia:dc,tween:Cc,keyframes:Cc,spring:uc},Ec=e=>e/100,Dc=class extends Ns{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState=`running`,this.startTime=null,this.state=`idle`,this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state===`idle`)return;this.teardown();let{onStop:e}=this.options;e&&e()};let{name:t,motionValue:n,element:r,keyframes:i}=this.options,a=r?.KeyframeResolver||_s,o=(e,t)=>this.onKeyframesResolved(e,t);this.resolver=new a(i,o,t,n,r),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){let{type:t=`keyframes`,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=this.options,o=_a(t)?t:Tc[t]||Cc,s,c;o!==Cc&&typeof e[0]!=`number`&&(s=Us(Ec,Qs(e[0],e[1])),e=[0,100]);let l=o({...this.options,keyframes:e});i===`mirror`&&(c=o({...this.options,keyframes:[...e].reverse(),velocity:-a})),l.calculatedDuration===null&&(l.calculatedDuration=ga(l));let{calculatedDuration:u}=l,d=u+r,f=d*(n+1)-r;return{generator:l,mirroredGenerator:c,mapPercentToKeyframes:s,calculatedDuration:u,resolvedDuration:d,totalDuration:f}}onPostResolved(){let{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState===`paused`||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){let{resolved:n}=this;if(!n){let{keyframes:e}=this.options;return{done:!0,value:e[e.length-1]}}let{finalKeyframe:r,generator:i,mirroredGenerator:a,mapPercentToKeyframes:o,keyframes:s,calculatedDuration:c,totalDuration:l,resolvedDuration:u}=n;if(this.startTime===null)return i.next(0);let{delay:d,repeat:f,repeatType:p,repeatDelay:m,onUpdate:h}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-l/this.speed,this.startTime)),this.currentTime=t?e:this.holdTime===null?Math.round(e-this.startTime)*this.speed:this.holdTime;let g=this.currentTime-d*(this.speed>=0?1:-1),_=this.speed>=0?g<0:g>l;this.currentTime=Math.max(g,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=l);let v=this.currentTime,y=i;if(f){let e=Math.min(this.currentTime,l)/u,t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),n===1&&t--,t=Math.min(t,f+1),t%2&&(p===`reverse`?(n=1-n,m&&(n-=m/u)):p===`mirror`&&(y=a)),v=yi(0,1,n)*u}let b=_?{done:!1,value:s[0]}:y.next(v);o&&(b.value=o(b.value));let{done:x}=b;!_&&c!==null&&(x=this.speed>=0?this.currentTime>=l:this.currentTime<=0);let S=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&x);return S&&r!==void 0&&(b.value=js(s,this.options,r)),h&&h(b.value),S&&this.finish(),b}get duration(){let{resolved:e}=this;return e?sr(e.calculatedDuration):0}get time(){return sr(this.currentTime)}set time(e){e=or(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=sr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState=`running`;return}if(this.isStopped)return;let{driver:e=wc,onPlay:t,startTime:n}=this.options;this.driver||=e(e=>this.tick(e)),t&&t();let r=this.driver.now();this.holdTime===null?this.startTime?this.state===`finished`&&(this.startTime=r):this.startTime=n??this.calcStartTime():this.startTime=r-this.holdTime,this.state===`finished`&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this._resolved?(this.state=`paused`,this.holdTime=this.currentTime??0):this.pendingPlayState=`paused`}complete(){this.state!==`running`&&this.play(),this.pendingPlayState=this.state=`finished`,this.holdTime=null}finish(){this.teardown(),this.state=`finished`;let{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state=`idle`,this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&=(this.driver.stop(),void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}},Oc=new Set([`opacity`,`clipPath`,`filter`,`transform`]);function kc(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeInOut`,times:c}={}){let l={[t]:n};c&&(l.offset=c);let u=Da(s,i);return Array.isArray(u)&&(l.easing=u),e.animate(l,{delay:r,duration:i,easing:Array.isArray(u)?`linear`:u,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`})}var Ac=ir(()=>Object.hasOwnProperty.call(Element.prototype,`animate`)),jc=10,Mc=2e4;function Nc(e){return _a(e.type)||e.type===`spring`||!wa(e.ease)}function Pc(e,t){let n=new Dc({...t,keyframes:e,repeat:0,delay:0,isGenerator:!0}),r={done:!1,value:e[0]},i=[],a=0;for(;!r.done&&a<Mc;)r=n.sample(a),i.push(r.value),a+=jc;return{times:void 0,keyframes:i,duration:a-jc,ease:`linear`}}var Fc={anticipate:yo,backInOut:vo,circInOut:So};function Ic(e){return e in Fc}var Lc=class extends Ns{constructor(e){super(e);let{name:t,motionValue:n,element:r,keyframes:i}=this.options;this.resolver=new Es(i,(e,t)=>this.onKeyframesResolved(e,t),t,n,r),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:n=300,times:r,ease:i,type:a,motionValue:o,name:s,startTime:c}=this.options;if(!o.owner||!o.owner.current)return!1;if(typeof i==`string`&&Sa()&&Ic(i)&&(i=Fc[i]),Nc(this.options)){let{onComplete:t,onUpdate:o,motionValue:s,element:c,...l}=this.options,u=Pc(e,l);e=u.keyframes,e.length===1&&(e[1]=e[0]),n=u.duration,r=u.times,i=u.ease,a=`keyframes`}let l=kc(o.owner.current,s,e,{...this.options,duration:n,times:r,ease:i});return l.startTime=c??this.calcStartTime(),this.pendingTimeline?(va(l,this.pendingTimeline),this.pendingTimeline=void 0):l.onfinish=()=>{let{onComplete:n}=this.options;o.set(js(e,this.options,t)),n&&n(),this.cancel(),this.resolveFinishedPromise()},{animation:l,duration:n,times:r,type:a,ease:i,keyframes:e}}get duration(){let{resolved:e}=this;if(!e)return 0;let{duration:t}=e;return sr(t)}get time(){let{resolved:e}=this;if(!e)return 0;let{animation:t}=e;return sr(t.currentTime||0)}set time(e){let{resolved:t}=this;if(!t)return;let{animation:n}=t;n.currentTime=or(e)}get speed(){let{resolved:e}=this;if(!e)return 1;let{animation:t}=e;return t.playbackRate}set speed(e){let{resolved:t}=this;if(!t)return;let{animation:n}=t;n.playbackRate=e}get state(){let{resolved:e}=this;if(!e)return`idle`;let{animation:t}=e;return t.playState}get startTime(){let{resolved:e}=this;if(!e)return null;let{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{let{resolved:t}=this;if(!t)return tr;let{animation:n}=t;va(n,e)}return tr}play(){if(this.isStopped)return;let{resolved:e}=this;if(!e)return;let{animation:t}=e;t.playState===`finished`&&this.updateFinishedPromise(),t.play()}pause(){let{resolved:e}=this;if(!e)return;let{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state===`idle`)return;this.resolveFinishedPromise(),this.updateFinishedPromise();let{resolved:e}=this;if(!e)return;let{animation:t,keyframes:n,duration:r,type:i,ease:a,times:o}=e;if(t.playState===`idle`||t.playState===`finished`)return;if(this.time){let{motionValue:e,onUpdate:t,onComplete:s,element:c,...l}=this.options,u=new Dc({...l,keyframes:n,duration:r,type:i,ease:a,times:o,isGenerator:!0}),d=or(this.time);e.setWithVelocity(u.sample(d-jc).value,u.sample(d).value,jc)}let{onStop:s}=this.options;s&&s(),this.cancel()}complete(){let{resolved:e}=this;e&&e.animation.finish()}cancel(){let{resolved:e}=this;e&&e.animation.cancel()}static supports(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;let{onUpdate:s,transformTemplate:c}=t.owner.getProps();return Ac()&&n&&Oc.has(n)&&!s&&!c&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`}},Rc={type:`spring`,stiffness:500,damping:25,restSpeed:10},zc=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Bc={type:`keyframes`,duration:.8},Vc={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},Hc=(e,{keyframes:t})=>t.length>2?Bc:I.has(e)?e.startsWith(`scale`)?zc(t[1]):Rc:Vc;function Uc({when:e,delay:t,delayChildren:n,staggerChildren:r,staggerDirection:i,repeat:a,repeatType:o,repeatDelay:s,from:c,elapsed:l,...u}){return!!Object.keys(u).length}var Wc=(e,t,n,r={},i,a)=>o=>{let s=ma(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=or(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i};Uc(s)||(u={...u,...Hc(e,u)}),u.duration&&(u.duration=or(u.duration)),u.repeatDelay&&(u.repeatDelay=or(u.repeatDelay)),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(u.duration=0,u.delay===0&&(d=!0)),(so.current||cr.skipAnimations)&&(d=!0,u.duration=0,u.delay=0),d&&!a&&t.get()!==void 0){let e=js(u.keyframes,s);if(e!==void 0)return P.update(()=>{u.onUpdate(e),u.onComplete()}),new pa([])}return!a&&Lc.supports(u)?new Lc(u):new Dc(u)};function Gc({protectedKeys:e,needsAnimating:t},n){let r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function J(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a=e.getDefaultTransition(),transitionEnd:o,...s}=t;r&&(a=r);let c=[],l=i&&e.animationState&&e.animationState.getState()[i];for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||l&&Gc(l,t))continue;let o={delay:n,...ma(a||{},t)},u=!1;if(window.MotionHandoffAnimation){let n=oo(e);if(n){let e=window.MotionHandoffAnimation(n,t,P);e!==null&&(o.startTime=e,u=!0)}}ao(e,t),r.start(Wc(t,r,i,e.shouldReduceMotion&&Ua.has(t)?{type:!1}:o,e,u));let d=r.animation;d&&c.push(d)}return o&&Promise.all(c).then(()=>{P.update(()=>{o&&ro(e,o)})}),c}function Kc(e,t,n={}){let r=ua(e,t,n.type===`exit`?e.presenceContext?.custom:void 0),{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);let a=r?()=>Promise.all(J(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(r=0)=>{let{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return qc(e,t,a+r,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){let[e,t]=s===`beforeChildren`?[a,o]:[o,a];return e().then(()=>t())}return Promise.all([a(),o(n.delay)])}function qc(e,t,n=0,r=0,i=1,a){let o=[],s=(e.variantChildren.size-1)*r,c=i===1?(e=0)=>e*r:(e=0)=>s-e*r;return Array.from(e.variantChildren).sort(Jc).forEach((e,r)=>{e.notify(`AnimationStart`,t),o.push(Kc(e,t,{...a,delay:n+c(r)}).then(()=>e.notify(`AnimationComplete`,t)))}),Promise.all(o)}function Jc(e,t){return e.sortNodePosition(t)}function Yc(e,t,n={}){e.notify(`AnimationStart`,t);let r;if(Array.isArray(t)){let i=t.map(t=>Kc(e,t,n));r=Promise.all(i)}else if(typeof t==`string`)r=Kc(e,t,n);else{let i=typeof t==`function`?ua(e,t,n.custom):t;r=Promise.all(J(e,i,n))}return r.then(()=>{e.notify(`AnimationComplete`,t)})}var Xc=Nr.length;function Zc(e){if(!e)return;if(!e.isControllingVariants){let t=e.parent&&Zc(e.parent)||{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}let t={};for(let n=0;n<Xc;n++){let r=Nr[n],i=e.props[r];(Ar(i)||i===!1)&&(t[r]=i)}return t}var Qc=[...Mr].reverse(),$c=Mr.length;function el(e){return t=>Promise.all(t.map(({animation:t,options:n})=>Yc(e,t,n)))}function tl(e){let t=el(e),n=il(),r=!0,i=t=>(n,r)=>{let i=ua(e,r,t===`exit`?e.presenceContext?.custom:void 0);if(i){let{transition:e,transitionEnd:t,...r}=i;n={...n,...r,...t}}return n};function a(n){t=n(e)}function o(a){let{props:o}=e,s=Zc(e.parent)||{},c=[],l=new Set,u={},d=1/0;for(let t=0;t<$c;t++){let f=Qc[t],p=n[f],m=o[f]===void 0?s[f]:o[f],h=Ar(m),g=f===a?p.isActive:null;g===!1&&(d=t);let _=m===s[f]&&m!==o[f]&&h;if(_&&r&&e.manuallyAnimateOnMount&&(_=!1),p.protectedKeys={...u},!p.isActive&&g===null||!m&&!p.prevProp||jr(m)||typeof m==`boolean`)continue;let v=nl(p.prevProp,m),y=v||f===a&&p.isActive&&!_&&h||t>d&&h,b=!1,x=Array.isArray(m)?m:[m],S=x.reduce(i(f),{});g===!1&&(S={});let{prevResolvedValues:C={}}=p,w={...C,...S},T=t=>{y=!0,l.has(t)&&(b=!0,l.delete(t)),p.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)};for(let e in w){let t=S[e],n=C[e];if(u.hasOwnProperty(e))continue;let r=!1;r=ii(t)&&ii(n)?!la(t,n):t!==n,r?t==null?l.add(e):T(e):t!==void 0&&l.has(e)?T(e):p.protectedKeys[e]=!0}p.prevProp=m,p.prevResolvedValues=S,p.isActive&&(u={...u,...S}),r&&e.blockInitialAnimation&&(y=!1),y&&(!(_&&v)||b)&&c.push(...x.map(e=>({animation:e,options:{type:f}})))}if(l.size){let t={};l.forEach(n=>{let r=e.getBaseTarget(n),i=e.getValue(n);i&&(i.liveStyle=!0),t[n]=r??null}),c.push({animation:t})}let f=!!c.length;return r&&(o.initial===!1||o.initial===o.animate)&&!e.manuallyAnimateOnMount&&(f=!1),r=!1,f?t(c):Promise.resolve()}function s(t,r){var i;if(n[t].isActive===r)return Promise.resolve();(i=e.variantChildren)==null||i.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let a=o(t);for(let e in n)n[e].protectedKeys={};return a}return{animateChanges:o,setActive:s,setAnimateFunction:a,getState:()=>n,reset:()=>{n=il(),r=!0}}}function nl(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!la(t,e):!1}function rl(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function il(){return{animate:rl(!0),whileInView:rl(),whileHover:rl(),whileTap:rl(),whileDrag:rl(),whileFocus:rl(),exit:rl()}}var al=class{constructor(e){this.isMounted=!1,this.node=e}update(){}},ol=class extends al{constructor(e){super(e),e.animationState||=tl(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();jr(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}},sl=0,cl={animation:{Feature:ol},exit:{Feature:class extends al{constructor(){super(...arguments),this.id=sl++}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;let r=this.node.animationState.setActive(`exit`,!e);t&&!e&&r.then(()=>t(this.id))}mount(){let{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}}};function ll(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)}function ul(e){return{point:{x:e.pageX,y:e.pageY}}}var dl=e=>t=>Na(t)&&e(t,ul(t));function fl(e,t,n,r){return ll(e,t,dl(n),r)}var pl=(e,t)=>Math.abs(e-t);function ml(e,t){let n=pl(e.x,t.x),r=pl(e.y,t.y);return Math.sqrt(n**2+r**2)}var hl=class{constructor(e,t,{transformPagePoint:n,contextWindow:r,dragSnapToOrigin:i=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let e=vl(this.lastMoveEventInfo,this.history),t=this.startEvent!==null,n=ml(e.offset,{x:0,y:0})>=3;if(!t&&!n)return;let{point:r}=e,{timestamp:i}=F;this.history.push({...r,timestamp:i});let{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastMoveEventInfo=gl(t,this.transformPagePoint),P.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if(this.dragSnapToOrigin&&i&&i(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=vl(e.type===`pointercancel`?this.lastMoveEventInfo:gl(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!Na(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.contextWindow=r||window;let a=gl(ul(e),this.transformPagePoint),{point:o}=a,{timestamp:s}=F;this.history=[{...o,timestamp:s}];let{onSessionStart:c}=t;c&&c(e,vl(a,this.history)),this.removeListeners=Us(fl(this.contextWindow,`pointermove`,this.handlePointerMove),fl(this.contextWindow,`pointerup`,this.handlePointerUp),fl(this.contextWindow,`pointercancel`,this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),pr(this.updatePoint)}};function gl(e,t){return t?{point:t(e.point)}:e}function _l(e,t){return{x:e.x-t.x,y:e.y-t.y}}function vl({point:e},t){return{point:e,delta:_l(e,bl(t)),offset:_l(e,yl(t)),velocity:xl(t,.1)}}function yl(e){return e[0]}function bl(e){return e[e.length-1]}function xl(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null,i=bl(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>or(t)));)n--;if(!r)return{x:0,y:0};let a=sr(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}var Sl=.9999,Cl=1.0001,wl=-.01,Tl=.01;function El(e){return e.max-e.min}function Dl(e,t,n){return Math.abs(e-t)<=n}function Ol(e,t,n,r=.5){e.origin=r,e.originPoint=G(t.min,t.max,e.origin),e.scale=El(n)/El(t),e.translate=G(n.min,n.max,e.origin)-e.originPoint,(e.scale>=Sl&&e.scale<=Cl||isNaN(e.scale))&&(e.scale=1),(e.translate>=wl&&e.translate<=Tl||isNaN(e.translate))&&(e.translate=0)}function kl(e,t,n,r){Ol(e.x,t.x,n.x,r?r.originX:void 0),Ol(e.y,t.y,n.y,r?r.originY:void 0)}function Al(e,t,n){e.min=n.min+t.min,e.max=e.min+El(t)}function jl(e,t,n){Al(e.x,t.x,n.x),Al(e.y,t.y,n.y)}function Ml(e,t,n){e.min=t.min-n.min,e.max=e.min+El(t)}function Nl(e,t,n){Ml(e.x,t.x,n.x),Ml(e.y,t.y,n.y)}function Pl(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?G(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?G(n,e,r.max):Math.min(e,n)),e}function Fl(e,t,n){return{min:t===void 0?void 0:e.min+t,max:n===void 0?void 0:e.max+n-(e.max-e.min)}}function Il(e,{top:t,left:n,bottom:r,right:i}){return{x:Fl(e.x,n,i),y:Fl(e.y,t,r)}}function Ll(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function Rl(e,t){return{x:Ll(e.x,t.x),y:Ll(e.y,t.y)}}function zl(e,t){let n=.5,r=El(e),i=El(t);return i>r?n=ar(t.min,t.max-r,e.min):r>i&&(n=ar(e.min,e.max-i,t.min)),yi(0,1,n)}function Bl(e,t){let n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}var Vl=.35;function Hl(e=Vl){return e===!1?e=0:e===!0&&(e=Vl),{x:Y(e,`left`,`right`),y:Y(e,`top`,`bottom`)}}function Y(e,t,n){return{min:Ul(e,t),max:Ul(e,n)}}function Ul(e,t){return typeof e==`number`?e:e[t]||0}var Wl=()=>({translate:0,scale:1,origin:0,originPoint:0}),Gl=()=>({x:Wl(),y:Wl()}),Kl=()=>({min:0,max:0}),ql=()=>({x:Kl(),y:Kl()});function Jl(e){return[e(`x`),e(`y`)]}function Yl({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function Xl({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function Zl(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function Ql(e){return e===void 0||e===1}function $l({scale:e,scaleX:t,scaleY:n}){return!Ql(e)||!Ql(t)||!Ql(n)}function eu(e){return $l(e)||tu(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function tu(e){return nu(e.x)||nu(e.y)}function nu(e){return e&&e!==`0%`}function ru(e,t,n){return n+t*(e-n)}function iu(e,t,n,r,i){return i!==void 0&&(e=ru(e,i,r)),ru(e,n,r)+t}function au(e,t=0,n=1,r,i){e.min=iu(e.min,t,n,r,i),e.max=iu(e.max,t,n,r,i)}function ou(e,{x:t,y:n}){au(e.x,t.translate,t.scale,t.originPoint),au(e.y,n.translate,n.scale,n.originPoint)}var su=.999999999999,cu=1.0000000000001;function lu(e,t,n,r=!1){let i=n.length;if(!i)return;t.x=t.y=1;let a,o;for(let s=0;s<i;s++){a=n[s],o=a.projectionDelta;let{visualElement:i}=a.options;i&&i.props.style&&i.props.style.display===`contents`||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&fu(e,{x:-a.scroll.offset.x,y:-a.scroll.offset.y}),o&&(t.x*=o.x.scale,t.y*=o.y.scale,ou(e,o)),r&&eu(a.latestValues)&&fu(e,a.latestValues))}t.x<cu&&t.x>su&&(t.x=1),t.y<cu&&t.y>su&&(t.y=1)}function uu(e,t){e.min+=t,e.max+=t}function du(e,t,n,r,i=.5){au(e,t,n,G(e.min,e.max,i),r)}function fu(e,t){du(e.x,t.x,t.scaleX,t.scale,t.originX),du(e.y,t.y,t.scaleY,t.scale,t.originY)}function pu(e,t){return Yl(Zl(e.getBoundingClientRect(),t))}function mu(e,t,n){let r=pu(e,n),{scroll:i}=t;return i&&(uu(r.x,i.offset.x),uu(r.y,i.offset.y)),r}var hu=({current:e})=>e?e.ownerDocument.defaultView:null,gu=new WeakMap,_u=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=ql(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){let{presenceContext:n}=this.visualElement;if(n&&n.isPresent===!1)return;let r=e=>{let{dragSnapToOrigin:n}=this.getProps();n?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(ul(e).point)},i=(e,t)=>{let{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Ha(n),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Jl(e=>{let t=this.getAxisMotionValue(e).get()||0;if(Ti.test(t)){let{projection:n}=this.visualElement;if(n&&n.layout){let r=n.layout.layoutBox[e];r&&(t=El(r)*(parseFloat(t)/100))}}this.originPoint[e]=t}),i&&P.postRender(()=>i(e,t)),ao(this.visualElement,`transform`);let{animationState:a}=this.visualElement;a&&a.setActive(`whileDrag`,!0)},a=(e,t)=>{let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;r&&this.currentDirection===null?(this.currentDirection=yu(o),this.currentDirection!==null&&i&&i(this.currentDirection)):(this.updateAxis(`x`,t.point,o),this.updateAxis(`y`,t.point,o),this.visualElement.render(),a&&a(e,t))},o=(e,t)=>this.stop(e,t),s=()=>Jl(e=>this.getAnimationState(e)===`paused`&&this.getAxisMotionValue(e).animation?.play()),{dragSnapToOrigin:c}=this.getProps();this.panSession=new hl(e,{onSessionStart:r,onStart:i,onMove:a,onSessionEnd:o,resumeAnimation:s},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:c,contextWindow:hu(this.visualElement)})}stop(e,t){let n=this.isDragging;if(this.cancel(),!n)return;let{velocity:r}=t;this.startAnimation(r);let{onDragEnd:i}=this.getProps();i&&P.postRender(()=>i(e,t))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;let{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive(`whileDrag`,!1)}updateAxis(e,t,n){let{drag:r}=this.getProps();if(!n||!vu(e,r,this.currentDirection))return;let i=this.getAxisMotionValue(e),a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=Pl(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps(),n=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&Br(e)?this.constraints||=this.resolveRefConstraints():this.constraints=e&&n?Il(n.layoutBox,e):!1,this.elastic=Hl(t),r!==this.constraints&&n&&this.constraints&&!this.hasMutatedConstraints&&Jl(e=>{this.constraints!==!1&&this.getAxisMotionValue(e)&&(this.constraints[e]=Bl(n.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Br(e))return!1;let n=e.current;rr(n!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;let i=mu(n,r.root,this.visualElement.getTransformPagePoint()),a=Rl(r.layout.layoutBox,i);if(t){let e=t(Xl(a));this.hasMutatedConstraints=!!e,e&&(a=Yl(e))}return a}startAnimation(e){let{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},c=Jl(o=>{if(!vu(o,t,this.currentDirection))return;let c=s&&s[o]||{};a&&(c={min:0,max:0});let l=r?200:1e6,u=r?40:1e7,d={type:`inertia`,velocity:n?e[o]:0,bounceStiffness:l,bounceDamping:u,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(o,d)});return Promise.all(c).then(o)}startAxisValueAnimation(e,t){let n=this.getAxisMotionValue(e);return ao(this.visualElement,e),n.start(Wc(e,n,0,t,this.visualElement,!1))}stopAnimation(){Jl(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){Jl(e=>this.getAxisMotionValue(e).animation?.pause())}getAnimationState(e){return this.getAxisMotionValue(e).animation?.state}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`,n=this.visualElement.getProps();return n[t]||this.visualElement.getValue(e,(n.initial?n.initial[e]:void 0)||0)}snapToCursor(e){Jl(t=>{let{drag:n}=this.getProps();if(!vu(t,n,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){let{min:n,max:a}=r.layout.layoutBox[t];i.set(e[t]-G(n,a,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!Br(t)||!n||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};Jl(e=>{let t=this.getAxisMotionValue(e);if(t&&this.constraints!==!1){let n=t.get();r[e]=zl({min:n,max:n},this.constraints[e])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},``):`none`,n.root&&n.root.updateScroll(),n.updateLayout(),this.resolveConstraints(),Jl(t=>{if(!vu(t,e,null))return;let n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(G(i,a,r[t]))})}addListeners(){if(!this.visualElement.current)return;gu.set(this.visualElement,this);let e=this.visualElement.current,t=fl(e,`pointerdown`,e=>{let{drag:t,dragListener:n=!0}=this.getProps();t&&n&&this.start(e)}),n=()=>{let{dragConstraints:e}=this.getProps();Br(e)&&e.current&&(this.constraints=this.resolveRefConstraints())},{projection:r}=this.visualElement,i=r.addEventListener(`measure`,n);r&&!r.layout&&(r.root&&r.root.updateScroll(),r.updateLayout()),P.read(n);let a=ll(window,`resize`,()=>this.scalePositionWithinConstraints()),o=r.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(Jl(t=>{let n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())}));return()=>{a(),t(),i(),o&&o()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=Vl,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}};function vu(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function yu(e,t=10){let n=null;return Math.abs(e.y)>t?n=`y`:Math.abs(e.x)>t&&(n=`x`),n}var bu=class extends al{constructor(e){super(e),this.removeGroupControls=tr,this.removeListeners=tr,this.controls=new _u(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||tr}unmount(){this.removeGroupControls(),this.removeListeners()}},xu=e=>(t,n)=>{e&&P.postRender(()=>e(t,n))},Su=class extends al{constructor(){super(...arguments),this.removePointerDownListener=tr}onPointerDown(e){this.session=new hl(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:hu(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:xu(e),onStart:xu(t),onMove:n,onEnd:(e,t)=>{delete this.session,r&&P.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=fl(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}},Cu={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function wu(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var Tu={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`){if(L.test(e))e=parseFloat(e);else return e}return`${wu(e,t.target.x)}% ${wu(e,t.target.y)}%`}},Eu={correct:(e,{treeScale:t,projectionDelta:n})=>{let r=e,i=Jo.parse(e);if(i.length>5)return r;let a=Jo.createTransformer(e),o=typeof i[0]==`number`?0:1,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+o]/=s,i[1+o]/=c;let l=G(s,c,.5);return typeof i[2+o]==`number`&&(i[2+o]/=l),typeof i[3+o]==`number`&&(i[3+o]/=l),a(i)}},Du=class extends x.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;Xi(ku),i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),i.root.didUpdate(),i.addEventListener(`animationComplete`,()=>{this.safeToRemove()}),i.setOptions({...i.options,onExitComplete:()=>this.safeToRemove()})),Cu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,a=n.projection;return a&&(a.isPresent=i,r||e.layoutDependency!==t||t===void 0?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||P.postRender(()=>{let e=a.getStack();(!e||!e.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),Wr.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function Ou(e){let[t,n]=Qn(),r=(0,x.useContext)(Jn);return(0,S.jsx)(Du,{...e,layoutGroup:r,switchLayoutGroup:(0,x.useContext)(Kr),isPresent:t,safeToRemove:n})}var ku={borderRadius:{...Tu,applyTo:[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomLeftRadius`,`borderBottomRightRadius`]},borderTopLeftRadius:Tu,borderTopRightRadius:Tu,borderBottomLeftRadius:Tu,borderBottomRightRadius:Tu,boxShadow:Eu};function Au(e,t,n){let r=si(e)?e:to(e);return r.start(Wc(``,r,t,n)),r.animation}function ju(e){return e instanceof SVGElement&&e.tagName!==`svg`}var Mu=(e,t)=>e.depth-t.depth,Nu=class{constructor(){this.children=[],this.isDirty=!1}add(e){qa(this.children,e),this.isDirty=!0}remove(e){Ja(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Mu),this.isDirty=!1,this.children.forEach(e)}};function Pu(e,t){let n=Ka.now(),r=({timestamp:i})=>{let a=i-n;a>=t&&(pr(r),e(a-t))};return P.read(r,!0),()=>pr(r)}var Fu=[`TopLeft`,`TopRight`,`BottomLeft`,`BottomRight`],Iu=Fu.length,Lu=e=>typeof e==`string`?parseFloat(e):e,Ru=e=>typeof e==`number`||L.test(e);function zu(e,t,n,r,i,a){i?(e.opacity=G(0,n.opacity===void 0?1:n.opacity,Vu(r)),e.opacityExit=G(t.opacity===void 0?1:t.opacity,0,Hu(r))):a&&(e.opacity=G(t.opacity===void 0?1:t.opacity,n.opacity===void 0?1:n.opacity,r));for(let i=0;i<Iu;i++){let a=`border${Fu[i]}Radius`,o=Bu(t,a),s=Bu(n,a);(o!==void 0||s!==void 0)&&(o||=0,s||=0,o===0||s===0||Ru(o)===Ru(s)?(e[a]=Math.max(G(Lu(o),Lu(s),r),0),(Ti.test(s)||Ti.test(o))&&(e[a]+=`%`)):e[a]=s)}(t.rotate||n.rotate)&&(e.rotate=G(t.rotate||0,n.rotate||0,r))}function Bu(e,t){return e[t]===void 0?e.borderRadius:e[t]}var Vu=Uu(0,.5,xo),Hu=Uu(.5,.95,tr);function Uu(e,t,n){return r=>r<e?0:r>t?1:n(ar(e,t,r))}function Wu(e,t){e.min=t.min,e.max=t.max}function Gu(e,t){Wu(e.x,t.x),Wu(e.y,t.y)}function Ku(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function qu(e,t,n,r,i){return e-=t,e=ru(e,1/n,r),i!==void 0&&(e=ru(e,1/i,r)),e}function Ju(e,t=0,n=1,r=.5,i,a=e,o=e){if(Ti.test(t)&&(t=parseFloat(t),t=G(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=G(a.min,a.max,r);e===a&&(s-=t),e.min=qu(e.min,t,n,s,i),e.max=qu(e.max,t,n,s,i)}function Yu(e,t,[n,r,i],a,o){Ju(e,t[n],t[r],t[i],t.scale,a,o)}var Xu=[`x`,`scaleX`,`originX`],Zu=[`y`,`scaleY`,`originY`];function Qu(e,t,n,r){Yu(e.x,t,Xu,n?n.x:void 0,r?r.x:void 0),Yu(e.y,t,Zu,n?n.y:void 0,r?r.y:void 0)}function $u(e){return e.translate===0&&e.scale===1}function ed(e){return $u(e.x)&&$u(e.y)}function td(e,t){return e.min===t.min&&e.max===t.max}function nd(e,t){return td(e.x,t.x)&&td(e.y,t.y)}function rd(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function id(e,t){return rd(e.x,t.x)&&rd(e.y,t.y)}function ad(e){return El(e.x)/El(e.y)}function od(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}var sd=class{constructor(){this.members=[]}add(e){qa(this.members,e),e.scheduleRender()}remove(e){if(Ja(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){let t=this.members.findIndex(t=>e===t);if(t===0)return!1;let n;for(let e=t;e>=0;e--){let t=this.members[e];if(t.isPresent!==!1){n=t;break}}return n?(this.promote(n),!0):!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.instance&&n.scheduleRender(),e.scheduleRender(),e.resumeFrom=n,t&&(e.resumeFrom.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);let{crossfade:r}=e.options;r===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{let{options:t,resumingFrom:n}=e;t.onExitComplete&&t.onExitComplete(),n&&n.options.onExitComplete&&n.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}};function cd(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;if((i||a||o)&&(r=`translate3d(${i}px, ${a}px, ${o}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){let{transformPerspective:e,rotate:t,rotateX:i,rotateY:a,skewX:o,skewY:s}=n;e&&(r=`perspective(${e}px) ${r}`),t&&(r+=`rotate(${t}deg) `),i&&(r+=`rotateX(${i}deg) `),a&&(r+=`rotateY(${a}deg) `),o&&(r+=`skewX(${o}deg) `),s&&(r+=`skewY(${s}deg) `)}let s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||`none`}var ld={type:`projectionFrame`,totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},ud=typeof window<`u`&&window.MotionDebug!==void 0,dd=[``,`X`,`Y`,`Z`],fd={visibility:`hidden`},pd=1e3,md=0;function hd(e,t,n,r){let{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function gd(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=oo(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,P,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&gd(r)}function _d({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(e={},n=t?.()){this.id=md++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,ud&&(ld.totalNodes=ld.resolvedTargetDeltas=ld.recalculatedProjection=0),this.nodes.forEach(bd),this.nodes.forEach(Dd),this.nodes.forEach(Od),this.nodes.forEach(xd),ud&&window.MotionDebug.record(ld)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new Nu)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new Ya),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t,n=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=ju(t),this.instance=t;let{layoutId:r,layout:i,visualElement:a}=this.options;if(a&&!a.current&&a.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),n&&(i||r)&&(this.isLayoutDirty=!0),e){let n,r=()=>this.root.updateBlockedByResize=!1;e(t,()=>{this.root.updateBlockedByResize=!0,n&&n(),n=Pu(r,250),Cu.hasAnimatedSinceResize&&(Cu.hasAnimatedSinceResize=!1,this.nodes.forEach(Ed))})}r&&this.root.registerSharedNode(r,this),this.options.animate!==!1&&a&&(r||i)&&this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeTargetChanged:n,layout:r})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let i=this.options.transition||a.getDefaultTransition()||Fd,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=a.getProps(),c=!this.targetLayout||!id(this.targetLayout,r)||n,l=!t&&n;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(e,l);let t={...ma(i,`layout`),onPlay:o,onComplete:s};(a.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t)}else t||Ed(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=r})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,pr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(kd),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&gd(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,t.updateScroll(`snapshot`),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:n}=this.options;if(t===void 0&&!n)return;let r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Cd);return}this.isUpdating||this.nodes.forEach(wd),this.isUpdating=!1,this.nodes.forEach(Td),this.nodes.forEach(vd),this.nodes.forEach(yd),this.clearAllSnapshots();let e=Ka.now();F.delta=yi(0,1e3/60,e-F.timestamp),F.timestamp=e,F.isProcessing=!0,mr.update.process(F),mr.preRender.process(F),mr.render.process(F),F.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Wr.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(Sd),this.sharedNodes.forEach(Ad)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,P.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){P.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutCorrected=ql(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify(`LayoutMeasure`,this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e=`measure`){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t){let t=r(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!i)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!ed(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,a=r!==this.prevTransformTemplateValue;e&&(t||eu(this.latestValues)||a)&&(i(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),zd(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return ql();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(Vd))){let{scroll:e}=this.root;e&&(uu(t.x,e.offset.x),uu(t.y,e.offset.y))}return t}removeElementScroll(e){let t=ql();if(Gu(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&Gu(t,e),uu(t.x,i.offset.x),uu(t.y,i.offset.y))}return t}applyTransform(e,t=!1){let n=ql();Gu(n,e);for(let e=0;e<this.path.length;e++){let r=this.path[e];!t&&r.options.layoutScroll&&r.scroll&&r!==r.root&&fu(n,{x:-r.scroll.offset.x,y:-r.scroll.offset.y}),eu(r.latestValues)&&fu(n,r.latestValues)}return eu(this.latestValues)&&fu(n,this.latestValues),n}removeTransform(e){let t=ql();Gu(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];if(!n.instance||!eu(n.latestValues))continue;$l(n.latestValues)&&n.updateSnapshot();let r=ql();Gu(r,n.measurePageBox()),Qu(t,n.latestValues,n.snapshot?n.snapshot.layoutBox:void 0,r)}return eu(this.latestValues)&&Qu(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:e.crossfade===void 0||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==F.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(this.layout&&(r||i)){if(this.resolvedRelativeTargetAt=F.timestamp,!this.targetDelta&&!this.relativeTarget){let e=this.getClosestProjectingParent();e&&e.layout&&this.animationProgress!==1?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ql(),this.relativeTargetOrigin=ql(),Nl(this.relativeTargetOrigin,this.layout.layoutBox,e.layout.layoutBox),Gu(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(this.relativeTarget||this.targetDelta){if(this.target||(this.target=ql(),this.targetWithTransforms=ql()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),jl(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Gu(this.target,this.layout.layoutBox),ou(this.target,this.targetDelta)):Gu(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;let e=this.getClosestProjectingParent();e&&!!e.resumingFrom==!!this.resumingFrom&&!e.options.layoutScroll&&e.target&&this.animationProgress!==1?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ql(),this.relativeTargetOrigin=ql(),Nl(this.relativeTargetOrigin,this.target,e.target),Gu(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}ud&&ld.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||$l(this.parent.latestValues)||tu(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e,n=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(n=!1),t&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(n=!1),this.resolvedRelativeTargetAt===F.timestamp&&(n=!1),n)return;let{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||i))return;Gu(this.layoutCorrected,this.layout.layoutBox);let a=this.treeScale.x,o=this.treeScale.y;lu(this.layoutCorrected,this.treeScale,this.path,t),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=ql());let{target:s}=e;s?(!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Ku(this.prevProjectionDelta.x,this.projectionDelta.x),Ku(this.prevProjectionDelta.y,this.projectionDelta.y)),kl(this.projectionDelta,this.layoutCorrected,s,this.latestValues),(this.treeScale.x!==a||this.treeScale.y!==o||!od(this.projectionDelta.x,this.prevProjectionDelta.x)||!od(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,s)),ud&&ld.recalculatedProjection++):this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender())}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){var t;if((t=this.options.visualElement)==null||t.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Gl(),this.projectionDelta=Gl(),this.projectionDeltaWithTransform=Gl()}setAnimationOrigin(e,t=!1){let n=this.snapshot,r=n?n.latestValues:{},i={...this.latestValues},a=Gl();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let o=ql(),s=(n?n.source:void 0)!==(this.layout?this.layout.source:void 0),c=this.getStack(),l=!c||c.members.length<=1,u=!(!s||l||this.options.crossfade!==!0||this.path.some(Pd));this.animationProgress=0;let d;this.mixTargetDelta=t=>{let n=t/1e3;jd(a.x,e.x,n),jd(a.y,e.y,n),this.setTargetDelta(a),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Nl(o,this.layout.layoutBox,this.relativeParent.layout.layoutBox),Nd(this.relativeTarget,this.relativeTargetOrigin,o,n),d&&nd(this.relativeTarget,d)&&(this.isProjectionDirty=!1),d||=ql(),Gu(d,this.relativeTarget)),s&&(this.animationValues=i,zu(i,r,this.latestValues,n,u,l)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&=(pr(this.pendingAnimation),void 0),this.pendingAnimation=P.update(()=>{Cu.hasAnimatedSinceResize=!0,this.currentAnimation=Au(0,pd,{...e,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(pd),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(t&&n&&r){if(this!==e&&this.layout&&r&&Bd(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||ql();let t=El(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;let r=El(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}Gu(t,n),fu(t,i),kl(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new sd),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return!e||e.lead===this}getLead(){let{layoutId:e}=this.options;return e&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:e}=this.options;return e?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){let r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return e?e.relegate(this):!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;let r={};n.z&&hd(`z`,e,r,this.animationValues);for(let t=0;t<dd.length;t++)hd(`rotate${dd[t]}`,e,r,this.animationValues),hd(`skew${dd[t]}`,e,r,this.animationValues);e.render();for(let t in r)e.setStaticValue(t,r[t]),this.animationValues&&(this.animationValues[t]=r[t]);e.scheduleRender()}getProjectionStyles(e){if(!this.instance||this.isSVG)return;if(!this.isVisible)return fd;let t={visibility:``},n=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,t.opacity=``,t.pointerEvents=ci(e?.pointerEvents)||``,t.transform=n?n(this.latestValues,``):`none`,t;let r=this.getLead();if(!this.projectionDelta||!this.layout||!r.target){let t={};return this.options.layoutId&&(t.opacity=this.latestValues.opacity===void 0?1:this.latestValues.opacity,t.pointerEvents=ci(e?.pointerEvents)||``),this.hasProjected&&!eu(this.latestValues)&&(t.transform=n?n({},``):`none`,this.hasProjected=!1),t}let i=r.animationValues||r.latestValues;this.applyTransformsToTarget(),t.transform=cd(this.projectionDeltaWithTransform,this.treeScale,i),n&&(t.transform=n(i,t.transform));let{x:a,y:o}=this.projectionDelta;t.transformOrigin=`${a.origin*100}% ${o.origin*100}% 0`,t.opacity=r.animationValues?r===this?i.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:i.opacityExit:r===this?i.opacity===void 0?``:i.opacity:i.opacityExit===void 0?0:i.opacityExit;for(let e in Yi){if(i[e]===void 0)continue;let{correct:n,applyTo:a}=Yi[e],o=t.transform===`none`?i[e]:n(i[e],r);if(a){let e=a.length;for(let n=0;n<e;n++)t[a[n]]=o}else t[e]=o}return this.options.layoutId&&(t.pointerEvents=r===this?ci(e?.pointerEvents)||``:`none`),t}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(Cd),this.root.sharedNodes.clear()}}}function vd(e){e.updateLayout()}function yd(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source;i===`size`?Jl(e=>{let r=a?t.measuredBox[e]:t.layoutBox[e],i=El(r);r.min=n[e].min,r.max=r.min+i}):Bd(i,t.layoutBox,n)&&Jl(r=>{let i=a?t.measuredBox[r]:t.layoutBox[r],o=El(n[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)});let o=Gl();kl(o,n,t.layoutBox);let s=Gl();a?kl(s,e.applyTransform(r,!0),t.measuredBox):kl(s,n,t.layoutBox);let c=!ed(o),l=!1;if(!e.resumeFrom){let r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){let{snapshot:i,layout:a}=r;if(i&&a){let o=ql();Nl(o,t.layoutBox,i.layoutBox);let s=ql();Nl(s,n,a.layoutBox),id(o,s)||(l=!0),r.options.layoutRoot&&(e.relativeTarget=s,e.relativeTargetOrigin=o,e.relativeParent=r)}}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:s,layoutDelta:o,hasLayoutChanged:c,hasRelativeTargetChanged:l})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function bd(e){ud&&ld.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function xd(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function Sd(e){e.clearSnapshot()}function Cd(e){e.clearMeasurements()}function wd(e){e.isLayoutDirty=!1}function Td(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function Ed(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function Dd(e){e.resolveTargetDelta()}function Od(e){e.calcProjection()}function kd(e){e.resetSkewAndRotation()}function Ad(e){e.removeLeadSnapshot()}function jd(e,t,n){e.translate=G(t.translate,0,n),e.scale=G(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function Md(e,t,n,r){e.min=G(t.min,n.min,r),e.max=G(t.max,n.max,r)}function Nd(e,t,n,r){Md(e.x,t.x,n.x,r),Md(e.y,t.y,n.y,r)}function Pd(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var Fd={duration:.45,ease:[.4,0,.1,1]},Id=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Ld=Id(`applewebkit/`)&&!Id(`chrome/`)?Math.round:tr;function Rd(e){e.min=Ld(e.min),e.max=Ld(e.max)}function zd(e){Rd(e.x),Rd(e.y)}function Bd(e,t,n){return e===`position`||e===`preserve-aspect`&&!Dl(ad(t),ad(n),.2)}function Vd(e){return e!==e.root&&e.scroll?.wasRoot}var Hd=_d({attachResizeListener:(e,t)=>ll(e,`resize`,t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Ud={current:void 0},Wd=_d({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Ud.current){let e=new Hd({});e.mount(window),e.setOptions({layoutScroll:!0}),Ud.current=e}return Ud.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),Gd={pan:{Feature:Su},drag:{Feature:bu,ProjectionNode:Wd,MeasureLayout:Ou}};function Kd(e,t,n){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive(`whileHover`,n===`Start`);let i=r[`onHover`+n];i&&P.postRender(()=>i(t,ul(t)))}var qd=class extends al{mount(){let{current:e}=this.node;e&&(this.unmount=ja(e,e=>(Kd(this.node,e,`Start`),e=>Kd(this.node,e,`End`))))}unmount(){}},Jd=class extends al{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=Us(ll(this.node.current,`focus`,()=>this.onFocus()),ll(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function Yd(e,t,n){let{props:r}=e;e.animationState&&r.whileTap&&e.animationState.setActive(`whileTap`,n===`Start`);let i=r[`onTap`+(n===`End`?``:n)];i&&P.postRender(()=>i(t,ul(t)))}var Xd=class extends al{mount(){let{current:e}=this.node;e&&(this.unmount=Va(e,e=>(Yd(this.node,e,`Start`),(e,{success:t})=>Yd(this.node,e,t?`End`:`Cancel`)),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}},Zd=new WeakMap,Qd=new WeakMap,$d=e=>{let t=Zd.get(e.target);t&&t(e)},ef=e=>{e.forEach($d)};function tf({root:e,...t}){let n=e||document;Qd.has(n)||Qd.set(n,{});let r=Qd.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(ef,{root:e,...t})),r[i]}function nf(e,t,n){let r=tf(t);return Zd.set(e,n),r.observe(e),()=>{Zd.delete(e),r.unobserve(e)}}var rf={some:0,all:1},af=class extends al{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:rf[r]};return nf(this.node.current,a,e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)})}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(of(e,t))&&this.startObserver()}unmount(){}};function of({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var sf={inView:{Feature:af},tap:{Feature:Xd},focus:{Feature:Jd},hover:{Feature:qd}},cf={layout:{ProjectionNode:Wd,MeasureLayout:Ou}},lf={current:null},uf={current:!1};function df(){if(uf.current=!0,$n){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>lf.current=e.matches;e.addListener(t),t()}else lf.current=!1}}var ff=[...ws,W,Jo],pf=e=>ff.find(Cs(e)),mf=new WeakMap;function hf(e,t,n){for(let r in t){let i=t[r],a=n[r];if(si(i))e.addValue(r,i);else if(si(a))e.addValue(r,to(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,to(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var gf=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],_f=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,blockInitialAnimation:i,visualState:a},o={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=_s,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=Ka.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,P.render(this.render,!1,!0))};let{latestValues:s,renderState:c,onUpdate:l}=a;this.onUpdate=l,this.latestValues=s,this.baseTarget={...s},this.initialValues=t.initial?{...s}:{},this.renderState=c,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.options=o,this.blockInitialAnimation=!!i,this.isControllingVariants=Pr(t),this.isVariantNode=Fr(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];s[e]!==void 0&&si(t)&&t.set(s[e],!1)}}mount(e){this.current=e,mf.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),uf.current||df(),this.shouldReduceMotion=this.reducedMotionConfig===`never`?!1:this.reducedMotionConfig===`always`||lf.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){mf.delete(this.current),this.projection&&this.projection.unmount(),pr(this.notifyUpdate),pr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();let n=I.has(e),r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&P.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0)}),i=t.on(`renderRequest`,this.scheduleRender),a;window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i(),a&&a(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in _r){let t=_r[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):ql()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<gf.length;t++){let n=gf[t];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=hf(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return n===void 0&&t!==void 0&&(n=to(t===null?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(vs(n)||H(n))?n=parseFloat(n):!pf(n)&&Jo.test(t)&&(n=ts(e,t)),this.setBaseTarget(e,si(n)?n.get():n)),si(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,n;if(typeof t==`string`||typeof t==`object`){let r=ri(this.props,t,this.presenceContext?.custom);r&&(n=r[e])}if(t&&n!==void 0)return n;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!si(r)?r:this.initialValues[e]!==void 0&&n===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Ya),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}},vf=class extends _f{constructor(){super(...arguments),this.KeyframeResolver=Es}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;si(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}};function yf(e){return window.getComputedStyle(e)}var bf=class extends vf{constructor(){super(...arguments),this.type=`html`,this.renderInstance=Ki}readValueFromInstance(e,t){if(I.has(t)){let e=es(t);return e&&e.default||0}{let n=yf(e),r=(mi(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return pu(e,t)}build(e,t,n){Ii(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return z(e,t,n)}},xf=class extends vf{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=ql}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(I.has(t)){let e=es(t);return e&&e.default||0}return t=qi.has(t)?t:Hr(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return Zi(e,t,n)}build(e,t,n){Hi(e,t,this.isSVGTag,n.transformTemplate)}renderInstance(e,t,n,r){Ji(e,t,n,r)}mount(e){this.isSVGTag=Gi(e.tagName),super.mount(e)}},Sf=(e,t)=>ti(e)?new xf(t):new bf(t,{allowProjection:e!==x.Fragment}),Cf=Or(ca({...cl,...sf,...Gd,...cf},Sf));function wf() {
    !uf.current && df();
    let [e] = (0, x.useState)(lf.current);
    return e
}
var Tf = [{
        code: `en`,
        label: `English`
    }, {
        code: `de`,
        label: `Deutsch`
    }, {
        code: `gr`,
        label: `Ελληνικά`
    }, {
        code: `sq`,
        label: `Shqip`
    }],
    Ef = {
        en: `en-GB`,
        de: `de-DE`,
        gr: `el-GR`,
        sq: `sq-AL`
    },
    Df = {
        en: {
            brand_sub: `Collection`,
            nav_collection: `The Collection`,
            nav_destinations: `Destinations`,
            nav_services: `Services`,
            nav_contact: `Contact`,
            nav_menu: `Menu`,
            nav_close: `Close`,
            nav_language: `Language`,
            hero_eyebrow: `Four destinations. One house.`,
            hero_title: `Dark glamour, from the Aegean to the Black Forest`,
            hero_sub: `Private villas and design hotels in Mykonos, Germany, on the Albanian Riviera and in Thailand — ten addresses, one exacting standard, each with its own character.`,
            hero_cta1: `Explore the collection`,
            hero_cta2: `Speak to us`,
            hero_scroll: `Scroll`,
            hero_meta: `Est. Mykonos · Baden-Baden · Berlin · Frankfurt · Himarë`,
            bk_eyebrow: `Book direct`,
            bk_title: `Find your stay`,
            bk_property: `Property`,
            bk_any: `Choose a property`,
            bk_destination: `Destination`,
            bk_checkin: `Check-in`,
            bk_checkout: `Check-out`,
            bk_search: `Continue to booking`,
            bk_clear: `Clear`,
            bk_today: `Today`,
            bk_prev: `Previous month`,
            bk_next: `Next month`,
            bk_hint: `Pick a property and your dates — we hand you straight to its own booking page.`,
            bk_need_property: `Choose a property first`,
            bk_need_dates: `Choose both dates`,
            coll_eyebrow: `The Collection`,
            coll_title: `Ten addresses. One standard.`,
            coll_lede: `A small number of privately owned villas and design hotels, chosen and looked after by the same team. Quiet luxury, uninterrupted views and service that feels personal rather than corporate.`,
            coll_all: `All`,
            coll_properties: `properties`,
            coll_property: `property`,
            coll_empty: `Nothing in this destination yet.`,
            coll_view: `View property`,
            coll_clear: `Show everything`,
            dest_eyebrow: `Destinations`,
            dest_title: `Three landscapes, one welcome`,
            dest_lede: `The Aegean, the Black Forest and the Ionian. Different climates, different light, the same way of looking after people.`,
            story_eyebrow: `Our story`,
            story_title: `Made by the people who host you`,
            story_lede: `Roomers began in Frankfurt with a hotel that refused to behave like one, built by Micky Rosen and Alex Urseanu of the Gekko Group. The collection grew the way the island did: villas in Mykonos, six design hotels across Germany, and luxury suites and villas above Himarë in Albania. Different buildings, one habit — looking after guests personally.`,
            press_eyebrow: `Press voices`,
            press_title: `What the papers say`,
            svc_eyebrow: `Beyond the stay`,
            svc_title: `Services for guests and owners`,
            svc1_title: `Property management`,
            svc1_desc: `Own a villa in Mykonos? Our partner Mykonos Management handles bookings, guest relations, housekeeping and maintenance — so you earn more while doing less.`,
            svc1_cta: `Visit Mykonos Management`,
            svc2_title: `Concierge & experiences`,
            svc2_desc: `Private chefs, boat charters, beach club reservations and island experiences arranged around your stay, from arrival to departure.`,
            svc3_title: `Transfers & charters`,
            svc3_desc: `Private airport and port transfers, chauffeur services and yacht charters, arranged directly by the Roomers Collection team.`,
            prop_eyebrow: `A Roomers Collection address`,
            prop_about: `About this property`,
            prop_highlights: `Why stay here`,
            prop_gallery: `Gallery`,
            prop_gallery_hint: `Tap any image to open it full size.`,
            prop_book: `Book now`,
            prop_website: `Property website`,
            prop_back: `All properties`,
            prop_not_found: `We could not find that property.`,
            prop_not_found_cta: `Back to the collection`,
            prop_more: `More from the collection`,
            prop_close: `Close gallery`,
            prop_next: `Next image`,
            prop_prev: `Previous image`,
            contact_eyebrow: `Get in touch`,
            contact_title: `Contact Roomers Collection`,
            contact_lede: `A stay, a partnership, or property management — write to us and we will answer in whichever language is easiest for you.`,
            contact_general: `General enquiries`,
            contact_direct: `Contact a property directly`,
            contact_whatsapp: `Chat on WhatsApp`,
            contact_call: `Call now`,
            lbl_phone: `Phone`,
            lbl_email: `Email`,
            lbl_location: `Location`,
            lbl_follow: `Follow`,
            contact_owner_title: `Own a villa in Mykonos?`,
            contact_owner_desc: `Our partner Mykonos Management handles bookings, guest relations, housekeeping and maintenance for private villa owners across the island.`,
            contact_owner_cta: `Visit Mykonos Management`,
            footer_blurb: `Private villas and design hotels across Mykonos, Germany and the Albanian Riviera — quiet design, thoughtful architecture, personal service.`,
            footer_explore: `Explore`,
            footer_services: `Services`,
            footer_contact: `Contact`,
            footer_reach: `Where we are`,
            footer_rights: `© 2026 Roomers Collection. All rights reserved.`,
            footer_credit: `Website powered by Illusions Tech`,
            footer_destinations: `Mykonos · Germany · Albanian Riviera · Koh Phangan`,
            en_eyebrow: `Enquire`,
            en_title: `Prefer we arrange it?`,
            en_lede: `Send us your dates and we come back with availability, a rate and a plan for the stay — no booking engine, no redirect.`,
            en_name: `Name`,
            en_email: `Email`,
            en_phone: `Phone (optional)`,
            en_guests: `Guests`,
            en_message: `Your enquiry`,
            en_message_ph: `Tell us how you would like to stay…`,
            en_send: `Send enquiry`,
            en_sending: `Sending…`,
            en_success_title: `Thank you — this is with us.`,
            en_success_body: `We reply personally, usually within a few hours. Nothing else is needed from you for now.`,
            en_again: `Send another enquiry`,
            en_required: `Please add your name, email and a short message.`,
            en_invalid_email: `That email address does not look right.`,
            en_error: `Something went wrong sending this. Please try again, or email book@roomerscollection.com.`
        },
        de: {
            brand_sub: `Collection`,
            nav_collection: `Die Kollektion`,
            nav_destinations: `Reiseziele`,
            nav_services: `Services`,
            nav_contact: `Kontakt`,
            nav_menu: `Menü`,
            nav_close: `Schließen`,
            nav_language: `Sprache`,
            hero_eyebrow: `Vier Reiseziele. Ein Haus.`,
            hero_title: `Dunkler Glamour, von der Ägäis bis zum Schwarzwald`,
            hero_sub: `Private Villen und Designhotels auf Mykonos, in Deutschland, an der albanischen Riviera und in Thailand — zehn Adressen, ein hoher Anspruch, jede mit eigenem Charakter.`,
            hero_cta1: `Kollektion entdecken`,
            hero_cta2: `Sprechen Sie mit uns`,
            hero_scroll: `Scrollen`,
            hero_meta: `Mykonos · Baden-Baden · Berlin · Frankfurt · Himarë`,
            bk_eyebrow: `Direkt buchen`,
            bk_title: `Finden Sie Ihren Aufenthalt`,
            bk_property: `Objekt`,
            bk_any: `Objekt wählen`,
            bk_destination: `Reiseziel`,
            bk_checkin: `Anreise`,
            bk_checkout: `Abreise`,
            bk_search: `Weiter zur Buchung`,
            bk_clear: `Löschen`,
            bk_today: `Heute`,
            bk_prev: `Voriger Monat`,
            bk_next: `Nächster Monat`,
            bk_hint: `Objekt und Daten wählen — wir führen Sie direkt zur Buchungsseite.`,
            bk_need_property: `Bitte zuerst ein Objekt wählen`,
            bk_need_dates: `Bitte beide Daten wählen`,
            coll_eyebrow: `Die Kollektion`,
            coll_title: `Zehn Adressen. Ein Standard.`,
            coll_lede: `Eine kleine Auswahl privater Villen und Designhotels, ausgewählt und betreut vom selben Team. Stiller Luxus, freie Sicht und ein Service, der persönlich statt konzernartig wirkt.`,
            coll_all: `Alle`,
            coll_properties: `Objekte`,
            coll_property: `Objekt`,
            coll_empty: `In diesem Reiseziel gibt es noch nichts.`,
            coll_view: `Objekt ansehen`,
            coll_clear: `Alles anzeigen`,
            dest_eyebrow: `Reiseziele`,
            dest_title: `Drei Landschaften, ein Empfang`,
            dest_lede: `Die Ägäis, der Schwarzwald und das Ionische Meer. Anderes Klima, anderes Licht, dieselbe Art, Menschen zu betreuen.`,
            story_eyebrow: `Unsere Geschichte`,
            story_title: `Gemacht von denen, die Sie beherbergen`,
            story_lede: `Roomers begann in Frankfurt mit einem Hotel, das sich nicht wie eines verhalten wollte — gebaut von Micky Rosen und Alex Urseanu von der Gekko Group. Die Kollektion wuchs, wie die Insel es tat: Villen auf Mykonos, sechs Designhotels in Deutschland und luxuriöse Suiten und Villen über Himarë in Albanien. Verschiedene Häuser, eine Gewohnheit — Gäste persönlich zu betreuen.`,
            press_eyebrow: `Pressestimmen`,
            press_title: `Was die Presse schreibt`,
            svc_eyebrow: `Mehr als der Aufenthalt`,
            svc_title: `Services für Gäste und Eigentümer`,
            svc1_title: `Property Management`,
            svc1_desc: `Sie besitzen eine Villa auf Mykonos? Unser Partner Mykonos Management übernimmt Buchungen, Gästebetreuung, Housekeeping und Instandhaltung — Sie verdienen mehr und tun weniger.`,
            svc1_cta: `Mykonos Management besuchen`,
            svc2_title: `Concierge & Erlebnisse`,
            svc2_desc: `Private Köche, Bootscharter, Reservierungen in Beach Clubs und Inselerlebnisse — arrangiert rund um Ihren Aufenthalt, von der Ankunft bis zur Abreise.`,
            svc3_title: `Transfers & Charter`,
            svc3_desc: `Private Flughafen- und Hafenstransfers, Chauffeurservices und Yachtcharter, direkt vom Team der Roomers Collection organisiert.`,
            prop_eyebrow: `Eine Adresse der Roomers Collection`,
            prop_about: `Über dieses Objekt`,
            prop_highlights: `Warum hier übernachten`,
            prop_gallery: `Galerie`,
            prop_gallery_hint: `Tippen Sie ein Bild an, um es groß zu öffnen.`,
            prop_book: `Jetzt buchen`,
            prop_website: `Website des Objekts`,
            prop_back: `Alle Objekte`,
            prop_not_found: `Dieses Objekt haben wir nicht gefunden.`,
            prop_not_found_cta: `Zurück zur Kollektion`,
            prop_more: `Mehr aus der Kollektion`,
            prop_close: `Galerie schließen`,
            prop_next: `Nächstes Bild`,
            prop_prev: `Voriges Bild`,
            contact_eyebrow: `Kontakt`,
            contact_title: `Kontakt zur Roomers Collection`,
            contact_lede: `Ein Aufenthalt, eine Partnerschaft oder Property Management — schreiben Sie uns, wir antworten in der Sprache, die Ihnen am leichtesten fällt.`,
            contact_general: `Allgemeine Anfragen`,
            contact_direct: `Objekt direkt kontaktieren`,
            contact_whatsapp: `WhatsApp-Chat`,
            contact_call: `Jetzt anrufen`,
            lbl_phone: `Telefon`,
            lbl_email: `E-Mail`,
            lbl_location: `Standort`,
            lbl_follow: `Folgen`,
            contact_owner_title: `Besitzen Sie eine Villa auf Mykonos?`,
            contact_owner_desc: `Unser Partner Mykonos Management übernimmt Buchungen, Gästebetreuung, Housekeeping und Instandhaltung für private Villenbesitzer auf der Insel.`,
            contact_owner_cta: `Mykonos Management besuchen`,
            footer_blurb: `Private Villen und Designhotels auf Mykonos, in Deutschland und an der albanischen Riviera — stilles Design, durchdachte Architektur, persönlicher Service.`,
            footer_explore: `Entdecken`,
            footer_services: `Services`,
            footer_contact: `Kontakt`,
            footer_reach: `Wo wir sind`,
            footer_rights: `© 2026 Roomers Collection. Alle Rechte vorbehalten.`,
            footer_credit: `Website umgesetzt von Illusions Tech`,
            footer_destinations: `Mykonos · Deutschland · Albanische Riviera · Koh Phangan`,
            en_eyebrow: `Anfrage`,
            en_title: `Lieber von uns arrangiert?`,
            en_lede: `Senden Sie uns Ihre Daten — wir melden uns mit Verfügbarkeit, Preis und einem Plan für den Aufenthalt. Kein Buchungssystem, keine Weiterleitung.`,
            en_name: `Name`,
            en_email: `E-Mail`,
            en_phone: `Telefon (optional)`,
            en_guests: `Gäste`,
            en_message: `Ihre Anfrage`,
            en_message_ph: `Erzählen Sie uns, wie Sie wohnen möchten…`,
            en_send: `Anfrage senden`,
            en_sending: `Wird gesendet…`,
            en_success_title: `Vielen Dank — wir haben Ihre Anfrage.`,
            en_success_body: `Wir antworten persönlich, meist innerhalb weniger Stunden. Von Ihnen ist vorerst nichts weiter nötig.`,
            en_again: `Weitere Anfrage senden`,
            en_required: `Bitte Name, E-Mail und eine kurze Nachricht angeben.`,
            en_invalid_email: `Diese E-Mail-Adresse sieht nicht korrekt aus.`,
            en_error: `Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an book@roomerscollection.com.`
        },
        gr: {
            brand_sub: `Collection`,
            nav_collection: `Η Συλλογή`,
            nav_destinations: `Προορισμοί`,
            nav_services: `Υπηρεσίες`,
            nav_contact: `Επικοινωνία`,
            nav_menu: `Μενού`,
            nav_close: `Κλείσιμο`,
            nav_language: `Γλώσσα`,
            hero_eyebrow: `Τέσσερις προορισμοί. Ένα σπίτι.`,
            hero_title: `Σκοτεινή γοητεία, από το Αιγαίο ως τον Μέλανα Δρυμό`,
            hero_sub: `Ιδιωτικές βίλες και design ξενοδοχεία στη Μύκονο, τη Γερμανία, την αλβανική Ριβιέρα και την Ταϊλάνδη — δέκα διευθύνσεις, ένα υψηλό πρότυπο, καθεμία με τον δικό της χαρακτήρα.`,
            hero_cta1: `Δείτε τη συλλογή`,
            hero_cta2: `Μιλήστε μας`,
            hero_scroll: `Κύλιση`,
            hero_meta: `Μύκονος · Baden-Baden · Βερολίνο · Φρανκφούρτη · Χιμάρα`,
            bk_eyebrow: `Απευθείας κράτηση`,
            bk_title: `Βρείτε τη διαμονή σας`,
            bk_property: `Κατάλυμα`,
            bk_any: `Επιλέξτε κατάλυμα`,
            bk_destination: `Προορισμός`,
            bk_checkin: `Άφιξη`,
            bk_checkout: `Αναχώρηση`,
            bk_search: `Συνέχεια στην κράτηση`,
            bk_clear: `Καθαρισμός`,
            bk_today: `Σήμερα`,
            bk_prev: `Προηγούμενος μήνας`,
            bk_next: `Επόμενος μήνας`,
            bk_hint: `Επιλέξτε κατάλυμα και ημερομηνίες — σας οδηγούμε στη σελίδα κράτησης.`,
            bk_need_property: `Επιλέξτε πρώτα κατάλυμα`,
            bk_need_dates: `Επιλέξτε και τις δύο ημερομηνίες`,
            coll_eyebrow: `Η Συλλογή`,
            coll_title: `Δέκα διευθύνσεις. Ένα πρότυπο.`,
            coll_lede: `Λίγες ιδιωτικές βίλες και design ξενοδοχεία, επιλεγμένα και φροντισμένα από την ίδια ομάδα. Ήσυχη πολυτέλεια, ανεμπόδιστη θέα και υπηρεσία που μοιάζει προσωπική, όχι εταιρική.`,
            coll_all: `Όλα`,
            coll_properties: `καταλύματα`,
            coll_property: `κατάλυμα`,
            coll_empty: `Δεν υπάρχει ακόμη κάτι σε αυτόν τον προορισμό.`,
            coll_view: `Δείτε το κατάλυμα`,
            coll_clear: `Εμφάνιση όλων`,
            dest_eyebrow: `Προορισμοί`,
            dest_title: `Τρία τοπία, ένα καλωσόρισμα`,
            dest_lede: `Το Αιγαίο, ο Μέλανας Δρυμός και το Ιόνιο. Άλλο κλίμα, άλλο φως, ο ίδιος τρόπος να φροντίζουμε τους ανθρώπους.`,
            story_eyebrow: `Η ιστορία μας`,
            story_title: `Φτιαγμένο από εκείνους που σας φιλοξενούν`,
            story_lede: `Το Roomers ξεκίνησε στη Φρανκφούρτη με ένα ξενοδοχείο που αρνιόταν να συμπεριφερθεί σαν ξενοδοχείο, από τον Micky Rosen και τον Alex Urseanu του Gekko Group. Η συλλογή μεγάλωσε όπως το νησί: βίλες στη Μύκονο, έξι design ξενοδοχεία στη Γερμανία και πολυτελείς σουίτες και βίλες πάνω από τη Χιμάρα. Διαφορετικά κτίρια, μία συνήθεια — να φροντίζουμε προσωπικά τους επισκέπτες.`,
            press_eyebrow: `Ο Τύπος`,
            press_title: `Τι γράφουν οι εφημερίδες`,
            svc_eyebrow: `Πέρα από τη διαμονή`,
            svc_title: `Υπηρεσίες για επισκέπτες και ιδιοκτήτες`,
            svc1_title: `Διαχείριση ακινήτων`,
            svc1_desc: `Έχετε βίλα στη Μύκονο; Ο συνεργάτης μας Mykonos Management αναλαμβάνει κρατήσεις, φιλοξενία, καθαριότητα και συντήρηση — κερδίζετε περισσότερα κάνοντας λιγότερα.`,
            svc1_cta: `Επισκεφθείτε το Mykonos Management`,
            svc2_title: `Concierge & εμπειρίες`,
            svc2_desc: `Ιδιωτικοί σεφ, ναυλώσεις σκαφών, κρατήσεις σε beach club και εμπειρίες του νησιού, οργανωμένες γύρω από τη διαμονή σας.`,
            svc3_title: `Μεταφορές & ναυλώσεις`,
            svc3_desc: `Ιδιωτικές μεταφορές από αεροδρόμιο και λιμάνι, υπηρεσίες σοφέρ και ναυλώσεις γιοτ, απευθείας από την ομάδα της Roomers Collection.`,
            prop_eyebrow: `Μια διεύθυνση της Roomers Collection`,
            prop_about: `Για το κατάλυμα`,
            prop_highlights: `Γιατί να μείνετε εδώ`,
            prop_gallery: `Φωτογραφίες`,
            prop_gallery_hint: `Πατήστε μια εικόνα για μεγέθυνση.`,
            prop_book: `Κράτηση τώρα`,
            prop_website: `Ιστοσελίδα καταλύματος`,
            prop_back: `Όλα τα καταλύματα`,
            prop_not_found: `Δεν βρήκαμε αυτό το κατάλυμα.`,
            prop_not_found_cta: `Πίσω στη συλλογή`,
            prop_more: `Περισσότερα από τη συλλογή`,
            prop_close: `Κλείσιμο φωτογραφιών`,
            prop_next: `Επόμενη εικόνα`,
            prop_prev: `Προηγούμενη εικόνα`,
            contact_eyebrow: `Επικοινωνία`,
            contact_title: `Επικοινωνήστε με τη Roomers Collection`,
            contact_lede: `Για μια διαμονή, μια συνεργασία ή διαχείριση ακινήτου — γράψτε μας και θα απαντήσουμε στη γλώσσα που σας βολεύει.`,
            contact_general: `Γενικές πληροφορίες`,
            contact_direct: `Επικοινωνία με κάθε κατάλυμα`,
            contact_whatsapp: `Συνομιλία στο WhatsApp`,
            contact_call: `Καλέστε τώρα`,
            lbl_phone: `Τηλέφωνο`,
            lbl_email: `Email`,
            lbl_location: `Τοποθεσία`,
            lbl_follow: `Ακολουθήστε`,
            contact_owner_title: `Έχετε βίλα στη Μύκονο;`,
            contact_owner_desc: `Ο συνεργάτης μας Mykonos Management αναλαμβάνει κρατήσεις, φιλοξενία, καθαριότητα και συντήρηση για ιδιοκτήτες ιδιωτικών βιλών στο νησί.`,
            contact_owner_cta: `Επισκεφθείτε το Mykonos Management`,
            footer_blurb: `Ιδιωτικές βίλες και design ξενοδοχεία στη Μύκονο, τη Γερμανία και την αλβανική Ριβιέρα — ήσυχο design, προσεγμένη αρχιτεκτονική, προσωπική εξυπηρέτηση.`,
            footer_explore: `Εξερεύνηση`,
            footer_services: `Υπηρεσίες`,
            footer_contact: `Επικοινωνία`,
            footer_reach: `Πού βρισκόμαστε`,
            footer_rights: `© 2026 Roomers Collection. Όλα τα δικαιώματα διατηρούνται.`,
            footer_credit: `Ιστοσελίδα από την Illusions Tech`,
            footer_destinations: `Μύκονος · Γερμανία · Αλβανική Ριβιέρα · Κο Πάνγκαν`,
            en_eyebrow: `Αίτημα`,
            en_title: `Προτιμάτε να το κανονίσουμε εμείς;`,
            en_lede: `Στείλτε μας τις ημερομηνίες σας και επανερχόμαστε με διαθεσιμότητα, τιμή και ένα σχέδιο για τη διαμονή — χωρίς σύστημα κρατήσεων, χωρίς ανακατεύθυνση.`,
            en_name: `Όνομα`,
            en_email: `Email`,
            en_phone: `Τηλέφωνο (προαιρετικό)`,
            en_guests: `Άτομα`,
            en_message: `Το αίτημά σας`,
            en_message_ph: `Πείτε μας πώς θέλετε να μείνετε…`,
            en_send: `Αποστολή αιτήματος`,
            en_sending: `Αποστολή…`,
            en_success_title: `Ευχαριστούμε — το λάβαμε.`,
            en_success_body: `Απαντάμε προσωπικά, συνήθως μέσα σε λίγες ώρες. Δεν χρειάζεται κάτι άλλο από εσάς προς το παρόν.`,
            en_again: `Νέο αίτημα`,
            en_required: `Συμπληρώστε όνομα, email και ένα σύντομο μήνυμα.`,
            en_invalid_email: `Αυτή η διεύθυνση email δεν φαίνεται σωστή.`,
            en_error: `Κάτι πήγε στραβά. Δοκιμάστε ξανά ή στείλτε email στο book@roomerscollection.com.`
        },
        sq: {
            brand_sub: `Collection`,
            nav_collection: `Koleksioni`,
            nav_destinations: `Destinacionet`,
            nav_services: `Shërbimet`,
            nav_contact: `Kontakt`,
            nav_menu: `Menyja`,
            nav_close: `Mbyll`,
            nav_language: `Gjuha`,
            hero_eyebrow: `Katër destinacione. Një shtëpi.`,
            hero_title: `Glamur i errët, nga Egjeu në Pyllin e Zi`,
            hero_sub: `Vila private dhe hotele dizajni në Mikonos, Gjermani, Rivierën Shqiptare dhe Tajlandë — dhjetë adresa, një standard i njëjtë, secila me karakterin e vet.`,
            hero_cta1: `Shiko koleksionin`,
            hero_cta2: `Na kontakto`,
            hero_scroll: `Rrëshqit`,
            hero_meta: `Mikonos · Baden-Baden · Berlin · Frankfurt · Himarë`,
            bk_eyebrow: `Rezervo direkt`,
            bk_title: `Gjej qëndrimin tënd`,
            bk_property: `Prona`,
            bk_any: `Zgjidh një pronë`,
            bk_destination: `Destinacioni`,
            bk_checkin: `Mbërritja`,
            bk_checkout: `Nisja`,
            bk_search: `Vazhdo te rezervimi`,
            bk_clear: `Pastro`,
            bk_today: `Sot`,
            bk_prev: `Muaji i kaluar`,
            bk_next: `Muaji tjetër`,
            bk_hint: `Zgjidh pronën dhe datat — të çojmë direkt në faqen e rezervimit.`,
            bk_need_property: `Zgjidh fillimisht një pronë`,
            bk_need_dates: `Zgjidh të dyja datat`,
            coll_eyebrow: `Koleksioni`,
            coll_title: `Dhjetë adresa. Një standard.`,
            coll_lede: `Një numër i vogël vilash private dhe hotelesh dizajni, të zgjedhura dhe të kujdesura nga i njëjti ekip. Luks i qetë, pamje pa pengesa dhe shërbim që duket personal, jo korporativ.`,
            coll_all: `Të gjitha`,
            coll_properties: `prona`,
            coll_property: `pronë`,
            coll_empty: `Nuk ka ende asgjë në këtë destinacion.`,
            coll_view: `Shiko pronën`,
            coll_clear: `Shfaq të gjitha`,
            dest_eyebrow: `Destinacionet`,
            dest_title: `Tre peizazhe, një mikpritje`,
            dest_lede: `Egjeu, Pylli i Zi dhe Joniani. Klimë tjetër, dritë tjetër, e njëjta mënyrë për t’u kujdesur për njerëzit.`,
            story_eyebrow: `Historia jonë`,
            story_title: `Bërë nga ata që ju presin`,
            story_lede: `Roomers nisi në Frankfurt me një hotel që refuzonte të sillej si hotel, ndërtuar nga Micky Rosen dhe Alex Urseanu të Gekko Group. Koleksioni u rrit si ishulli: vila në Mikonos, gjashtë hotele dizajni në Gjermani dhe suita e vila luksoze mbi Himarë. Ndërtesa të ndryshme, një zakon i njëjtë — kujdes personal për mysafirët.`,
            press_eyebrow: `Zërat e shtypit`,
            press_title: `Çfarë shkruajnë gazetat`,
            svc_eyebrow: `Përtej qëndrimit`,
            svc_title: `Shërbime për mysafirë dhe pronarë`,
            svc1_title: `Menaxhim pronash`,
            svc1_desc: `Ke një vilë në Mikonos? Partneri ynë Mykonos Management merr rezervimet, marrëdhëniet me mysafirët, pastrimin dhe mirëmbajtjen — fiton më shumë duke bërë më pak.`,
            svc1_cta: `Vizito Mykonos Management`,
            svc2_title: `Concierge & përvoja`,
            svc2_desc: `Kuzhinierë privatë, çarter anije, rezervime në beach club dhe përvoja të ishullit, të organizuara rreth qëndrimit tuaj.`,
            svc3_title: `Transferta & çarter`,
            svc3_desc: `Transferta private nga aeroporti dhe porti, shërbime shoferi dhe çarter jahtesh, të organizuara direkt nga ekipi i Roomers Collection.`,
            prop_eyebrow: `Një adresë e Roomers Collection`,
            prop_about: `Rreth kësaj prone`,
            prop_highlights: `Pse të qëndrosh këtu`,
            prop_gallery: `Galeria`,
            prop_gallery_hint: `Prek një foto për ta hapur në madhësi të plotë.`,
            prop_book: `Rezervo tani`,
            prop_website: `Faqja e pronës`,
            prop_back: `Të gjitha pronat`,
            prop_not_found: `Nuk e gjetëm këtë pronë.`,
            prop_not_found_cta: `Kthehu te koleksioni`,
            prop_more: `Më shumë nga koleksioni`,
            prop_close: `Mbyll galerinë`,
            prop_next: `Foto tjetër`,
            prop_prev: `Foto e mëparshme`,
            contact_eyebrow: `Kontakt`,
            contact_title: `Kontakto Roomers Collection`,
            contact_lede: `Një qëndrim, një partneritet apo menaxhim prone — na shkruaj dhe përgjigjemi në gjuhën që është më e lehtë për ty.`,
            contact_general: `Pyetje të përgjithshme`,
            contact_direct: `Kontakto secilën pronë direkt`,
            contact_whatsapp: `Bisedo në WhatsApp`,
            contact_call: `Telefono tani`,
            lbl_phone: `Telefon`,
            lbl_email: `Email`,
            lbl_location: `Lokacioni`,
            lbl_follow: `Ndiq`,
            contact_owner_title: `Ke një vilë në Mikonos?`,
            contact_owner_desc: `Partneri ynë Mykonos Management merr rezervimet, marrëdhëniet me mysafirët, pastrimin dhe mirëmbajtjen për pronarët e vilave private në ishull.`,
            contact_owner_cta: `Vizito Mykonos Management`,
            footer_blurb: `Vila private dhe hotele dizajni në Mikonos, Gjermani dhe Rivierën Shqiptare — dizajn i qetë, arkitekturë e menduar, shërbim personal.`,
            footer_explore: `Eksploro`,
            footer_services: `Shërbimet`,
            footer_contact: `Kontakt`,
            footer_reach: `Ku jemi`,
            footer_rights: `© 2026 Roomers Collection. Të gjitha të drejtat e rezervuara.`,
            footer_credit: `Faqja nga Illusions Tech`,
            footer_destinations: `Mikonos · Gjermani · Riviera Shqiptare · Koh Phangan`,
            en_eyebrow: `Kërkesë`,
            en_title: `Preferon ta organizojmë ne?`,
            en_lede: `Dërgo datat e tua dhe kthehemi me disponueshmërinë, çmimin dhe një plan për qëndrimin — pa sistem rezervimi, pa ridrejtim.`,
            en_name: `Emri`,
            en_email: `Email`,
            en_phone: `Telefon (opsional)`,
            en_guests: `Mysafirë`,
            en_message: `Kërkesa jote`,
            en_message_ph: `Na trego si dëshiron të qëndrosh…`,
            en_send: `Dërgo kërkesën`,
            en_sending: `Duke dërguar…`,
            en_success_title: `Faleminderit — e kemi pranuar.`,
            en_success_body: `Përgjigjemi personalisht, zakonisht brenda pak orësh. Për momentin nuk nevojitet asgjë tjetër prej teje.`,
            en_again: `Dërgo një kërkesë tjetër`,
            en_required: `Plotëso emrin, emailin dhe një mesazh të shkurtër.`,
            en_invalid_email: `Ky email nuk duket i saktë.`,
            en_error: `Diçka shkoi keq. Provo përsëri ose shkruaj te book@roomerscollection.com.`
        }
    },
    Of = {
        instagram: `https://www.instagram.com/roomerscollection`,
        facebook: `https://www.facebook.com/share/1FLbEyDZWA/?mibextid=wwXIfr`,
        whatsapp: `https://wa.me/306989787742`
    },
    kf = {
        phone: `+30 698 978 7742`,
        phoneHref: `tel:+306989787742`,
        email: `book@roomerscollection.com`,
        management: `https://mykonosmanagement.com`,
        credit: `https://kl666v.github.io/illusions.tech/`
    },
    Af = (0, x.createContext)(null);

function jf(e, t) {
    return e == null ? `` : typeof e == `string` ? e : e[t] ?? e.en ?? ``
}

function Mf({
    children: e
}) {
    let [t, n] = (0, x.useState)(() => {
        if (typeof window > `u`) return `en`;
        let e = new URLSearchParams(window.location.search).get(`lang`),
            t = window.localStorage.getItem(`rc-lang`),
            n = e || t || `en`;
        return Tf.some(e => e.code === n) ? n : `en`
    });
    (0, x.useEffect)(() => {
        window.localStorage.setItem(`rc-lang`, t), document.documentElement.setAttribute(`lang`, t === `gr` ? `el` : t)
    }, [t]);
    let r = (0, x.useMemo)(() => ({
        lang: t,
        setLang: n,
        locale: Ef[t] || `en-GB`,
        dict: Df[t] || Df.en,
        t: e => jf(e, t)
    }), [t]);
    return (0, S.jsx)(Af.Provider, {
        value: r,
        children: e
    })
}

function Nf() {
    let e = (0, x.useContext)(Af);
    if (!e) throw Error(`useLang must be used inside a LanguageProvider`);
    return e
}
var Pf = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
    Ff = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim(),
    If = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: 24,
        height: 24,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 2,
        strokeLinecap: `round`,
        strokeLinejoin: `round`
    },
    Lf = (0, x.forwardRef)(({
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: i = ``,
        children: a,
        iconNode: o,
        ...s
    }, c) => (0, x.createElement)(`svg`, {
        ref: c,
        ...If,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? Number(n) * 24 / Number(t) : n,
        className: Ff(`lucide`, i),
        ...s
    }, [...o.map(([e, t]) => (0, x.createElement)(e, t)), ...Array.isArray(a) ? a : [a]])),
    Rf = (e, t) => {
        let n = (0, x.forwardRef)(({
            className: n,
            ...r
        }, i) => (0, x.createElement)(Lf, {
            ref: i,
            iconNode: t,
            className: Ff(`lucide-${Pf(e)}`, n),
            ...r
        }));
        return n.displayName = `${e}`, n
    },
    zf = Rf(`ArrowDown`, [
        [`path`, {
            d: `M12 5v14`,
            key: `s699le`
        }],
        [`path`, {
            d: `m19 12-7 7-7-7`,
            key: `1idqje`
        }]
    ]),
    Bf = Rf(`ArrowLeft`, [
        [`path`, {
            d: `m12 19-7-7 7-7`,
            key: `1l729n`
        }],
        [`path`, {
            d: `M19 12H5`,
            key: `x3x0zl`
        }]
    ]),
    Vf = Rf(`ArrowRight`, [
        [`path`, {
            d: `M5 12h14`,
            key: `1ays0h`
        }],
        [`path`, {
            d: `m12 5 7 7-7 7`,
            key: `xquz4c`
        }]
    ]),
    Hf = Rf(`ArrowUpRight`, [
        [`path`, {
            d: `M7 7h10v10`,
            key: `1tivn9`
        }],
        [`path`, {
            d: `M7 17 17 7`,
            key: `1vkiza`
        }]
    ]),
    Uf = Rf(`CalendarDays`, [
        [`path`, {
            d: `M8 2v4`,
            key: `1cmpym`
        }],
        [`path`, {
            d: `M16 2v4`,
            key: `4m81vk`
        }],
        [`rect`, {
            width: `18`,
            height: `18`,
            x: `3`,
            y: `4`,
            rx: `2`,
            key: `1hopcy`
        }],
        [`path`, {
            d: `M3 10h18`,
            key: `8toen8`
        }],
        [`path`, {
            d: `M8 14h.01`,
            key: `6423bh`
        }],
        [`path`, {
            d: `M12 14h.01`,
            key: `1etili`
        }],
        [`path`, {
            d: `M16 14h.01`,
            key: `1gbofw`
        }],
        [`path`, {
            d: `M8 18h.01`,
            key: `lrp35t`
        }],
        [`path`, {
            d: `M12 18h.01`,
            key: `mhygvu`
        }],
        [`path`, {
            d: `M16 18h.01`,
            key: `kzsmim`
        }]
    ]),
    Wf = Rf(`Check`, [
        [`path`, {
            d: `M20 6 9 17l-5-5`,
            key: `1gmf2c`
        }]
    ]),
    Gf = Rf(`ChevronDown`, [
        [`path`, {
            d: `m6 9 6 6 6-6`,
            key: `qrunsl`
        }]
    ]),
    Kf = Rf(`ChevronLeft`, [
        [`path`, {
            d: `m15 18-6-6 6-6`,
            key: `1wnfg3`
        }]
    ]),
    qf = Rf(`ChevronRight`, [
        [`path`, {
            d: `m9 18 6-6-6-6`,
            key: `mthhwq`
        }]
    ]),
    Jf = Rf(`Facebook`, [
        [`path`, {
            d: `M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z`,
            key: `1jg4f8`
        }]
    ]),
    Yf = Rf(`Globe`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`path`, {
            d: `M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,
            key: `13o1zl`
        }],
        [`path`, {
            d: `M2 12h20`,
            key: `9i4pu4`
        }]
    ]),
    Xf = Rf(`Instagram`, [
        [`rect`, {
            width: `20`,
            height: `20`,
            x: `2`,
            y: `2`,
            rx: `5`,
            ry: `5`,
            key: `2e1cvw`
        }],
        [`path`, {
            d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,
            key: `9exkf1`
        }],
        [`line`, {
            x1: `17.5`,
            x2: `17.51`,
            y1: `6.5`,
            y2: `6.5`,
            key: `r4j83e`
        }]
    ]),
    Zf = Rf(`LoaderCircle`, [
        [`path`, {
            d: `M21 12a9 9 0 1 1-6.219-8.56`,
            key: `13zald`
        }]
    ]),
    Qf = Rf(`Mail`, [
        [`rect`, {
            width: `20`,
            height: `16`,
            x: `2`,
            y: `4`,
            rx: `2`,
            key: `18n3k1`
        }],
        [`path`, {
            d: `m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`,
            key: `1ocrg3`
        }]
    ]),
    $f = Rf(`MapPin`, [
        [`path`, {
            d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
            key: `1r0f0z`
        }],
        [`circle`, {
            cx: `12`,
            cy: `10`,
            r: `3`,
            key: `ilqhr7`
        }]
    ]),
    ep = Rf(`Menu`, [
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `12`,
            y2: `12`,
            key: `1e0a9i`
        }],
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `6`,
            y2: `6`,
            key: `1owob3`
        }],
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `18`,
            y2: `18`,
            key: `yk5zj1`
        }]
    ]),
    tp = Rf(`Phone`, [
        [`path`, {
            d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`,
            key: `foiqr5`
        }]
    ]),
    np = Rf(`Quote`, [
        [`path`, {
            d: `M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z`,
            key: `rib7q0`
        }],
        [`path`, {
            d: `M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z`,
            key: `1ymkrd`
        }]
    ]),
    rp = Rf(`Send`, [
        [`path`, {
            d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
            key: `1ffxy3`
        }],
        [`path`, {
            d: `m21.854 2.147-10.94 10.939`,
            key: `12cjpa`
        }]
    ]),
    ip = Rf(`X`, [
        [`path`, {
            d: `M18 6 6 18`,
            key: `1bl5f8`
        }],
        [`path`, {
            d: `m6 6 12 12`,
            key: `d8bk6v`
        }]
    ]);

function ap(e) {
    var t, n, r = ``;
    if (typeof e == `string` || typeof e == `number`) r += e;
    else if (typeof e == `object`) {
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++) e[t] && (n = ap(e[t])) && (r && (r += ` `), r += n)
        } else
            for (n in e) e[n] && (r && (r += ` `), r += n)
    }
    return r
}

function op() {
    for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)(e = arguments[n]) && (t = ap(e)) && (r && (r += ` `), r += t);
    return r
}
var sp = (e, t) => {
        let n = Array(e.length + t.length);
        for (let t = 0; t < e.length; t++) n[t] = e[t];
        for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
        return n
    },
    cp = (e, t) => ({
        classGroupId: e,
        validator: t
    }),
    lp = (e = new Map, t = null, n) => ({
        nextPart: e,
        validators: t,
        classGroupId: n
    }),
    up = `-`,
    dp = [],
    fp = `arbitrary..`,
    pp = e => {
        let t = gp(e),
            {
                conflictingClassGroups: n,
                conflictingClassGroupModifiers: r
            } = e;
        return {
            getClassGroupId: e => {
                if (e.startsWith(`[`) && e.endsWith(`]`)) return hp(e);
                let n = e.split(up);
                return mp(n, +(n[0] === `` && n.length > 1), t)
            },
            getConflictingClassGroupIds: (e, t) => {
                if (t) {
                    let t = r[e],
                        i = n[e];
                    return t ? i ? sp(i, t) : t : i || dp
                }
                return n[e] || dp
            }
        }
    },
    mp = (e, t, n) => {
        if (e.length - t === 0) return n.classGroupId;
        let r = e[t],
            i = n.nextPart.get(r);
        if (i) {
            let n = mp(e, t + 1, i);
            if (n) return n
        }
        let a = n.validators;
        if (a === null) return;
        let o = t === 0 ? e.join(up) : e.slice(t).join(up),
            s = a.length;
        for (let e = 0; e < s; e++) {
            let t = a[e];
            if (t.validator(o)) return t.classGroupId
        }
    },
    hp = e => e.slice(1, -1).indexOf(`:`) === -1 ? void 0 : (() => {
        let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
        return r ? fp + r : void 0
    })(),
    gp = e => {
        let {
            theme: t,
            classGroups: n
        } = e;
        return _p(n, t)
    },
    _p = (e, t) => {
        let n = lp();
        for (let r in e) {
            let i = e[r];
            vp(i, n, r, t)
        }
        return n
    },
    vp = (e, t, n, r) => {
        let i = e.length;
        for (let a = 0; a < i; a++) {
            let i = e[a];
            yp(i, t, n, r)
        }
    },
    yp = (e, t, n, r) => {
        typeof e == `string` ? bp(e, t, n) : typeof e == `function` ? xp(e, t, n, r) : Sp(e, t, n, r)
    },
    bp = (e, t, n) => {
        let r = e === `` ? t : Cp(t, e);
        r.classGroupId = n
    },
    xp = (e, t, n, r) => {
        wp(e) ? vp(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(cp(n, e)))
    },
    Sp = (e, t, n, r) => {
        let i = Object.entries(e),
            a = i.length;
        for (let e = 0; e < a; e++) {
            let [a, o] = i[e];
            vp(o, Cp(t, a), n, r)
        }
    },
    Cp = (e, t) => {
        let n = e,
            r = t.split(up),
            i = r.length;
        for (let e = 0; e < i; e++) {
            let t = r[e],
                i = n.nextPart.get(t);
            i || (i = lp(), n.nextPart.set(t, i)), n = i
        }
        return n
    },
    wp = e => `isThemeGetter` in e && e.isThemeGetter === !0,
    Tp = e => {
        if (e < 1) return {
            get: () => void 0,
            set: () => {}
        };
        let t = 0,
            n = Object.create(null),
            r = Object.create(null),
            i = (i, a) => {
                n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null))
            };
        return {
            get(e) {
                let t = n[e];
                if (t !== void 0) return t;
                if ((t = r[e]) !== void 0) return i(e, t), t
            },
            set(e, t) {
                e in n ? n[e] = t : i(e, t)
            }
        }
    },
    Ep = `!`,
    Dp = `:`,
    Op = [],
    kp = (e, t, n, r, i) => ({
        modifiers: e,
        hasImportantModifier: t,
        baseClassName: n,
        maybePostfixModifierPosition: r,
        isExternal: i
    }),
    Ap = e => {
        let {
            prefix: t,
            experimentalParseClassName: n
        } = e, r = e => {
            let t = [],
                n = 0,
                r = 0,
                i = 0,
                a, o = e.length;
            for (let s = 0; s < o; s++) {
                let o = e[s];
                if (n === 0 && r === 0) {
                    if (o === Dp) {
                        t.push(e.slice(i, s)), i = s + 1;
                        continue
                    }
                    if (o === `/`) {
                        a = s;
                        continue
                    }
                }
                o === `[` ? n++ : o === `]` ? n-- : o === `(` ? r++ : o === `)` && r--
            }
            let s = t.length === 0 ? e : e.slice(i),
                c = s,
                l = !1;
            s.endsWith(Ep) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ep) && (c = s.slice(1), l = !0);
            let u = a && a > i ? a - i : void 0;
            return kp(t, l, c, u)
        };
        if (t) {
            let e = t + Dp,
                n = r;
            r = t => t.startsWith(e) ? n(t.slice(e.length)) : kp(Op, !1, t, void 0, !0)
        }
        if (n) {
            let e = r;
            r = t => n({
                className: t,
                parseClassName: e
            })
        }
        return r
    },
    jp = e => {
        let t = new Map;
        return e.orderSensitiveModifiers.forEach((e, n) => {
            t.set(e, 1e6 + n)
        }), e => {
            let n = [],
                r = [];
            for (let i = 0; i < e.length; i++) {
                let a = e[i],
                    o = a[0] === `[`,
                    s = t.has(a);
                o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a)
            }
            return r.length > 0 && (r.sort(), n.push(...r)), n
        }
    },
    Mp = e => ({
        cache: Tp(e.cacheSize),
        parseClassName: Ap(e),
        sortModifiers: jp(e),
        postfixLookupClassGroupIds: Np(e),
        ...pp(e)
    }),
    Np = e => {
        let t = Object.create(null),
            n = e.postfixLookupClassGroups;
        if (n)
            for (let e = 0; e < n.length; e++) t[n[e]] = !0;
        return t
    },
    Pp = /\s+/,
    Fp = (e, t) => {
        let {
            parseClassName: n,
            getClassGroupId: r,
            getConflictingClassGroupIds: i,
            sortModifiers: a,
            postfixLookupClassGroupIds: o
        } = t, s = [], c = e.trim().split(Pp), l = ``;
        for (let e = c.length - 1; e >= 0; --e) {
            let t = c[e],
                {
                    isExternal: u,
                    modifiers: d,
                    hasImportantModifier: f,
                    baseClassName: p,
                    maybePostfixModifierPosition: m
                } = n(t);
            if (u) {
                l = t + (l.length > 0 ? ` ` + l : l);
                continue
            }
            let h = !!m,
                g;
            if (h) {
                g = r(p.substring(0, m));
                let e = g && o[g] ? r(p) : void 0;
                e && e !== g && (g = e, h = !1)
            } else g = r(p);
            if (!g) {
                if (!h || (g = r(p), !g)) {
                    l = t + (l.length > 0 ? ` ` + l : l);
                    continue
                }
                h = !1
            }
            let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
                v = f ? _ + Ep : _,
                y = v + g;
            if (s.indexOf(y) > -1) continue;
            s.push(y);
            let b = i(g, h);
            for (let e = 0; e < b.length; ++e) {
                let t = b[e];
                s.push(v + t)
            }
            l = t + (l.length > 0 ? ` ` + l : l)
        }
        return l
    },
    Ip = (...e) => {
        let t = 0,
            n, r, i = ``;
        for (; t < e.length;)(n = e[t++]) && (r = Lp(n)) && (i && (i += ` `), i += r);
        return i
    },
    Lp = e => {
        if (typeof e == `string`) return e;
        let t, n = ``;
        for (let r = 0; r < e.length; r++) e[r] && (t = Lp(e[r])) && (n && (n += ` `), n += t);
        return n
    },
    Rp = (e, ...t) => {
        let n, r, i, a, o = o => (n = Mp(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)),
            s = e => {
                let t = r(e);
                if (t) return t;
                let a = Fp(e, n);
                return i(e, a), a
            };
        return a = o, (...e) => a(Ip(...e))
    },
    zp = [],
    Bp = e => {
        let t = t => t[e] || zp;
        return t.isThemeGetter = !0, t.themeKey = e, t
    },
    Vp = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    Hp = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    Up = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
    Wp = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    Gp = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    Kp = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/,
    qp = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    Jp = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    Yp = e => Up.test(e),
    X = e => !!e && !Number.isNaN(Number(e)),
    Xp = e => !!e && Number.isInteger(Number(e)),
    Zp = e => e.endsWith(`%`) && X(e.slice(0, -1)),
    Qp = e => Wp.test(e),
    $p = () => !0,
    em = e => Gp.test(e) && !Kp.test(e),
    tm = () => !1,
    nm = e => qp.test(e),
    rm = e => Jp.test(e),
    im = e => !Z(e) && !Q(e),
    am = e => e.startsWith(`@container`) && (e[10] === `/` && e[11] !== void 0 || e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10) || e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10)),
    om = e => xm(e, Tm, tm),
    Z = e => Vp.test(e),
    sm = e => xm(e, Em, em),
    cm = e => xm(e, Dm, X),
    lm = e => xm(e, km, $p),
    um = e => xm(e, Om, tm),
    dm = e => xm(e, Cm, tm),
    fm = e => xm(e, wm, rm),
    pm = e => xm(e, Am, nm),
    Q = e => Hp.test(e),
    mm = e => Sm(e, Em),
    hm = e => Sm(e, Om),
    gm = e => Sm(e, Cm),
    _m = e => Sm(e, Tm),
    vm = e => Sm(e, wm),
    ym = e => Sm(e, Am, !0),
    bm = e => Sm(e, km, !0),
    xm = (e, t, n) => {
        let r = Vp.exec(e);
        return r ? r[1] ? t(r[1]) : n(r[2]) : !1
    },
    Sm = (e, t, n = !1) => {
        let r = Hp.exec(e);
        return r ? r[1] ? t(r[1]) : n : !1
    },
    Cm = e => e === `position` || e === `percentage`,
    wm = e => e === `image` || e === `url`,
    Tm = e => e === `length` || e === `size` || e === `bg-size`,
    Em = e => e === `length`,
    Dm = e => e === `number`,
    Om = e => e === `family-name`,
    km = e => e === `number` || e === `weight`,
    Am = e => e === `shadow`,
    jm = Rp(() => {
        let e = Bp(`color`),
            t = Bp(`font`),
            n = Bp(`text`),
            r = Bp(`font-weight`),
            i = Bp(`tracking`),
            a = Bp(`leading`),
            o = Bp(`breakpoint`),
            s = Bp(`container`),
            c = Bp(`spacing`),
            l = Bp(`radius`),
            u = Bp(`shadow`),
            d = Bp(`inset-shadow`),
            f = Bp(`text-shadow`),
            p = Bp(`drop-shadow`),
            m = Bp(`blur`),
            h = Bp(`perspective`),
            g = Bp(`aspect`),
            _ = Bp(`ease`),
            v = Bp(`animate`),
            y = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`],
            b = () => [`center`, `top`, `bottom`, `left`, `right`, `top-left`, `left-top`, `top-right`, `right-top`, `bottom-right`, `right-bottom`, `bottom-left`, `left-bottom`],
            x = () => [...b(), Q, Z],
            S = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
            C = () => [`auto`, `contain`, `none`],
            w = () => [Q, Z, c],
            T = () => [Yp, `full`, `auto`, ...w()],
            ee = () => [Xp, `none`, `subgrid`, Q, Z],
            te = () => [`auto`, {
                span: [`full`, Xp, Q, Z]
            }, Xp, Q, Z],
            ne = () => [Xp, `auto`, Q, Z],
            E = () => [`auto`, `min`, `max`, `fr`, Q, Z],
            re = () => [`start`, `end`, `center`, `between`, `around`, `evenly`, `stretch`, `baseline`, `center-safe`, `end-safe`],
            ie = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`],
            ae = () => [`auto`, ...w()],
            oe = () => [Yp, `auto`, `full`, `dvw`, `dvh`, `lvw`, `lvh`, `svw`, `svh`, `min`, `max`, `fit`, ...w()],
            D = () => [s, Yp, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...w()],
            se = () => [Yp, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...w()],
            O = () => [e, Q, Z],
            ce = () => [...b(), gm, dm, {
                position: [Q, Z]
            }],
            le = () => [`no-repeat`, {
                repeat: [``, `x`, `y`, `space`, `round`]
            }],
            k = () => [`auto`, `cover`, `contain`, _m, om, {
                size: [Q, Z]
            }],
            ue = () => [Zp, mm, sm],
            de = () => [``, `none`, `full`, l, Q, Z],
            fe = () => [``, X, mm, sm],
            pe = () => [`solid`, `dashed`, `dotted`, `double`],
            me = () => [`normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`],
            he = () => [X, Zp, gm, dm],
            ge = () => [``, `none`, m, Q, Z],
            _e = () => [`none`, X, Q, Z],
            ve = () => [`none`, X, Q, Z],
            ye = () => [X, Q, Z],
            be = () => [Yp, `full`, ...w()];
        return {
            cacheSize: 500,
            theme: {
                animate: [`spin`, `ping`, `pulse`, `bounce`],
                aspect: [`video`],
                blur: [Qp],
                breakpoint: [Qp],
                color: [$p],
                container: [Qp],
                "drop-shadow": [Qp],
                ease: [`in`, `out`, `in-out`],
                font: [im],
                "font-weight": [`thin`, `extralight`, `light`, `normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`],
                "inset-shadow": [Qp],
                leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
                perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`],
                radius: [Qp],
                shadow: [Qp],
                spacing: [`px`, X],
                text: [Qp],
                "text-shadow": [Qp],
                tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`]
            },
            classGroups: {
                aspect: [{
                    aspect: [`auto`, `square`, Yp, Z, Q, g]
                }],
                container: [`container`],
                "container-type": [{
                    "@container": [``, `normal`, `size`, Q, Z]
                }],
                "container-named": [am],
                columns: [{
                    columns: [X, `auto`, Z, Q, s]
                }],
                "break-after": [{
                    "break-after": y()
                }],
                "break-before": [{
                    "break-before": y()
                }],
                "break-inside": [{
                    "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`]
                }],
                "box-decoration": [{
                    "box-decoration": [`slice`, `clone`]
                }],
                box: [{
                    box: [`border`, `content`]
                }],
                display: [`block`, `inline-block`, `inline`, `flex`, `inline-flex`, `table`, `inline-table`, `table-caption`, `table-cell`, `table-column`, `table-column-group`, `table-footer-group`, `table-header-group`, `table-row-group`, `table-row`, `flow-root`, `grid`, `inline-grid`, `contents`, `list-item`, `hidden`],
                sr: [`sr-only`, `not-sr-only`],
                float: [{
                    float: [`right`, `left`, `none`, `start`, `end`]
                }],
                clear: [{
                    clear: [`left`, `right`, `both`, `none`, `start`, `end`]
                }],
                isolation: [`isolate`, `isolation-auto`],
                "object-fit": [{
                    object: [`contain`, `cover`, `fill`, `none`, `scale-down`]
                }],
                "object-position": [{
                    object: x()
                }],
                overflow: [{
                    overflow: S()
                }],
                "overflow-x": [{
                    "overflow-x": S()
                }],
                "overflow-y": [{
                    "overflow-y": S()
                }],
                overscroll: [{
                    overscroll: C()
                }],
                "overscroll-x": [{
                    "overscroll-x": C()
                }],
                "overscroll-y": [{
                    "overscroll-y": C()
                }],
                position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
                inset: [{
                    inset: T()
                }],
                "inset-x": [{
                    "inset-x": T()
                }],
                "inset-y": [{
                    "inset-y": T()
                }],
                start: [{
                    "inset-s": T(),
                    start: T()
                }],
                end: [{
                    "inset-e": T(),
                    end: T()
                }],
                "inset-bs": [{
                    "inset-bs": T()
                }],
                "inset-be": [{
                    "inset-be": T()
                }],
                top: [{
                    top: T()
                }],
                right: [{
                    right: T()
                }],
                bottom: [{
                    bottom: T()
                }],
                left: [{
                    left: T()
                }],
                visibility: [`visible`, `invisible`, `collapse`],
                z: [{
                    z: [Xp, `auto`, Q, Z]
                }],
                basis: [{
                    basis: [Yp, `full`, `auto`, s, ...w()]
                }],
                "flex-direction": [{
                    flex: [`row`, `row-reverse`, `col`, `col-reverse`]
                }],
                "flex-wrap": [{
                    flex: [`nowrap`, `wrap`, `wrap-reverse`]
                }],
                flex: [{
                    flex: [X, Yp, `auto`, `initial`, `none`, Z]
                }],
                grow: [{
                    grow: [``, X, Q, Z]
                }],
                shrink: [{
                    shrink: [``, X, Q, Z]
                }],
                order: [{
                    order: [Xp, `first`, `last`, `none`, Q, Z]
                }],
                "grid-cols": [{
                    "grid-cols": ee()
                }],
                "col-start-end": [{
                    col: te()
                }],
                "col-start": [{
                    "col-start": ne()
                }],
                "col-end": [{
                    "col-end": ne()
                }],
                "grid-rows": [{
                    "grid-rows": ee()
                }],
                "row-start-end": [{
                    row: te()
                }],
                "row-start": [{
                    "row-start": ne()
                }],
                "row-end": [{
                    "row-end": ne()
                }],
                "grid-flow": [{
                    "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`]
                }],
                "auto-cols": [{
                    "auto-cols": E()
                }],
                "auto-rows": [{
                    "auto-rows": E()
                }],
                gap: [{
                    gap: w()
                }],
                "gap-x": [{
                    "gap-x": w()
                }],
                "gap-y": [{
                    "gap-y": w()
                }],
                "justify-content": [{
                    justify: [...re(), `normal`]
                }],
                "justify-items": [{
                    "justify-items": [...ie(), `normal`]
                }],
                "justify-self": [{
                    "justify-self": [`auto`, ...ie()]
                }],
                "align-content": [{
                    content: [`normal`, ...re()]
                }],
                "align-items": [{
                    items: [...ie(), {
                        baseline: [``, `last`]
                    }]
                }],
                "align-self": [{
                    self: [`auto`, ...ie(), {
                        baseline: [``, `last`]
                    }]
                }],
                "place-content": [{
                    "place-content": re()
                }],
                "place-items": [{
                    "place-items": [...ie(), `baseline`]
                }],
                "place-self": [{
                    "place-self": [`auto`, ...ie()]
                }],
                p: [{
                    p: w()
                }],
                px: [{
                    px: w()
                }],
                py: [{
                    py: w()
                }],
                ps: [{
                    ps: w()
                }],
                pe: [{
                    pe: w()
                }],
                pbs: [{
                    pbs: w()
                }],
                pbe: [{
                    pbe: w()
                }],
                pt: [{
                    pt: w()
                }],
                pr: [{
                    pr: w()
                }],
                pb: [{
                    pb: w()
                }],
                pl: [{
                    pl: w()
                }],
                m: [{
                    m: ae()
                }],
                mx: [{
                    mx: ae()
                }],
                my: [{
                    my: ae()
                }],
                ms: [{
                    ms: ae()
                }],
                me: [{
                    me: ae()
                }],
                mbs: [{
                    mbs: ae()
                }],
                mbe: [{
                    mbe: ae()
                }],
                mt: [{
                    mt: ae()
                }],
                mr: [{
                    mr: ae()
                }],
                mb: [{
                    mb: ae()
                }],
                ml: [{
                    ml: ae()
                }],
                "space-x": [{
                    "space-x": w()
                }],
                "space-x-reverse": [`space-x-reverse`],
                "space-y": [{
                    "space-y": w()
                }],
                "space-y-reverse": [`space-y-reverse`],
                size: [{
                    size: oe()
                }],
                "inline-size": [{
                    inline: [`auto`, ...D()]
                }],
                "min-inline-size": [{
                    "min-inline": [`auto`, ...D()]
                }],
                "max-inline-size": [{
                    "max-inline": [`none`, ...D()]
                }],
                "block-size": [{
                    block: [`auto`, ...se()]
                }],
                "min-block-size": [{
                    "min-block": [`auto`, ...se()]
                }],
                "max-block-size": [{
                    "max-block": [`none`, ...se()]
                }],
                w: [{
                    w: [s, `screen`, ...oe()]
                }],
                "min-w": [{
                    "min-w": [s, `screen`, `none`, ...oe()]
                }],
                "max-w": [{
                    "max-w": [s, `screen`, `none`, `prose`, {
                        screen: [o]
                    }, ...oe()]
                }],
                h: [{
                    h: [`screen`, `lh`, ...oe()]
                }],
                "min-h": [{
                    "min-h": [`screen`, `lh`, `none`, ...oe()]
                }],
                "max-h": [{
                    "max-h": [`screen`, `lh`, `none`, ...oe()]
                }],
                "font-size": [{
                    text: [`base`, n, mm, sm]
                }],
                "font-smoothing": [`antialiased`, `subpixel-antialiased`],
                "font-style": [`italic`, `not-italic`],
                "font-weight": [{
                    font: [r, bm, lm]
                }],
                "font-stretch": [{
                    "font-stretch": [`ultra-condensed`, `extra-condensed`, `condensed`, `semi-condensed`, `normal`, `semi-expanded`, `expanded`, `extra-expanded`, `ultra-expanded`, Zp, Z]
                }],
                "font-family": [{
                    font: [hm, um, t]
                }],
                "font-features": [{
                    "font-features": [Z]
                }],
                "fvn-normal": [`normal-nums`],
                "fvn-ordinal": [`ordinal`],
                "fvn-slashed-zero": [`slashed-zero`],
                "fvn-figure": [`lining-nums`, `oldstyle-nums`],
                "fvn-spacing": [`proportional-nums`, `tabular-nums`],
                "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
                tracking: [{
                    tracking: [i, Q, Z]
                }],
                "line-clamp": [{
                    "line-clamp": [X, `none`, Q, cm]
                }],
                leading: [{
                    leading: [`none`, a, ...w()]
                }],
                "list-image": [{
                    "list-image": [`none`, Q, Z]
                }],
                "list-style-position": [{
                    list: [`inside`, `outside`]
                }],
                "list-style-type": [{
                    list: [`disc`, `decimal`, `none`, Q, Z]
                }],
                "text-alignment": [{
                    text: [`left`, `center`, `right`, `justify`, `start`, `end`]
                }],
                "placeholder-color": [{
                    placeholder: O()
                }],
                "text-color": [{
                    text: O()
                }],
                "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`],
                "text-decoration-style": [{
                    decoration: [...pe(), `wavy`]
                }],
                "text-decoration-thickness": [{
                    decoration: [X, `from-font`, `auto`, Q, sm]
                }],
                "text-decoration-color": [{
                    decoration: O()
                }],
                "underline-offset": [{
                    "underline-offset": [X, `auto`, Q, Z]
                }],
                "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`],
                "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
                "text-wrap": [{
                    text: [`wrap`, `nowrap`, `balance`, `pretty`]
                }],
                indent: [{
                    indent: w()
                }],
                "tab-size": [{
                    tab: [Xp, Q, Z]
                }],
                "vertical-align": [{
                    align: [`baseline`, `top`, `middle`, `bottom`, `text-top`, `text-bottom`, `sub`, `super`, Q, Z]
                }],
                whitespace: [{
                    whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`]
                }],
                break: [{
                    break: [`normal`, `words`, `all`, `keep`]
                }],
                wrap: [{
                    wrap: [`break-word`, `anywhere`, `normal`]
                }],
                hyphens: [{
                    hyphens: [`none`, `manual`, `auto`]
                }],
                content: [{
                    content: [`none`, Q, Z]
                }],
                "bg-attachment": [{
                    bg: [`fixed`, `local`, `scroll`]
                }],
                "bg-clip": [{
                    "bg-clip": [`border`, `padding`, `content`, `text`]
                }],
                "bg-origin": [{
                    "bg-origin": [`border`, `padding`, `content`]
                }],
                "bg-position": [{
                    bg: ce()
                }],
                "bg-repeat": [{
                    bg: le()
                }],
                "bg-size": [{
                    bg: k()
                }],
                "bg-image": [{
                    bg: [`none`, {
                        linear: [{
                            to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`]
                        }, Xp, Q, Z],
                        radial: [``, Q, Z],
                        conic: [``, Xp, Q, Z]
                    }, vm, fm]
                }],
                "bg-color": [{
                    bg: O()
                }],
                "gradient-from-pos": [{
                    from: ue()
                }],
                "gradient-via-pos": [{
                    via: ue()
                }],
                "gradient-to-pos": [{
                    to: ue()
                }],
                "gradient-from": [{
                    from: O()
                }],
                "gradient-via": [{
                    via: O()
                }],
                "gradient-to": [{
                    to: O()
                }],
                rounded: [{
                    rounded: de()
                }],
                "rounded-s": [{
                    "rounded-s": de()
                }],
                "rounded-e": [{
                    "rounded-e": de()
                }],
                "rounded-t": [{
                    "rounded-t": de()
                }],
                "rounded-r": [{
                    "rounded-r": de()
                }],
                "rounded-b": [{
                    "rounded-b": de()
                }],
                "rounded-l": [{
                    "rounded-l": de()
                }],
                "rounded-ss": [{
                    "rounded-ss": de()
                }],
                "rounded-se": [{
                    "rounded-se": de()
                }],
                "rounded-ee": [{
                    "rounded-ee": de()
                }],
                "rounded-es": [{
                    "rounded-es": de()
                }],
                "rounded-tl": [{
                    "rounded-tl": de()
                }],
                "rounded-tr": [{
                    "rounded-tr": de()
                }],
                "rounded-br": [{
                    "rounded-br": de()
                }],
                "rounded-bl": [{
                    "rounded-bl": de()
                }],
                "border-w": [{
                    border: fe()
                }],
                "border-w-x": [{
                    "border-x": fe()
                }],
                "border-w-y": [{
                    "border-y": fe()
                }],
                "border-w-s": [{
                    "border-s": fe()
                }],
                "border-w-e": [{
                    "border-e": fe()
                }],
                "border-w-bs": [{
                    "border-bs": fe()
                }],
                "border-w-be": [{
                    "border-be": fe()
                }],
                "border-w-t": [{
                    "border-t": fe()
                }],
                "border-w-r": [{
                    "border-r": fe()
                }],
                "border-w-b": [{
                    "border-b": fe()
                }],
                "border-w-l": [{
                    "border-l": fe()
                }],
                "divide-x": [{
                    "divide-x": fe()
                }],
                "divide-x-reverse": [`divide-x-reverse`],
                "divide-y": [{
                    "divide-y": fe()
                }],
                "divide-y-reverse": [`divide-y-reverse`],
                "border-style": [{
                    border: [...pe(), `hidden`, `none`]
                }],
                "divide-style": [{
                    divide: [...pe(), `hidden`, `none`]
                }],
                "border-color": [{
                    border: O()
                }],
                "border-color-x": [{
                    "border-x": O()
                }],
                "border-color-y": [{
                    "border-y": O()
                }],
                "border-color-s": [{
                    "border-s": O()
                }],
                "border-color-e": [{
                    "border-e": O()
                }],
                "border-color-bs": [{
                    "border-bs": O()
                }],
                "border-color-be": [{
                    "border-be": O()
                }],
                "border-color-t": [{
                    "border-t": O()
                }],
                "border-color-r": [{
                    "border-r": O()
                }],
                "border-color-b": [{
                    "border-b": O()
                }],
                "border-color-l": [{
                    "border-l": O()
                }],
                "divide-color": [{
                    divide: O()
                }],
                "outline-style": [{
                    outline: [...pe(), `none`, `hidden`]
                }],
                "outline-offset": [{
                    "outline-offset": [X, Q, Z]
                }],
                "outline-w": [{
                    outline: [``, X, mm, sm]
                }],
                "outline-color": [{
                    outline: O()
                }],
                shadow: [{
                    shadow: [``, `inner`, `none`, u, ym, pm]
                }],
                "shadow-color": [{
                    shadow: O()
                }],
                "inset-shadow": [{
                    "inset-shadow": [`none`, d, ym, pm]
                }],
                "inset-shadow-color": [{
                    "inset-shadow": O()
                }],
                "ring-w": [{
                    ring: fe()
                }],
                "ring-w-inset": [`ring-inset`],
                "ring-color": [{
                    ring: O()
                }],
                "ring-offset-w": [{
                    "ring-offset": [X, sm]
                }],
                "ring-offset-color": [{
                    "ring-offset": O()
                }],
                "inset-ring-w": [{
                    "inset-ring": fe()
                }],
                "inset-ring-color": [{
                    "inset-ring": O()
                }],
                "text-shadow": [{
                    "text-shadow": [`none`, f, ym, pm]
                }],
                "text-shadow-color": [{
                    "text-shadow": O()
                }],
                opacity: [{
                    opacity: [X, Q, Z]
                }],
                "mix-blend": [{
                    "mix-blend": [...me(), `plus-darker`, `plus-lighter`]
                }],
                "bg-blend": [{
                    "bg-blend": me()
                }],
                "mask-clip": [{
                    "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`]
                }, `mask-no-clip`],
                "mask-composite": [{
                    mask: [`add`, `subtract`, `intersect`, `exclude`]
                }],
                "mask-image-linear-pos": [{
                    "mask-linear": [X]
                }],
                "mask-image-linear-from-pos": [{
                    "mask-linear-from": he()
                }],
                "mask-image-linear-to-pos": [{
                    "mask-linear-to": he()
                }],
                "mask-image-linear-from-color": [{
                    "mask-linear-from": O()
                }],
                "mask-image-linear-to-color": [{
                    "mask-linear-to": O()
                }],
                "mask-image-t-from-pos": [{
                    "mask-t-from": he()
                }],
                "mask-image-t-to-pos": [{
                    "mask-t-to": he()
                }],
                "mask-image-t-from-color": [{
                    "mask-t-from": O()
                }],
                "mask-image-t-to-color": [{
                    "mask-t-to": O()
                }],
                "mask-image-r-from-pos": [{
                    "mask-r-from": he()
                }],
                "mask-image-r-to-pos": [{
                    "mask-r-to": he()
                }],
                "mask-image-r-from-color": [{
                    "mask-r-from": O()
                }],
                "mask-image-r-to-color": [{
                    "mask-r-to": O()
                }],
                "mask-image-b-from-pos": [{
                    "mask-b-from": he()
                }],
                "mask-image-b-to-pos": [{
                    "mask-b-to": he()
                }],
                "mask-image-b-from-color": [{
                    "mask-b-from": O()
                }],
                "mask-image-b-to-color": [{
                    "mask-b-to": O()
                }],
                "mask-image-l-from-pos": [{
                    "mask-l-from": he()
                }],
                "mask-image-l-to-pos": [{
                    "mask-l-to": he()
                }],
                "mask-image-l-from-color": [{
                    "mask-l-from": O()
                }],
                "mask-image-l-to-color": [{
                    "mask-l-to": O()
                }],
                "mask-image-x-from-pos": [{
                    "mask-x-from": he()
                }],
                "mask-image-x-to-pos": [{
                    "mask-x-to": he()
                }],
                "mask-image-x-from-color": [{
                    "mask-x-from": O()
                }],
                "mask-image-x-to-color": [{
                    "mask-x-to": O()
                }],
                "mask-image-y-from-pos": [{
                    "mask-y-from": he()
                }],
                "mask-image-y-to-pos": [{
                    "mask-y-to": he()
                }],
                "mask-image-y-from-color": [{
                    "mask-y-from": O()
                }],
                "mask-image-y-to-color": [{
                    "mask-y-to": O()
                }],
                "mask-image-radial": [{
                    "mask-radial": [Q, Z]
                }],
                "mask-image-radial-from-pos": [{
                    "mask-radial-from": he()
                }],
                "mask-image-radial-to-pos": [{
                    "mask-radial-to": he()
                }],
                "mask-image-radial-from-color": [{
                    "mask-radial-from": O()
                }],
                "mask-image-radial-to-color": [{
                    "mask-radial-to": O()
                }],
                "mask-image-radial-shape": [{
                    "mask-radial": [`circle`, `ellipse`]
                }],
                "mask-image-radial-size": [{
                    "mask-radial": [{
                        closest: [`side`, `corner`],
                        farthest: [`side`, `corner`]
                    }]
                }],
                "mask-image-radial-pos": [{
                    "mask-radial-at": b()
                }],
                "mask-image-conic-pos": [{
                    "mask-conic": [X]
                }],
                "mask-image-conic-from-pos": [{
                    "mask-conic-from": he()
                }],
                "mask-image-conic-to-pos": [{
                    "mask-conic-to": he()
                }],
                "mask-image-conic-from-color": [{
                    "mask-conic-from": O()
                }],
                "mask-image-conic-to-color": [{
                    "mask-conic-to": O()
                }],
                "mask-mode": [{
                    mask: [`alpha`, `luminance`, `match`]
                }],
                "mask-origin": [{
                    "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`]
                }],
                "mask-position": [{
                    mask: ce()
                }],
                "mask-repeat": [{
                    mask: le()
                }],
                "mask-size": [{
                    mask: k()
                }],
                "mask-type": [{
                    "mask-type": [`alpha`, `luminance`]
                }],
                "mask-image": [{
                    mask: [`none`, Q, Z]
                }],
                filter: [{
                    filter: [``, `none`, Q, Z]
                }],
                blur: [{
                    blur: ge()
                }],
                brightness: [{
                    brightness: [X, Q, Z]
                }],
                contrast: [{
                    contrast: [X, Q, Z]
                }],
                "drop-shadow": [{
                    "drop-shadow": [``, `none`, p, ym, pm]
                }],
                "drop-shadow-color": [{
                    "drop-shadow": O()
                }],
                grayscale: [{
                    grayscale: [``, X, Q, Z]
                }],
                "hue-rotate": [{
                    "hue-rotate": [X, Q, Z]
                }],
                invert: [{
                    invert: [``, X, Q, Z]
                }],
                saturate: [{
                    saturate: [X, Q, Z]
                }],
                sepia: [{
                    sepia: [``, X, Q, Z]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": [``, `none`, Q, Z]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": ge()
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [X, Q, Z]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [X, Q, Z]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [``, X, Q, Z]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [X, Q, Z]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [``, X, Q, Z]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [X, Q, Z]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [X, Q, Z]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [``, X, Q, Z]
                }],
                "border-collapse": [{
                    border: [`collapse`, `separate`]
                }],
                "border-spacing": [{
                    "border-spacing": w()
                }],
                "border-spacing-x": [{
                    "border-spacing-x": w()
                }],
                "border-spacing-y": [{
                    "border-spacing-y": w()
                }],
                "table-layout": [{
                    table: [`auto`, `fixed`]
                }],
                caption: [{
                    caption: [`top`, `bottom`]
                }],
                transition: [{
                    transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, Q, Z]
                }],
                "transition-behavior": [{
                    transition: [`normal`, `discrete`]
                }],
                duration: [{
                    duration: [X, `initial`, Q, Z]
                }],
                ease: [{
                    ease: [`linear`, `initial`, _, Q, Z]
                }],
                delay: [{
                    delay: [X, Q, Z]
                }],
                animate: [{
                    animate: [`none`, v, Q, Z]
                }],
                backface: [{
                    backface: [`hidden`, `visible`]
                }],
                perspective: [{
                    perspective: [h, Q, Z]
                }],
                "perspective-origin": [{
                    "perspective-origin": x()
                }],
                rotate: [{
                    rotate: _e()
                }],
                "rotate-x": [{
                    "rotate-x": _e()
                }],
                "rotate-y": [{
                    "rotate-y": _e()
                }],
                "rotate-z": [{
                    "rotate-z": _e()
                }],
                scale: [{
                    scale: ve()
                }],
                "scale-x": [{
                    "scale-x": ve()
                }],
                "scale-y": [{
                    "scale-y": ve()
                }],
                "scale-z": [{
                    "scale-z": ve()
                }],
                "scale-3d": [`scale-3d`],
                skew: [{
                    skew: ye()
                }],
                "skew-x": [{
                    "skew-x": ye()
                }],
                "skew-y": [{
                    "skew-y": ye()
                }],
                transform: [{
                    transform: [Q, Z, ``, `none`, `gpu`, `cpu`]
                }],
                "transform-origin": [{
                    origin: x()
                }],
                "transform-style": [{
                    transform: [`3d`, `flat`]
                }],
                translate: [{
                    translate: be()
                }],
                "translate-x": [{
                    "translate-x": be()
                }],
                "translate-y": [{
                    "translate-y": be()
                }],
                "translate-z": [{
                    "translate-z": be()
                }],
                "translate-none": [`translate-none`],
                zoom: [{
                    zoom: [Xp, Q, Z]
                }],
                accent: [{
                    accent: O()
                }],
                appearance: [{
                    appearance: [`none`, `auto`]
                }],
                "caret-color": [{
                    caret: O()
                }],
                "color-scheme": [{
                    scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`]
                }],
                cursor: [{
                    cursor: [`auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `not-allowed`, `none`, `context-menu`, `progress`, `cell`, `crosshair`, `vertical-text`, `alias`, `copy`, `no-drop`, `grab`, `grabbing`, `all-scroll`, `col-resize`, `row-resize`, `n-resize`, `e-resize`, `s-resize`, `w-resize`, `ne-resize`, `nw-resize`, `se-resize`, `sw-resize`, `ew-resize`, `ns-resize`, `nesw-resize`, `nwse-resize`, `zoom-in`, `zoom-out`, Q, Z]
                }],
                "field-sizing": [{
                    "field-sizing": [`fixed`, `content`]
                }],
                "pointer-events": [{
                    "pointer-events": [`auto`, `none`]
                }],
                resize: [{
                    resize: [`none`, ``, `y`, `x`]
                }],
                "scroll-behavior": [{
                    scroll: [`auto`, `smooth`]
                }],
                "scrollbar-thumb-color": [{
                    "scrollbar-thumb": O()
                }],
                "scrollbar-track-color": [{
                    "scrollbar-track": O()
                }],
                "scrollbar-gutter": [{
                    "scrollbar-gutter": [`auto`, `stable`, `both`]
                }],
                "scrollbar-w": [{
                    scrollbar: [`auto`, `thin`, `none`]
                }],
                "scroll-m": [{
                    "scroll-m": w()
                }],
                "scroll-mx": [{
                    "scroll-mx": w()
                }],
                "scroll-my": [{
                    "scroll-my": w()
                }],
                "scroll-ms": [{
                    "scroll-ms": w()
                }],
                "scroll-me": [{
                    "scroll-me": w()
                }],
                "scroll-mbs": [{
                    "scroll-mbs": w()
                }],
                "scroll-mbe": [{
                    "scroll-mbe": w()
                }],
                "scroll-mt": [{
                    "scroll-mt": w()
                }],
                "scroll-mr": [{
                    "scroll-mr": w()
                }],
                "scroll-mb": [{
                    "scroll-mb": w()
                }],
                "scroll-ml": [{
                    "scroll-ml": w()
                }],
                "scroll-p": [{
                    "scroll-p": w()
                }],
                "scroll-px": [{
                    "scroll-px": w()
                }],
                "scroll-py": [{
                    "scroll-py": w()
                }],
                "scroll-ps": [{
                    "scroll-ps": w()
                }],
                "scroll-pe": [{
                    "scroll-pe": w()
                }],
                "scroll-pbs": [{
                    "scroll-pbs": w()
                }],
                "scroll-pbe": [{
                    "scroll-pbe": w()
                }],
                "scroll-pt": [{
                    "scroll-pt": w()
                }],
                "scroll-pr": [{
                    "scroll-pr": w()
                }],
                "scroll-pb": [{
                    "scroll-pb": w()
                }],
                "scroll-pl": [{
                    "scroll-pl": w()
                }],
                "snap-align": [{
                    snap: [`start`, `end`, `center`, `align-none`]
                }],
                "snap-stop": [{
                    snap: [`normal`, `always`]
                }],
                "snap-type": [{
                    snap: [`none`, `x`, `y`, `both`]
                }],
                "snap-strictness": [{
                    snap: [`mandatory`, `proximity`]
                }],
                touch: [{
                    touch: [`auto`, `none`, `manipulation`]
                }],
                "touch-x": [{
                    "touch-pan": [`x`, `left`, `right`]
                }],
                "touch-y": [{
                    "touch-pan": [`y`, `up`, `down`]
                }],
                "touch-pz": [`touch-pinch-zoom`],
                select: [{
                    select: [`none`, `text`, `all`, `auto`]
                }],
                "will-change": [{
                    "will-change": [`auto`, `scroll`, `contents`, `transform`, Q, Z]
                }],
                fill: [{
                    fill: [`none`, ...O()]
                }],
                "stroke-w": [{
                    stroke: [X, mm, sm, cm]
                }],
                stroke: [{
                    stroke: [`none`, ...O()]
                }],
                "forced-color-adjust": [{
                    "forced-color-adjust": [`auto`, `none`]
                }]
            },
            conflictingClassGroups: {
                "container-named": [`container-type`],
                overflow: [`overflow-x`, `overflow-y`],
                overscroll: [`overscroll-x`, `overscroll-y`],
                inset: [`inset-x`, `inset-y`, `inset-bs`, `inset-be`, `start`, `end`, `top`, `right`, `bottom`, `left`],
                "inset-x": [`start`, `end`, `right`, `left`],
                "inset-y": [`inset-bs`, `inset-be`, `top`, `bottom`],
                flex: [`basis`, `grow`, `shrink`],
                gap: [`gap-x`, `gap-y`],
                p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
                px: [`ps`, `pe`, `pr`, `pl`],
                py: [`pbs`, `pbe`, `pt`, `pb`],
                m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
                mx: [`ms`, `me`, `mr`, `ml`],
                my: [`mbs`, `mbe`, `mt`, `mb`],
                size: [`w`, `h`],
                "font-size": [`leading`],
                "fvn-normal": [`fvn-ordinal`, `fvn-slashed-zero`, `fvn-figure`, `fvn-spacing`, `fvn-fraction`],
                "fvn-ordinal": [`fvn-normal`],
                "fvn-slashed-zero": [`fvn-normal`],
                "fvn-figure": [`fvn-normal`],
                "fvn-spacing": [`fvn-normal`],
                "fvn-fraction": [`fvn-normal`],
                "line-clamp": [`display`, `overflow`],
                rounded: [`rounded-s`, `rounded-e`, `rounded-t`, `rounded-r`, `rounded-b`, `rounded-l`, `rounded-ss`, `rounded-se`, `rounded-ee`, `rounded-es`, `rounded-tl`, `rounded-tr`, `rounded-br`, `rounded-bl`],
                "rounded-s": [`rounded-ss`, `rounded-es`],
                "rounded-e": [`rounded-se`, `rounded-ee`],
                "rounded-t": [`rounded-tl`, `rounded-tr`],
                "rounded-r": [`rounded-tr`, `rounded-br`],
                "rounded-b": [`rounded-br`, `rounded-bl`],
                "rounded-l": [`rounded-tl`, `rounded-bl`],
                "border-spacing": [`border-spacing-x`, `border-spacing-y`],
                "border-w": [`border-w-x`, `border-w-y`, `border-w-s`, `border-w-e`, `border-w-bs`, `border-w-be`, `border-w-t`, `border-w-r`, `border-w-b`, `border-w-l`],
                "border-w-x": [`border-w-s`, `border-w-e`, `border-w-r`, `border-w-l`],
                "border-w-y": [`border-w-bs`, `border-w-be`, `border-w-t`, `border-w-b`],
                "border-color": [`border-color-x`, `border-color-y`, `border-color-s`, `border-color-e`, `border-color-bs`, `border-color-be`, `border-color-t`, `border-color-r`, `border-color-b`, `border-color-l`],
                "border-color-x": [`border-color-s`, `border-color-e`, `border-color-r`, `border-color-l`],
                "border-color-y": [`border-color-bs`, `border-color-be`, `border-color-t`, `border-color-b`],
                translate: [`translate-x`, `translate-y`, `translate-none`],
                "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`],
                "scroll-m": [`scroll-mx`, `scroll-my`, `scroll-ms`, `scroll-me`, `scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mr`, `scroll-mb`, `scroll-ml`],
                "scroll-mx": [`scroll-ms`, `scroll-me`, `scroll-mr`, `scroll-ml`],
                "scroll-my": [`scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mb`],
                "scroll-p": [`scroll-px`, `scroll-py`, `scroll-ps`, `scroll-pe`, `scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pr`, `scroll-pb`, `scroll-pl`],
                "scroll-px": [`scroll-ps`, `scroll-pe`, `scroll-pr`, `scroll-pl`],
                "scroll-py": [`scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pb`],
                touch: [`touch-x`, `touch-y`, `touch-pz`],
                "touch-x": [`touch`],
                "touch-y": [`touch`],
                "touch-pz": [`touch`]
            },
            conflictingClassGroupModifiers: {
                "font-size": [`leading`]
            },
            postfixLookupClassGroups: [`container-type`],
            orderSensitiveModifiers: [`*`, `**`, `after`, `backdrop`, `before`, `details-content`, `file`, `first-letter`, `first-line`, `marker`, `placeholder`, `selection`]
        }
    });

function Mm(...e) {
    return jm(op(e))
}
window.self, window.top, globalThis.__B44_DB__ || new Proxy({}, {
    get: () => ({
        filter: async () => [],
        get: async () => null,
        create: async () => ({}),
        update: async () => ({}),
        delete: async () => ({})
    })
});
var Nm = {
        "media.base44.com": `/images/public/`,
        "static.wixstatic.com": `/media/`
    },
    Pm = {
        OPTIMIZED: `optimized`,
        ORIGINAL: `original`,
        FALLBACK: `fallback`
    },
    Fm = [1, 2, 3],
    Im = 6e3;

function Lm(e) {
    let t = {},
        n = {};
    for (let [r, i] of Object.entries(e)) r.startsWith(`data-`) ? t[r] = i : n[r] = i;
    return {
        wrapperProps: t,
        imageProps: n
    }
}

function Rm(e, t, n) {
    let r = new Set((e || ``).split(/\s+/)),
        i = new Set(n.split(/\s+/));
    return t.split(/\s+/).filter(e => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e)).join(` `)
}

function zm(e) {
    try {
        let t = new URL(e);
        if (t.protocol !== `https:` || t.username || t.password || t.port && t.port !== `443`) return null;
        let n = Nm[t.hostname];
        if (!n) return null;
        let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
            i = r ? r[1] : t.pathname,
            a = i.split(`/`).pop();
        return !i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a) ? null : {
            baseUrl: `${t.origin}${i}`,
            filename: a
        }
    } catch {
        return null
    }
}
var Bm = e => Math.min(Math.max(Math.round(e), 1), Im),
    Vm = e => Math.min(1, Math.max(0, e));

function Hm({
    baseUrl: e,
    filename: t
}, {
    width: n,
    height: r,
    crop: i,
    focalPoint: a,
    quality: o
}) {
    let s = [`w_${Bm(n)}`, `h_${Bm(r||n)}`];
    i && s.push(a ? `fp_${Vm(a.x).toFixed(2)}_${Vm(a.y).toFixed(2)}` : `al_c`);
    let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
    return s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`), `${e}/v1/${i?`fill`:`fit`}/${s.join(`,`)}/${t}`
}

function Um(e, t) {
    return Fm.map(n => `${Hm(e,{...t,width:t.width*n,height:t.height?t.height*n:void 0})} ${n}x`).join(`, `)
}

function Wm(e, t) {
    return t?.baseUrl || e
}

function Gm(e) {
    return e === Pm.OPTIMIZED ? Pm.ORIGINAL : Pm.FALLBACK
}

function Km(e) {
    let [t, n] = x.useState(null);
    return x.useLayoutEffect(() => {
        let t = e.current;
        if (!t) return;
        let r = t.getBoundingClientRect();
        n({
            width: r.width,
            height: r.height
        });
        let i = new ResizeObserver(([e]) => {
            let {
                width: t,
                height: r
            } = e.contentRect;
            n({
                width: t,
                height: r
            })
        });
        return i.observe(t), () => i.disconnect()
    }, [e]), t
}

function qm({
    parsed: e,
    fittingType: t,
    focalPoint: n,
    quality: r,
    className: i,
    onLoad: a,
    onSourceChange: o
}, s) {
    let c = x.useRef(null),
        l = x.useRef(null),
        u = Km(c),
        [d, f] = x.useState(!1);
    x.useImperativeHandle(s, () => l.current), x.useEffect(() => f(!1), [e.baseUrl]), x.useEffect(() => {
        let e = c.current,
            t = t => o(t.detail.src, Rm(i, e.className, Mm(`inline-block relative`, i)));
        return e.addEventListener(`base44:image-replace`, t), () => e.removeEventListener(`base44:image-replace`, t)
    }, [i, o]);
    let p = t !== `fit`;
    return {
        wrapperRef: c,
        imgRef: l,
        loaded: d,
        options: u && {
            width: u.width || 1024,
            height: u.height || void 0,
            crop: p,
            focalPoint: p ? n : void 0,
            quality: r
        },
        handleLoad: e => {
            f(!0), a?.(e)
        }
    }
}
var Jm = x.forwardRef(({
    src: e,
    parsed: t,
    fittingType: n,
    focalPoint: r,
    quality: i,
    className: a,
    style: o,
    aspectRatio: s,
    onLoad: c,
    onSourceChange: l,
    ...u
}, d) => {
    let {
        wrapperRef: f,
        imgRef: p,
        loaded: m,
        options: h,
        handleLoad: g
    } = qm({
        parsed: t,
        fittingType: n,
        focalPoint: r,
        quality: i,
        className: a,
        onLoad: c,
        onSourceChange: l
    }, d), {
        wrapperProps: _,
        imageProps: v
    } = Lm(u);
    return (0, S.jsx)(`span`, {
        ref: f,
        className: Mm(`inline-block relative`, a),
        style: {
            aspectRatio: s,
            ...o
        },
        ..._,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0, S.jsxs)(`span`, {
            "data-source-location": void 0,
            className: `block relative w-full h-full overflow-hidden`,
            children: [h && !m && (0, S.jsx)(`img`, {
                "data-source-location": void 0,
                src: Hm(t, {
                    ...h,
                    width: 20,
                    height: h.height ? Math.max(1, Math.round(20 * h.height / h.width)) : void 0,
                    quality: 20
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                    objectFit: n === `fit` ? `contain` : `cover`,
                    filter: `blur(10px)`,
                    transform: `scale(1.1)`
                }
            }), h && (0, S.jsx)(`img`, {
                "data-source-location": void 0,
                ref: p,
                src: Hm(t, h),
                srcSet: Um(t, h),
                loading: `lazy`,
                className: Mm(`w-full h-full inset-0 absolute`, n === `fit` ? `object-contain` : `object-cover`),
                onLoad: g,
                ...v
            })]
        })
    })
});
Jm.displayName = `ResponsiveImage`, globalThis.__B44_DB__ || new Proxy({}, {
    get: () => ({
        filter: async () => [],
        get: async () => null,
        create: async () => ({}),
        update: async () => ({}),
        delete: async () => ({})
    })
});
var Ym = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
    Xm = x.forwardRef(({
        src: e,
        fittingType: t = `fill`,
        originWidth: n,
        originHeight: r,
        focalPointX: i,
        focalPointY: a,
        quality: o = 90,
        onError: s,
        ...c
    }, l) => {
        let [u, d] = x.useState(null), f = u?.source === e ? u : null, p = f ? f.value : e, m = (t, n) => d({
            source: e,
            value: t,
            className: n,
            sourceClassName: c.className
        });
        x.useEffect(() => d(null), [e]);
        let h = p && p !== Ym ? zm(p) : null,
            g = h ? Pm.OPTIMIZED : Pm.ORIGINAL,
            [_, v] = x.useState({
                src: p,
                mode: g
            }),
            y = _.src === p ? _.mode : g;
        x.useEffect(() => {
            v({
                src: p,
                mode: g
            })
        }, [p, g]);
        let b = e => {
                if (y === Pm.FALLBACK) return;
                let t = Gm(y);
                v({
                    src: p,
                    mode: t
                }), t === Pm.FALLBACK && s?.(e)
            },
            C = {
                ...c,
                className: f && f.sourceClassName === c.className ? f.className : c.className,
                onError: b
            };
        if (!p) return (0, S.jsx)(`img`, {
            ref: l,
            src: Ym,
            ...C,
            "data-empty-image": !0
        });
        let w = y === Pm.OPTIMIZED ? h : null;
        if (!w) {
            let e = y === Pm.FALLBACK,
                t = e ? Ym : Wm(p, h);
            return (0, S.jsx)(`img`, {
                ref: l,
                src: t,
                ...C,
                "data-error-image": e || void 0
            })
        }
        let T = typeof i == `number` && typeof a == `number` ? {
                x: i,
                y: a
            } : void 0,
            ee = n && r ? `${n} / ${r}` : void 0;
        return (0, S.jsx)(Jm, {
            ref: l,
            src: p,
            parsed: w,
            onSourceChange: m,
            fittingType: t,
            focalPoint: T,
            quality: o,
            aspectRatio: ee,
            ...C
        })
    });
Xm.displayName = `Image`, globalThis.__B44_DB__ || new Proxy({}, {
    get: () => ({
        filter: async () => [],
        get: async () => null,
        create: async () => ({}),
        update: async () => ({}),
        delete: async () => ({})
    })
});
var Zm = `https://media.base44.com/images/public/6ace6dea3aa7b0f8bbf9af76/960ed75a6_ROO_logo_604x100.png`;

function Qm({
    className: e = ``,
    noTag: nt = !1
}) {
    return (0, S.jsxs)(N, {
        to: `/`,
        "aria-label": `Roomers Collection — home`,
        className: `group inline-flex shrink-0 items-center ${e}`,
        children: [(0, S.jsx)(`img`, {
            src: GK_LOGO,
            alt: `Gekko`,
            className: `gk-logo`,
            decoding: `async`
        }), (0, S.jsx)(Xm, {
            src: Zm,
            alt: `Roomers`,
            className: `h-[24px] w-auto sm:h-[28px]`,
            fittingType: `fit`,
            originWidth: 604,
            originHeight: 100
        }), nt ? null : (0, S.jsx)(`span`, {
            className: `ml-3 border-l border-onyx/25 pl-3 text-[10px] uppercase tracking-[0.34em] text-onyx/70`,
            children: `Collection`
        })]
    })
}

function $m() {
    let {
        lang: e,
        setLang: t,
        dict: n
    } = Nf(), [r, i] = (0, x.useState)(!1), a = (0, x.useRef)(null);
    (0, x.useEffect)(() => {
        if (!r) return;
        let e = e => {
                a.current && !a.current.contains(e.target) && i(!1)
            },
            t = e => {
                e.key === `Escape` && i(!1)
            };
        return document.addEventListener(`click`, e), document.addEventListener(`keydown`, t), () => {
            document.removeEventListener(`click`, e), document.removeEventListener(`keydown`, t)
        }
    }, [r]);
    let o = Tf.find(t => t.code === e);
    return (0, S.jsxs)(`div`, {
        ref: a,
        className: `relative`,
        children: [(0, S.jsxs)(`button`, {
            type: `button`,
            "aria-label": n.nav_language,
            "aria-expanded": r,
            onClick: () => i(e => !e),
            className: `flex min-h-11 items-center gap-2 px-1 text-[11px] uppercase tracking-[0.22em] text-onyx transition-opacity duration-300 hover:opacity-60`,
            children: [(0, S.jsx)(Yf, {
                className: `h-3.5 w-3.5 text-ochre`
            }), (0, S.jsx)(`span`, {
                children: o?.code.toUpperCase()
            })]
        }), r && (0, S.jsx)(`div`, {
            role: `menu`,
            className: `glass absolute right-0 top-full z-50 mt-3 min-w-[11rem] border border-onyx/10 py-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]`,
            children: Tf.map(n => (0, S.jsxs)(`button`, {
                type: `button`,
                role: `menuitem`,
                onClick: () => {
                    t(n.code), i(!1)
                },
                className: `flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-[13px] text-onyx/70 transition-colors duration-200 hover:bg-onyx/[0.04] hover:text-onyx`,
                children: [(0, S.jsx)(`span`, {
                    children: n.label
                }), n.code === e && (0, S.jsx)(Wf, {
                    className: `h-3.5 w-3.5 text-ochre`
                })]
            }, n.code))
        })]
    })
}
var GK_LOGO = `https://i.ibb.co/8gLhFbSz/GEKKO.png`,
    CM_ITEMS = [`casa-gekko-mykonos`, `grace-villa-mykonos`, `roomers-albanian-riviera`, `villa-tahiana-koh-phangan`];

function CollMenu({
    tag: tg = !1
}) {
    let {
        dict: dd
    } = Nf(), [o, so] = (0, x.useState)(!1), rf = (0, x.useRef)(null), lc = Yt();
    (0, x.useEffect)(() => {
        so(!1)
    }, [lc.pathname]);
    (0, x.useEffect)(() => {
        if (!o) return;
        let c = e => {
                rf.current && !rf.current.contains(e.target) && so(!1)
            },
            k = e => {
                e.key === `Escape` && so(!1)
            };
        return document.addEventListener(`click`, c), document.addEventListener(`keydown`, k), () => {
            document.removeEventListener(`click`, c), document.removeEventListener(`keydown`, k)
        }
    }, [o]);
    return (0, S.jsxs)(`div`, {
        ref: rf,
        className: tg ? `cm cm-tag` : `cm`,
        children: [(0, S.jsxs)(`button`, {
            type: `button`,
            className: tg ? `cm-btn cm-btn-tag` : `cm-btn`,
            "aria-haspopup": `true`,
            "aria-expanded": o,
            onClick: () => so(e => !e),
            children: [(0, S.jsx)(`span`, {
                children: tg ? dd.brand_sub : dd.nav_collection
            }), (0, S.jsx)(Gf, {
                className: `cm-chev`,
                "aria-hidden": `true`
            })]
        }), o && (0, S.jsxs)(`div`, {
            role: `menu`,
            className: tg ? `cm-panel cm-panel-left` : `cm-panel`,
            children: [(0, S.jsx)(`ul`, {
                children: CM_ITEMS.map(e => lh(e)).filter(Boolean).map(e => (0, S.jsx)(`li`, {
                    children: (0, S.jsxs)(N, {
                        to: ch(e.slug),
                        role: `menuitem`,
                        className: `cm-link`,
                        children: (0, S.jsx)(`span`, {
                            children: e.name
                        })
                    })
                }, e.slug))
            }), (0, S.jsxs)(`a`, {
                href: `https://www.roomers-hotels.com/`,
                target: `_blank`,
                rel: `noopener`,
                role: `menuitem`,
                className: `cm-link cm-ext`,
                children: [(0, S.jsx)(`span`, {
                    children: `Roomers Hotels`
                }), (0, S.jsx)(Hf, {
                    className: `cm-ico`
                })]
            }), (0, S.jsxs)(`div`, {
                className: `cm-social`,
                children: [(0, S.jsx)(`a`, {
                    href: Of.instagram,
                    target: `_blank`,
                    rel: `noopener`,
                    "aria-label": `Instagram`,
                    children: (0, S.jsx)(Xf, {
                        className: `cm-ico`
                    })
                }), (0, S.jsx)(`a`, {
                    href: Of.facebook,
                    target: `_blank`,
                    rel: `noopener`,
                    "aria-label": `Facebook`,
                    children: (0, S.jsx)(Jf, {
                        className: `cm-ico`
                    })
                })]
            })]
        })]
    })
}

var eh = [{
    key: `nav_collection`,
    to: `/collection`
}, {
    key: `nav_destinations`,
    to: `/#destinations`
}, {
    key: `nav_services`,
    to: `/#services`
}, {
    key: `nav_contact`,
    to: `/contact`
}];

function th({
    onOpenMenu: e
}) {
    let {
        dict: t
    } = Nf(), n = Yt(), [r, i] = (0, x.useState)(!1);
    return (0, x.useEffect)(() => {
        let e = () => i(window.scrollY > 8);
        return e(), window.addEventListener(`scroll`, e, {
            passive: !0
        }), () => window.removeEventListener(`scroll`, e)
    }, []), (0, S.jsx)(`header`, {
        className: `sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ${r?`glass border-onyx/10 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.85)]`:`border-transparent bg-alabaster`}`,
        children: (0, S.jsxs)(`div`, {
            className: `wrap flex h-[var(--header-h)] items-center gap-6`,
            children: [(0, S.jsx)(Qm, {
                noTag: !0
            }), (0, S.jsx)(CollMenu, {
                tag: !0
            }), (0, S.jsx)(`nav`, {
                className: `ml-auto hidden items-center gap-9 lg:flex`,
                children: eh.map(e => (0, S.jsx)(N, {
                    to: e.to,
                    "data-active": e.to !== `/#destinations` && e.to !== `/#services` ? n.pathname === e.to : void 0,
                    className: `link-underline text-[11px] uppercase tracking-[0.24em] text-onyx/70 transition-colors duration-300 hover:text-onyx`,
                    children: t[e.key]
                }, e.key))
            }), (0, S.jsxs)(`div`, {
                className: `ml-auto flex items-center gap-2 lg:ml-0 lg:gap-4`,
                children: [(0, S.jsx)($m, {}), (0, S.jsx)(N, {
                    to: `/#booking`,
                    className: `hidden min-h-11 items-center border border-onyx px-5 text-[11px] uppercase tracking-[0.22em] text-onyx transition-colors duration-500 hover:bg-onyx hover:text-alabaster sm:inline-flex`,
                    children: t.bk_eyebrow
                }), (0, S.jsxs)(`button`, {
                    type: `button`,
                    onClick: e,
                    "aria-label": t.nav_menu,
                    className: `flex min-h-11 items-center gap-2.5 px-1 text-[11px] uppercase tracking-[0.22em] text-onyx transition-opacity duration-300 hover:opacity-60`,
                    children: [(0, S.jsx)(ep, {
                        className: `h-4 w-4`
                    }), (0, S.jsx)(`span`, {
                        className: `hidden sm:inline`,
                        children: t.nav_menu
                    })]
                })]
            })]
        })
    })
}
var nh = `https://www.casagekkomykonos.com/wp-content/uploads/elementor/thumbs`,
    $ = `https://www.roomers-hotels.com/wp-content/uploads`,
    rh = `https://a0.muscache.com/im/pictures/hosting`,
    ih = [{
        id: `mykonos`,
        accent: `aegean`,
        name: {
            en: `Mykonos`,
            de: `Mykonos`,
            gr: `Μύκονος`,
            sq: `Mikonos`
        },
        country: {
            en: `Greece`,
            de: `Griechenland`,
            gr: `Ελλάδα`,
            sq: `Greqi`
        },
        blurb: {
            en: `Whitewashed villas in Aleomandra and Ornos, between Mykonos Town and the southern beaches.`,
            de: `Weißgetünchte Villen in Aleomandra und Ornos, zwischen Mykonos-Stadt und den südlichen Stränden.`,
            gr: `Ασπρισμένες βίλες στον Αλεόμανδρα και τον Όρνο, ανάμεσα στη Χώρα και τις νότιες παραλίες.`,
            sq: `Vila të bardha në Aleomandra dhe Ornos, midis qytetit të Mikonosit dhe plazheve jugore.`
        },
        image: `${nh}/mykonos_villa_6-r826lnx9mhbiegsyupjyi8lzmm2xcv71osa6eivc08.png`
    }, {
        id: `germany`,
        accent: `pine`,
        name: {
            en: `Germany`,
            de: `Deutschland`,
            gr: `Γερμανία`,
            sq: `Gjermania`
        },
        country: {
            en: `Baden-Baden · Berlin · Frankfurt`,
            de: `Baden-Baden · Berlin · Frankfurt`,
            gr: `Baden-Baden · Βερολίνο · Φρανκφούρτη`,
            sq: `Baden-Baden · Berlin · Frankfurt`
        },
        blurb: {
            en: `Six houses in the Black Forest and in two of Germany’s most restless cities.`,
            de: `Sechs Häuser im Schwarzwald und in zwei der rastlosesten Städte Deutschlands.`,
            gr: `Έξι σπίτια στον Μέλανα Δρυμό και σε δύο από τις πιο ζωντανές πόλεις της Γερμανίας.`,
            sq: `Gjashtë shtëpi në Pyllin e Zi dhe në dy nga qytetet më dinamike të Gjermanisë.`
        },
        image: `${$}/2024/08/roomers-badenbaden-teaser.jpg`
    }, {
        id: `albania`,
        accent: `aegean`,
        name: {
            en: `Albanian Riviera`,
            de: `Albanische Riviera`,
            gr: `Αλβανική Ριβιέρα`,
            sq: `Riviera Shqiptare`
        },
        country: {
            en: `Himarë`,
            de: `Himarë`,
            gr: `Χιμάρα`,
            sq: `Himarë`
        },
        blurb: {
            en: `Luxury suites and villas above Himarë, where Mount Çikë drops into the Ionian.`,
            de: `Luxuriöse Suiten und Villen über Himarë, wo der Çikë ins Ionische Meer fällt.`,
            gr: `Πολυτελείς σουίτες και βίλες πάνω από τη Χιμάρα, όπου το όρος Çikë πέφτει στο Ιόνιο.`,
            sq: `Suita dhe vila luksoze mbi Himarë, aty ku mali i Çikës bie në Jon.`
        },
        image: `${rh}/Hosting-1599907884845241508/original/82613a72-ee7e-4c80-bd3f-faf886fb80e3.jpeg`
    }, {
        id: `thailand`,
        accent: `aegean`,
        name: {
            en: `Koh Phangan`,
            de: `Koh Phangan`,
            gr: `Κο Πάνγκαν`,
            sq: `Koh Phangan`
        },
        country: {
            en: `Thailand`,
            de: `Thailand`,
            gr: `Ταϊλάνδη`,
            sq: `Tajlandë`
        },
        blurb: {
            en: `A private villa in Haad Tian, three hundred steps from the sand on an island that keeps its quiet.`,
            de: `Eine private Villa in Haad Tian, dreihundert Schritte vom Sand, auf einer Insel, die ihre Ruhe bewahrt.`,
            gr: `Μια ιδιωτική βίλα στο Haad Tian, τριακόσια βήματα από την άμμο, σε ένα νησί που κρατά την ησυχία του.`,
            sq: `Një vilë private në Haad Tian, treqind hapa nga rëra, në një ishull që ruan qetësinë e vet.`
        },
        image: `https://framerusercontent.com/images/LxqaANh74ihEQ5VZyqFPjQM2ZjU.jpeg`
    }],
    ah = [{
        slug: `casa-gekko-mykonos`,
        destination: `mykonos`,
        brand: `Casa Gekko`,
        name: `Casa Gekko Mykonos`,
        place: {
            en: `Aleomandra, Mykonos`,
            de: `Aleomandra, Mykonos`,
            gr: `Αλεόμανδρα, Μύκονος`,
            sq: `Aleomandra, Mikonos`
        },
        tagline: {
            en: `Minimalist Cycladic calm above the Aegean.`,
            de: `Minimalistische kykladische Ruhe über der Ägäis.`,
            gr: `Μινιμαλιστική κυκλαδίτικη ηρεμία πάνω από το Αιγαίο.`,
            sq: `Qetësi minimale cikladike mbi Egje.`
        },
        description: {
            en: `A private villa in Ornos–Aleomandra where whitewashed volumes open onto uninterrupted sea views. Four bedrooms and five bathrooms for up to eight guests, a private pool, a rooftop seating area and an outdoor bar and dining terrace. Mykonos Town is five minutes by car; the quiet is immediate.`,
            de: `Eine private Villa in Ornos–Aleomandra, in der weißgetünchte Volumen einen ungestörten Blick aufs Meer öffnen. Vier Schlafzimmer und fünf Bäder für bis zu acht Gäste, privater Pool, Dachterrasse mit Sitzbereich sowie Außenbar und Essbereich. Mykonos-Stadt ist fünf Autominuten entfernt; die Ruhe beginnt sofort.`,
            gr: `Μια ιδιωτική βίλα στον Όρνο–Αλεόμανδρα, όπου τα ασπρισμένα σχήματα ανοίγονται σε ανεμπόδιστη θέα στη θάλασσα. Τέσσερα υπνοδωμάτια και πέντε μπάνια για έως οκτώ επισκέπτες, ιδιωτική πισίνα, χώρος καθιστικού στο δώμα και υπαίθριο μπαρ με τραπεζαρία. Η Χώρα απέχει πέντε λεπτά με το αυτοκίνητο· η ησυχία αρχίζει αμέσως.`,
            sq: `Një vilë private në Ornos–Aleomandra, ku vëllimet e bardha hapen mbi pamje të pandërprerë deti. Katër dhoma gjumi dhe pesë banjo për deri në tetë mysafirë, pishinë private, tarracë në çati dhe bar e zonë ngrënieje në natyrë. Qyteti i Mikonosit është pesë minuta me makinë; qetësia fillon menjëherë.`
        },
        facts: [{
            value: `4`,
            label: {
                en: `Bedrooms`,
                de: `Zimmer`,
                gr: `Υπνοδωμάτια`,
                sq: `Dhoma`
            }
        }, {
            value: `5`,
            label: {
                en: `Bathrooms`,
                de: `Bäder`,
                gr: `Μπάνια`,
                sq: `Banjo`
            }
        }, {
            value: `8`,
            label: {
                en: `Guests`,
                de: `Gäste`,
                gr: `Άτομα`,
                sq: `Mysafirë`
            }
        }],
        highlights: [{
            title: {
                en: `Uninterrupted Aegean views`,
                de: `Freier Blick auf die Ägäis`,
                gr: `Ανεμπόδιστη θέα στο Αιγαίο`,
                sq: `Pamje e pandërprerë nga Egjeu`
            },
            text: {
                en: `Every room faces the water; the terrace runs the length of the house.`,
                de: `Jeder Raum blickt aufs Wasser; die Terrasse läuft über die gesamte Hauslänge.`,
                gr: `Κάθε δωμάτιο βλέπει το νερό· η βεράντα διατρέχει όλο το σπίτι.`,
                sq: `Çdo dhomë shikon detin; tarraca shtrihet sa gjithë shtëpia.`
            }
        }, {
            title: {
                en: `Four bedrooms, five bathrooms`,
                de: `Vier Schlafzimmer, fünf Bäder`,
                gr: `Τέσσερα υπνοδωμάτια, πέντε μπάνια`,
                sq: `Katër dhoma gjumi, pesë banjo`
            },
            text: {
                en: `Queen beds in every bedroom, plus two sofa beds — comfortable for up to eight guests.`,
                de: `Queensize-Betten in jedem Schlafzimmer, dazu zwei Schlafsofas — bequem für bis zu acht Gäste.`,
                gr: `Queen κρεβάτια σε κάθε υπνοδωμάτιο και δύο καναπέδες-κρεβάτια — άνετα για έως οκτώ επισκέπτες.`,
                sq: `Krevate queen në çdo dhomë gjumi, plus dy divane-shtretër — komode për deri në tetë mysafirë.`
            }
        }, {
            title: {
                en: `Room essentials`,
                de: `Zimmer-Essentials`,
                gr: `Απαραίτητα δωματίου`,
                sq: `Të nevojshmet e dhomës`
            },
            text: {
                en: `Fresh linen and bath towels changed twice a week, quality toiletries, air conditioning, Wi-Fi and a fully equipped kitchen.`,
                de: `Bettwäsche und Badetücher zweimal pro Woche gewechselt, hochwertige Pflegeprodukte, Klimaanlage, WLAN und voll ausgestattete Küche.`,
                gr: `Λευκά είδη και πετσέτες που αλλάζονται δύο φορές την εβδομάδα, ποιοτικά προϊόντα περιποίησης, κλιματισμός, Wi-Fi και πλήρως εξοπλισμένη κουζίνα.`,
                sq: `Çarçafë dhe peshqirë që ndërrohen dy herë në javë, produkte higjiene cilësore, klimë, Wi-Fi dhe kuzhinë e pajisur plotësisht.`
            }
        }, {
            title: {
                en: `Minutes from Mykonos Town`,
                de: `Minuten von Mykonos-Stadt`,
                gr: `Λεπτά από τη Χώρα`,
                sq: `Minuta nga qyteti`
            },
            text: {
                en: `Aleomandra sits between the town and the southern beaches.`,
                de: `Aleomandra liegt zwischen der Stadt und den südlichen Stränden.`,
                gr: `Ο Αλεόμανδρας βρίσκεται ανάμεσα στη Χώρα και τις νότιες παραλίες.`,
                sq: `Aleomandra ndodhet midis qytetit dhe plazheve jugore.`
            }
        }],
        gallery: [`${nh}/mykonos_villa_6-r826lnx9mhbiegsyupjyi8lzmm2xcv71osa6eivc08.png`, `${nh}/casagekko-mykonos-09-r93clhgt29fnoccvm0jujr9mrf0vnf3rtd1uwdynig.jpg`, `${nh}/mykonos_villa_13-r826m7nvm02j6a0ang34glmo3pdmuiderhzdhc22dk.png`, `${nh}/casagekko-mykonos-10-r93cljchfxi8bka5b1d3oqsjy6rm2tb8hmctuxvv60.jpg`, `${nh}/mykonos_villa_17-r826mjvs2uj9d7ijo3d9v0jntppemkpx56gopxjy4o.png`, `${nh}/casagekko-mykonos-11-r93cll85tlksys7f026ctqbh4yici7ip5vnstht2tk.jpg`, `${nh}/mykonos_villa_24-r826n4k897bkgmoibcb2dvbsw6vhbx00k0tda0pabs.png`, `${nh}/casagekko-mykonos-13-r93clo1oe3onxm3bjle8j7lux44g5atw69m99bowaw.jpg`, `${nh}/mykonos_villa_25-r826n8bl0jgpr2j1pdxknudn9qcy6pexwjfb74jpmw.png`, `${nh}/casagekko-mykonos-14-r93clozikxpy981ye3sv3pdbihztczxmie9qqlni4o.jpg`],
        bookingUrl: `https://casagekkomykonos.reserve-online.net/`,
        websiteUrl: `https://www.casagekkomykonos.com/`,
        phone: `+30 698 978 7742`,
        phoneHref: `tel:+306989787742`,
        email: `info@casagekkomykonos.com`
    }, {
        slug: `grace-villa-mykonos`,
        destination: `mykonos`,
        brand: `Grace Villa`,
        name: `Grace Villa Mykonos`,
        place: {
            en: `Ornos, Mykonos`,
            de: `Ornos, Mykonos`,
            gr: `Όρνος, Μύκονος`,
            sq: `Ornos, Mikonos`
        },
        tagline: {
            en: `Five bedrooms of Cycladic elegance, steps from Ornos Beach.`,
            de: `Fünf Zimmer kykladischer Eleganz, wenige Schritte vom Ornos-Strand.`,
            gr: `Πέντε υπνοδωμάτια κυκλαδίτικης κομψότητας, δίπλα στην παραλία του Όρνου.`,
            sq: `Pesë dhoma elegancë cikladike, hapa nga plazhi i Ornos.`
        },
        description: {
            en: `Perched above Ornos with panoramic sea views and a shared pool, Grace Villa sleeps eleven across five bedrooms. Sea-facing balconies, a master suite with its own terrace, and the beach a short walk downhill.`,
            de: `Über Ornos gelegen, mit Panoramablick aufs Meer und gemeinsamem Pool, schläft Grace Villa in fünf Zimmern bis zu elf Gäste. Balkone zum Meer, eine Master-Suite mit eigener Terrasse und der Strand einen kurzen Weg bergab.`,
            gr: `Σκαρφαλωμένη πάνω από τον Όρνο με πανοραμική θέα στη θάλασσα και κοινόχρηστη πισίνα, η Grace Villa φιλοξενεί έντεκα άτομα σε πέντε υπνοδωμάτια. Μπαλκόνια με θέα, master suite με δική της βεράντα και η παραλία λίγο πιο κάτω.`,
            sq: `E vendosur mbi Ornos me pamje panoramike deti dhe pishinë të përbashkët, Grace Villa strehon njëmbëdhjetë persona në pesë dhoma. Ballkone me pamje deti, një suitë kryesore me tarracë të vet dhe plazhi pak më poshtë.`
        },
        facts: [{
            value: `5`,
            label: {
                en: `Bedrooms`,
                de: `Zimmer`,
                gr: `Υπνοδωμάτια`,
                sq: `Dhoma`
            }
        }, {
            value: `3.5`,
            label: {
                en: `Bathrooms`,
                de: `Bäder`,
                gr: `Μπάνια`,
                sq: `Banjo`
            }
        }, {
            value: `11`,
            label: {
                en: `Guests`,
                de: `Gäste`,
                gr: `Άτομα`,
                sq: `Mysafirë`
            }
        }],
        highlights: [{
            title: {
                en: `Perched above Ornos`,
                de: `Über Ornos gelegen`,
                gr: `Πάνω από τον Όρνο`,
                sq: `Mbi Ornos`
            },
            text: {
                en: `Panoramic sea views from the terraces and the shared pool.`,
                de: `Panoramablick aufs Meer von den Terrassen und vom Pool.`,
                gr: `Πανοραμική θέα στη θάλασσα από τις βεράντες και την πισίνα.`,
                sq: `Pamje panoramike deti nga tarracat dhe pishina.`
            }
        }, {
            title: {
                en: `Sleeps eleven`,
                de: `Platz für elf Gäste`,
                gr: `Έντεκα άτομα`,
                sq: `Njëmbëdhjetë mysafirë`
            },
            text: {
                en: `Master suite with private terrace, plus four guest bedrooms.`,
                de: `Master-Suite mit privater Terrasse plus vier Gästezimmer.`,
                gr: `Master suite με ιδιωτική βεράντα, συν τέσσερα δωμάτια φιλοξενουμένων.`,
                sq: `Suitë kryesore me tarracë private, plus katër dhoma mysafirësh.`
            }
        }, {
            title: {
                en: `Steps from the beach`,
                de: `Schritte zum Strand`,
                gr: `Λίγα βήματα από την παραλία`,
                sq: `Hapa nga plazhi`
            },
            text: {
                en: `Ornos Beach, tavernas and the water taxi to town are all a short walk away.`,
                de: `Ornos-Strand, Tavernen und das Wassertaxi in die Stadt sind zu Fuß erreichbar.`,
                gr: `Η παραλία του Όρνου, ταβέρνες και το θαλάσσιο ταξί για τη Χώρα, όλα κοντά.`,
                sq: `Plazhi i Ornos, tavernat dhe taksi i detit për në qytet, të gjitha afër.`
            }
        }],
        gallery: [`${rh}/Hosting-845582336211151746/original/47379129-8473-4278-bf17-c145b66495b4.jpeg`, `${rh}/Hosting-845582336211151746/original/2a644032-f541-49d6-8535-7d704f4de19c.jpeg`, `${rh}/Hosting-845582336211151746/original/42d5d1b7-0cfa-4cdd-8936-608322aa2bac.jpeg`, `${rh}/Hosting-845582336211151746/original/6b9fa5e1-bde4-42fc-b170-3fc12fc7cbef.jpeg`, `${rh}/Hosting-845582336211151746/original/8d4dad87-1d26-4d8b-b690-5c0cc892a822.jpeg`, `${rh}/Hosting-845582336211151746/original/f8a06d54-86b0-472e-a3f4-12903f19b0ca.jpeg`],
        bookingUrl: `https://gracevillamykonos.com`,
        websiteUrl: `https://gracevillamykonos.com`,
        phone: `+30 698 978 7742`,
        phoneHref: `tel:+306989787742`,
        email: `book@gracevillamykonos.com`
    }, {
        slug: `roomers-baden-baden`,
        destination: `germany`,
        brand: `Roomers`,
        name: `Roomers Baden-Baden`,
        place: {
            en: `Baden-Baden, Black Forest`,
            de: `Baden-Baden, Schwarzwald`,
            gr: `Baden-Baden, Μέλανας Δρυμός`,
            sq: `Baden-Baden, Pylli i Zi`
        },
        tagline: {
            en: `Piero Lissoni interiors, a rooftop pool, the Black Forest at the door.`,
            de: `Interiors von Piero Lissoni, Rooftop-Pool und der Schwarzwald vor der Tür.`,
            gr: `Interiors του Piero Lissoni, πισίνα στην ταράτσα, ο Μέλανας Δρυμός στην πόρτα.`,
            sq: `Interiere nga Piero Lissoni, pishinë në çati, Pylli i Zi në derë.`
        },
        description: {
            en: `130 rooms and suites designed by Piero Lissoni, a spa with hammam, sauna, steam room and a year-round heated infinity pool, pan-Asian cooking at moriki and a bar that runs late. The Black Forest begins where the town ends.`,
            de: `130 von Piero Lissoni gestaltete Zimmer und Suiten, ein Spa mit Hamam, Sauna, Dampfbad und ganzjährig beheiztem Infinity-Pool, pan-asiatische Küche im moriki und eine Bar, die lange offen bleibt. Der Schwarzwald beginnt, wo die Stadt endet.`,
            gr: `130 δωμάτια και σουίτες σε σχεδιασμό Piero Lissoni, spa με χαμάμ, σάουνα, ατμόλουτρο και θερμαινόμενη infinity πισίνα όλο τον χρόνο, πανασιατική κουζίνα στο moriki και μπαρ που κρατά αργά. Ο Μέλανας Δρυμός αρχίζει εκεί που τελειώνει η πόλη.`,
            sq: `130 dhoma dhe suite të projektuara nga Piero Lissoni, spa me hamam, sauna, dhomë me avull dhe pishinë infinity me ngrohje gjithë vitin, kuzhinë pan-aziatike në moriki dhe një bar që zgjatet vonë. Pylli i Zi fillon aty ku mbaron qyteti.`
        },
        facts: [{
            value: `130`,
            label: {
                en: `Rooms & suites`,
                de: `Zimmer & Suiten`,
                gr: `Δωμάτια & σουίτες`,
                sq: `Dhoma & suite`
            }
        }, {
            value: `moriki`,
            label: {
                en: `Restaurant`,
                de: `Restaurant`,
                gr: `Εστιατόριο`,
                sq: `Restorant`
            }
        }, {
            value: `Spa`,
            label: {
                en: `& rooftop pool`,
                de: `& Rooftop-Pool`,
                gr: `& πισίνα ταράτσας`,
                sq: `& pishinë çati`
            }
        }],
        highlights: [{
            title: {
                en: `Designed by Piero Lissoni`,
                de: `Gestaltet von Piero Lissoni`,
                gr: `Σχεδιασμός Piero Lissoni`,
                sq: `Projektuar nga Piero Lissoni`
            },
            text: {
                en: `Clear elegance with surprising interior detail across 130 rooms and suites.`,
                de: `Klare Eleganz mit überraschenden Details in 130 Zimmern und Suiten.`,
                gr: `Καθαρή κομψότητα με εκπλήξεις στο interior σε 130 δωμάτια και σουίτες.`,
                sq: `Elegancë e pastër me detaje befasuese në 130 dhoma dhe suite.`
            }
        }, {
            title: {
                en: `Roomers Spa & rooftop pool`,
                de: `Roomers Spa & Rooftop-Pool`,
                gr: `Roomers Spa & πισίνα ταράτσας`,
                sq: `Roomers Spa & pishinë çati`
            },
            text: {
                en: `Hammam, sauna, steam room and whirlpool, plus a heated infinity pool open all year.`,
                de: `Hamam, Sauna, Dampfbad und Whirlpool, dazu ein beheizter Infinity-Pool, ganzjährig geöffnet.`,
                gr: `Χαμάμ, σάουνα, ατμόλουτρο και whirlpool, μαζί με θερμαινόμενη infinity πισίνα όλο τον χρόνο.`,
                sq: `Hamam, sauna, dhomë me avull dhe whirlpool, plus pishinë infinity me ngrohje gjithë vitin.`
            }
        }, {
            title: {
                en: `moriki by The Duc Ngo`,
                de: `moriki von The Duc Ngo`,
                gr: `moriki από τον The Duc Ngo`,
                sq: `moriki nga The Duc Ngo`
            },
            text: {
                en: `Pan-Asian cooking downstairs, Black Forest locals and international guests side by side.`,
                de: `Pan-asiatische Küche unten, Schwarzwald-Locals und internationale Gäste nebeneinander.`,
                gr: `Πανασιατική κουζίνα στο ισόγειο, ντόπιοι και διεθνείς επισκέπτες μαζί.`,
                sq: `Kuzhinë pan-aziatike poshtë, vendas dhe mysafirë ndërkombëtarë krah për krah.`
            }
        }],
        gallery: [`${$}/2024/08/roomers-badenbaden-teaser.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-03.jpg`, `${$}/2022/12/roomers-badenbaden-spa-1.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-04.jpg`, `${$}/2020/12/roomers-badenbaden-rooms-1600x1000.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-05.jpg`, `${$}/2020/12/roomers-badenbaden-moriki-1600x1000.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-06.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-07.jpg`, `${$}/2020/09/roomers-badenbaden-kachel-08.jpg`],
        bookingUrl: `https://www.roomers-hotels.com/baden-baden/`,
        websiteUrl: `https://www.roomers-hotels.com/baden-baden/`,
        phone: `+49 7221 90193 0`,
        phoneHref: `tel:+497221901930`,
        email: `badenbaden@roomers-hotels.com`
    }, {
        slug: `roomers-berlin`,
        destination: `germany`,
        brand: `Roomers`,
        name: `Roomers Berlin`,
        place: {
            en: `Am Steinplatz, Berlin-Charlottenburg`,
            de: `Am Steinplatz, Berlin-Charlottenburg`,
            gr: `Am Steinplatz, Βερολίνο-Charlottenburg`,
            sq: `Am Steinplatz, Berlin-Charlottenburg`
        },
        tagline: {
            en: `A 1920s house on Steinplatz, remade for Berlin nights.`,
            de: `Ein Haus der 1920er am Steinplatz, neu gemacht für Berliner Nächte.`,
            gr: `Ένα σπίτι του 1920 στην Steinplatz, φτιαγμένο για τις νύχτες του Βερολίνου.`,
            sq: `Një shtëpi e viteve 1920 në Steinplatz, ribërë për netët e Berlinit.`
        },
        description: {
            en: `87 individually designed rooms and suites inside the historic Hotel am Steinplatz, with warm colour, natural materials and floral detail borrowed from the 1920s. A spa above the rooftops of Charlottenburg, French cooking at Manon, and the Roomers Bar.`,
            de: `87 individuell gestaltete Zimmer und Suiten im historischen Hotel am Steinplatz, mit warmen Farben, natürlichen Materialien und floralen Details der 1920er. Ein Spa über den Dächern Charlottenburgs, französische Küche im Manon und die Roomers Bar.`,
            gr: `87 ξεχωριστά σχεδιασμένα δωμάτια και σουίτες στο ιστορικό Hotel am Steinplatz, με ζεστά χρώματα, φυσικά υλικά και floral λεπτομέρειες της δεκαετίας του 1920. Spa πάνω από τις στέγες του Charlottenburg, γαλλική κουζίνα στο Manon και το Roomers Bar.`,
            sq: `87 dhoma dhe suite të projektuara veçmas brenda Hotel am Steinplatz historik, me ngjyra të ngrohta, materiale natyrore dhe detaje florale të viteve 1920. Një spa mbi çatitë e Charlottenburg, kuzhinë franceze në Manon dhe Roomers Bar.`
        },
        facts: [{
            value: `87`,
            label: {
                en: `Rooms & suites`,
                de: `Zimmer & Suiten`,
                gr: `Δωμάτια & σουίτες`,
                sq: `Dhoma & suite`
            }
        }, {
            value: `Manon`,
            label: {
                en: `Restaurant`,
                de: `Restaurant`,
                gr: `Εστιατόριο`,
                sq: `Restorant`
            }
        }, {
            value: `Spa`,
            label: {
                en: `above the rooftops`,
                de: `über den Dächern`,
                gr: `πάνω από τις στέγες`,
                sq: `mbi çatitë`
            }
        }],
        highlights: [{
            title: {
                en: `A historic house, remade`,
                de: `Ein historisches Haus, neu gedacht`,
                gr: `Ένα ιστορικό σπίτι, ξανά φτιαγμένο`,
                sq: `Një shtëpi historike, e ribërë`
            },
            text: {
                en: `The character of the old Hotel am Steinplatz with a modern, luxurious boutique feel.`,
                de: `Der Charakter des alten Hotel am Steinplatz mit modernem Boutique-Luxus.`,
                gr: `Ο χαρακτήρας του παλιού Hotel am Steinplatz με σύγχρονη boutique πολυτέλεια.`,
                sq: `Karakteri i Hotel am Steinplatz të vjetër me luks modern boutique.`
            }
        }, {
            title: {
                en: `Manon, by The Duc Ngo`,
                de: `Manon, von The Duc Ngo`,
                gr: `Manon, από τον The Duc Ngo`,
                sq: `Manon, nga The Duc Ngo`
            },
            text: {
                en: `Brasserie Nouvelle — French tradition meeting new ideas.`,
                de: `Brasserie Nouvelle — französische Tradition trifft neue Ideen.`,
                gr: `Brasserie Nouvelle — γαλλική παράδοση συναντά νέες ιδέες.`,
                sq: `Brasserie Nouvelle — tradita franceze takon ide të reja.`
            }
        }, {
            title: {
                en: `West Berlin, on foot`,
                de: `West-Berlin, zu Fuß`,
                gr: `Δυτικό Βερολίνο, με τα πόδια`,
                sq: `Berlini Perëndimor, në këmbë`
            },
            text: {
                en: `Between Kurfürstendamm, Tiergarten and Bahnhof Zoologischer Garten.`,
                de: `Zwischen Kurfürstendamm, Tiergarten und Bahnhof Zoologischer Garten.`,
                gr: `Ανάμεσα στο Kurfürstendamm, το Tiergarten και τον σταθμό Zoologischer Garten.`,
                sq: `Midis Kurfürstendamm, Tiergarten dhe stacionit Zoologischer Garten.`
            }
        }],
        gallery: [`${$}/2024/12/roomers-berlin-homepage-kachel.jpg`, `${$}/2024/11/roomers-berlin-kachel-01.jpg`, `${$}/2024/12/roomers-berlin-aussen-02.jpg`, `${$}/2024/11/roomers-berlin-kachel-02.jpg`, `${$}/2024/12/roomers-berlin-rooms-kachel-1.jpg`, `${$}/2024/11/roomers-berlin-kachel-03.jpg`, `${$}/2025/04/roomers-berlin-bar-kachel.jpg`, `${$}/2024/11/roomers-berlin-kachel-06.jpg`, `${$}/2024/11/roomers-berlin-kachel-07.jpg`],
        bookingUrl: `https://www.roomers-hotels.com/berlin/`,
        websiteUrl: `https://www.roomers-hotels.com/berlin/`,
        phone: `+49 30 5544440`,
        phoneHref: `tel:+49305544440`,
        email: `berlin@roomers-hotels.com`
    }, {
        slug: `roomers-frankfurt-central`,
        destination: `germany`,
        brand: `Roomers`,
        name: `Roomers Frankfurt Central`,
        place: {
            en: `Frankfurt am Main`,
            de: `Frankfurt am Main`,
            gr: `Φρανκφούρτη`,
            sq: `Frankfurt am Main`
        },
        tagline: {
            en: `The original. Where the Roomers idea started.`,
            de: `Das Original. Wo die Roomers Idee begann.`,
            gr: `Το πρωτότυπο. Εκεί που ξεκίνησε η ιδέα Roomers.`,
            sq: `Origjinali. Aty ku nisi idea Roomers.`
        },
        description: {
            en: `116 design rooms and suites, the award-winning Roomers Bar, a spa below and Burbank’s sensual cooking. A house where day and night are deliberately allowed to blur — creativity and fantasy doing the stimulating.`,
            de: `116 Design Zimmer und Suiten, die preisgekrönte Roomers Bar, der Spa und die sinnliche Küche des Burbank. Ein Haus, in dem Tag und Nacht bewusst verschwimmen — Kreativität und Fantasie stimulieren die Sinne.`,
            gr: `116 design δωμάτια και σουίτες, το βραβευμένο Roomers Bar, το spa και η αισθησιακή κουζίνα του Burbank. Ένα σπίτι όπου μέρα και νύχτα σκοπίμως ενώνονται — η δημιουργικότητα διεγείρει τις αισθήσεις.`,
            sq: `116 dhoma dhe suite dizajni, Roomers Bar e vlerësuar, spa poshtë dhe kuzhina sensuale e Burbank. Një shtëpi ku dita dhe nata lihen me qëllim të përzihen — krijimtaria dhe fantazia stimulojnë shqisat.`
        },
        facts: [{
            value: `116`,
            label: {
                en: `Rooms & suites`,
                de: `Zimmer & Suiten`,
                gr: `Δωμάτια & σουίτες`,
                sq: `Dhoma & suite`
            }
        }, {
            value: `Burbank`,
            label: {
                en: `Restaurant`,
                de: `Restaurant`,
                gr: `Εστιατόριο`,
                sq: `Restorant`
            }
        }, {
            value: `Spa`,
            label: {
                en: `& Roomers Bar`,
                de: `& Roomers Bar`,
                gr: `& Roomers Bar`,
                sq: `& Roomers Bar`
            }
        }],
        highlights: [{
            title: {
                en: `The award-winning Roomers Bar`,
                de: `Die preisgekrönte Roomers Bar`,
                gr: `Το βραβευμένο Roomers Bar`,
                sq: `Roomers Bar e vlerësuar`
            },
            text: {
                en: `The bar that made the name — cocktails with a sense of theatre.`,
                de: `Die Bar, die den Namen prägte — Cocktails mit Theater.`,
                gr: `Το μπαρ που έφτιαξε το όνομα — κοκτέιλ με θεατρικότητα.`,
                sq: `Bari që krijoi emrin — koktej me teatralitet.`
            }
        }, {
            title: {
                en: `Burbank`,
                de: `Burbank`,
                gr: `Burbank`,
                sq: `Burbank`
            },
            text: {
                en: `Sensual cooking in a room built for long evenings.`,
                de: `Sinnliche Küche in einem Raum für lange Abende.`,
                gr: `Αισθησιακή κουζίνα σε έναν χώρο για μεγάλα βράδια.`,
                sq: `Kuzhinë sensuale në një sallë për mbrëmje të gjata.`
            }
        }, {
            title: {
                en: `Day turning into night`,
                de: `Der Tag wird zur Nacht`,
                gr: `Η μέρα γίνεται νύχτα`,
                sq: `Dita bëhet natë`
            },
            text: {
                en: `Spa and gym below, bar and kitchen above — the hours blur on purpose.`,
                de: `Spa und Gym unten, Bar und Küche oben — die Stunden verschwimmen mit Absicht.`,
                gr: `Spa και gym κάτω, μπαρ και κουζίνα πάνω — οι ώρες συγχωνεύονται σκόπιμα.`,
                sq: `Spa dhe palestër poshtë, bar dhe kuzhinë lart — orët përzihen me qëllim.`
            }
        }],
        gallery: [`${$}/2024/08/roomers-frankfurt-teaser-1.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-02.jpg`, `${$}/2020/12/roomers-frankfurt-spa.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-03.jpg`, `${$}/2020/10/2204-roomers-frankfurt-rooms-komfort-02.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-05.jpg`, `${$}/2020/12/roomers-frankfurt-meeting-event-1.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-07-1.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-08.jpg`, `${$}/2020/09/roomers-frankfurt-kachel-09.jpg`],
        bookingUrl: `https://www.roomers-hotels.com/frankfurt-central/`,
        websiteUrl: `https://www.roomers-hotels.com/frankfurt-central/`,
        phone: `+49 69 2713420`,
        phoneHref: `tel:+49692713420`,
        email: `central@roomers-hotels.com`
    }, {
        slug: `roomers-frankfurt-parkview`,
        destination: `germany`,
        brand: `Roomers`,
        name: `Roomers Frankfurt ParkView`,
        place: {
            en: `Frankfurt am Main`,
            de: `Frankfurt am Main`,
            gr: `Φρανκφούρτη`,
            sq: `Frankfurt am Main`
        },
        tagline: {
            en: `The newest address — eighteen floors above the city.`,
            de: `Die neueste Adresse — achtzehn Etagen über der Stadt.`,
            gr: `Η νεότερη διεύθυνση — δεκαοκτώ όροφοι πάνω από την πόλη.`,
            sq: `Adresa më e re — tetëmbëdhjetë kate mbi qytet.`
        },
        description: {
            en: `Roomers’ newest Frankfurt house, part of The Luxury Collection. Golden Phoenix for modern Chinese cooking by The Duc Ngo, a spa and gym on the eighteenth floor, Bar Oneseven and a lobby bar made for arriving and staying. More still to come.`,
            de: `Das neueste Haus von Roomers in Frankfurt, Teil von The Luxury Collection. Golden Phoenix für moderne chinesische Küche von The Duc Ngo, Spa und Gym in der 18. Etage, die Bar Oneseven und eine Lobby Bar zum Ankommen und Bleiben. Mehr kommt noch.`,
            gr: `Το νεότερο σπίτι του Roomers στη Φρανκφούρτη, μέρος του The Luxury Collection. Golden Phoenix για μοντέρνα κινέζικη κουζίνα από τον The Duc Ngo, spa και gym στον 18ο όροφο, Bar Oneseven και ένα lobby bar για να φτάσεις και να μείνεις.`,
            sq: `Shtëpia më e re e Roomers në Frankfurt, pjesë e The Luxury Collection. Golden Phoenix për kuzhinë moderne kineze nga The Duc Ngo, spa dhe palestër në katin e tetëmbëdhjetë, Bar Oneseven dhe një lobby bar për të mbërritur e për të qëndruar.`
        },
        facts: [{
            value: `18`,
            label: {
                en: `Floors of spa & views`,
                de: `Etagen Spa & Aussicht`,
                gr: `Όροφοι spa & θέας`,
                sq: `Kate spa & pamje`
            }
        }, {
            value: `Golden Phoenix`,
            label: {
                en: `Restaurant`,
                de: `Restaurant`,
                gr: `Εστιατόριο`,
                sq: `Restorant`
            }
        }, {
            value: `Oneseven`,
            label: {
                en: `Bar`,
                de: `Bar`,
                gr: `Bar`,
                sq: `Bar`
            }
        }],
        highlights: [{
            title: {
                en: `Golden Phoenix`,
                de: `Golden Phoenix`,
                gr: `Golden Phoenix`,
                sq: `Golden Phoenix`
            },
            text: {
                en: `The Duc Ngo’s modern reading of classic Chinese cooking.`,
                de: `The Duc Ngos moderne Interpretation klassischer chinesischer Küche.`,
                gr: `Η μοντέρνα ανάγνωση του The Duc Ngo στην κλασική κινέζικη κουζίνα.`,
                sq: `Leximi modern i The Duc Ngo për kuzhinën klasike kineze.`
            }
        }, {
            title: {
                en: `Spa on the eighteenth floor`,
                de: `Spa in der 18. Etage`,
                gr: `Spa στον 18ο όροφο`,
                sq: `Spa në katin e tetëmbëdhjetë`
            },
            text: {
                en: `Sauna, jacuzzi, cold plunge, massage treatments and a gym above the city.`,
                de: `Sauna, Jacuzzi, Cold Plunge, Massagen und ein Gym über der Stadt.`,
                gr: `Σάουνα, τζακούζι, cold plunge, μασάζ και gym πάνω από την πόλη.`,
                sq: `Sauna, jacuzzi, cold plunge, masazhe dhe palestër mbi qytet.`
            }
        }, {
            title: {
                en: `Bar Oneseven`,
                de: `Bar Oneseven`,
                gr: `Bar Oneseven`,
                sq: `Bar Oneseven`
            },
            text: {
                en: `Every drink a precise composition, with new perspectives on the city.`,
                de: `Jeder Drink eine präzise Komposition, mit neuen Perspektiven auf die Stadt.`,
                gr: `Κάθε ποτό μια ακριβής σύνθεση, με νέες οπτικές της πόλης.`,
                sq: `Çdo pije një kompozim i saktë, me perspektiva të reja mbi qytetin.`
            }
        }],
        gallery: [`${$}/2024/08/roomers-parkview-teaser.jpg`, `${$}/2026/01/PT-01_entrance.jpg`, `${$}/2026/01/PT-02_lobby-01.jpg`, `${$}/2026/01/master-suite-01.jpg`, `${$}/2026/01/PT-07-restaurant-01.jpg`, `${$}/2026/01/SPA_01.jpg`, `${$}/2026/01/PT_06_bar_03.jpg`, `${$}/2026/01/SPA_02.jpg`, `${$}/2026/01/PT_09_restaurant_03.jpg`],
        bookingUrl: `https://www.roomers-hotels.com/en/frankfurt-parkview/`,
        websiteUrl: `https://www.roomers-hotels.com/en/frankfurt-parkview/`,
        email: `parkview@roomers-hotels.com`
    }, {
        slug: `roomers-albanian-riviera`,
        destination: `albania`,
        brand: `Roomers`,
        name: `Roomers Albanian Riviera`,
        place: {
            en: `Himarë, Albanian Riviera`,
            de: `Himarë, Albanische Riviera`,
            gr: `Χιμάρα, Αλβανική Ριβιέρα`,
            sq: `Himarë, Riviera Shqiptare`
        },
        tagline: {
            en: `Luxury suites and villas above the Ionian.`,
            de: `Luxuriöse Suiten und Villen über dem Ionischen Meer.`,
            gr: `Πολυτελείς σουίτες και βίλες πάνω από το Ιόνιο.`,
            sq: `Suita dhe vila luksoze mbi Jon.`
        },
        description: {
            en: `Seven luxury suites and villas on the hill above Himarë, each with a wide balcony over the water. Four beaches lie within walking distance, from Maraçi to Potam. Booked direct, hosted personally.`,
            de: `Sieben luxuriöse Suiten und Villen auf dem Hügel über Himarë, jede mit breitem Balkon über dem Wasser. Vier Strände sind zu Fuß erreichbar, von Maraçi bis Potam. Direkt gebucht, persönlich geführt.`,
            gr: `Επτά πολυτελείς σουίτες και βίλες στον λόφο πάνω από τη Χιμάρα, καθεμία με φαρδύ μπαλκόνι πάνω από το νερό. Τέσσερις παραλίες σε απόσταση με τα πόδια, από το Maraçi έως το Potam. Απευθείας κράτηση, προσωπική φιλοξενία.`,
            sq: `Shtatë suita dhe vila luksoze në kodrën mbi Himarë, secila me ballkon të gjerë mbi ujë. Katër plazhe në këmbë, nga Maraçi te Potami. Rezervim direkt, mikpritje personale.`
        },
        facts: [{
            value: `7`,
            label: {
                en: `Suites & villas`,
                de: `Suiten & Villen`,
                gr: `Σουίτες & βίλες`,
                sq: `Suita & vila`
            }
        }, {
            value: `4`,
            label: {
                en: `Beaches on foot`,
                de: `Strände zu Fuß`,
                gr: `Παραλίες με τα πόδια`,
                sq: `Plazhe në këmbë`
            }
        }, {
            value: `Luxury`,
            label: {
                en: `Boutique stays`,
                de: `Boutique-Aufenthalt`,
                gr: `Boutique διαμονή`,
                sq: `Qëndrim boutique`
            }
        }],
        highlights: [{
            title: {
                en: `Balconies over the Ionian`,
                de: `Balkone über dem Ionischen Meer`,
                gr: `Μπαλκόνια πάνω από το Ιόνιο`,
                sq: `Ballkone mbi Jon`
            },
            text: {
                en: `Sweeping sea views from every suite and villa, best at golden hour.`,
                de: `Weiter Meerblick aus jeder Suite und Villa, am schönsten zur goldenen Stunde.`,
                gr: `Πανοραμική θέα στη θάλασσα από κάθε σουίτα και βίλα, ιδανικά στο ηλιοβασίλεμα.`,
                sq: `Pamje e gjerë deti nga çdo suitë dhe vilë, më e bukur në perëndim.`
            }
        }, {
            title: {
                en: `Four beaches on foot`,
                de: `Vier Strände zu Fuß`,
                gr: `Τέσσερις παραλίες με τα πόδια`,
                sq: `Katër plazhe në këmbë`
            },
            text: {
                en: `Clear pebbled coves within walking distance — an early swim before breakfast.`,
                de: `Klare Kieselbuchten in Gehweite — ein früher Sprung ins Meer vor dem Frühstück.`,
                gr: `Καθαροί όρμοι με βότσαλο σε απόσταση με τα πόδια — μια πρωινή βουτιά πριν το πρωινό.`,
                sq: `Gjire të kthjellëta me zhavorr në këmbë — një notim herët para mëngjesit.`
            }
        }, {
            title: {
                en: `Quiet luxury`,
                de: `Stiller Luxus`,
                gr: `Διακριτική πολυτέλεια`,
                sq: `Luks i qetë`
            },
            text: {
                en: `Considered interiors, premium linen and personal hosting by the Roomers team.`,
                de: `Durchdachte Interiors, hochwertige Bettwäsche und persönliche Betreuung durch das Roomers Team.`,
                gr: `Προσεγμένοι εσωτερικοί χώροι, premium λευκά είδη και προσωπική φιλοξενία από την ομάδα Roomers.`,
                sq: `Interiere të menduara, çarçafë premium dhe mikpritje personale nga ekipi Roomers.`
            }
        }],
        gallery: [`${rh}/Hosting-1599907884845241508/original/82613a72-ee7e-4c80-bd3f-faf886fb80e3.jpeg`, `${rh}/Hosting-1599907884845241508/original/0e30e88d-3c0e-426f-a958-6fdada15c700.jpeg`, `${rh}/Hosting-1606484399597387280/original/7b237c29-2540-40e4-aaa4-1e3242a4a5e1.jpeg`, `${rh}/Hosting-1599907884845241508/original/5af862f7-9716-4558-a6be-3f2d32363752.jpeg`, `${rh}/Hosting-1606484399597387280/original/b4773cc4-1927-474e-bac9-0a6fbdac9dd9.jpeg`, `${rh}/Hosting-1606783238042769248/original/2595d7f9-3a61-4367-8155-73c0f91d4cc3.jpeg`, `${rh}/Hosting-1606487442614467956/original/36f61aac-b138-42d7-a287-05ea4a6f79fc.jpeg`, `${rh}/Hosting-1606783238042769248/original/e2c1e7cb-0b02-4d51-9d2a-9123864853ec.jpeg`, `${rh}/Hosting-1606490987054106581/original/da31a1b1-e066-4986-b549-cf6d8e2d3c94.jpeg`, `${rh}/Hosting-1606487442614467956/original/dda61439-011a-4936-9a0c-defbf3924806.jpeg`],
        bookingUrl: `https://www.booking.com/Share-L6Odj5H`,
        websiteUrl: `https://roumershimara.com/`,
        phone: `+30 698 978 7742`,
        phoneHref: `tel:+306989787742`
    }, {
        slug: `gekko-house-frankfurt`,
        destination: `germany`,
        brand: `Gekko House`,
        name: `Gekko House Frankfurt`,
        place: {
            en: `Gallus, Frankfurt am Main`,
            de: `Gallus, Frankfurt am Main`,
            gr: `Gallus, Φρανκφούρτη`,
            sq: `Gallus, Frankfurt`
        },
        tagline: {
            en: `An urban design hotel with a rooftop over the skyline.`,
            de: `Ein urbanes Designhotel mit Rooftop über der Skyline.`,
            gr: `Ένα urban design ξενοδοχείο με rooftop πάνω από τον ορίζοντα της πόλης.`,
            sq: `Një hotel urban dizajni me tarracë mbi horizontin e qytetit.`
        },
        description: {
            en: `A hotel for individualists, business travellers, artists and curious minds — a meeting place for globals and locals. 128 rooms with raw concrete, warm light and characterful design, the Chicago Williams BBQ downstairs and the Chicago Roof bar above it all. Part of Marriott’s Tribute Portfolio.`,
            de: `Ein Hotel für Individualisten, Geschäftsreisende, Künstler und neugierige Köpfe — ein Treffpunkt für Globals und Locals. 128 Zimmer mit rohem Beton, warmem Licht und eigenwilligem Design, unten das Chicago Williams BBQ, oben die Chicago Roof Bar. Teil des Tribute Portfolio von Marriott.`,
            gr: `Ένα ξενοδοχείο για ατομικιστές, επαγγελματίες ταξιδιώτες, καλλιτέχνες και περίεργα μυαλά — σημείο συνάντησης για ταξιδιώτες και ντόπιους. 128 δωμάτια με εμφανές μπετόν, ζεστό φως και χαρακτήρα, το Chicago Williams BBQ στο ισόγειο και το Chicago Roof bar στην κορυφή. Μέλος του Tribute Portfolio της Marriott.`,
            sq: `Një hotel për individualistë, udhëtarë biznesi, artistë dhe mendje kurioze — vend takimi për të huaj dhe vendas. 128 dhoma me beton të papërpunuar, dritë të ngrohtë dhe dizajn me karakter, Chicago Williams BBQ poshtë dhe bari Chicago Roof sipër. Pjesë e Tribute Portfolio të Marriott.`
        },
        facts: [{
            value: `128`,
            label: {
                en: `Rooms & suites`,
                de: `Zimmer & Suiten`,
                gr: `Δωμάτια & σουίτες`,
                sq: `Dhoma & suita`
            }
        }, {
            value: `BBQ`,
            label: {
                en: `Chicago Williams`,
                de: `Chicago Williams`,
                gr: `Chicago Williams`,
                sq: `Chicago Williams`
            }
        }, {
            value: `Roof`,
            label: {
                en: `Rooftop bar`,
                de: `Rooftop Bar`,
                gr: `Rooftop bar`,
                sq: `Bar në tarracë`
            }
        }],
        highlights: [{
            title: {
                en: `Urban design rooms`,
                de: `Urbane Designzimmer`,
                gr: `Urban design δωμάτια`,
                sq: `Dhoma me dizajn urban`
            },
            text: {
                en: `Concrete, warm light and statement lamps — from Superior rooms to Junior Suites.`,
                de: `Beton, warmes Licht und markante Leuchten — von Superior Zimmern bis zur Junior Suite.`,
                gr: `Μπετόν, ζεστό φως και εντυπωσιακά φωτιστικά — από Superior δωμάτια έως Junior Suites.`,
                sq: `Beton, dritë e ngrohtë dhe llamba me karakter — nga dhomat Superior te Junior Suites.`
            }
        }, {
            title: {
                en: `Chicago Williams & Chicago Roof`,
                de: `Chicago Williams & Chicago Roof`,
                gr: `Chicago Williams & Chicago Roof`,
                sq: `Chicago Williams & Chicago Roof`
            },
            text: {
                en: `Smoked BBQ in the restaurant, sundowners on the rooftop above Frankfurt.`,
                de: `Geräuchertes BBQ im Restaurant, Sundowner auf dem Dach über Frankfurt.`,
                gr: `Καπνιστό BBQ στο εστιατόριο, ποτό στο ηλιοβασίλεμα στην ταράτσα πάνω από τη Φρανκφούρτη.`,
                sq: `BBQ i tymosur në restorant, pije në perëndim në tarracën mbi Frankfurt.`
            }
        }, {
            title: {
                en: `Central and connected`,
                de: `Zentral und gut angebunden`,
                gr: `Κεντρικό και καλά συνδεδεμένο`,
                sq: `Qendror dhe i lidhur mirë`
            },
            text: {
                en: `Mainzer Landstraße, close to the trade fair, the banking district and the main station.`,
                de: `Mainzer Landstraße, nah an Messe, Bankenviertel und Hauptbahnhof.`,
                gr: `Mainzer Landstraße, κοντά στην έκθεση, στο τραπεζικό κέντρο και στον κεντρικό σταθμό.`,
                sq: `Mainzer Landstraße, pranë panairit, lagjes bankare dhe stacionit qendror.`
            }
        }],
        gallery: [`https://www.gekko-house.com/wp-content/uploads/2020/01/gekkohouse-frankfurt-premiumcomfort-01.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-superior-room-01.jpg`, `https://www.gekko-house.com/wp-content/uploads/2024/06/2406-chicago-williams-rooftop-27.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-lobby-06.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-superior-comfort-room-05.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-chicagowilliams-restaurant-12.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-junior-suite-02.jpg`, `https://www.gekko-house.com/wp-content/uploads/2020/02/gekkohouse-frankfurt-fronview-09.jpg`],
        bookingUrl: `https://www.marriott.com/reservation/availabilitySearch.mi?propertyCode=FRATX`,
        dateParams: [`fromDate`, `toDate`],
        dateFmt: `us`,
        websiteUrl: `https://www.gekko-house.com/en/`,
        phone: `+49 69 299143 0`,
        phoneHref: `tel:+496929914300`,
        email: `frankfurt@gekko-house.com`
    }, {
        slug: `the-pure-frankfurt`,
        destination: `germany`,
        brand: `The Pure`,
        name: `The Pure Frankfurt`,
        place: {
            en: `Bahnhofsviertel, Frankfurt am Main`,
            de: `Bahnhofsviertel, Frankfurt am Main`,
            gr: `Bahnhofsviertel, Φρανκφούρτη`,
            sq: `Bahnhofsviertel, Frankfurt`
        },
        tagline: {
            en: `Frankfurt’s first design hotel — fifty rooms and a lot of heart.`,
            de: `Frankfurts erstes Designhotel — fünfzig Zimmer und viel Herz.`,
            gr: `Το πρώτο design ξενοδοχείο της Φρανκφούρτης — πενήντα δωμάτια και πολλή καρδιά.`,
            sq: `Hoteli i parë i dizajnit në Frankfurt — pesëdhjetë dhoma dhe shumë zemër.`
        },
        description: {
            en: `A privately run Member of Design Hotels set in a lovingly restored 19th-century industrial building. Since 2005, The Pure has been a timeless, charming place to land in Frankfurt — arrive as a guest, leave as a friend. One minute from the main station, five from the trade fair.`,
            de: `Ein privat geführtes Member of Design Hotels in einem liebevoll restaurierten Industriegebäude aus dem 19. Jahrhundert. Seit 2005 ist The Pure ein zeitloser, charmanter Ort in Frankfurt — als Gast kommen, als Freund gehen. Eine Minute zum Hauptbahnhof, fünf zur Messe.`,
            gr: `Ένα ιδιωτικό Member of Design Hotels σε ένα προσεγμένα ανακαινισμένο βιομηχανικό κτίριο του 19ου αιώνα. Από το 2005 το The Pure είναι ένα διαχρονικό, γοητευτικό σπίτι στη Φρανκφούρτη — έρχεσαι ως επισκέπτης, φεύγεις ως φίλος. Ένα λεπτό από τον κεντρικό σταθμό, πέντε από την έκθεση.`,
            sq: `Një Member of Design Hotels i drejtuar privatisht, në një ndërtesë industriale të shekullit XIX të restauruar me kujdes. Që nga 2005, The Pure është një vend i përjetshëm dhe plot sharm në Frankfurt — vjen si mysafir, ikën si mik. Një minutë nga stacioni qendror, pesë nga panairi.`
        },
        facts: [{
            value: `50`,
            label: {
                en: `Rooms`,
                de: `Zimmer`,
                gr: `Δωμάτια`,
                sq: `Dhoma`
            }
        }, {
            value: `2005`,
            label: {
                en: `Since`,
                de: `Seit`,
                gr: `Από`,
                sq: `Që nga`
            }
        }, {
            value: `1 min`,
            label: {
                en: `to the main station`,
                de: `zum Hauptbahnhof`,
                gr: `από τον κεντρικό σταθμό`,
                sq: `deri në stacionin qendror`
            }
        }],
        highlights: [{
            title: {
                en: `Member of Design Hotels`,
                de: `Member of Design Hotels`,
                gr: `Member of Design Hotels`,
                sq: `Member of Design Hotels`
            },
            text: {
                en: `Bright, calm rooms — some with balconies looking over Frankfurt.`,
                de: `Helle, ruhige Zimmer — manche mit Balkon und Blick über Frankfurt.`,
                gr: `Φωτεινά, ήρεμα δωμάτια — κάποια με μπαλκόνι και θέα στη Φρανκφούρτη.`,
                sq: `Dhoma të ndritshme e të qeta — disa me ballkon mbi Frankfurt.`
            }
        }, {
            title: {
                en: `Always included`,
                de: `Immer mit drin`,
                gr: `Πάντα περιλαμβάνονται`,
                sq: `Gjithmonë të përfshira`
            },
            text: {
                en: `Air conditioning, Wi-Fi, Marshall speakers, a 24-hour gym and sauna, and the candy bar.`,
                de: `Klimaanlage, Internet, Marshall Speaker, 24h Gym und Sauna sowie die Candy Bar.`,
                gr: `Κλιματισμός, Wi-Fi, ηχεία Marshall, γυμναστήριο και σάουνα 24ώρου και candy bar.`,
                sq: `Klimë, Wi-Fi, altoparlantë Marshall, palestër dhe saunë 24 orë dhe candy bar.`
            }
        }, {
            title: {
                en: `Art in the lobby`,
                de: `Kunst in der Lobby`,
                gr: `Τέχνη στο λόμπι`,
                sq: `Art në holl`
            },
            text: {
                en: `Floor-to-ceiling poster art inspired by guests’ own notes on what home means.`,
                de: `Plakatkunst vom Boden bis zur Decke, inspiriert von den Notizen der Gäste zum Thema Heimat.`,
                gr: `Αφίσες από το πάτωμα ως το ταβάνι, εμπνευσμένες από σημειώσεις επισκεπτών για το τι σημαίνει σπίτι.`,
                sq: `Art posterash nga dyshemeja te tavani, frymëzuar nga shënimet e mysafirëve për shtëpinë.`
            }
        }],
        gallery: [`https://www.the-pure.de/wp-content/uploads/2023/01/the-pure_frankfurt_facade_01-3840x2971.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/01/the-pure_frankfurt_rooms_14-2560x1707.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/10/2309-the-pure-75-02.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/10/2309-the-pure-113-02.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/01/the-pure_frankfurt_patio_02-1-2560x1707.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/01/the-pure_frankfurt_rooms_15-2560x1707.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/01/the-pure_frankfurt_rooms_01-2560x1707.jpg`, `https://www.the-pure.de/wp-content/uploads/2023/10/2309-the-pure-58.jpg`],
        bookingUrl: `https://be.synxis.com/?Hotel=12085&Chain=5154&config=Pure_SBE&theme=Pure_SBE&locale=en-US`,
        dateParams: [`arrive`, `depart`],
        websiteUrl: `https://www.the-pure.de/en/`,
        phone: `+49 69 7104570`,
        phoneHref: `tel:+49697104570`,
        email: `info@the-pure.de`

    }, {
        slug: `villa-tahiana-koh-phangan`,
        destination: `thailand`,
        brand: `TaHiana`,
        name: `Villa TaHiana`,
        place: {
            en: `Haad Tian, Koh Phangan`,
            de: `Haad Tian, Koh Phangan`,
            gr: `Haad Tian, Κο Πάνγκαν`,
            sq: `Haad Tian, Koh Phangan`
        },
        tagline: {
            en: `Your home by the ocean — private pool, four bedrooms, sea views.`,
            de: `Ihr Zuhause am Ozean — privater Pool, vier Zimmer, Meerblick.`,
            gr: `Το σπίτι σας δίπλα στον ωκεανό — ιδιωτική πισίνα, τέσσερα δωμάτια, θέα στη θάλασσα.`,
            sq: `Shtëpia jote pranë oqeanit — pishinë private, katër dhoma, pamje deti.`
        },
        description: {
            en: `A modern 200 m² private villa built in 2019 in Haad Tian, a 300-metre walk from the beach. Four bedrooms with sea views, a private outdoor pool, garden and terrace, plus air-conditioned comfort, fast Wi-Fi and a fully equipped kitchen — made for families and groups who want a peaceful island stay near the best beaches.`,
            de: `Eine moderne, 2019 erbaute Privatvilla mit 200 m² in Haad Tian, nur 300 Meter vom Strand entfernt. Vier Schlafzimmer mit Meerblick, privater Außenpool, Garten und Terrasse, dazu klimatisierter Komfort, schnelles WLAN und eine voll ausgestattete Küche — für Familien und Gruppen, die einen ruhigen Inselaufenthalt nahe der besten Strände suchen.`,
            gr: `Μια μοντέρνα ιδιωτική βίλα 200 m², χτισμένη το 2019 στο Haad Tian, 300 μέτρα από την παραλία. Τέσσερα υπνοδωμάτια με θέα στη θάλασσα, ιδιωτική εξωτερική πισίνα, κήπος και βεράντα, με κλιματισμό, γρήγορο WiFi και πλήρως εξοπλισμένη κουζίνα — για οικογένειες και παρέες που θέλουν μια ήσυχη διαμονή κοντά στις καλύτερες παραλίες.`,
            sq: `Një vilë moderne private 200 m², ndërtuar në 2019 në Haad Tian, 300 metra nga plazhi. Katër dhoma me pamje deti, pishinë e jashtme private, kopsht dhe tarracë, me ajër të kondicionuar, WiFi të shpejtë dhe kuzhinë plotësisht të pajisur — për familje dhe grupe që duan një qëndrim të qetë pranë plazheve më të mira.`
        },
        facts: [{
            value: `4`,
            label: {
                en: `Bedrooms`,
                de: `Schlafzimmer`,
                gr: `Υπνοδωμάτια`,
                sq: `Dhoma gjumi`
            }
        }, {
            value: `200 m²`,
            label: {
                en: `of living space`,
                de: `Wohnfläche`,
                gr: `επιφάνεια`,
                sq: `sipërfaqe`
            }
        }, {
            value: `Pool`,
            label: {
                en: `& sunset terrace`,
                de: `& Sonnenterrasse`,
                gr: `& βεράντα ηλιοβασιλέματος`,
                sq: `& tarracë perëndimi`
            }
        }],
        highlights: [{
            title: {
                en: `Two minutes to the sand`,
                de: `Zwei Minuten zum Sand`,
                gr: `Δύο λεπτά από την άμμο`,
                sq: `Dy minuta nga rëra`
            },
            text: {
                en: `Haad Tian Beach is a 300-metre walk; Salad Beach is 500 metres further.`,
                de: `Der Haad-Tian-Strand ist 300 Meter entfernt, Salad Beach 500 Meter.`,
                gr: `Η παραλία Haad Tian απέχει 300 μέτρα, η Salad Beach 500 μέτρα.`,
                sq: `Plazhi Haad Tian është 300 metra larg, Salad Beach 500 metra.`
            }
        }, {
            title: {
                en: `Private pool & upper terrace`,
                de: `Privater Pool & obere Terrasse`,
                gr: `Ιδιωτική πισίνα & πάνω βεράντα`,
                sq: `Pishinë private & tarracë e sipërme`
            },
            text: {
                en: `Panoramic sunset views over the water, morning to night.`,
                de: `Panoramische Sonnenuntergänge über dem Wasser, von morgens bis abends.`,
                gr: `Πανοραμικά ηλιοβασιλέματα πάνω από το νερό, από το πρωί ως το βράδυ.`,
                sq: `Perëndime panoramike mbi ujë, nga mëngjesi deri në mbrëmje.`
            }
        }, {
            title: {
                en: `A concierge for the island`,
                de: `Ein Concierge für die Insel`,
                gr: `Ένας concierge για το νησί`,
                sq: `Një concierge për ishullin`
            },
            text: {
                en: `Scooters and cars, daily cleaning, boat trips and private chefs — all arranged for you.`,
                de: `Roller und Autos, tägliche Reinigung, Bootstouren und Private Chefs — alles für Sie organisiert.`,
                gr: `Σκούτερ και αυτοκίνητα, καθημερινό καθάρισμα, βόλτες με βάρκα και ιδιωτικοί σεφ — τα οργανώνουμε όλα για εσάς.`,
                sq: `Skuterë dhe makina, pastrim ditor, udhëtime me varkë dhe kuzhinierë privatë — të gjitha organizohen për ju.`
            }
        }],
        gallery: [`https://framerusercontent.com/images/LxqaANh74ihEQ5VZyqFPjQM2ZjU.jpeg`, `https://framerusercontent.com/images/T4jpPPObINdyRFt1Ex9M6uCfpA.jpeg`, `https://framerusercontent.com/images/ADItpdqwlYTMENRNtZswn9zRTt0.jpeg`, `https://framerusercontent.com/images/aaX3bMNSou1gqUbwo0RerO5pwtI.jpeg`, `https://framerusercontent.com/images/ncJWhlMmxhxQLxc9ly4c9mlcFx0.jpeg`, `https://framerusercontent.com/images/IVBRYV4yfcXgHBmrtIXjaOoW430.jpeg`, `https://framerusercontent.com/images/0hP88gM2PN7YoNTzqg3ElWXoyJY.jpeg`, `https://framerusercontent.com/images/Z3FDVQYWcDWcuPGT9xin4yYgz4.jpg`, `https://framerusercontent.com/images/bV89QKKE5LwbfKQ0YMM3k9M9bBw.jpeg`, `https://framerusercontent.com/images/suaDDZ2Bvem7hTXe9wOxLiRivww.jpg`],
        bookingUrl: `https://villa-tahiana.com/#contact`,
        websiteUrl: `https://villa-tahiana.com`,
        phone: `+66 82 205 5433`,
        phoneHref: `tel:+66822055433`,
        email: `contact@villa-tahiana.com`
    }],
    oh = [{
        quote: `Roomers hotels are the true rebels of our industry.`,
        source: `Iain Ainsworth`
    }, {
        quote: `The unseen pulse of the city — that’s Roomers.`,
        source: `Roomers guest`
    }, {
        quote: `A place to be.`,
        source: `Journal Frankfurt`
    }, {
        quote: `An address of luxurious inspiration.`,
        source: `AHGZ`
    }, {
        quote: `Roomers is a hotel that will live long in the memory after even the shortest of stays.`,
        source: `Open Skies`
    }, {
        quote: `The most talked-about hotel in town.`,
        source: `Falstaff`
    }],
    sh = e => String(e || ``).toLowerCase().replace(/[^a-z0-9]/g, ``);

function ch(e) {
    return `/` + sh(e)
}

function lh(e) {
    let t = sh(e);
    return ah.find(e => sh(e.slug) === t)
}

function uh(e) {
    return ih.find(t => t.id === e)
}

function dh({
    title: e,
    children: t
}) {
    return (0, S.jsxs)(`div`, {
        children: [(0, S.jsx)(`h3`, {
            className: `label-caps text-ochre`,
            children: e
        }), (0, S.jsx)(`div`, {
            className: `mt-5 space-y-2.5`,
            children: t
        })]
    })
}
var fh = `block text-[14px] text-onyx/65 transition-colors duration-300 hover:text-ochre`;

function ph() {
    let {
        dict: e,
        t
    } = Nf(), n = new Date().getFullYear();
    return (0, S.jsxs)(`footer`, {
        className: `border-t border-onyx/10 bg-[hsl(var(--sand))]`,
        children: [(0, S.jsx)(`div`, {
            className: `wrap py-16 lg:py-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-12 lg:grid-cols-[1.4fr_2fr_1fr_1.2fr]`,
                children: [(0, S.jsxs)(`div`, {
                    children: [(0, S.jsx)(Qm, {
                        noTag: !0
                    }), (0, S.jsx)(`span`, {
                        className: `footer-tag`,
                        children: e.brand_sub
                    }), (0, S.jsx)(`p`, {
                        className: `mt-6 max-w-xs text-[14px] leading-relaxed text-onyx/60`,
                        children: e.footer_blurb
                    }), (0, S.jsxs)(`div`, {
                        className: `mt-6 flex items-center gap-4`,
                        children: [(0, S.jsx)(`a`, {
                            href: Of.instagram,
                            target: `_blank`,
                            rel: `noopener`,
                            "aria-label": `Instagram`,
                            className: `grid h-10 w-10 place-items-center border border-onyx/20 text-onyx/70 transition-colors duration-300 hover:border-ochre hover:text-ochre`,
                            children: (0, S.jsx)(Xf, {
                                className: `h-4 w-4`
                            })
                        }), (0, S.jsx)(`a`, {
                            href: Of.facebook,
                            target: `_blank`,
                            rel: `noopener`,
                            "aria-label": `Facebook`,
                            className: `grid h-10 w-10 place-items-center border border-onyx/20 text-onyx/70 transition-colors duration-300 hover:border-ochre hover:text-ochre`,
                            children: (0, S.jsx)(Jf, {
                                className: `h-4 w-4`
                            })
                        })]
                    })]
                }), (0, S.jsx)(dh, {
                    title: e.nav_collection,
                    children: (0, S.jsx)(`ul`, {
                        className: `grid gap-2.5 sm:grid-cols-2`,
                        children: ah.map(e => (0, S.jsx)(`li`, {
                            children: (0, S.jsx)(N, {
                                to: ch(e.slug),
                                className: fh,
                                children: e.name
                            })
                        }, e.slug))
                    })
                }), (0, S.jsxs)(dh, {
                    title: e.footer_services,
                    children: [(0, S.jsxs)(`a`, {
                        href: kf.management,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `${fh.replace(`block `,``)} flex items-center gap-1.5`,
                        children: [e.svc1_title, (0, S.jsx)(Hf, {
                            className: `h-3.5 w-3.5`
                        })]
                    }), (0, S.jsx)(N, {
                        to: `/#services`,
                        className: fh,
                        children: e.svc2_title
                    }), (0, S.jsx)(N, {
                        to: `/#services`,
                        className: fh,
                        children: e.svc3_title
                    })]
                }), (0, S.jsxs)(dh, {
                    title: e.footer_contact,
                    children: [(0, S.jsx)(`a`, {
                        href: kf.phoneHref,
                        className: fh,
                        children: kf.phone
                    }), (0, S.jsx)(`a`, {
                        href: `mailto:${kf.email}`,
                        className: fh,
                        children: kf.email
                    }), (0, S.jsx)(`a`, {
                        href: Of.whatsapp,
                        target: `_blank`,
                        rel: `noopener`,
                        className: fh,
                        children: `WhatsApp`
                    }), (0, S.jsx)(`p`, {
                        className: `text-[14px] text-onyx/45`,
                        children: e.footer_destinations
                    }), (0, S.jsx)(`p`, {
                        className: `pt-2 text-[13px] leading-relaxed text-onyx/40`,
                        children: t({
                            en: `Each property keeps its own house style and its own booking desk.`,
                            de: `Jedes Objekt behält seinen eigenen Stil und seine eigene Buchung.`,
                            gr: `Κάθε κατάλυμα κρατά το δικό του ύφος και το δικό του τμήμα κρατήσεων.`,
                            sq: `Çdo pronë mban stilin e vet dhe tavolinën e vet të rezervimeve.`
                        })
                    })]
                })]
            })
        }), (0, S.jsx)(`div`, {
            className: `border-t border-onyx/10`,
            children: (0, S.jsxs)(`div`, {
                className: `wrap flex flex-col gap-3 py-6 text-[12px] text-onyx/45 sm:flex-row sm:items-center sm:justify-between`,
                children: [(0, S.jsx)(`span`, {
                    children: e.footer_rights.replace(`2026`, String(n))
                }), (0, S.jsx)(N, {
                    to: `/privacy`,
                    className: `transition-colors duration-300 hover:text-ochre`,
                    children: t({
                        en: `Privacy & cookies`,
                        de: `Datenschutz & Cookies`,
                        gr: `Απόρρητο & cookies`,
                        sq: `Privatësia & cookies`
                    })
                }), (0, S.jsx)(`a`, {
                    href: kf.credit,
                    target: `_blank`,
                    rel: `noopener`,
                    className: `transition-colors duration-300 hover:text-ochre`,
                    children: e.footer_credit
                })]
            })
        })]
    })
}
var mh = `font-display display-md text-onyx transition-opacity duration-300 hover:opacity-55`;

function hh({
    open: e,
    onClose: t
}) {
    let {
        dict: n,
        t: r
    } = Nf(), i = Yt();
    return (0, x.useEffect)(() => {
        e && t()
    }, [i.pathname]), (0, x.useEffect)(() => {
        if (!e) return;
        let n = document.documentElement,
            r = n.style.overflow;
        n.style.overflow = `hidden`;
        let i = e => {
            e.key === `Escape` && t()
        };
        return document.addEventListener(`keydown`, i), () => {
            n.style.overflow = r, document.removeEventListener(`keydown`, i)
        }
    }, [e, t]), e ? (0, S.jsx)(`div`, {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": n.nav_menu,
        className: `fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-alabaster`,
        children: (0, S.jsxs)(`div`, {
            className: `flex min-h-[100svh] flex-col`,
            children: [(0, S.jsxs)(`div`, {
                className: `wrap flex items-center justify-between py-5`,
                children: [(0, S.jsx)(`span`, {
                    className: `text-[10px] uppercase tracking-[0.4em] text-ochre`,
                    children: n.nav_menu
                }), (0, S.jsxs)(`button`, {
                    type: `button`,
                    onClick: t,
                    "aria-label": n.nav_close,
                    className: `flex min-h-11 items-center gap-2.5 px-1 text-[11px] uppercase tracking-[0.22em] text-onyx transition-opacity duration-300 hover:opacity-55`,
                    children: [(0, S.jsx)(`span`, {
                        children: n.nav_close
                    }), (0, S.jsx)(ip, {
                        className: `h-4 w-4`
                    })]
                })]
            }), (0, S.jsxs)(`div`, {
                className: `wrap flex-1 pb-12 pt-6`,
                children: [(0, S.jsxs)(`nav`, {
                    className: `flex flex-col gap-1`,
                    children: [(0, S.jsx)(N, {
                        to: `/collection`,
                        className: mh,
                        children: n.nav_collection
                    }), (0, S.jsx)(N, {
                        to: `/#destinations`,
                        className: mh,
                        children: n.nav_destinations
                    }), (0, S.jsx)(N, {
                        to: `/#services`,
                        className: mh,
                        children: n.nav_services
                    }), (0, S.jsx)(N, {
                        to: `/contact`,
                        className: mh,
                        children: n.nav_contact
                    })]
                }), (0, S.jsx)(`div`, {
                    className: `mt-14 grid gap-10 border-t border-onyx/10 pt-10 sm:grid-cols-2 lg:grid-cols-4`,
                    children: ih.map(e => (0, S.jsxs)(`div`, {
                        children: [(0, S.jsx)(`span`, {
                            className: `label-caps text-ochre`,
                            children: r(e.country)
                        }), (0, S.jsx)(`p`, {
                            className: `mt-1.5 font-display display-md text-onyx`,
                            children: r(e.name)
                        }), (0, S.jsx)(`ul`, {
                            className: `mt-4 space-y-2`,
                            children: ah.filter(t => t.destination === e.id).map(e => (0, S.jsx)(`li`, {
                                children: (0, S.jsx)(N, {
                                    to: ch(e.slug),
                                    onClick: t,
                                    className: `text-[14px] text-onyx/65 transition-colors duration-300 hover:text-ochre`,
                                    children: e.name
                                })
                            }, e.slug))
                        })]
                    }, e.id))
                })]
            }), (0, S.jsxs)(`div`, {
                className: `wrap flex flex-wrap items-center justify-between gap-4 border-t border-onyx/10 py-6`,
                children: [(0, S.jsx)(`a`, {
                    href: kf.phoneHref,
                    className: `text-[13px] text-onyx/70 hover:text-ochre`,
                    children: kf.phone
                }), (0, S.jsxs)(`span`, {
                    className: `cm-social cm-social-inline`,
                    children: [(0, S.jsx)(`a`, {
                        href: Of.instagram,
                        target: `_blank`,
                        rel: `noopener`,
                        "aria-label": `Instagram`,
                        children: (0, S.jsx)(Xf, {
                            className: `cm-ico`
                        })
                    }), (0, S.jsx)(`a`, {
                        href: Of.facebook,
                        target: `_blank`,
                        rel: `noopener`,
                        "aria-label": `Facebook`,
                        children: (0, S.jsx)(Jf, {
                            className: `cm-ico`
                        })
                    })]
                }), (0, S.jsxs)(`a`, {
                    href: Of.whatsapp,
                    target: `_blank`,
                    rel: `noopener`,
                    className: `inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ochre`,
                    children: [n.contact_whatsapp, (0, S.jsx)(Hf, {
                        className: `h-3.5 w-3.5`
                    })]
                })]
            })]
        })
    }) : null
}

function gh() {
    let e = (0, x.useRef)(null),
        t = (0, x.useRef)(null);
    return (0, x.useEffect)(() => {
        let n = window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,
            r = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
        if (!n || r) return;
        let i = e.current,
            a = t.current;
        if (!i || !a) return;
        document.documentElement.classList.add(`has-custom-cursor`);
        let o = window.innerWidth / 2,
            s = window.innerHeight / 2,
            c = o,
            l = s,
            u = 0,
            d = !1,
            f = e => {
                o = e.clientX, s = e.clientY, i.style.transform = `translate3d(${o}px, ${s}px, 0) translate(-50%, -50%)`;
                let t = !!(e.target instanceof Element && e.target.closest(`a, button, select, input, textarea, [role="button"]`));
                t !== d && (d = t, a.dataset.hover = d ? `true` : `false`)
            },
            p = () => {
                c += (o - c) * .16, l += (s - l) * .16, a.style.transform = `translate3d(${c}px, ${l}px, 0) translate(-50%, -50%)`, u = window.requestAnimationFrame(p)
            };
        return window.addEventListener(`mousemove`, f, {
            passive: !0
        }), u = window.requestAnimationFrame(p), () => {
            window.removeEventListener(`mousemove`, f), window.cancelAnimationFrame(u), document.documentElement.classList.remove(`has-custom-cursor`)
        }
    }, []), (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(`div`, {
            ref: e,
            className: `cursor-dot`,
            "aria-hidden": `true`
        }), (0, S.jsx)(`div`, {
            ref: t,
            className: `cursor-ring`,
            "aria-hidden": `true`,
            "data-hover": `false`
        })]
    })
}

function _h() {
    let [e, t] = (0, x.useState)(!1);
    return (0, S.jsx)(Mf, {
        children: (0, S.jsxs)(Dr, {
            reducedMotion: `user`,
            children: [(0, S.jsxs)(`div`, {
                className: `flex min-h-[100svh] flex-col`,
                children: [(0, S.jsx)(th, {
                    onOpenMenu: () => t(!0)
                }), (0, S.jsx)(`main`, {
                    className: `flex-1`,
                    children: (0, S.jsx)(Cn, {})
                }), (0, S.jsx)(ph, {})]
            }), (0, S.jsx)(hh, {
                open: e,
                onClose: () => t(!1)
            }), (0, S.jsx)(gh, {}), (0, S.jsx)(CookieBar, {})]
        })
    })
}

function vh() {
    let {
        dict: e
    } = Nf(), t = wf(), [n, r] = (0, x.useState)(0);
    return (0, x.useEffect)(() => {
        if (t) return;
        let e = window.setInterval(() => {
            r(e => (e + 1) % ih.length)
        }, 7e3);
        return () => window.clearInterval(e)
    }, [t]), (0, S.jsxs)(`section`, {
        className: `hero-home isolate`,
        children: [(0, S.jsxs)(`div`, {
            className: `absolute inset-0 -z-10 overflow-hidden`,
            children: [ih.map((e, t) => (0, S.jsx)(Xm, {
                src: e.image,
                alt: ``,
                className: `absolute inset-0 h-full w-full object-cover transition-opacity duration-1800 ease-calm`,
                style: {
                    opacity: +(t === n)
                },
                fittingType: `fill`,
                loading: t === 0 ? `eager` : `lazy`
            }, e.id)), (0, S.jsx)(`div`, {
                className: `absolute inset-0`,
                style: {
                    background: `linear-gradient(to top, hsl(var(--alabaster) / 0.94) 0%, hsl(var(--alabaster) / 0.72) 24%, hsl(var(--alabaster) / 0.30) 52%, hsl(var(--alabaster) / 0.10) 78%, hsl(var(--alabaster) / 0.30) 100%)`
                }
            })]
        }), (0, S.jsxs)(`div`, {
            className: `wrap hero-inner`,
            children: [(0, S.jsx)(`span`, {
                className: `eyebrow eyebrow-none animate-veil`,
                children: e.hero_eyebrow
            }), (0, S.jsx)(`h1`, {
                className: `hero-title mt-5 max-w-4xl font-display text-balance text-onyx`,
                children: e.hero_title
            }), (0, S.jsx)(`p`, {
                className: `hero-lede lede mt-5 max-w-2xl text-pretty text-onyx/75`,
                children: e.hero_sub
            }), (0, S.jsxs)(`div`, {
                className: `hero-ctas mt-7 flex flex-wrap items-center gap-4`,
                children: [(0, S.jsxs)(N, {
                    to: `/collection`,
                    className: `group inline-flex min-h-12 items-center gap-3 bg-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre`,
                    children: [e.hero_cta1, (0, S.jsx)(Hf, {
                        className: `h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                    })]
                }), (0, S.jsx)(N, {
                    to: `/contact`,
                    className: `inline-flex min-h-12 items-center border border-onyx/40 px-7 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:border-onyx hover:bg-onyx hover:text-alabaster`,
                    children: e.hero_cta2
                })]
            }), (0, S.jsx)(`div`, {
                className: `hero-bar-wrap`,
                children: (0, S.jsx)(kh, {
                    className: `hero-book`
                })
            })]
        })]
    })
}
var yh = e => e < 10 ? `0${e}` : `${e}`,
    bh = e => `${e.getFullYear()}-${yh(e.getMonth()+1)}-${yh(e.getDate())}`;

function xh(e) {
    let t = new Date(e);
    return t.setHours(0, 0, 0, 0), t
}

function Sh(e, t) {
    return !!e && !!t && e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate()
}

function Ch(e, t) {
    let n = new Date(e);
    return n.setDate(n.getDate() + t), n
}

function wh(e, t) {
    return new Intl.DateTimeFormat(t, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    }).format(e)
}

function Th(e, t) {
    let n = new Intl.DateTimeFormat(t, {
        month: `long`,
        year: `numeric`
    }).format(e);
    return n.charAt(0).toUpperCase() + n.slice(1)
}

function Eh(e) {
    let t = new Intl.DateTimeFormat(e, {
        weekday: `short`
    });
    return Array.from({
        length: 7
    }, (e, n) => t.format(new Date(2023, 0, 1 + n)).slice(0, 2))
}

function Dh({
    value: e,
    min: t,
    onSelect: n,
    onClear: r
}) {
    let {
        dict: i,
        locale: a
    } = Nf(), o = xh(new Date), s = t ? xh(t) : o, [c, l] = (0, x.useState)(() => new Date((e || o).getFullYear(), (e || o).getMonth(), 1)), u = c.getFullYear(), d = c.getMonth(), f = new Date(u, d, 1).getDay(), p = new Date(u, d + 1, 0).getDate(), m = Array.from({
        length: f
    }, () => null).concat(Array.from({
        length: p
    }, (e, t) => new Date(u, d, t + 1)));
    return (0, S.jsxs)(`div`, {
        className: `border border-onyx/12 bg-alabaster p-4`,
        children: [(0, S.jsxs)(`div`, {
            className: `flex items-center justify-between`,
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                "aria-label": i.bk_prev,
                onClick: () => l(new Date(u, d - 1, 1)),
                className: `grid h-9 w-9 place-items-center text-onyx/60 transition-colors duration-300 hover:text-ochre`,
                children: (0, S.jsx)(Kf, {
                    className: `h-4 w-4`
                })
            }), (0, S.jsx)(`span`, {
                className: `font-display text-[16px] tracking-wide text-onyx`,
                children: Th(c, a)
            }), (0, S.jsx)(`button`, {
                type: `button`,
                "aria-label": i.bk_next,
                onClick: () => l(new Date(u, d + 1, 1)),
                className: `grid h-9 w-9 place-items-center text-onyx/60 transition-colors duration-300 hover:text-ochre`,
                children: (0, S.jsx)(qf, {
                    className: `h-4 w-4`
                })
            })]
        }), (0, S.jsxs)(`div`, {
            className: `mt-3 grid grid-cols-7 gap-y-1`,
            children: [Eh(a).map((e, t) => (0, S.jsx)(`span`, {
                className: `py-1 text-center text-[10px] uppercase tracking-widest text-onyx/35`,
                children: e
            }, t)), m.map((t, r) => {
                if (!t) return (0, S.jsx)(`span`, {}, `empty-${r}`);
                let i = t < s,
                    a = Sh(t, e),
                    c = Sh(t, o);
                return (0, S.jsx)(`button`, {
                    type: `button`,
                    "data-date": bh(t),
                    disabled: i,
                    onClick: () => n(t),
                    className: [`mx-auto grid h-9 w-9 place-items-center text-[13px] transition-colors duration-200`, i ? `cursor-not-allowed text-onyx/20` : a ? `bg-onyx text-alabaster` : `text-onyx hover:bg-onyx/[0.06]`, !a && c ? `underline decoration-ochre underline-offset-4` : ``].join(` `),
                    children: t.getDate()
                }, bh(t))
            })]
        }), (0, S.jsxs)(`div`, {
            className: `mt-3 flex items-center justify-between border-t border-onyx/10 pt-3`,
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                onClick: r,
                className: `text-[11px] uppercase tracking-[0.2em] text-onyx/50 transition-colors duration-300 hover:text-ochre`,
                children: i.bk_clear
            }), (0, S.jsx)(`button`, {
                type: `button`,
                disabled: o < s,
                onClick: () => n(o),
                className: `text-[11px] uppercase tracking-[0.2em] text-ochre transition-opacity duration-300 hover:opacity-65 disabled:opacity-30`,
                children: i.bk_today
            })]
        })]
    })
}

function Oh({
    label: e,
    value: t,
    min: n,
    onChange: r,
    id: i,
    compact: a = !1
}) {
    let {
        locale: o
    } = Nf(), [s, c] = (0, x.useState)(!1), l = (0, x.useRef)(null);
    return (0, x.useEffect)(() => {
        if (!s) return;
        let e = e => {
                l.current && !l.current.contains(e.target) && c(!1)
            },
            t = e => {
                e.key === `Escape` && c(!1)
            };
        return document.addEventListener(`click`, e), document.addEventListener(`keydown`, t), () => {
            document.removeEventListener(`click`, e), document.removeEventListener(`keydown`, t)
        }
    }, [s]), (0, S.jsxs)(`div`, {
        ref: l,
        className: `relative flex-1`,
        children: [(0, S.jsxs)(`button`, {
            type: `button`,
            id: i,
            "aria-haspopup": `dialog`,
            "aria-expanded": s,
            onClick: () => c(e => !e),
            className: `flex w-full items-center gap-3 text-left transition-colors duration-300 ${a?`py-3 hover:text-ochre`:`px-5 py-4 hover:bg-onyx/[0.03] sm:px-6`}`,
            children: [(0, S.jsx)(Uf, {
                className: `h-4 w-4 shrink-0 text-ochre`
            }), (0, S.jsxs)(`span`, {
                className: `min-w-0`,
                children: [(0, S.jsx)(`span`, {
                    className: `block text-[10px] uppercase tracking-[0.26em] text-onyx/40`,
                    children: e
                }), (0, S.jsx)(`span`, {
                    className: `mt-1 block truncate text-[15px] text-onyx`,
                    children: t ? wh(t, o) : `—`
                })]
            })]
        }), s && (0, S.jsx)(`div`, {
            className: `z-40 mt-2 max-h-[72svh] overflow-y-auto overscroll-contain sm:absolute sm:left-0 sm:top-full sm:mt-3 sm:w-[19.5rem] sm:max-h-none sm:overflow-visible`,
            children: (0, S.jsx)(Dh, {
                value: t,
                min: n,
                onSelect: e => {
                    r(e), c(!1)
                },
                onClear: () => {
                    r(null), c(!1)
                }
            })
        })]
    })
}

function kh({
    id: e = `booking`,
    lockedSlug: t = null,
    className: n = ``
}) {
    let {
        dict: r,
        t: i
    } = Nf(), [a, o] = (0, x.useState)(t || ``), [s, c] = (0, x.useState)(null), [l, u] = (0, x.useState)(null), [d, f] = (0, x.useState)(``), p = (0, x.useMemo)(() => xh(new Date), []), m = a ? lh(a) : null;
    return (0, S.jsxs)(`form`, {
        id: e,
        onSubmit: e => {
            if (e.preventDefault(), !m) {
                f(r.bk_need_property);
                return
            }
            if (!s || !l) {
                f(r.bk_need_dates);
                return
            }
            f(``);
            let t = new URL(m.bookingUrl);
            if (m.dateParams !== !1) {
                let [dn, dt] = m.dateParams || [`checkin`, `checkout`], fm = d => m.dateFmt === `us` ? `${yh(d.getMonth()+1)}/${yh(d.getDate())}/${d.getFullYear()}` : bh(d);
                t.searchParams.set(dn, fm(s)), t.searchParams.set(dt, fm(l))
            }
            window.open(t.toString(), `_blank`, `noopener`)
        },
        className: `border border-onyx/12 bg-alabaster ${n}`,
        children: [(0, S.jsxs)(`div`, {
            className: `grid divide-y divide-onyx/10 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:divide-x lg:divide-y-0`,
            children: [(0, S.jsxs)(`div`, {
                className: `px-5 py-4 sm:px-6`,
                children: [(0, S.jsx)(`span`, {
                    className: `block text-[10px] uppercase tracking-[0.26em] text-onyx/40`,
                    children: r.bk_property
                }), t ? (0, S.jsx)(`span`, {
                    className: `mt-1.5 block truncate text-[16px] text-onyx`,
                    children: m?.name
                }) : (0, S.jsxs)(`div`, {
                    className: `relative mt-1.5 flex items-center`,
                    children: [(0, S.jsxs)(`select`, {
                        value: a,
                        onChange: e => {
                            o(e.target.value), f(``)
                        },
                        "aria-label": r.bk_property,
                        className: `w-full appearance-none truncate bg-transparent pr-6 text-[16px] text-onyx focus:outline-none [&>option]:bg-alabaster [&>option]:text-onyx [&>optgroup]:bg-alabaster`,
                        children: [(0, S.jsx)(`option`, {
                            value: ``,
                            children: r.bk_any
                        }), ih.map(e => (0, S.jsx)(`optgroup`, {
                            label: i(e.name),
                            children: ah.filter(t => t.destination === e.id).map(e => (0, S.jsx)(`option`, {
                                value: e.slug,
                                children: e.name
                            }, e.slug))
                        }, e.id))]
                    }), (0, S.jsx)(Gf, {
                        className: `pointer-events-none absolute right-0 h-4 w-4 text-ochre`
                    })]
                })]
            }), (0, S.jsx)(Oh, {
                id: `booking-checkin`,
                label: r.bk_checkin,
                value: s,
                min: p,
                onChange: e => {
                    c(e), f(``), e && l && l <= e && u(Ch(e, 1))
                }
            }), (0, S.jsx)(Oh, {
                id: `booking-checkout`,
                label: r.bk_checkout,
                value: l,
                min: Ch(s || p, 1),
                onChange: e => {
                    u(e), f(``)
                }
            }), (0, S.jsxs)(`button`, {
                type: `submit`,
                className: `group flex items-center justify-between gap-4 bg-onyx px-6 py-5 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre`,
                children: [r.bk_search, (0, S.jsx)(Vf, {
                    className: `h-4 w-4 transition-transform duration-500 group-hover:translate-x-1`
                })]
            })]
        }), d && (0, S.jsx)(`p`, {
            role: `status`,
            className: `border-t border-ochre/30 bg-ochre/[0.06] px-5 py-3 text-[13px] text-ochre sm:px-6`,
            children: d
        })]
    })
}

function Ah({
    children: e,
    delay: t = 0,
    y: n = 20,
    duration: r = .7,
    className: i = ``
}) {
    return wf() ? (0, S.jsx)(`div`, {
        className: i,
        children: e
    }) : (0, S.jsx)(Cf.div, {
        className: i,
        initial: {
            opacity: 0,
            y: n
        },
        whileInView: {
            opacity: 1,
            y: 0
        },
        viewport: {
            once: !0,
            margin: `0px 0px -60px 0px`
        },
        transition: {
            duration: r,
            delay: t,
            ease: [.22, 1, .36, 1]
        },
        children: e
    })
}

function jh({
    id: e,
    className: t = ``,
    inner: n = `wrap`,
    children: r
}) {
    return (0, S.jsx)(`section`, {
        id: e,
        className: Mm(`py-20 sm:py-28`, t),
        children: (0, S.jsx)(`div`, {
            className: n,
            children: r
        })
    })
}

function Mh() {
    let {
        dict: e,
        t
    } = Nf();
    return (0, S.jsxs)(jh, {
        id: `destinations`,
        className: `bg-[hsl(var(--sand))]`,
        children: [(0, S.jsxs)(Ah, {
            children: [(0, S.jsx)(`span`, {
                className: `eyebrow`,
                children: e.dest_eyebrow
            }), (0, S.jsx)(`h2`, {
                className: `mt-5 max-w-2xl font-display display-xl text-balance text-onyx`,
                children: e.dest_title
            }), (0, S.jsx)(`p`, {
                className: `lede mt-5 max-w-2xl text-onyx/65`,
                children: e.dest_lede
            })]
        }), (0, S.jsx)(`div`, {
            className: `mt-14 grid gap-8 lg:grid-cols-3 lg:gap-6`,
            children: ih.map((n, r) => {
                let i = ah.filter(e => e.destination === n.id).length;
                return (0, S.jsx)(Ah, {
                    delay: r * .08,
                    children: (0, S.jsxs)(N, {
                        to: `/collection?destination=${n.id}`,
                        className: `group block bg-alabaster`,
                        children: [(0, S.jsx)(`div`, {
                            className: `frame aspect-[4/3]`,
                            children: (0, S.jsx)(Xm, {
                                src: n.image,
                                alt: t(n.name),
                                className: `h-full w-full object-cover transition-transform duration-1400 ease-calm group-hover:scale-[1.05]`,
                                fittingType: `fill`,
                                loading: `lazy`
                            })
                        }), (0, S.jsxs)(`div`, {
                            className: `p-6`,
                            children: [(0, S.jsx)(`span`, {
                                className: `label-caps text-ochre`,
                                children: t(n.country)
                            }), (0, S.jsx)(`h3`, {
                                className: `mt-2.5 font-display display-md text-onyx`,
                                children: t(n.name)
                            }), (0, S.jsx)(`p`, {
                                className: `mt-3 text-[14px] leading-relaxed text-onyx/60`,
                                children: t(n.blurb)
                            }), (0, S.jsxs)(`span`, {
                                className: `mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-onyx/55 transition-colors duration-300 group-hover:text-ochre`,
                                children: [i, ` `, i === 1 ? e.coll_property : e.coll_properties, (0, S.jsx)(Hf, {
                                    className: `h-3.5 w-3.5`
                                })]
                            })]
                        })]
                    })
                }, n.id)
            })
        })]
    })
}

function Nh({
    property: e,
    priority: t = !1
}) {
    let {
        dict: n,
        t: r
    } = Nf(), i = uh(e.destination);
    return (0, S.jsxs)(N, {
        to: ch(e.slug),
        className: `group block`,
        "aria-label": `${e.name} — ${n.coll_view}`,
        children: [(0, S.jsx)(`div`, {
            className: `frame aspect-[4/5]`,
            children: (0, S.jsx)(Xm, {
                src: e.gallery[0],
                alt: `${e.name}, ${r(e.place)}`,
                className: `h-full w-full object-cover transition-transform duration-1400 ease-calm group-hover:scale-[1.05]`,
                loading: t ? `eager` : `lazy`,
                fittingType: `fill`
            })
        }), (0, S.jsxs)(`div`, {
            className: `flex items-start justify-between gap-4 pt-5`,
            children: [(0, S.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, S.jsx)(`span`, {
                    className: `label-caps text-ochre`,
                    children: r(i.country)
                }), (0, S.jsx)(`h3`, {
                    className: `mt-2 font-display display-md text-onyx`,
                    children: e.name
                }), (0, S.jsx)(`p`, {
                    className: `mt-1.5 text-[13px] text-onyx/50`,
                    children: r(e.place)
                })]
            }), (0, S.jsx)(Hf, {
                className: `mt-1 h-4 w-4 shrink-0 text-onyx/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ochre`
            })]
        }), (0, S.jsx)(`p`, {
            className: `mt-3 max-w-sm text-[14px] leading-relaxed text-onyx/60`,
            children: r(e.tagline)
        }), (0, S.jsx)(`div`, {
            className: `mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-onyx/10 pt-3.5`,
            children: e.facts.map(e => (0, S.jsxs)(`span`, {
                className: `text-[12px] text-onyx/50`,
                children: [(0, S.jsx)(`span`, {
                    className: `text-onyx`,
                    children: e.value
                }), ` `, r(e.label)]
            }, e.value + r(e.label)))
        })]
    })
}
var Ph = [`casa-gekko-mykonos`, `roomers-baden-baden`, `roomers-frankfurt-parkview`, `roomers-albanian-riviera`];

function Fh() {
    let {
        dict: e
    } = Nf(), t = Ph.map(lh).filter(Boolean);
    return (0, S.jsxs)(jh, {
        id: `collection`,
        className: `border-t border-onyx/10`,
        children: [(0, S.jsxs)(Ah, {
            className: `flex flex-wrap items-end justify-between gap-6`,
            children: [(0, S.jsxs)(`div`, {
                className: `max-w-2xl`,
                children: [(0, S.jsx)(`span`, {
                    className: `eyebrow`,
                    children: e.coll_eyebrow
                }), (0, S.jsx)(`h2`, {
                    className: `mt-5 font-display display-xl text-balance text-onyx`,
                    children: e.coll_title
                }), (0, S.jsx)(`p`, {
                    className: `lede mt-5 text-onyx/65`,
                    children: e.coll_lede
                })]
            }), (0, S.jsxs)(N, {
                to: `/collection`,
                className: `group inline-flex min-h-12 items-center gap-3 border border-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:bg-onyx hover:text-alabaster`,
                children: [e.prop_back, (0, S.jsx)(Hf, {
                    className: `h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                })]
            })]
        }), (0, S.jsx)(`div`, {
            className: `mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4`,
            children: t.map((e, t) => (0, S.jsx)(Ah, {
                delay: t * .06,
                children: (0, S.jsx)(Nh, {
                    property: e,
                    priority: t < 2
                })
            }, e.slug))
        })]
    })
}

function Ih() {
    let {
        dict: e
    } = Nf(), t = [{
        title: e.svc1_title,
        desc: e.svc1_desc,
        cta: e.svc1_cta,
        href: kf.management
    }, {
        title: e.svc2_title,
        desc: e.svc2_desc
    }, {
        title: e.svc3_title,
        desc: e.svc3_desc
    }];
    return (0, S.jsxs)(jh, {
        id: `services`,
        className: `border-t border-onyx/10`,
        children: [(0, S.jsxs)(Ah, {
            className: `max-w-3xl`,
            children: [(0, S.jsx)(`span`, {
                className: `eyebrow`,
                children: e.svc_eyebrow
            }), (0, S.jsx)(`h2`, {
                className: `mt-5 font-display display-xl text-balance text-onyx`,
                children: e.svc_title
            })]
        }), (0, S.jsx)(`div`, {
            className: `mt-14 grid gap-10 border-t border-onyx/12 pt-10 md:grid-cols-3 md:gap-12`,
            children: t.map((e, t) => (0, S.jsxs)(Ah, {
                delay: t * .08,
                children: [(0, S.jsxs)(`span`, {
                    className: `font-display text-[1.1rem] text-ochre`,
                    children: [`0`, t + 1]
                }), (0, S.jsx)(`h3`, {
                    className: `mt-4 font-display display-md text-onyx`,
                    children: e.title
                }), (0, S.jsx)(`p`, {
                    className: `mt-4 text-[15px] leading-relaxed text-onyx/60`,
                    children: e.desc
                }), e.href && (0, S.jsxs)(`a`, {
                    href: e.href,
                    target: `_blank`,
                    rel: `noopener`,
                    className: `link-underline mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-ochre`,
                    children: [e.cta, (0, S.jsx)(Hf, {
                        className: `h-4 w-4`
                    })]
                })]
            }, e.title))
        })]
    })
}

function Lh() {
    let {
        dict: e
    } = Nf(), t = [...oh, ...oh];
    return (0, S.jsxs)(`section`, {
        "aria-label": e.press_title,
        className: `border-y border-onyx/10 py-16 lg:py-20`,
        children: [(0, S.jsxs)(`div`, {
            className: `wrap`,
            children: [(0, S.jsx)(`span`, {
                className: `eyebrow`,
                children: e.press_eyebrow
            }), (0, S.jsx)(`h2`, {
                className: `mt-5 font-display display-lg text-onyx`,
                children: e.press_title
            })]
        }), (0, S.jsx)(`div`, {
            className: `relative mt-10 overflow-hidden`,
            children: (0, S.jsx)(`div`, {
                className: `flex w-max animate-marquee gap-4 pr-4`,
                children: t.map((e, t) => (0, S.jsxs)(`figure`, {
                    className: `flex w-[19rem] shrink-0 flex-col justify-between border border-onyx/12 bg-alabaster p-6 sm:w-[24rem]`,
                    children: [(0, S.jsx)(np, {
                        className: `h-4 w-4 text-ochre`
                    }), (0, S.jsxs)(`blockquote`, {
                        className: `mt-4 font-display text-[1.15rem] leading-snug text-onyx`,
                        children: [`“`, e.quote, `”`]
                    }), (0, S.jsx)(`figcaption`, {
                        className: `mt-5 text-[11px] uppercase tracking-[0.2em] text-onyx/45`,
                        children: e.source
                    })]
                }, `${e.source}-${t}`))
            })
        })]
    })
}

function Rh() {
    let {
        dict: e
    } = Nf();
    return (0, S.jsx)(jh, {
        className: `border-t border-onyx/10 bg-onyx text-alabaster`,
        children: (0, S.jsxs)(`div`, {
            className: `grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20`,
            children: [(0, S.jsxs)(Ah, {
                children: [(0, S.jsx)(`span`, {
                    className: `eyebrow text-ochre-soft`,
                    children: e.contact_eyebrow
                }), (0, S.jsx)(`h2`, {
                    className: `mt-5 font-display display-xl text-balance text-alabaster`,
                    children: e.contact_title
                }), (0, S.jsx)(`p`, {
                    className: `lede mt-5 max-w-xl text-alabaster/65`,
                    children: e.contact_lede
                })]
            }), (0, S.jsxs)(Ah, {
                delay: .08,
                className: `flex flex-col gap-3`,
                children: [(0, S.jsxs)(`a`, {
                    href: kf.phoneHref,
                    className: `group flex items-center justify-between border border-alabaster/20 px-6 py-5 transition-colors duration-500 hover:border-alabaster`,
                    children: [(0, S.jsxs)(`span`, {
                        className: `inline-flex items-center gap-3 text-[13px] tracking-wide`,
                        children: [(0, S.jsx)(tp, {
                            className: `h-4 w-4 text-ochre-soft`
                        }), kf.phone]
                    }), (0, S.jsx)(Hf, {
                        className: `h-4 w-4 text-alabaster/50 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                    })]
                }), (0, S.jsxs)(`a`, {
                    href: `mailto:${kf.email}`,
                    className: `group flex items-center justify-between border border-alabaster/20 px-6 py-5 transition-colors duration-500 hover:border-alabaster`,
                    children: [(0, S.jsxs)(`span`, {
                        className: `inline-flex items-center gap-3 text-[13px] tracking-wide`,
                        children: [(0, S.jsx)(Qf, {
                            className: `h-4 w-4 text-ochre-soft`
                        }), kf.email]
                    }), (0, S.jsx)(Hf, {
                        className: `h-4 w-4 text-alabaster/50 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                    })]
                }), (0, S.jsxs)(`div`, {
                    className: `flex flex-wrap gap-3`,
                    children: [(0, S.jsx)(`a`, {
                        href: Of.whatsapp,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `inline-flex min-h-12 items-center bg-alabaster px-6 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:bg-ochre hover:text-alabaster`,
                        children: e.contact_whatsapp
                    }), (0, S.jsx)(N, {
                        to: `/contact`,
                        className: `inline-flex min-h-12 items-center border border-alabaster/30 px-6 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-alabaster hover:text-onyx`,
                        children: e.nav_contact
                    })]
                })]
            })]
        })
    })
}

function zh() {
    let {
        dict: e
    } = Nf();
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(vh, {}), (0, S.jsx)(Mh, {}), (0, S.jsx)(Fh, {}), (0, S.jsx)(Ih, {}), (0, S.jsx)(Lh, {}), (0, S.jsx)(Rh, {})]
    })
}

function Bh({
    eyebrow: e,
    title: t,
    lede: n,
    children: r
}) {
    return (0, S.jsx)(`section`, {
        className: `border-b border-onyx/10 pb-14 pt-20 sm:pb-16 sm:pt-24`,
        children: (0, S.jsxs)(`div`, {
            className: `wrap`,
            children: [(0, S.jsx)(`span`, {
                className: `eyebrow`,
                children: e
            }), (0, S.jsx)(`h1`, {
                className: `mt-6 max-w-4xl font-display display-xl text-balance text-onyx`,
                children: t
            }), n && (0, S.jsx)(`p`, {
                className: `lede mt-5 max-w-2xl text-pretty text-onyx/65`,
                children: n
            }), r]
        })
    })
}

function Vh() {
    let {
        dict: e,
        t
    } = Nf(), [n, r] = Gn(), i = n.get(`destination`), a = ih.some(e => e.id === i) ? i : null, o = (0, x.useMemo)(() => {
        let e = a ? ah.filter(e => e.destination === a) : ah;
        return ih.map(t => ({
            destination: t,
            properties: e.filter(e => e.destination === t.id)
        })).filter(e => e.properties.length > 0)
    }, [a]), s = e => {
        r(e ? {
            destination: e
        } : {})
    };
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(Bh, {
            eyebrow: e.coll_eyebrow,
            title: e.coll_title,
            lede: e.coll_lede
        }), (0, S.jsx)(`section`, {
            className: `py-12 sm:py-14`,
            children: (0, S.jsxs)(`div`, {
                className: `wrap`,
                children: [(0, S.jsx)(kh, {}), (0, S.jsxs)(`div`, {
                    className: `no-scrollbar -mx-5 mt-10 flex snap-x items-center gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0`,
                    children: [(0, S.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => s(null),
                        "aria-pressed": !a,
                        className: `min-h-11 shrink-0 snap-start border px-5 text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 ${a?`border-onyx/20 text-onyx/60 hover:border-onyx hover:text-onyx`:`border-onyx bg-onyx text-alabaster`}`,
                        children: [e.coll_all, ` · `, ah.length]
                    }), ih.map(e => {
                        let n = ah.filter(t => t.destination === e.id).length,
                            r = a === e.id;
                        return (0, S.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => s(e.id),
                            "aria-pressed": r,
                            className: `min-h-11 shrink-0 snap-start border px-5 text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 ${r?`border-onyx bg-onyx text-alabaster`:`border-onyx/20 text-onyx/60 hover:border-onyx hover:text-onyx`}`,
                            children: [t(e.name), ` · `, n]
                        }, e.id)
                    })]
                })]
            })
        }), o.map((n, r) => (0, S.jsxs)(jh, {
            id: r === 0 ? `collection-list` : void 0,
            className: r === 0 ? `pt-4` : `border-t border-onyx/10`,
            children: [(0, S.jsxs)(Ah, {
                className: `flex items-end justify-between gap-6 border-b border-onyx/12 pb-5`,
                children: [(0, S.jsxs)(`div`, {
                    children: [(0, S.jsx)(`span`, {
                        className: `label-caps text-ochre`,
                        children: t(n.destination.country)
                    }), (0, S.jsx)(`h2`, {
                        className: `mt-2.5 font-display display-lg text-onyx`,
                        children: t(n.destination.name)
                    })]
                }), (0, S.jsxs)(`span`, {
                    className: `text-[11px] uppercase tracking-[0.2em] text-onyx/40`,
                    children: [n.properties.length, ` `, n.properties.length === 1 ? e.coll_property : e.coll_properties]
                })]
            }), (0, S.jsx)(`div`, {
                className: `mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3`,
                children: n.properties.map((e, t) => (0, S.jsx)(Ah, {
                    delay: t * .05,
                    children: (0, S.jsx)(Nh, {
                        property: e,
                        priority: r === 0 && t < 2
                    })
                }, e.slug))
            })]
        }, n.destination.id)), o.length === 0 && (0, S.jsx)(`div`, {
            className: `wrap py-20`,
            children: (0, S.jsx)(`p`, {
                className: `text-onyx/60`,
                children: e.coll_empty
            })
        })]
    })
}
var Hh = globalThis.__B44_DB__ || {
        auth: {
            isAuthenticated: async () => !1,
            me: async () => null
        },
        entities: new Proxy({}, {
            get: () => ({
                filter: async () => [],
                get: async () => null,
                create: async () => ({}),
                update: async () => ({}),
                delete: async () => ({})
            })
        }),
        integrations: {
            Core: {
                UploadFile: async () => ({
                    file_url: ``
                })
            }
        }
    },
    Uh = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    Wh = [`1`, `2`, `3`, `4`, `5`, `6`, `7+`],
    Gh = `w-full rounded-none border-b border-onyx/20 bg-transparent py-3 text-[16px] text-onyx transition-colors duration-300 placeholder:text-onyx/35 focus:border-ochre focus:outline-none`,
    Kh = `block text-[10px] uppercase tracking-[0.26em] text-onyx/45`;

function qh({
    property: e = null
}) {
    let {
        dict: t,
        lang: n
    } = Nf(), r = xh(new Date), [i, a] = (0, x.useState)({
        name: ``,
        email: ``,
        phone: ``,
        guests: `2`,
        message: ``
    }), [o, s] = (0, x.useState)(null), [c, l] = (0, x.useState)(null), [u, d] = (0, x.useState)(``), [f, p] = (0, x.useState)(`idle`), m = e => t => {
        a(n => ({
            ...n,
            [e]: t.target.value
        })), d(``)
    };
    return f === `done` ? (0, S.jsxs)(`div`, {
        className: `border border-onyx/15 p-8 sm:p-10`,
        children: [(0, S.jsx)(Wf, {
            className: `h-5 w-5 text-ochre`,
            strokeWidth: 1.4
        }), (0, S.jsx)(`h3`, {
            className: `mt-7 font-display display-md text-balance text-onyx`,
            children: t.en_success_title
        }), (0, S.jsx)(`p`, {
            className: `mt-4 text-[15px] leading-relaxed text-onyx/60`,
            children: t.en_success_body
        }), (0, S.jsx)(`button`, {
            type: `button`,
            onClick: () => {
                a({
                    name: ``,
                    email: ``,
                    phone: ``,
                    guests: `2`,
                    message: ``
                }), s(null), l(null), d(``), p(`idle`)
            },
            className: `link-underline mt-9 text-[11px] uppercase tracking-[0.24em] text-ochre`,
            children: t.en_again
        })]
    }) : (0, S.jsxs)(`form`, {
        onSubmit: async r => {
            if (r.preventDefault(), !i.name.trim() || !i.email.trim() || !i.message.trim()) d(t.en_required);
            else if (!Uh.test(i.email.trim())) d(t.en_invalid_email);
            else {
                p(`sending`);
                try {
                    let rsp = await fetch(`https://formsubmit.co/ajax/book@roomerscollection.com`, {
                        method: `POST`,
                        headers: {
                            "Content-Type": `application/json`,
                            Accept: `application/json`
                        },
                        body: JSON.stringify({
                            _subject: `New enquiry — ${e?.name || `Roomers Collection`}`,
                            _template: `table`,
                            _captcha: `false`,
                            _honey: ``,
                            Name: i.name.trim(),
                            email: i.email.trim(),
                            Phone: i.phone.trim() || `—`,
                            Guests: i.guests,
                            Property: e?.name || `Not specified`,
                            "Check-in": o ? bh(o) : `—`,
                            "Check-out": c ? bh(c) : `—`,
                            Language: n,
                            Message: i.message.trim()
                        })
                    });
                    if (!rsp.ok) throw Error(`send failed`);
                    let rj = await rsp.json().catch(() => ({}));
                    if (rj.success === `false` || rj.success === !1) throw Error(`send failed`);
                    p(`done`)
                } catch {
                    p(`idle`), d(t.en_error)
                }
            }
        },
        noValidate: !0,
        className: `border border-onyx/15 p-6 sm:p-8 lg:p-10`,
        children: [(0, S.jsxs)(`div`, {
            className: `grid gap-x-8 gap-y-7 sm:grid-cols-2`,
            children: [(0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`label`, {
                    className: Kh,
                    htmlFor: `enquiry-name`,
                    children: t.en_name
                }), (0, S.jsx)(`input`, {
                    id: `enquiry-name`,
                    name: `name`,
                    autoComplete: `name`,
                    value: i.name,
                    onChange: m(`name`),
                    className: Gh
                })]
            }), (0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`label`, {
                    className: Kh,
                    htmlFor: `enquiry-email`,
                    children: t.en_email
                }), (0, S.jsx)(`input`, {
                    id: `enquiry-email`,
                    name: `email`,
                    type: `email`,
                    inputMode: `email`,
                    autoComplete: `email`,
                    value: i.email,
                    onChange: m(`email`),
                    className: Gh
                })]
            }), (0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`label`, {
                    className: Kh,
                    htmlFor: `enquiry-phone`,
                    children: t.en_phone
                }), (0, S.jsx)(`input`, {
                    id: `enquiry-phone`,
                    name: `phone`,
                    type: `tel`,
                    inputMode: `tel`,
                    autoComplete: `tel`,
                    value: i.phone,
                    onChange: m(`phone`),
                    className: Gh
                })]
            }), (0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`label`, {
                    className: Kh,
                    htmlFor: `enquiry-guests`,
                    children: t.en_guests
                }), (0, S.jsx)(`select`, {
                    id: `enquiry-guests`,
                    name: `guests`,
                    value: i.guests,
                    onChange: m(`guests`),
                    className: `${Gh} appearance-none`,
                    children: Wh.map(e => (0, S.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            })]
        }), (0, S.jsxs)(`div`, {
            className: `mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2`,
            children: [(0, S.jsx)(`div`, {
                className: `border-b border-onyx/20`,
                children: (0, S.jsx)(Oh, {
                    compact: !0,
                    id: `enquiry-checkin`,
                    label: t.bk_checkin,
                    value: o,
                    min: r,
                    onChange: e => {
                        s(e), e && c && c <= e && l(Ch(e, 1))
                    }
                })
            }), (0, S.jsx)(`div`, {
                className: `border-b border-onyx/20`,
                children: (0, S.jsx)(Oh, {
                    compact: !0,
                    id: `enquiry-checkout`,
                    label: t.bk_checkout,
                    value: c,
                    min: Ch(o || r, 1),
                    onChange: l
                })
            })]
        }), (0, S.jsxs)(`div`, {
            className: `mt-8`,
            children: [(0, S.jsx)(`label`, {
                className: Kh,
                htmlFor: `enquiry-message`,
                children: t.en_message
            }), (0, S.jsx)(`textarea`, {
                id: `enquiry-message`,
                name: `message`,
                rows: 4,
                value: i.message,
                onChange: m(`message`),
                placeholder: t.en_message_ph,
                className: `${Gh} resize-none`
            })]
        }), u && (0, S.jsx)(`p`, {
            role: `alert`,
            className: `mt-6 border-l-2 border-ochre pl-3 text-[13px] text-ochre`,
            children: u
        }), (0, S.jsx)(`button`, {
            type: `submit`,
            disabled: f === `sending`,
            className: `group mt-9 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto`,
            children: f === `sending` ? (0, S.jsxs)(S.Fragment, {
                children: [(0, S.jsx)(Zf, {
                    className: `h-4 w-4 animate-spin`
                }), t.en_sending]
            }) : (0, S.jsxs)(S.Fragment, {
                children: [t.en_send, (0, S.jsx)(rp, {
                    className: `h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5`
                })]
            })
        })]
    })
}

function Jh({
    images: e,
    name: t
}) {
    let {
        dict: n
    } = Nf(), [r, i] = (0, x.useState)(0), [a, o] = (0, x.useState)(!1), s = (0, x.useCallback)(t => i(n => (n + t + e.length) % e.length), [e.length]);
    return (0, x.useEffect)(() => {
        if (!a) return;
        let e = document.documentElement,
            t = e.style.overflow;
        e.style.overflow = `hidden`;
        let n = e => {
            e.key === `Escape` && o(!1), e.key === `ArrowRight` && s(1), e.key === `ArrowLeft` && s(-1)
        };
        return document.addEventListener(`keydown`, n), () => {
            e.style.overflow = t, document.removeEventListener(`keydown`, n)
        }
    }, [a, s]), (0, S.jsxs)(`div`, {
        children: [(0, S.jsx)(`button`, {
            type: `button`,
            onClick: () => o(!0),
            className: `frame block aspect-[16/10] w-full cursor-zoom-in`,
            "aria-label": n.prop_gallery,
            children: (0, S.jsx)(Xm, {
                src: e[r],
                alt: `${t} — ${r+1}`,
                className: `h-full w-full object-cover`,
                fittingType: `fill`
            })
        }), e.length > 1 && (0, S.jsx)(`div`, {
            className: `mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6`,
            children: e.map((e, n) => (0, S.jsx)(`button`, {
                type: `button`,
                onClick: () => i(n),
                "aria-label": `${t} — ${n+1}`,
                className: `frame aspect-square transition-opacity duration-500 ${n===r?`ring-1 ring-ochre`:`opacity-60 hover:opacity-100`}`,
                children: (0, S.jsx)(Xm, {
                    src: e,
                    alt: ``,
                    className: `h-full w-full object-cover`,
                    fittingType: `fill`,
                    loading: `lazy`
                })
            }, e))
        }), (0, S.jsx)(`p`, {
            className: `mt-3 text-[12px] text-onyx/40`,
            children: n.prop_gallery_hint
        }), a && (0, S.jsxs)(`div`, {
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": n.prop_gallery,
            className: `fixed inset-0 z-[110] flex flex-col bg-onyx/96 backdrop-blur-sm`,
            children: [(0, S.jsxs)(`div`, {
                className: `flex items-center justify-between px-5 py-4 text-alabaster sm:px-8`,
                children: [(0, S.jsxs)(`span`, {
                    className: `text-[11px] uppercase tracking-[0.24em] text-alabaster/70`,
                    children: [r + 1, ` / `, e.length]
                }), (0, S.jsx)(`button`, {
                    type: `button`,
                    onClick: () => o(!1),
                    "aria-label": n.prop_close,
                    className: `grid h-11 w-11 place-items-center text-alabaster/80 transition-colors duration-300 hover:text-alabaster`,
                    children: (0, S.jsx)(ip, {
                        className: `h-5 w-5`
                    })
                })]
            }), (0, S.jsx)(`div`, {
                className: `relative flex flex-1 items-center justify-center overflow-hidden px-3 pb-3 sm:px-8 sm:pb-8`,
                children: (0, S.jsx)(Xm, {
                    src: e[r],
                    alt: `${t} — ${r+1}`,
                    className: `max-h-full w-auto max-w-full object-contain`,
                    fittingType: `fit`
                })
            }), e.length > 1 && (0, S.jsxs)(`div`, {
                className: `flex items-center justify-center gap-6 pb-6`,
                children: [(0, S.jsx)(`button`, {
                    type: `button`,
                    onClick: () => s(-1),
                    "aria-label": n.prop_prev,
                    className: `grid h-11 w-11 place-items-center border border-alabaster/25 text-alabaster/80 transition-colors duration-300 hover:border-alabaster hover:text-alabaster`,
                    children: (0, S.jsx)(Kf, {
                        className: `h-5 w-5`
                    })
                }), (0, S.jsx)(`button`, {
                    type: `button`,
                    onClick: () => s(1),
                    "aria-label": n.prop_next,
                    className: `grid h-11 w-11 place-items-center border border-alabaster/25 text-alabaster/80 transition-colors duration-300 hover:border-alabaster hover:text-alabaster`,
                    children: (0, S.jsx)(qf, {
                        className: `h-5 w-5`
                    })
                })]
            })]
        })]
    })
}

function Yh() {
    let {
        dict: e
    } = Nf();
    return (0, S.jsx)(jh, {
        className: `pt-32`,
        children: (0, S.jsxs)(`div`, {
            className: `wrap max-w-xl`,
            children: [(0, S.jsx)(`h1`, {
                className: `font-display display-lg text-onyx`,
                children: e.prop_not_found
            }), (0, S.jsxs)(N, {
                to: `/collection`,
                className: `mt-8 inline-flex min-h-12 items-center gap-3 border border-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:bg-onyx hover:text-alabaster`,
                children: [(0, S.jsx)(Bf, {
                    className: `h-4 w-4`
                }), e.prop_not_found_cta]
            })]
        })
    })
}

function Xh() {
    let {
        slug: e
    } = tn(), {
        dict: t,
        t: n
    } = Nf(), r = lh(e);
    if (!r) return (0, S.jsx)(Yh, {});
    let i = uh(r.destination),
        a = ah.filter(e => e.slug !== r.slug).slice(0, 3);
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsxs)(`section`, {
            className: `relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden`,
            children: [(0, S.jsxs)(`div`, {
                className: `absolute inset-0 -z-10`,
                children: [(0, S.jsx)(Xm, {
                    src: r.gallery[0],
                    alt: r.name,
                    className: `h-full w-full object-cover`,
                    fittingType: `fill`
                }), (0, S.jsx)(`div`, {
                    className: `absolute inset-0`,
                    style: {
                        background: `linear-gradient(to top, hsl(var(--alabaster)) 0%, hsl(var(--alabaster) / 0.94) 32%, hsl(var(--alabaster) / 0.5) 62%, hsl(var(--alabaster) / 0.1) 88%)`
                    }
                })]
            }), (0, S.jsxs)(`div`, {
                className: `wrap pb-14 pt-[38svh]`,
                children: [(0, S.jsxs)(`nav`, {
                    className: `flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-onyx/45`,
                    children: [(0, S.jsx)(N, {
                        to: `/collection`,
                        className: `link-underline hover:text-ochre`,
                        children: t.prop_back
                    }), (0, S.jsx)(`span`, {
                        "aria-hidden": `true`,
                        children: `/`
                    }), (0, S.jsx)(`span`, {
                        children: n(i.name)
                    })]
                }), (0, S.jsx)(`span`, {
                    className: `mt-6 block eyebrow eyebrow-none`,
                    children: t.prop_eyebrow
                }), (0, S.jsx)(`h1`, {
                    className: `mt-5 max-w-4xl font-display display-hero text-balance text-onyx`,
                    children: r.name
                }), (0, S.jsxs)(`p`, {
                    className: `mt-4 inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] text-onyx/55`,
                    children: [(0, S.jsx)($f, {
                        className: `h-3.5 w-3.5 text-ochre`
                    }), n(r.place)]
                }), (0, S.jsx)(`p`, {
                    className: `lede mt-6 max-w-2xl text-pretty text-onyx/70`,
                    children: n(r.tagline)
                }), (0, S.jsx)(`div`, {
                    className: `mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-onyx/12 pt-6`,
                    children: r.facts.map(e => (0, S.jsxs)(`div`, {
                        children: [(0, S.jsx)(`span`, {
                            className: `block font-display text-[1.6rem] leading-none text-onyx`,
                            children: e.value
                        }), (0, S.jsx)(`span`, {
                            className: `mt-1.5 block text-[11px] uppercase tracking-[0.2em] text-onyx/50`,
                            children: n(e.label)
                        })]
                    }, e.value + n(e.label)))
                }), (0, S.jsxs)(`div`, {
                    className: `mt-9 flex flex-wrap gap-3`,
                    children: [(0, S.jsxs)(`a`, {
                        href: r.bookingUrl,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `group inline-flex min-h-12 items-center gap-3 bg-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre`,
                        children: [t.prop_book, (0, S.jsx)(Hf, {
                            className: `h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                        })]
                    }), r.websiteUrl && r.websiteUrl !== r.bookingUrl && (0, S.jsxs)(`a`, {
                        href: r.websiteUrl,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `inline-flex min-h-12 items-center gap-3 border border-onyx/30 px-7 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:bg-onyx hover:text-alabaster`,
                        children: [(0, S.jsx)(Yf, {
                            className: `h-4 w-4`
                        }), t.prop_website]
                    })]
                })]
            })]
        }), (0, S.jsx)(`section`, {
            className: `py-14 sm:py-16`,
            children: (0, S.jsx)(`div`, {
                className: `wrap`,
                children: (0, S.jsx)(kh, {
                    lockedSlug: r.slug
                })
            })
        }), (0, S.jsx)(jh, {
            id: `enquiry`,
            className: `border-t border-onyx/10 pt-16 sm:pt-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`,
                children: [(0, S.jsxs)(Ah, {
                    children: [(0, S.jsx)(`span`, {
                        className: `eyebrow`,
                        children: t.en_eyebrow
                    }), (0, S.jsx)(`h2`, {
                        className: `mt-5 font-display display-lg text-balance text-onyx`,
                        children: t.en_title
                    }), (0, S.jsx)(`p`, {
                        className: `mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-onyx/60`,
                        children: t.en_lede
                    }), (0, S.jsxs)(`div`, {
                        className: `mt-9 space-y-4 border-t border-onyx/10 pt-7`,
                        children: [r.phone && (0, S.jsxs)(`a`, {
                            href: r.phoneHref,
                            className: `group flex items-center gap-3`,
                            children: [(0, S.jsx)(tp, {
                                className: `h-4 w-4 shrink-0 text-ochre`,
                                strokeWidth: 1.4
                            }), (0, S.jsx)(`span`, {
                                className: `text-[15px] text-onyx/70 transition-colors duration-300 group-hover:text-ochre`,
                                children: r.phone
                            })]
                        }), r.email && (0, S.jsxs)(`a`, {
                            href: `mailto:${r.email}`,
                            className: `group flex items-center gap-3`,
                            children: [(0, S.jsx)(Qf, {
                                className: `h-4 w-4 shrink-0 text-ochre`,
                                strokeWidth: 1.4
                            }), (0, S.jsx)(`span`, {
                                className: `break-all text-[15px] text-onyx/70 transition-colors duration-300 group-hover:text-ochre`,
                                children: r.email
                            })]
                        })]
                    })]
                }), (0, S.jsx)(Ah, {
                    delay: .08,
                    children: (0, S.jsx)(qh, {
                        property: r
                    })
                })]
            })
        }), (0, S.jsx)(jh, {
            className: `border-t border-onyx/10 pt-16 sm:pt-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20`,
                children: [(0, S.jsxs)(Ah, {
                    children: [(0, S.jsx)(`span`, {
                        className: `eyebrow`,
                        children: t.prop_about
                    }), (0, S.jsx)(`p`, {
                        className: `lede mt-6 text-pretty text-onyx/70`,
                        children: n(r.description)
                    })]
                }), (0, S.jsxs)(Ah, {
                    delay: .08,
                    children: [(0, S.jsx)(`span`, {
                        className: `eyebrow`,
                        children: t.prop_highlights
                    }), (0, S.jsx)(`ul`, {
                        className: `mt-6 divide-y divide-onyx/10 border-y border-onyx/10`,
                        children: r.highlights.map(e => (0, S.jsxs)(`li`, {
                            className: `py-5`,
                            children: [(0, S.jsx)(`h3`, {
                                className: `font-display text-[1.2rem] text-onyx`,
                                children: n(e.title)
                            }), (0, S.jsx)(`p`, {
                                className: `mt-1.5 text-[14px] leading-relaxed text-onyx/60`,
                                children: n(e.text)
                            })]
                        }, n(e.title)))
                    })]
                })]
            })
        }), (0, S.jsxs)(jh, {
            className: `border-t border-onyx/10 pt-16 sm:pt-20`,
            children: [(0, S.jsxs)(Ah, {
                children: [(0, S.jsx)(`span`, {
                    className: `eyebrow`,
                    children: t.prop_gallery
                }), (0, S.jsx)(`h2`, {
                    className: `mt-5 font-display display-lg text-onyx`,
                    children: r.name
                })]
            }), (0, S.jsx)(`div`, {
                className: `mt-10`,
                children: (0, S.jsx)(Jh, {
                    images: r.gallery,
                    name: r.name
                })
            })]
        }), (0, S.jsx)(jh, {
            className: `border-t border-onyx/10 bg-[hsl(var(--sand))] py-16 sm:py-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-10 md:grid-cols-3`,
                children: [r.phone && (0, S.jsxs)(`a`, {
                    href: r.phoneHref,
                    className: `group`,
                    children: [(0, S.jsx)(tp, {
                        className: `h-5 w-5 text-ochre`,
                        strokeWidth: 1.4
                    }), (0, S.jsx)(`span`, {
                        className: `mt-5 block label-caps text-onyx/45`,
                        children: t.lbl_phone
                    }), (0, S.jsx)(`span`, {
                        className: `mt-2 block font-display text-[1.3rem] text-onyx group-hover:text-ochre`,
                        children: r.phone
                    })]
                }), r.email && (0, S.jsxs)(`a`, {
                    href: `mailto:${r.email}`,
                    className: `group`,
                    children: [(0, S.jsx)(Qf, {
                        className: `h-5 w-5 text-ochre`,
                        strokeWidth: 1.4
                    }), (0, S.jsx)(`span`, {
                        className: `mt-5 block label-caps text-onyx/45`,
                        children: t.lbl_email
                    }), (0, S.jsx)(`span`, {
                        className: `mt-2 block break-all font-display text-[1.3rem] text-onyx group-hover:text-ochre`,
                        children: r.email
                    })]
                }), (0, S.jsxs)(`div`, {
                    children: [(0, S.jsx)($f, {
                        className: `h-5 w-5 text-ochre`,
                        strokeWidth: 1.4
                    }), (0, S.jsx)(`span`, {
                        className: `mt-5 block label-caps text-onyx/45`,
                        children: t.lbl_location
                    }), (0, S.jsx)(`span`, {
                        className: `mt-2 block font-display text-[1.3rem] text-onyx`,
                        children: n(r.place)
                    })]
                })]
            })
        }), (0, S.jsxs)(jh, {
            className: `border-t border-onyx/10`,
            children: [(0, S.jsxs)(Ah, {
                className: `flex flex-wrap items-end justify-between gap-6`,
                children: [(0, S.jsx)(`h2`, {
                    className: `font-display display-lg text-onyx`,
                    children: t.prop_more
                }), (0, S.jsx)(N, {
                    to: `/collection`,
                    className: `link-underline text-[11px] uppercase tracking-[0.24em] text-ochre`,
                    children: t.prop_back
                })]
            }), (0, S.jsx)(`div`, {
                className: `mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3`,
                children: a.map(e => (0, S.jsx)(Nh, {
                    property: e
                }, e.slug))
            })]
        })]
    })
}

function Zh0() {
    let {
        dict: e,
        t
    } = Nf();
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(Bh, {
            eyebrow: e.contact_eyebrow,
            title: e.contact_title,
            lede: e.contact_lede
        }), (0, S.jsx)(jh, {
            className: `py-16 sm:py-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20`,
                children: [(0, S.jsxs)(Ah, {
                    children: [(0, S.jsx)(`h2`, {
                        className: `font-display display-lg text-onyx`,
                        children: e.contact_general
                    }), (0, S.jsxs)(`ul`, {
                        className: `mt-8 divide-y divide-onyx/10 border-y border-onyx/10`,
                        children: [(0, S.jsxs)(`li`, {
                            className: `flex items-start gap-4 py-5`,
                            children: [(0, S.jsx)(tp, {
                                className: `mt-1 h-4 w-4 shrink-0 text-ochre`
                            }), (0, S.jsxs)(`div`, {
                                children: [(0, S.jsx)(`span`, {
                                    className: `label-caps text-onyx/45`,
                                    children: e.lbl_phone
                                }), (0, S.jsx)(`a`, {
                                    href: kf.phoneHref,
                                    className: `mt-1.5 block text-[16px] text-onyx hover:text-ochre`,
                                    children: kf.phone
                                })]
                            })]
                        }), (0, S.jsxs)(`li`, {
                            className: `flex items-start gap-4 py-5`,
                            children: [(0, S.jsx)(Qf, {
                                className: `mt-1 h-4 w-4 shrink-0 text-ochre`
                            }), (0, S.jsxs)(`div`, {
                                children: [(0, S.jsx)(`span`, {
                                    className: `label-caps text-onyx/45`,
                                    children: e.lbl_email
                                }), (0, S.jsx)(`a`, {
                                    href: `mailto:${kf.email}`,
                                    className: `mt-1.5 block break-all text-[16px] text-onyx hover:text-ochre`,
                                    children: kf.email
                                })]
                            })]
                        }), (0, S.jsxs)(`li`, {
                            className: `flex items-start gap-4 py-5`,
                            children: [(0, S.jsx)($f, {
                                className: `mt-1 h-4 w-4 shrink-0 text-ochre`
                            }), (0, S.jsxs)(`div`, {
                                children: [(0, S.jsx)(`span`, {
                                    className: `label-caps text-onyx/45`,
                                    children: e.lbl_location
                                }), (0, S.jsx)(`p`, {
                                    className: `mt-1.5 text-[16px] text-onyx`,
                                    children: e.footer_destinations
                                })]
                            })]
                        }), (0, S.jsxs)(`li`, {
                            className: `flex items-start gap-4 py-5`,
                            children: [(0, S.jsx)(Xf, {
                                className: `mt-1 h-4 w-4 shrink-0 text-ochre`
                            }), (0, S.jsxs)(`div`, {
                                children: [(0, S.jsx)(`span`, {
                                    className: `label-caps text-onyx/45`,
                                    children: e.lbl_follow
                                }), (0, S.jsxs)(`div`, {
                                    className: `mt-2 flex items-center gap-5 text-[15px]`,
                                    children: [(0, S.jsx)(`a`, {
                                        href: Of.instagram,
                                        target: `_blank`,
                                        rel: `noopener`,
                                        className: `text-onyx hover:text-ochre`,
                                        children: `Instagram`
                                    }), (0, S.jsx)(`a`, {
                                        href: Of.facebook,
                                        target: `_blank`,
                                        rel: `noopener`,
                                        className: `text-onyx hover:text-ochre`,
                                        children: `Facebook`
                                    })]
                                })]
                            })]
                        })]
                    }), (0, S.jsxs)(`div`, {
                        className: `mt-8 flex flex-wrap gap-3`,
                        children: [(0, S.jsx)(`a`, {
                            href: Of.whatsapp,
                            target: `_blank`,
                            rel: `noopener`,
                            className: `inline-flex min-h-12 items-center bg-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre`,
                            children: e.contact_whatsapp
                        }), (0, S.jsx)(`a`, {
                            href: kf.phoneHref,
                            className: `inline-flex min-h-12 items-center border border-onyx/30 px-7 text-[11px] uppercase tracking-[0.24em] text-onyx transition-colors duration-500 hover:bg-onyx hover:text-alabaster`,
                            children: e.contact_call
                        })]
                    })]
                }), (0, S.jsxs)(Ah, {
                    delay: .08,
                    children: [(0, S.jsx)(`h2`, {
                        className: `font-display display-lg text-onyx`,
                        children: e.contact_direct
                    }), (0, S.jsx)(`div`, {
                        className: `mt-8 space-y-10`,
                        children: ih.map(n => (0, S.jsxs)(`div`, {
                            children: [(0, S.jsxs)(`div`, {
                                className: `flex items-baseline gap-3 border-b border-onyx/12 pb-3`,
                                children: [(0, S.jsx)(`span`, {
                                    className: `label-caps text-ochre`,
                                    children: t(n.country)
                                }), (0, S.jsx)(`span`, {
                                    className: `font-display text-[1.05rem] text-onyx`,
                                    children: t(n.name)
                                })]
                            }), (0, S.jsx)(`ul`, {
                                className: `divide-y divide-onyx/10`,
                                children: ah.filter(e => e.destination === n.id).map(n => (0, S.jsxs)(`li`, {
                                    className: `flex flex-wrap items-center justify-between gap-4 py-4`,
                                    children: [(0, S.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [(0, S.jsx)(N, {
                                            to: ch(n.slug),
                                            className: `font-display text-[1.15rem] text-onyx hover:text-ochre`,
                                            children: n.name
                                        }), (0, S.jsx)(`p`, {
                                            className: `mt-1 text-[12.5px] text-onyx/45`,
                                            children: t(n.place)
                                        })]
                                    }), (0, S.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]`,
                                        children: [n.phone && (0, S.jsx)(`a`, {
                                            href: n.phoneHref,
                                            className: `text-onyx/60 hover:text-ochre`,
                                            children: n.phone
                                        }), n.email && (0, S.jsx)(`a`, {
                                            href: `mailto:${n.email}`,
                                            className: `text-onyx/60 hover:text-ochre`,
                                            children: n.email
                                        }), (0, S.jsxs)(`a`, {
                                            href: n.bookingUrl,
                                            target: `_blank`,
                                            rel: `noopener`,
                                            className: `inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ochre`,
                                            children: [e.prop_book, (0, S.jsx)(Hf, {
                                                className: `h-3.5 w-3.5`
                                            })]
                                        })]
                                    })]
                                }, n.slug))
                            })]
                        }, n.id))
                    })]
                })]
            })
        }), (0, S.jsx)(jh, {
            className: `border-t border-onyx/10 bg-[hsl(var(--sand))] py-16 sm:py-20`,
            children: (0, S.jsxs)(`div`, {
                className: `grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16`,
                children: [(0, S.jsxs)(Ah, {
                    children: [(0, S.jsx)(`span`, {
                        className: `eyebrow`,
                        children: e.svc1_title
                    }), (0, S.jsx)(`h2`, {
                        className: `mt-5 font-display display-lg text-onyx`,
                        children: e.contact_owner_title
                    }), (0, S.jsx)(`p`, {
                        className: `lede mt-5 max-w-2xl text-onyx/65`,
                        children: e.contact_owner_desc
                    })]
                }), (0, S.jsx)(Ah, {
                    delay: .08,
                    children: (0, S.jsxs)(`a`, {
                        href: kf.management,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `group inline-flex min-h-12 items-center gap-3 bg-onyx px-7 text-[11px] uppercase tracking-[0.24em] text-alabaster transition-colors duration-500 hover:bg-ochre`,
                        children: [e.contact_owner_cta, (0, S.jsx)(Hf, {
                            className: `h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`
                        })]
                    })
                })]
            })
        })]
    })
}

function CookieBar() {
    let {
        t: tr
    } = Nf(), [v, sv] = (0, x.useState)(!1);
    (0, x.useEffect)(() => {
        try {
            window.localStorage.getItem(`rc-consent`) || sv(!0)
        } catch {
            sv(!0)
        }
    }, []);
    let pick = c => {
        try {
            window.localStorage.setItem(`rc-consent`, c)
        } catch {}
        sv(!1)
    };
    return v ? (0, S.jsxs)(`div`, {
        role: `dialog`,
        "aria-live": `polite`,
        "aria-label": `Cookies`,
        className: `ck`,
        children: [(0, S.jsxs)(`p`, {
            children: [tr({
                en: `We use only what is needed to run this site and remember your choices. No advertising or tracking cookies.`,
                de: `Wir verwenden nur, was für den Betrieb der Website und Ihre Einstellungen nötig ist. Keine Werbe- oder Tracking-Cookies.`,
                gr: `Χρησιμοποιούμε μόνο ό,τι χρειάζεται για τη λειτουργία του ιστότοπου και τις επιλογές σας. Χωρίς διαφημιστικά cookies ή cookies παρακολούθησης.`,
                sq: `Përdorim vetëm atë që nevojitet për faqen dhe zgjedhjet tuaja. Pa cookies reklamuese apo gjurmuese.`
            }), ` `, (0, S.jsx)(N, {
                to: `/privacy`,
                children: tr({
                    en: `Privacy policy`,
                    de: `Datenschutzerklärung`,
                    gr: `Πολιτική απορρήτου`,
                    sq: `Politika e privatësisë`
                })
            })]
        }), (0, S.jsxs)(`div`, {
            className: `ck-btns`,
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                className: `ck-decline`,
                onClick: () => pick(`essential`),
                children: tr({
                    en: `Decline`,
                    de: `Ablehnen`,
                    gr: `Απόρριψη`,
                    sq: `Refuzo`
                })
            }), (0, S.jsx)(`button`, {
                type: `button`,
                className: `ck-accept`,
                onClick: () => pick(`all`),
                children: tr({
                    en: `Accept`,
                    de: `Akzeptieren`,
                    gr: `Αποδοχή`,
                    sq: `Pranoj`
                })
            })]
        })]
    }) : null
}
var LEGAL = [
    [`Who we are`, [`Roomers Collection (“we”, “us”) presents private villas and design hotels in Mykonos, Germany, the Albanian Riviera and Thailand at roomerscollection.com. We are based in Mykonos, Greece. You can reach us at book@roomerscollection.com.`, `Bookings are completed on the website or booking engine of the property you choose. This site is a showcase and enquiry point.`]],
    [`What we collect`, [`When you send an enquiry we receive your name, email address, phone number (optional), number of guests, travel dates, the property you selected, your language and your message. We use this only to answer your enquiry and to arrange your stay.`, `The enquiry is delivered to our inbox by FormSubmit, a form-processing service that handles the message on our behalf. We keep enquiries only as long as needed to handle them and to meet legal obligations. Legal basis: steps taken at your request before a booking, and our legitimate interest in answering you (GDPR Art. 6(1)(b) and (f)).`]],
    [`Cookies and local storage`, [`We store two small items in your browser: your cookie choice (rc-consent) and, if you pick one, your language (rc-lang). Both are strictly functional and never leave your device.`, `We do not use advertising, profiling or analytics cookies. If that changes, we will ask for your consent first.`]],
    [`Third parties`, [`Fonts are loaded from Google Fonts and many photographs are served from our partner and property websites, so your IP address is shared with those servers when a page loads. When you open a booking page, a property website, WhatsApp, Instagram or Facebook you leave this site, and the privacy policy of that service applies.`]],
    [`Your rights`, [`Under the GDPR you may ask us for access to your data, correction, erasure, restriction, portability, or object to its use, and withdraw consent at any time. Write to book@roomerscollection.com and we will respond promptly. You may also complain to your data protection authority, for Greece the Hellenic Data Protection Authority (dpa.gr).`]],
    [`Changes`, [`We may update this page from time to time. Last updated: December 2026.`]]
];

function PrivacyPage() {
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(Bh, {
            eyebrow: `Legal`,
            title: `Privacy & cookies`,
            lede: `How we handle your data, in plain language.`
        }), (0, S.jsx)(jh, {
            children: (0, S.jsxs)(`div`, {
                className: `legal`,
                children: [LEGAL.map(([h, ps]) => (0, S.jsxs)(`section`, {
                    children: [(0, S.jsx)(`h2`, {
                        children: h
                    }), ps.map((p, i) => (0, S.jsx)(`p`, {
                        children: p
                    }, i))]
                }, h)), (0, S.jsx)(`button`, {
                    type: `button`,
                    className: `link-underline legal-reset`,
                    onClick: () => {
                        try {
                            window.localStorage.removeItem(`rc-consent`)
                        } catch {}
                        window.location.reload()
                    },
                    children: `Change my cookie choice`
                })]
            })
        })]
    })
}

function Zh() {
    let {
        dict: e
    } = Nf();
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(Zh0, {}), (0, S.jsx)(jh, {
            id: `enquire`,
            className: `border-t border-onyx/10 pt-16 sm:pt-20`,
            children: (0, S.jsxs)(`div`, {
                className: `mx-auto max-w-3xl`,
                children: [(0, S.jsx)(`span`, {
                    className: `eyebrow`,
                    children: e.en_eyebrow
                }), (0, S.jsx)(`h2`, {
                    className: `mt-6 font-display display-lg text-balance text-onyx`,
                    children: e.en_title
                }), (0, S.jsx)(`p`, {
                    className: `lede mt-4 text-pretty text-onyx/65`,
                    children: e.en_lede
                }), (0, S.jsx)(`div`, {
                    className: `mt-10`,
                    children: (0, S.jsx)(qh, {})
                })]
            })
        })]
    })
}
var Qh = window.__ROUTE__ || `/`,
    $h = window.location.protocol === `file:`;
$h && !window.location.hash && window.history.replaceState(null, ``, `#` + Qh);

function eg() {
    let e = window.location.pathname.replace(/index\.html$/, ``).replace(/\/+$/, ``);
    if (window.__ROUTE__ && window.__ROUTE__ !== `/` && e.endsWith(window.__ROUTE__)) e = e.slice(0, -window.__ROUTE__.length);
    else if (window.__ROUTE__ && window.__ROUTE__ !== `/`) return ``;
    return e
}
var tg = $h ? zn : Rn,
    ng = $h ? {} : {
        basename: eg()
    };

function rg() {
    return (0, S.jsx)(w, {
        client: Je,
        children: (0, S.jsxs)(tg, {
            ...ng,
            children: [(0, S.jsx)(qn, {}), (0, S.jsx)(En, {
                children: (0, S.jsxs)(wn, {
                    element: (0, S.jsx)(_h, {}),
                    children: [(0, S.jsx)(wn, {
                        path: `/`,
                        element: (0, S.jsx)(zh, {})
                    }), (0, S.jsx)(wn, {
                        path: `/collection`,
                        element: (0, S.jsx)(Vh, {})
                    }), (0, S.jsx)(wn, {
                        path: `/contact`,
                        element: (0, S.jsx)(Zh, {})
                    }), (0, S.jsx)(wn, {
                        path: `/privacy`,
                        element: (0, S.jsx)(PrivacyPage, {})
                    }), (0, S.jsx)(wn, {
                        path: `/:slug`,
                        element: (0, S.jsx)(Xh, {})
                    })]
                })
            })]
        })
    })
}
qe.createRoot(document.getElementById(`root`)).render((0, S.jsx)(rg, {}))
})();
