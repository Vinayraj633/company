(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function j_(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Vf={exports:{}},ua={},Hf={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ig;function QM(){if(Ig)return ht;Ig=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function v(I){return I===null||typeof I!="object"?null:(I=g&&I[g]||I["@@iterator"],typeof I=="function"?I:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(I,W,X){this.props=I,this.context=W,this.refs=M,this.updater=X||S}x.prototype.isReactComponent={},x.prototype.setState=function(I,W){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,W,"setState")},x.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function _(){}_.prototype=x.prototype;function R(I,W,X){this.props=I,this.context=W,this.refs=M,this.updater=X||S}var w=R.prototype=new _;w.constructor=R,E(w,x.prototype),w.isPureReactComponent=!0;var L=Array.isArray,O=Object.prototype.hasOwnProperty,U={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function J(I,W,X){var ue,he={},Se=null,Ee=null;if(W!=null)for(ue in W.ref!==void 0&&(Ee=W.ref),W.key!==void 0&&(Se=""+W.key),W)O.call(W,ue)&&!k.hasOwnProperty(ue)&&(he[ue]=W[ue]);var Ce=arguments.length-2;if(Ce===1)he.children=X;else if(1<Ce){for(var be=Array(Ce),Be=0;Be<Ce;Be++)be[Be]=arguments[Be+2];he.children=be}if(I&&I.defaultProps)for(ue in Ce=I.defaultProps,Ce)he[ue]===void 0&&(he[ue]=Ce[ue]);return{$$typeof:n,type:I,key:Se,ref:Ee,props:he,_owner:U.current}}function C(I,W){return{$$typeof:n,type:I.type,key:W,ref:I.ref,props:I.props,_owner:I._owner}}function N(I){return typeof I=="object"&&I!==null&&I.$$typeof===n}function re(I){var W={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(X){return W[X]})}var ce=/\/+/g;function fe(I,W){return typeof I=="object"&&I!==null&&I.key!=null?re(""+I.key):W.toString(36)}function H(I,W,X,ue,he){var Se=typeof I;(Se==="undefined"||Se==="boolean")&&(I=null);var Ee=!1;if(I===null)Ee=!0;else switch(Se){case"string":case"number":Ee=!0;break;case"object":switch(I.$$typeof){case n:case e:Ee=!0}}if(Ee)return Ee=I,he=he(Ee),I=ue===""?"."+fe(Ee,0):ue,L(he)?(X="",I!=null&&(X=I.replace(ce,"$&/")+"/"),H(he,W,X,"",function(Be){return Be})):he!=null&&(N(he)&&(he=C(he,X+(!he.key||Ee&&Ee.key===he.key?"":(""+he.key).replace(ce,"$&/")+"/")+I)),W.push(he)),1;if(Ee=0,ue=ue===""?".":ue+":",L(I))for(var Ce=0;Ce<I.length;Ce++){Se=I[Ce];var be=ue+fe(Se,Ce);Ee+=H(Se,W,X,be,he)}else if(be=v(I),typeof be=="function")for(I=be.call(I),Ce=0;!(Se=I.next()).done;)Se=Se.value,be=ue+fe(Se,Ce++),Ee+=H(Se,W,X,be,he);else if(Se==="object")throw W=String(I),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.");return Ee}function K(I,W,X){if(I==null)return I;var ue=[],he=0;return H(I,ue,"","",function(Se){return W.call(X,Se,he++)}),ue}function se(I){if(I._status===-1){var W=I._result;W=W(),W.then(function(X){(I._status===0||I._status===-1)&&(I._status=1,I._result=X)},function(X){(I._status===0||I._status===-1)&&(I._status=2,I._result=X)}),I._status===-1&&(I._status=0,I._result=W)}if(I._status===1)return I._result.default;throw I._result}var Q={current:null},B={transition:null},$={ReactCurrentDispatcher:Q,ReactCurrentBatchConfig:B,ReactCurrentOwner:U};function j(){throw Error("act(...) is not supported in production builds of React.")}return ht.Children={map:K,forEach:function(I,W,X){K(I,function(){W.apply(this,arguments)},X)},count:function(I){var W=0;return K(I,function(){W++}),W},toArray:function(I){return K(I,function(W){return W})||[]},only:function(I){if(!N(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},ht.Component=x,ht.Fragment=t,ht.Profiler=o,ht.PureComponent=R,ht.StrictMode=r,ht.Suspense=d,ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,ht.act=j,ht.cloneElement=function(I,W,X){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ue=E({},I.props),he=I.key,Se=I.ref,Ee=I._owner;if(W!=null){if(W.ref!==void 0&&(Se=W.ref,Ee=U.current),W.key!==void 0&&(he=""+W.key),I.type&&I.type.defaultProps)var Ce=I.type.defaultProps;for(be in W)O.call(W,be)&&!k.hasOwnProperty(be)&&(ue[be]=W[be]===void 0&&Ce!==void 0?Ce[be]:W[be])}var be=arguments.length-2;if(be===1)ue.children=X;else if(1<be){Ce=Array(be);for(var Be=0;Be<be;Be++)Ce[Be]=arguments[Be+2];ue.children=Ce}return{$$typeof:n,type:I.type,key:he,ref:Se,props:ue,_owner:Ee}},ht.createContext=function(I){return I={$$typeof:c,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},ht.createElement=J,ht.createFactory=function(I){var W=J.bind(null,I);return W.type=I,W},ht.createRef=function(){return{current:null}},ht.forwardRef=function(I){return{$$typeof:u,render:I}},ht.isValidElement=N,ht.lazy=function(I){return{$$typeof:p,_payload:{_status:-1,_result:I},_init:se}},ht.memo=function(I,W){return{$$typeof:h,type:I,compare:W===void 0?null:W}},ht.startTransition=function(I){var W=B.transition;B.transition={};try{I()}finally{B.transition=W}},ht.unstable_act=j,ht.useCallback=function(I,W){return Q.current.useCallback(I,W)},ht.useContext=function(I){return Q.current.useContext(I)},ht.useDebugValue=function(){},ht.useDeferredValue=function(I){return Q.current.useDeferredValue(I)},ht.useEffect=function(I,W){return Q.current.useEffect(I,W)},ht.useId=function(){return Q.current.useId()},ht.useImperativeHandle=function(I,W,X){return Q.current.useImperativeHandle(I,W,X)},ht.useInsertionEffect=function(I,W){return Q.current.useInsertionEffect(I,W)},ht.useLayoutEffect=function(I,W){return Q.current.useLayoutEffect(I,W)},ht.useMemo=function(I,W){return Q.current.useMemo(I,W)},ht.useReducer=function(I,W,X){return Q.current.useReducer(I,W,X)},ht.useRef=function(I){return Q.current.useRef(I)},ht.useState=function(I){return Q.current.useState(I)},ht.useSyncExternalStore=function(I,W,X){return Q.current.useSyncExternalStore(I,W,X)},ht.useTransition=function(){return Q.current.useTransition()},ht.version="18.3.1",ht}var Ug;function gh(){return Ug||(Ug=1,Hf.exports=QM()),Hf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fg;function JM(){if(Fg)return ua;Fg=1;var n=gh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var p,g={},v=null,S=null;h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(S=d.ref);for(p in d)r.call(d,p)&&!l.hasOwnProperty(p)&&(g[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)g[p]===void 0&&(g[p]=d[p]);return{$$typeof:e,type:u,key:v,ref:S,props:g,_owner:o.current}}return ua.Fragment=t,ua.jsx=c,ua.jsxs=c,ua}var Og;function eE(){return Og||(Og=1,Vf.exports=JM()),Vf.exports}var P=eE(),de=gh();const tE=j_(de);var Jl={},Gf={exports:{}},Vn={},Wf={exports:{}},jf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kg;function nE(){return kg||(kg=1,(function(n){function e(B,$){var j=B.length;B.push($);e:for(;0<j;){var I=j-1>>>1,W=B[I];if(0<o(W,$))B[I]=$,B[j]=W,j=I;else break e}}function t(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var $=B[0],j=B.pop();if(j!==$){B[0]=j;e:for(var I=0,W=B.length,X=W>>>1;I<X;){var ue=2*(I+1)-1,he=B[ue],Se=ue+1,Ee=B[Se];if(0>o(he,j))Se<W&&0>o(Ee,he)?(B[I]=Ee,B[Se]=j,I=Se):(B[I]=he,B[ue]=j,I=ue);else if(Se<W&&0>o(Ee,j))B[I]=Ee,B[Se]=j,I=Se;else break e}}return $}function o(B,$){var j=B.sortIndex-$.sortIndex;return j!==0?j:B.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var c=Date,u=c.now();n.unstable_now=function(){return c.now()-u}}var d=[],h=[],p=1,g=null,v=3,S=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(B){for(var $=t(h);$!==null;){if($.callback===null)r(h);else if($.startTime<=B)r(h),$.sortIndex=$.expirationTime,e(d,$);else break;$=t(h)}}function L(B){if(M=!1,w(B),!E)if(t(d)!==null)E=!0,se(O);else{var $=t(h);$!==null&&Q(L,$.startTime-B)}}function O(B,$){E=!1,M&&(M=!1,_(J),J=-1),S=!0;var j=v;try{for(w($),g=t(d);g!==null&&(!(g.expirationTime>$)||B&&!re());){var I=g.callback;if(typeof I=="function"){g.callback=null,v=g.priorityLevel;var W=I(g.expirationTime<=$);$=n.unstable_now(),typeof W=="function"?g.callback=W:g===t(d)&&r(d),w($)}else r(d);g=t(d)}if(g!==null)var X=!0;else{var ue=t(h);ue!==null&&Q(L,ue.startTime-$),X=!1}return X}finally{g=null,v=j,S=!1}}var U=!1,k=null,J=-1,C=5,N=-1;function re(){return!(n.unstable_now()-N<C)}function ce(){if(k!==null){var B=n.unstable_now();N=B;var $=!0;try{$=k(!0,B)}finally{$?fe():(U=!1,k=null)}}else U=!1}var fe;if(typeof R=="function")fe=function(){R(ce)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,K=H.port2;H.port1.onmessage=ce,fe=function(){K.postMessage(null)}}else fe=function(){x(ce,0)};function se(B){k=B,U||(U=!0,fe())}function Q(B,$){J=x(function(){B(n.unstable_now())},$)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){E||S||(E=!0,se(O))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(d)},n.unstable_next=function(B){switch(v){case 1:case 2:case 3:var $=3;break;default:$=v}var j=v;v=$;try{return B()}finally{v=j}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,$){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var j=v;v=B;try{return $()}finally{v=j}},n.unstable_scheduleCallback=function(B,$,j){var I=n.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?I+j:I):j=I,B){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=j+W,B={id:p++,callback:$,priorityLevel:B,startTime:j,expirationTime:W,sortIndex:-1},j>I?(B.sortIndex=j,e(h,B),t(d)===null&&B===t(h)&&(M?(_(J),J=-1):M=!0,Q(L,j-I))):(B.sortIndex=W,e(d,B),E||S||(E=!0,se(O))),B},n.unstable_shouldYield=re,n.unstable_wrapCallback=function(B){var $=v;return function(){var j=v;v=$;try{return B.apply(this,arguments)}finally{v=j}}}})(jf)),jf}var Bg;function iE(){return Bg||(Bg=1,Wf.exports=nE()),Wf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zg;function rE(){if(zg)return Vn;zg=1;var n=gh(),e=iE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){c(i,s),c(i+"Capture",s)}function c(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function v(i){return d.call(g,i)?!0:d.call(p,i)?!1:h.test(i)?g[i]=!0:(p[i]=!0,!1)}function S(i,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,s,a,f){if(s===null||typeof s>"u"||S(i,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function M(i,s,a,f,m,y,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=y,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){x[i]=new M(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];x[s]=new M(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){x[i]=new M(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){x[i]=new M(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){x[i]=new M(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){x[i]=new M(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){x[i]=new M(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){x[i]=new M(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){x[i]=new M(i,5,!1,i.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function R(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(_,R);x[s]=new M(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(_,R);x[s]=new M(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(_,R);x[s]=new M(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!0,!0)});function w(i,s,a,f){var m=x.hasOwnProperty(s)?x[s]:null;(m!==null?m.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,a,m,f)&&(a=null),f||m===null?v(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):m.mustUseProperty?i[m.propertyName]=a===null?m.type===3?!1:"":a:(s=m.attributeName,f=m.attributeNamespace,a===null?i.removeAttribute(s):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,f?i.setAttributeNS(f,s,a):i.setAttribute(s,a))))}var L=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),U=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),re=Symbol.for("react.context"),ce=Symbol.for("react.forward_ref"),fe=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),Q=Symbol.for("react.offscreen"),B=Symbol.iterator;function $(i){return i===null||typeof i!="object"?null:(i=B&&i[B]||i["@@iterator"],typeof i=="function"?i:null)}var j=Object.assign,I;function W(i){if(I===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);I=s&&s[1]||""}return`
`+I+i}var X=!1;function ue(i,s){if(!i||X)return"";X=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(te){var f=te}Reflect.construct(i,[],s)}else{try{s.call()}catch(te){f=te}i.call(s.prototype)}else{try{throw Error()}catch(te){f=te}i()}}catch(te){if(te&&f&&typeof te.stack=="string"){for(var m=te.stack.split(`
`),y=f.stack.split(`
`),T=m.length-1,F=y.length-1;1<=T&&0<=F&&m[T]!==y[F];)F--;for(;1<=T&&0<=F;T--,F--)if(m[T]!==y[F]){if(T!==1||F!==1)do if(T--,F--,0>F||m[T]!==y[F]){var z=`
`+m[T].replace(" at new "," at ");return i.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",i.displayName)),z}while(1<=T&&0<=F);break}}}finally{X=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?W(i):""}function he(i){switch(i.tag){case 5:return W(i.type);case 16:return W("Lazy");case 13:return W("Suspense");case 19:return W("SuspenseList");case 0:case 2:case 15:return i=ue(i.type,!1),i;case 11:return i=ue(i.type.render,!1),i;case 1:return i=ue(i.type,!0),i;default:return""}}function Se(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case k:return"Fragment";case U:return"Portal";case C:return"Profiler";case J:return"StrictMode";case fe:return"Suspense";case H:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case re:return(i.displayName||"Context")+".Consumer";case N:return(i._context.displayName||"Context")+".Provider";case ce:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case K:return s=i.displayName||null,s!==null?s:Se(i.type)||"Memo";case se:s=i._payload,i=i._init;try{return Se(i(s))}catch{}}return null}function Ee(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(s);case 8:return s===J?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function be(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Be(i){var s=be(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),f=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,y=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return m.call(this)},set:function(T){f=""+T,y.call(this,T)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function dt(i){i._valueTracker||(i._valueTracker=Be(i))}function ne(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return i&&(f=be(i)?i.checked?"true":"false":i.value),i=f,i!==a?(s.setValue(i),!0):!1}function $t(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function je(i,s){var a=s.checked;return j({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function nt(i,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),i._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Ve(i,s){s=s.checked,s!=null&&w(i,"checked",s,!1)}function Pt(i,s){Ve(i,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(f==="submit"||f==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?D(i,s.type,a):s.hasOwnProperty("defaultValue")&&D(i,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function st(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function D(i,s,a){(s!=="number"||$t(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var A=Array.isArray;function ee(i,s,a,f){if(i=i.options,s){s={};for(var m=0;m<a.length;m++)s["$"+a[m]]=!0;for(a=0;a<i.length;a++)m=s.hasOwnProperty("$"+i[a].value),i[a].selected!==m&&(i[a].selected=m),m&&f&&(i[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,m=0;m<i.length;m++){if(i[m].value===a){i[m].selected=!0,f&&(i[m].defaultSelected=!0);return}s!==null||i[m].disabled||(s=i[m])}s!==null&&(s.selected=!0)}}function ye(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return j({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function ve(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(A(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:Ce(a)}}function xe(i,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),f!=null&&(i.defaultValue=""+f)}function He(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function Pe(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?Pe(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Xe,ot=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,m){MSApp.execUnsafeLocalFunction(function(){return i(s,a,f,m)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Xe=Xe||document.createElement("div"),Xe.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Xe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function ge(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var mt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ft=["Webkit","ms","Moz","O"];Object.keys(mt).forEach(function(i){ft.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),mt[s]=mt[i]})});function et(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||mt.hasOwnProperty(i)&&mt[i]?(""+s).trim():s+"px"}function We(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,m=et(a,s[a],f);a==="float"&&(a="cssFloat"),f?i.setProperty(a,m):i[a]=m}}var Oe=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function it(i,s){if(s){if(Oe[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function vt(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bt=null;function at(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Te=null,V=null,we=null;function Re(i){if(i=$o(i)){if(typeof Te!="function")throw Error(t(280));var s=i.stateNode;s&&(s=pl(s),Te(i.stateNode,i.type,s))}}function Qe(i){V?we?we.push(i):we=[i]:V=i}function qe(){if(V){var i=V,s=we;if(we=V=null,Re(i),s)for(i=0;i<s.length;i++)Re(s[i])}}function wt(i,s){return i(s)}function At(){}var Vt=!1;function ln(i,s,a){if(Vt)return i(s,a);Vt=!0;try{return wt(i,s,a)}finally{Vt=!1,(V!==null||we!==null)&&(At(),qe())}}function St(i,s){var a=i.stateNode;if(a===null)return null;var f=pl(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(i=i.type,f=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!f;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var Jt=!1;if(u)try{var _n={};Object.defineProperty(_n,"passive",{get:function(){Jt=!0}}),window.addEventListener("test",_n,_n),window.removeEventListener("test",_n,_n)}catch{Jt=!1}function qa(i,s,a,f,m,y,T,F,z){var te=Array.prototype.slice.call(arguments,3);try{s.apply(a,te)}catch(me){this.onError(me)}}var Xr=!1,Vi=null,qr=!1,ar=null,Ya={onError:function(i){Xr=!0,Vi=i}};function $a(i,s,a,f,m,y,T,F,z){Xr=!1,Vi=null,qa.apply(Ya,arguments)}function lu(i,s,a,f,m,y,T,F,z){if($a.apply(this,arguments),Xr){if(Xr){var te=Vi;Xr=!1,Vi=null}else throw Error(t(198));qr||(qr=!0,ar=te)}}function Hi(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function Ka(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function b(i){if(Hi(i)!==i)throw Error(t(188))}function Y(i){var s=i.alternate;if(!s){if(s=Hi(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,f=s;;){var m=a.return;if(m===null)break;var y=m.alternate;if(y===null){if(f=m.return,f!==null){a=f;continue}break}if(m.child===y.child){for(y=m.child;y;){if(y===a)return b(m),i;if(y===f)return b(m),s;y=y.sibling}throw Error(t(188))}if(a.return!==f.return)a=m,f=y;else{for(var T=!1,F=m.child;F;){if(F===a){T=!0,a=m,f=y;break}if(F===f){T=!0,f=m,a=y;break}F=F.sibling}if(!T){for(F=y.child;F;){if(F===a){T=!0,a=y,f=m;break}if(F===f){T=!0,f=y,a=m;break}F=F.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==f)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function oe(i){return i=Y(i),i!==null?le(i):null}function le(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=le(i);if(s!==null)return s;i=i.sibling}return null}var ie=e.unstable_scheduleCallback,Le=e.unstable_cancelCallback,Ge=e.unstable_shouldYield,Ke=e.unstable_requestPaint,Ne=e.unstable_now,lt=e.unstable_getCurrentPriorityLevel,tt=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,Lt=e.unstable_NormalPriority,An=e.unstable_LowPriority,qt=e.unstable_IdlePriority,In=null,gt=null;function ct(i){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(In,i,void 0,(i.current.flags&128)===128)}catch{}}var Cn=Math.clz32?Math.clz32:Za,Ft=Math.log,Gi=Math.LN2;function Za(i){return i>>>=0,i===0?32:31-(Ft(i)/Gi|0)|0}var Ai=64,lr=4194304;function Ht(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Qn(i,s){var a=i.pendingLanes;if(a===0)return 0;var f=0,m=i.suspendedLanes,y=i.pingedLanes,T=a&268435455;if(T!==0){var F=T&~m;F!==0?f=Ht(F):(y&=T,y!==0&&(f=Ht(y)))}else T=a&~m,T!==0?f=Ht(T):y!==0&&(f=Ht(y));if(f===0)return 0;if(s!==0&&s!==f&&(s&m)===0&&(m=f&-f,y=s&-s,m>=y||m===16&&(y&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=f;0<s;)a=31-Cn(s),m=1<<a,f|=i[a],s&=~m;return f}function Lo(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Un(i,s){for(var a=i.suspendedLanes,f=i.pingedLanes,m=i.expirationTimes,y=i.pendingLanes;0<y;){var T=31-Cn(y),F=1<<T,z=m[T];z===-1?((F&a)===0||(F&f)!==0)&&(m[T]=Lo(F,s)):z<=s&&(i.expiredLanes|=F),y&=~F}}function Yr(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Qa(){var i=Ai;return Ai<<=1,(Ai&4194240)===0&&(Ai=64),i}function ws(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function Do(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-Cn(s),i[s]=a}function yS(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var f=i.eventTimes;for(i=i.expirationTimes;0<a;){var m=31-Cn(a),y=1<<m;s[m]=0,f[m]=-1,i[m]=-1,a&=~y}}function cu(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var f=31-Cn(a),m=1<<f;m&s|i[f]&s&&(i[f]|=s),a&=~m}}var Ct=0;function dp(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var hp,uu,pp,mp,gp,fu=!1,Ja=[],cr=null,ur=null,fr=null,No=new Map,Io=new Map,dr=[],xS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vp(i,s){switch(i){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":No.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(s.pointerId)}}function Uo(i,s,a,f,m,y){return i===null||i.nativeEvent!==y?(i={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:y,targetContainers:[m]},s!==null&&(s=$o(s),s!==null&&uu(s)),i):(i.eventSystemFlags|=f,s=i.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),i)}function SS(i,s,a,f,m){switch(s){case"focusin":return cr=Uo(cr,i,s,a,f,m),!0;case"dragenter":return ur=Uo(ur,i,s,a,f,m),!0;case"mouseover":return fr=Uo(fr,i,s,a,f,m),!0;case"pointerover":var y=m.pointerId;return No.set(y,Uo(No.get(y)||null,i,s,a,f,m)),!0;case"gotpointercapture":return y=m.pointerId,Io.set(y,Uo(Io.get(y)||null,i,s,a,f,m)),!0}return!1}function _p(i){var s=$r(i.target);if(s!==null){var a=Hi(s);if(a!==null){if(s=a.tag,s===13){if(s=Ka(a),s!==null){i.blockedOn=s,gp(i.priority,function(){pp(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function el(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=hu(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var f=new a.constructor(a.type,a);bt=f,a.target.dispatchEvent(f),bt=null}else return s=$o(a),s!==null&&uu(s),i.blockedOn=a,!1;s.shift()}return!0}function yp(i,s,a){el(i)&&a.delete(s)}function MS(){fu=!1,cr!==null&&el(cr)&&(cr=null),ur!==null&&el(ur)&&(ur=null),fr!==null&&el(fr)&&(fr=null),No.forEach(yp),Io.forEach(yp)}function Fo(i,s){i.blockedOn===s&&(i.blockedOn=null,fu||(fu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,MS)))}function Oo(i){function s(m){return Fo(m,i)}if(0<Ja.length){Fo(Ja[0],i);for(var a=1;a<Ja.length;a++){var f=Ja[a];f.blockedOn===i&&(f.blockedOn=null)}}for(cr!==null&&Fo(cr,i),ur!==null&&Fo(ur,i),fr!==null&&Fo(fr,i),No.forEach(s),Io.forEach(s),a=0;a<dr.length;a++)f=dr[a],f.blockedOn===i&&(f.blockedOn=null);for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)_p(a),a.blockedOn===null&&dr.shift()}var As=L.ReactCurrentBatchConfig,tl=!0;function ES(i,s,a,f){var m=Ct,y=As.transition;As.transition=null;try{Ct=1,du(i,s,a,f)}finally{Ct=m,As.transition=y}}function TS(i,s,a,f){var m=Ct,y=As.transition;As.transition=null;try{Ct=4,du(i,s,a,f)}finally{Ct=m,As.transition=y}}function du(i,s,a,f){if(tl){var m=hu(i,s,a,f);if(m===null)bu(i,s,f,nl,a),vp(i,f);else if(SS(m,i,s,a,f))f.stopPropagation();else if(vp(i,f),s&4&&-1<xS.indexOf(i)){for(;m!==null;){var y=$o(m);if(y!==null&&hp(y),y=hu(i,s,a,f),y===null&&bu(i,s,f,nl,a),y===m)break;m=y}m!==null&&f.stopPropagation()}else bu(i,s,f,null,a)}}var nl=null;function hu(i,s,a,f){if(nl=null,i=at(f),i=$r(i),i!==null)if(s=Hi(i),s===null)i=null;else if(a=s.tag,a===13){if(i=Ka(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return nl=i,null}function xp(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lt()){case tt:return 1;case rt:return 4;case Lt:case An:return 16;case qt:return 536870912;default:return 16}default:return 16}}var hr=null,pu=null,il=null;function Sp(){if(il)return il;var i,s=pu,a=s.length,f,m="value"in hr?hr.value:hr.textContent,y=m.length;for(i=0;i<a&&s[i]===m[i];i++);var T=a-i;for(f=1;f<=T&&s[a-f]===m[y-f];f++);return il=m.slice(i,1<f?1-f:void 0)}function rl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function sl(){return!0}function Mp(){return!1}function jn(i){function s(a,f,m,y,T){this._reactName=a,this._targetInst=m,this.type=f,this.nativeEvent=y,this.target=T,this.currentTarget=null;for(var F in i)i.hasOwnProperty(F)&&(a=i[F],this[F]=a?a(y):y[F]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?sl:Mp,this.isPropagationStopped=Mp,this}return j(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),s}var Cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mu=jn(Cs),ko=j({},Cs,{view:0,detail:0}),wS=jn(ko),gu,vu,Bo,ol=j({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yu,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Bo&&(Bo&&i.type==="mousemove"?(gu=i.screenX-Bo.screenX,vu=i.screenY-Bo.screenY):vu=gu=0,Bo=i),gu)},movementY:function(i){return"movementY"in i?i.movementY:vu}}),Ep=jn(ol),AS=j({},ol,{dataTransfer:0}),CS=jn(AS),RS=j({},ko,{relatedTarget:0}),_u=jn(RS),PS=j({},Cs,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=jn(PS),LS=j({},Cs,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),DS=jn(LS),NS=j({},Cs,{data:0}),Tp=jn(NS),IS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=FS[i])?!!s[i]:!1}function yu(){return OS}var kS=j({},ko,{key:function(i){if(i.key){var s=IS[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=rl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?US[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yu,charCode:function(i){return i.type==="keypress"?rl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?rl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),BS=jn(kS),zS=j({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wp=jn(zS),VS=j({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yu}),HS=jn(VS),GS=j({},Cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),WS=jn(GS),jS=j({},ol,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=jn(jS),qS=[9,13,27,32],xu=u&&"CompositionEvent"in window,zo=null;u&&"documentMode"in document&&(zo=document.documentMode);var YS=u&&"TextEvent"in window&&!zo,Ap=u&&(!xu||zo&&8<zo&&11>=zo),Cp=" ",Rp=!1;function Pp(i,s){switch(i){case"keyup":return qS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bp(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Rs=!1;function $S(i,s){switch(i){case"compositionend":return bp(s);case"keypress":return s.which!==32?null:(Rp=!0,Cp);case"textInput":return i=s.data,i===Cp&&Rp?null:i;default:return null}}function KS(i,s){if(Rs)return i==="compositionend"||!xu&&Pp(i,s)?(i=Sp(),il=pu=hr=null,Rs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Ap&&s.locale!=="ko"?null:s.data;default:return null}}var ZS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lp(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!ZS[i.type]:s==="textarea"}function Dp(i,s,a,f){Qe(f),s=fl(s,"onChange"),0<s.length&&(a=new mu("onChange","change",null,a,f),i.push({event:a,listeners:s}))}var Vo=null,Ho=null;function QS(i){Kp(i,0)}function al(i){var s=Ns(i);if(ne(s))return i}function JS(i,s){if(i==="change")return s}var Np=!1;if(u){var Su;if(u){var Mu="oninput"in document;if(!Mu){var Ip=document.createElement("div");Ip.setAttribute("oninput","return;"),Mu=typeof Ip.oninput=="function"}Su=Mu}else Su=!1;Np=Su&&(!document.documentMode||9<document.documentMode)}function Up(){Vo&&(Vo.detachEvent("onpropertychange",Fp),Ho=Vo=null)}function Fp(i){if(i.propertyName==="value"&&al(Ho)){var s=[];Dp(s,Ho,i,at(i)),ln(QS,s)}}function eM(i,s,a){i==="focusin"?(Up(),Vo=s,Ho=a,Vo.attachEvent("onpropertychange",Fp)):i==="focusout"&&Up()}function tM(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return al(Ho)}function nM(i,s){if(i==="click")return al(s)}function iM(i,s){if(i==="input"||i==="change")return al(s)}function rM(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var fi=typeof Object.is=="function"?Object.is:rM;function Go(i,s){if(fi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var m=a[f];if(!d.call(s,m)||!fi(i[m],s[m]))return!1}return!0}function Op(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function kp(i,s){var a=Op(i);i=0;for(var f;a;){if(a.nodeType===3){if(f=i+a.textContent.length,i<=s&&f>=s)return{node:a,offset:s-i};i=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Op(a)}}function Bp(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?Bp(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function zp(){for(var i=window,s=$t();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=$t(i.document)}return s}function Eu(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function sM(i){var s=zp(),a=i.focusedElem,f=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&Bp(a.ownerDocument.documentElement,a)){if(f!==null&&Eu(a)){if(s=f.start,i=f.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var m=a.textContent.length,y=Math.min(f.start,m);f=f.end===void 0?y:Math.min(f.end,m),!i.extend&&y>f&&(m=f,f=y,y=m),m=kp(a,y);var T=kp(a,f);m&&T&&(i.rangeCount!==1||i.anchorNode!==m.node||i.anchorOffset!==m.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),i.removeAllRanges(),y>f?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var oM=u&&"documentMode"in document&&11>=document.documentMode,Ps=null,Tu=null,Wo=null,wu=!1;function Vp(i,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wu||Ps==null||Ps!==$t(f)||(f=Ps,"selectionStart"in f&&Eu(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Wo&&Go(Wo,f)||(Wo=f,f=fl(Tu,"onSelect"),0<f.length&&(s=new mu("onSelect","select",null,s,a),i.push({event:s,listeners:f}),s.target=Ps)))}function ll(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var bs={animationend:ll("Animation","AnimationEnd"),animationiteration:ll("Animation","AnimationIteration"),animationstart:ll("Animation","AnimationStart"),transitionend:ll("Transition","TransitionEnd")},Au={},Hp={};u&&(Hp=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function cl(i){if(Au[i])return Au[i];if(!bs[i])return i;var s=bs[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in Hp)return Au[i]=s[a];return i}var Gp=cl("animationend"),Wp=cl("animationiteration"),jp=cl("animationstart"),Xp=cl("transitionend"),qp=new Map,Yp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(i,s){qp.set(i,s),l(s,[i])}for(var Cu=0;Cu<Yp.length;Cu++){var Ru=Yp[Cu],aM=Ru.toLowerCase(),lM=Ru[0].toUpperCase()+Ru.slice(1);pr(aM,"on"+lM)}pr(Gp,"onAnimationEnd"),pr(Wp,"onAnimationIteration"),pr(jp,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(Xp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cM=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function $p(i,s,a){var f=i.type||"unknown-event";i.currentTarget=a,lu(f,s,void 0,i),i.currentTarget=null}function Kp(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var f=i[a],m=f.event;f=f.listeners;e:{var y=void 0;if(s)for(var T=f.length-1;0<=T;T--){var F=f[T],z=F.instance,te=F.currentTarget;if(F=F.listener,z!==y&&m.isPropagationStopped())break e;$p(m,F,te),y=z}else for(T=0;T<f.length;T++){if(F=f[T],z=F.instance,te=F.currentTarget,F=F.listener,z!==y&&m.isPropagationStopped())break e;$p(m,F,te),y=z}}}if(qr)throw i=ar,qr=!1,ar=null,i}function Nt(i,s){var a=s[Fu];a===void 0&&(a=s[Fu]=new Set);var f=i+"__bubble";a.has(f)||(Zp(s,i,2,!1),a.add(f))}function Pu(i,s,a){var f=0;s&&(f|=4),Zp(a,i,f,s)}var ul="_reactListening"+Math.random().toString(36).slice(2);function Xo(i){if(!i[ul]){i[ul]=!0,r.forEach(function(a){a!=="selectionchange"&&(cM.has(a)||Pu(a,!1,i),Pu(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[ul]||(s[ul]=!0,Pu("selectionchange",!1,s))}}function Zp(i,s,a,f){switch(xp(s)){case 1:var m=ES;break;case 4:m=TS;break;default:m=du}a=m.bind(null,s,a,i),m=void 0,!Jt||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),f?m!==void 0?i.addEventListener(s,a,{capture:!0,passive:m}):i.addEventListener(s,a,!0):m!==void 0?i.addEventListener(s,a,{passive:m}):i.addEventListener(s,a,!1)}function bu(i,s,a,f,m){var y=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var F=f.stateNode.containerInfo;if(F===m||F.nodeType===8&&F.parentNode===m)break;if(T===4)for(T=f.return;T!==null;){var z=T.tag;if((z===3||z===4)&&(z=T.stateNode.containerInfo,z===m||z.nodeType===8&&z.parentNode===m))return;T=T.return}for(;F!==null;){if(T=$r(F),T===null)return;if(z=T.tag,z===5||z===6){f=y=T;continue e}F=F.parentNode}}f=f.return}ln(function(){var te=y,me=at(a),_e=[];e:{var pe=qp.get(i);if(pe!==void 0){var De=mu,Fe=i;switch(i){case"keypress":if(rl(a)===0)break e;case"keydown":case"keyup":De=BS;break;case"focusin":Fe="focus",De=_u;break;case"focusout":Fe="blur",De=_u;break;case"beforeblur":case"afterblur":De=_u;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":De=Ep;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":De=CS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":De=HS;break;case Gp:case Wp:case jp:De=bS;break;case Xp:De=WS;break;case"scroll":De=wS;break;case"wheel":De=XS;break;case"copy":case"cut":case"paste":De=DS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":De=wp}var ke=(s&4)!==0,Yt=!ke&&i==="scroll",q=ke?pe!==null?pe+"Capture":null:pe;ke=[];for(var G=te,Z;G!==null;){Z=G;var Me=Z.stateNode;if(Z.tag===5&&Me!==null&&(Z=Me,q!==null&&(Me=St(G,q),Me!=null&&ke.push(qo(G,Me,Z)))),Yt)break;G=G.return}0<ke.length&&(pe=new De(pe,Fe,null,a,me),_e.push({event:pe,listeners:ke}))}}if((s&7)===0){e:{if(pe=i==="mouseover"||i==="pointerover",De=i==="mouseout"||i==="pointerout",pe&&a!==bt&&(Fe=a.relatedTarget||a.fromElement)&&($r(Fe)||Fe[Wi]))break e;if((De||pe)&&(pe=me.window===me?me:(pe=me.ownerDocument)?pe.defaultView||pe.parentWindow:window,De?(Fe=a.relatedTarget||a.toElement,De=te,Fe=Fe?$r(Fe):null,Fe!==null&&(Yt=Hi(Fe),Fe!==Yt||Fe.tag!==5&&Fe.tag!==6)&&(Fe=null)):(De=null,Fe=te),De!==Fe)){if(ke=Ep,Me="onMouseLeave",q="onMouseEnter",G="mouse",(i==="pointerout"||i==="pointerover")&&(ke=wp,Me="onPointerLeave",q="onPointerEnter",G="pointer"),Yt=De==null?pe:Ns(De),Z=Fe==null?pe:Ns(Fe),pe=new ke(Me,G+"leave",De,a,me),pe.target=Yt,pe.relatedTarget=Z,Me=null,$r(me)===te&&(ke=new ke(q,G+"enter",Fe,a,me),ke.target=Z,ke.relatedTarget=Yt,Me=ke),Yt=Me,De&&Fe)t:{for(ke=De,q=Fe,G=0,Z=ke;Z;Z=Ls(Z))G++;for(Z=0,Me=q;Me;Me=Ls(Me))Z++;for(;0<G-Z;)ke=Ls(ke),G--;for(;0<Z-G;)q=Ls(q),Z--;for(;G--;){if(ke===q||q!==null&&ke===q.alternate)break t;ke=Ls(ke),q=Ls(q)}ke=null}else ke=null;De!==null&&Qp(_e,pe,De,ke,!1),Fe!==null&&Yt!==null&&Qp(_e,Yt,Fe,ke,!0)}}e:{if(pe=te?Ns(te):window,De=pe.nodeName&&pe.nodeName.toLowerCase(),De==="select"||De==="input"&&pe.type==="file")var ze=JS;else if(Lp(pe))if(Np)ze=iM;else{ze=tM;var Ye=eM}else(De=pe.nodeName)&&De.toLowerCase()==="input"&&(pe.type==="checkbox"||pe.type==="radio")&&(ze=nM);if(ze&&(ze=ze(i,te))){Dp(_e,ze,a,me);break e}Ye&&Ye(i,pe,te),i==="focusout"&&(Ye=pe._wrapperState)&&Ye.controlled&&pe.type==="number"&&D(pe,"number",pe.value)}switch(Ye=te?Ns(te):window,i){case"focusin":(Lp(Ye)||Ye.contentEditable==="true")&&(Ps=Ye,Tu=te,Wo=null);break;case"focusout":Wo=Tu=Ps=null;break;case"mousedown":wu=!0;break;case"contextmenu":case"mouseup":case"dragend":wu=!1,Vp(_e,a,me);break;case"selectionchange":if(oM)break;case"keydown":case"keyup":Vp(_e,a,me)}var $e;if(xu)e:{switch(i){case"compositionstart":var Je="onCompositionStart";break e;case"compositionend":Je="onCompositionEnd";break e;case"compositionupdate":Je="onCompositionUpdate";break e}Je=void 0}else Rs?Pp(i,a)&&(Je="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(Je="onCompositionStart");Je&&(Ap&&a.locale!=="ko"&&(Rs||Je!=="onCompositionStart"?Je==="onCompositionEnd"&&Rs&&($e=Sp()):(hr=me,pu="value"in hr?hr.value:hr.textContent,Rs=!0)),Ye=fl(te,Je),0<Ye.length&&(Je=new Tp(Je,i,null,a,me),_e.push({event:Je,listeners:Ye}),$e?Je.data=$e:($e=bp(a),$e!==null&&(Je.data=$e)))),($e=YS?$S(i,a):KS(i,a))&&(te=fl(te,"onBeforeInput"),0<te.length&&(me=new Tp("onBeforeInput","beforeinput",null,a,me),_e.push({event:me,listeners:te}),me.data=$e))}Kp(_e,s)})}function qo(i,s,a){return{instance:i,listener:s,currentTarget:a}}function fl(i,s){for(var a=s+"Capture",f=[];i!==null;){var m=i,y=m.stateNode;m.tag===5&&y!==null&&(m=y,y=St(i,a),y!=null&&f.unshift(qo(i,y,m)),y=St(i,s),y!=null&&f.push(qo(i,y,m))),i=i.return}return f}function Ls(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Qp(i,s,a,f,m){for(var y=s._reactName,T=[];a!==null&&a!==f;){var F=a,z=F.alternate,te=F.stateNode;if(z!==null&&z===f)break;F.tag===5&&te!==null&&(F=te,m?(z=St(a,y),z!=null&&T.unshift(qo(a,z,F))):m||(z=St(a,y),z!=null&&T.push(qo(a,z,F)))),a=a.return}T.length!==0&&i.push({event:s,listeners:T})}var uM=/\r\n?/g,fM=/\u0000|\uFFFD/g;function Jp(i){return(typeof i=="string"?i:""+i).replace(uM,`
`).replace(fM,"")}function dl(i,s,a){if(s=Jp(s),Jp(i)!==s&&a)throw Error(t(425))}function hl(){}var Lu=null,Du=null;function Nu(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Iu=typeof setTimeout=="function"?setTimeout:void 0,dM=typeof clearTimeout=="function"?clearTimeout:void 0,em=typeof Promise=="function"?Promise:void 0,hM=typeof queueMicrotask=="function"?queueMicrotask:typeof em<"u"?function(i){return em.resolve(null).then(i).catch(pM)}:Iu;function pM(i){setTimeout(function(){throw i})}function Uu(i,s){var a=s,f=0;do{var m=a.nextSibling;if(i.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(f===0){i.removeChild(m),Oo(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=m}while(a);Oo(s)}function mr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function tm(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var Ds=Math.random().toString(36).slice(2),Ci="__reactFiber$"+Ds,Yo="__reactProps$"+Ds,Wi="__reactContainer$"+Ds,Fu="__reactEvents$"+Ds,mM="__reactListeners$"+Ds,gM="__reactHandles$"+Ds;function $r(i){var s=i[Ci];if(s)return s;for(var a=i.parentNode;a;){if(s=a[Wi]||a[Ci]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=tm(i);i!==null;){if(a=i[Ci])return a;i=tm(i)}return s}i=a,a=i.parentNode}return null}function $o(i){return i=i[Ci]||i[Wi],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ns(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function pl(i){return i[Yo]||null}var Ou=[],Is=-1;function gr(i){return{current:i}}function It(i){0>Is||(i.current=Ou[Is],Ou[Is]=null,Is--)}function Dt(i,s){Is++,Ou[Is]=i.current,i.current=s}var vr={},yn=gr(vr),Fn=gr(!1),Kr=vr;function Us(i,s){var a=i.type.contextTypes;if(!a)return vr;var f=i.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var m={},y;for(y in a)m[y]=s[y];return f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=m),m}function On(i){return i=i.childContextTypes,i!=null}function ml(){It(Fn),It(yn)}function nm(i,s,a){if(yn.current!==vr)throw Error(t(168));Dt(yn,s),Dt(Fn,a)}function im(i,s,a){var f=i.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var m in f)if(!(m in s))throw Error(t(108,Ee(i)||"Unknown",m));return j({},a,f)}function gl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||vr,Kr=yn.current,Dt(yn,i),Dt(Fn,Fn.current),!0}function rm(i,s,a){var f=i.stateNode;if(!f)throw Error(t(169));a?(i=im(i,s,Kr),f.__reactInternalMemoizedMergedChildContext=i,It(Fn),It(yn),Dt(yn,i)):It(Fn),Dt(Fn,a)}var ji=null,vl=!1,ku=!1;function sm(i){ji===null?ji=[i]:ji.push(i)}function vM(i){vl=!0,sm(i)}function _r(){if(!ku&&ji!==null){ku=!0;var i=0,s=Ct;try{var a=ji;for(Ct=1;i<a.length;i++){var f=a[i];do f=f(!0);while(f!==null)}ji=null,vl=!1}catch(m){throw ji!==null&&(ji=ji.slice(i+1)),ie(tt,_r),m}finally{Ct=s,ku=!1}}return null}var Fs=[],Os=0,_l=null,yl=0,Jn=[],ei=0,Zr=null,Xi=1,qi="";function Qr(i,s){Fs[Os++]=yl,Fs[Os++]=_l,_l=i,yl=s}function om(i,s,a){Jn[ei++]=Xi,Jn[ei++]=qi,Jn[ei++]=Zr,Zr=i;var f=Xi;i=qi;var m=32-Cn(f)-1;f&=~(1<<m),a+=1;var y=32-Cn(s)+m;if(30<y){var T=m-m%5;y=(f&(1<<T)-1).toString(32),f>>=T,m-=T,Xi=1<<32-Cn(s)+m|a<<m|f,qi=y+i}else Xi=1<<y|a<<m|f,qi=i}function Bu(i){i.return!==null&&(Qr(i,1),om(i,1,0))}function zu(i){for(;i===_l;)_l=Fs[--Os],Fs[Os]=null,yl=Fs[--Os],Fs[Os]=null;for(;i===Zr;)Zr=Jn[--ei],Jn[ei]=null,qi=Jn[--ei],Jn[ei]=null,Xi=Jn[--ei],Jn[ei]=null}var Xn=null,qn=null,Ot=!1,di=null;function am(i,s){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function lm(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Xn=i,qn=mr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Xn=i,qn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Zr!==null?{id:Xi,overflow:qi}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,Xn=i,qn=null,!0):!1;default:return!1}}function Vu(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Hu(i){if(Ot){var s=qn;if(s){var a=s;if(!lm(i,s)){if(Vu(i))throw Error(t(418));s=mr(a.nextSibling);var f=Xn;s&&lm(i,s)?am(f,a):(i.flags=i.flags&-4097|2,Ot=!1,Xn=i)}}else{if(Vu(i))throw Error(t(418));i.flags=i.flags&-4097|2,Ot=!1,Xn=i}}}function cm(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Xn=i}function xl(i){if(i!==Xn)return!1;if(!Ot)return cm(i),Ot=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Nu(i.type,i.memoizedProps)),s&&(s=qn)){if(Vu(i))throw um(),Error(t(418));for(;s;)am(i,s),s=mr(s.nextSibling)}if(cm(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){qn=mr(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}qn=null}}else qn=Xn?mr(i.stateNode.nextSibling):null;return!0}function um(){for(var i=qn;i;)i=mr(i.nextSibling)}function ks(){qn=Xn=null,Ot=!1}function Gu(i){di===null?di=[i]:di.push(i)}var _M=L.ReactCurrentBatchConfig;function Ko(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var f=a.stateNode}if(!f)throw Error(t(147,i));var m=f,y=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===y?s.ref:(s=function(T){var F=m.refs;T===null?delete F[y]:F[y]=T},s._stringRef=y,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function Sl(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function fm(i){var s=i._init;return s(i._payload)}function dm(i){function s(q,G){if(i){var Z=q.deletions;Z===null?(q.deletions=[G],q.flags|=16):Z.push(G)}}function a(q,G){if(!i)return null;for(;G!==null;)s(q,G),G=G.sibling;return null}function f(q,G){for(q=new Map;G!==null;)G.key!==null?q.set(G.key,G):q.set(G.index,G),G=G.sibling;return q}function m(q,G){return q=Ar(q,G),q.index=0,q.sibling=null,q}function y(q,G,Z){return q.index=Z,i?(Z=q.alternate,Z!==null?(Z=Z.index,Z<G?(q.flags|=2,G):Z):(q.flags|=2,G)):(q.flags|=1048576,G)}function T(q){return i&&q.alternate===null&&(q.flags|=2),q}function F(q,G,Z,Me){return G===null||G.tag!==6?(G=Uf(Z,q.mode,Me),G.return=q,G):(G=m(G,Z),G.return=q,G)}function z(q,G,Z,Me){var ze=Z.type;return ze===k?me(q,G,Z.props.children,Me,Z.key):G!==null&&(G.elementType===ze||typeof ze=="object"&&ze!==null&&ze.$$typeof===se&&fm(ze)===G.type)?(Me=m(G,Z.props),Me.ref=Ko(q,G,Z),Me.return=q,Me):(Me=jl(Z.type,Z.key,Z.props,null,q.mode,Me),Me.ref=Ko(q,G,Z),Me.return=q,Me)}function te(q,G,Z,Me){return G===null||G.tag!==4||G.stateNode.containerInfo!==Z.containerInfo||G.stateNode.implementation!==Z.implementation?(G=Ff(Z,q.mode,Me),G.return=q,G):(G=m(G,Z.children||[]),G.return=q,G)}function me(q,G,Z,Me,ze){return G===null||G.tag!==7?(G=os(Z,q.mode,Me,ze),G.return=q,G):(G=m(G,Z),G.return=q,G)}function _e(q,G,Z){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Uf(""+G,q.mode,Z),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case O:return Z=jl(G.type,G.key,G.props,null,q.mode,Z),Z.ref=Ko(q,null,G),Z.return=q,Z;case U:return G=Ff(G,q.mode,Z),G.return=q,G;case se:var Me=G._init;return _e(q,Me(G._payload),Z)}if(A(G)||$(G))return G=os(G,q.mode,Z,null),G.return=q,G;Sl(q,G)}return null}function pe(q,G,Z,Me){var ze=G!==null?G.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return ze!==null?null:F(q,G,""+Z,Me);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case O:return Z.key===ze?z(q,G,Z,Me):null;case U:return Z.key===ze?te(q,G,Z,Me):null;case se:return ze=Z._init,pe(q,G,ze(Z._payload),Me)}if(A(Z)||$(Z))return ze!==null?null:me(q,G,Z,Me,null);Sl(q,Z)}return null}function De(q,G,Z,Me,ze){if(typeof Me=="string"&&Me!==""||typeof Me=="number")return q=q.get(Z)||null,F(G,q,""+Me,ze);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case O:return q=q.get(Me.key===null?Z:Me.key)||null,z(G,q,Me,ze);case U:return q=q.get(Me.key===null?Z:Me.key)||null,te(G,q,Me,ze);case se:var Ye=Me._init;return De(q,G,Z,Ye(Me._payload),ze)}if(A(Me)||$(Me))return q=q.get(Z)||null,me(G,q,Me,ze,null);Sl(G,Me)}return null}function Fe(q,G,Z,Me){for(var ze=null,Ye=null,$e=G,Je=G=0,fn=null;$e!==null&&Je<Z.length;Je++){$e.index>Je?(fn=$e,$e=null):fn=$e.sibling;var Mt=pe(q,$e,Z[Je],Me);if(Mt===null){$e===null&&($e=fn);break}i&&$e&&Mt.alternate===null&&s(q,$e),G=y(Mt,G,Je),Ye===null?ze=Mt:Ye.sibling=Mt,Ye=Mt,$e=fn}if(Je===Z.length)return a(q,$e),Ot&&Qr(q,Je),ze;if($e===null){for(;Je<Z.length;Je++)$e=_e(q,Z[Je],Me),$e!==null&&(G=y($e,G,Je),Ye===null?ze=$e:Ye.sibling=$e,Ye=$e);return Ot&&Qr(q,Je),ze}for($e=f(q,$e);Je<Z.length;Je++)fn=De($e,q,Je,Z[Je],Me),fn!==null&&(i&&fn.alternate!==null&&$e.delete(fn.key===null?Je:fn.key),G=y(fn,G,Je),Ye===null?ze=fn:Ye.sibling=fn,Ye=fn);return i&&$e.forEach(function(Cr){return s(q,Cr)}),Ot&&Qr(q,Je),ze}function ke(q,G,Z,Me){var ze=$(Z);if(typeof ze!="function")throw Error(t(150));if(Z=ze.call(Z),Z==null)throw Error(t(151));for(var Ye=ze=null,$e=G,Je=G=0,fn=null,Mt=Z.next();$e!==null&&!Mt.done;Je++,Mt=Z.next()){$e.index>Je?(fn=$e,$e=null):fn=$e.sibling;var Cr=pe(q,$e,Mt.value,Me);if(Cr===null){$e===null&&($e=fn);break}i&&$e&&Cr.alternate===null&&s(q,$e),G=y(Cr,G,Je),Ye===null?ze=Cr:Ye.sibling=Cr,Ye=Cr,$e=fn}if(Mt.done)return a(q,$e),Ot&&Qr(q,Je),ze;if($e===null){for(;!Mt.done;Je++,Mt=Z.next())Mt=_e(q,Mt.value,Me),Mt!==null&&(G=y(Mt,G,Je),Ye===null?ze=Mt:Ye.sibling=Mt,Ye=Mt);return Ot&&Qr(q,Je),ze}for($e=f(q,$e);!Mt.done;Je++,Mt=Z.next())Mt=De($e,q,Je,Mt.value,Me),Mt!==null&&(i&&Mt.alternate!==null&&$e.delete(Mt.key===null?Je:Mt.key),G=y(Mt,G,Je),Ye===null?ze=Mt:Ye.sibling=Mt,Ye=Mt);return i&&$e.forEach(function(ZM){return s(q,ZM)}),Ot&&Qr(q,Je),ze}function Yt(q,G,Z,Me){if(typeof Z=="object"&&Z!==null&&Z.type===k&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case O:e:{for(var ze=Z.key,Ye=G;Ye!==null;){if(Ye.key===ze){if(ze=Z.type,ze===k){if(Ye.tag===7){a(q,Ye.sibling),G=m(Ye,Z.props.children),G.return=q,q=G;break e}}else if(Ye.elementType===ze||typeof ze=="object"&&ze!==null&&ze.$$typeof===se&&fm(ze)===Ye.type){a(q,Ye.sibling),G=m(Ye,Z.props),G.ref=Ko(q,Ye,Z),G.return=q,q=G;break e}a(q,Ye);break}else s(q,Ye);Ye=Ye.sibling}Z.type===k?(G=os(Z.props.children,q.mode,Me,Z.key),G.return=q,q=G):(Me=jl(Z.type,Z.key,Z.props,null,q.mode,Me),Me.ref=Ko(q,G,Z),Me.return=q,q=Me)}return T(q);case U:e:{for(Ye=Z.key;G!==null;){if(G.key===Ye)if(G.tag===4&&G.stateNode.containerInfo===Z.containerInfo&&G.stateNode.implementation===Z.implementation){a(q,G.sibling),G=m(G,Z.children||[]),G.return=q,q=G;break e}else{a(q,G);break}else s(q,G);G=G.sibling}G=Ff(Z,q.mode,Me),G.return=q,q=G}return T(q);case se:return Ye=Z._init,Yt(q,G,Ye(Z._payload),Me)}if(A(Z))return Fe(q,G,Z,Me);if($(Z))return ke(q,G,Z,Me);Sl(q,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,G!==null&&G.tag===6?(a(q,G.sibling),G=m(G,Z),G.return=q,q=G):(a(q,G),G=Uf(Z,q.mode,Me),G.return=q,q=G),T(q)):a(q,G)}return Yt}var Bs=dm(!0),hm=dm(!1),Ml=gr(null),El=null,zs=null,Wu=null;function ju(){Wu=zs=El=null}function Xu(i){var s=Ml.current;It(Ml),i._currentValue=s}function qu(i,s,a){for(;i!==null;){var f=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),i===a)break;i=i.return}}function Vs(i,s){El=i,Wu=zs=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(kn=!0),i.firstContext=null)}function ti(i){var s=i._currentValue;if(Wu!==i)if(i={context:i,memoizedValue:s,next:null},zs===null){if(El===null)throw Error(t(308));zs=i,El.dependencies={lanes:0,firstContext:i}}else zs=zs.next=i;return s}var Jr=null;function Yu(i){Jr===null?Jr=[i]:Jr.push(i)}function pm(i,s,a,f){var m=s.interleaved;return m===null?(a.next=a,Yu(s)):(a.next=m.next,m.next=a),s.interleaved=a,Yi(i,f)}function Yi(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var yr=!1;function $u(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mm(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function $i(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function xr(i,s,a){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(_t&2)!==0){var m=f.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),f.pending=s,Yi(i,a)}return m=f.interleaved,m===null?(s.next=s,Yu(f)):(s.next=m.next,m.next=s),f.interleaved=s,Yi(i,a)}function Tl(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,cu(i,a)}}function gm(i,s){var a=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var m=null,y=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};y===null?m=y=T:y=y.next=T,a=a.next}while(a!==null);y===null?m=y=s:y=y.next=s}else m=y=s;a={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:y,shared:f.shared,effects:f.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function wl(i,s,a,f){var m=i.updateQueue;yr=!1;var y=m.firstBaseUpdate,T=m.lastBaseUpdate,F=m.shared.pending;if(F!==null){m.shared.pending=null;var z=F,te=z.next;z.next=null,T===null?y=te:T.next=te,T=z;var me=i.alternate;me!==null&&(me=me.updateQueue,F=me.lastBaseUpdate,F!==T&&(F===null?me.firstBaseUpdate=te:F.next=te,me.lastBaseUpdate=z))}if(y!==null){var _e=m.baseState;T=0,me=te=z=null,F=y;do{var pe=F.lane,De=F.eventTime;if((f&pe)===pe){me!==null&&(me=me.next={eventTime:De,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Fe=i,ke=F;switch(pe=s,De=a,ke.tag){case 1:if(Fe=ke.payload,typeof Fe=="function"){_e=Fe.call(De,_e,pe);break e}_e=Fe;break e;case 3:Fe.flags=Fe.flags&-65537|128;case 0:if(Fe=ke.payload,pe=typeof Fe=="function"?Fe.call(De,_e,pe):Fe,pe==null)break e;_e=j({},_e,pe);break e;case 2:yr=!0}}F.callback!==null&&F.lane!==0&&(i.flags|=64,pe=m.effects,pe===null?m.effects=[F]:pe.push(F))}else De={eventTime:De,lane:pe,tag:F.tag,payload:F.payload,callback:F.callback,next:null},me===null?(te=me=De,z=_e):me=me.next=De,T|=pe;if(F=F.next,F===null){if(F=m.shared.pending,F===null)break;pe=F,F=pe.next,pe.next=null,m.lastBaseUpdate=pe,m.shared.pending=null}}while(!0);if(me===null&&(z=_e),m.baseState=z,m.firstBaseUpdate=te,m.lastBaseUpdate=me,s=m.shared.interleaved,s!==null){m=s;do T|=m.lane,m=m.next;while(m!==s)}else y===null&&(m.shared.lanes=0);ns|=T,i.lanes=T,i.memoizedState=_e}}function vm(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var f=i[s],m=f.callback;if(m!==null){if(f.callback=null,f=a,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var Zo={},Ri=gr(Zo),Qo=gr(Zo),Jo=gr(Zo);function es(i){if(i===Zo)throw Error(t(174));return i}function Ku(i,s){switch(Dt(Jo,s),Dt(Qo,i),Dt(Ri,Zo),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Ue(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=Ue(s,i)}It(Ri),Dt(Ri,s)}function Hs(){It(Ri),It(Qo),It(Jo)}function _m(i){es(Jo.current);var s=es(Ri.current),a=Ue(s,i.type);s!==a&&(Dt(Qo,i),Dt(Ri,a))}function Zu(i){Qo.current===i&&(It(Ri),It(Qo))}var Bt=gr(0);function Al(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Qu=[];function Ju(){for(var i=0;i<Qu.length;i++)Qu[i]._workInProgressVersionPrimary=null;Qu.length=0}var Cl=L.ReactCurrentDispatcher,ef=L.ReactCurrentBatchConfig,ts=0,zt=null,en=null,cn=null,Rl=!1,ea=!1,ta=0,yM=0;function xn(){throw Error(t(321))}function tf(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!fi(i[a],s[a]))return!1;return!0}function nf(i,s,a,f,m,y){if(ts=y,zt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Cl.current=i===null||i.memoizedState===null?EM:TM,i=a(f,m),ea){y=0;do{if(ea=!1,ta=0,25<=y)throw Error(t(301));y+=1,cn=en=null,s.updateQueue=null,Cl.current=wM,i=a(f,m)}while(ea)}if(Cl.current=Ll,s=en!==null&&en.next!==null,ts=0,cn=en=zt=null,Rl=!1,s)throw Error(t(300));return i}function rf(){var i=ta!==0;return ta=0,i}function Pi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?zt.memoizedState=cn=i:cn=cn.next=i,cn}function ni(){if(en===null){var i=zt.alternate;i=i!==null?i.memoizedState:null}else i=en.next;var s=cn===null?zt.memoizedState:cn.next;if(s!==null)cn=s,en=i;else{if(i===null)throw Error(t(310));en=i,i={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},cn===null?zt.memoizedState=cn=i:cn=cn.next=i}return cn}function na(i,s){return typeof s=="function"?s(i):s}function sf(i){var s=ni(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=en,m=f.baseQueue,y=a.pending;if(y!==null){if(m!==null){var T=m.next;m.next=y.next,y.next=T}f.baseQueue=m=y,a.pending=null}if(m!==null){y=m.next,f=f.baseState;var F=T=null,z=null,te=y;do{var me=te.lane;if((ts&me)===me)z!==null&&(z=z.next={lane:0,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),f=te.hasEagerState?te.eagerState:i(f,te.action);else{var _e={lane:me,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null};z===null?(F=z=_e,T=f):z=z.next=_e,zt.lanes|=me,ns|=me}te=te.next}while(te!==null&&te!==y);z===null?T=f:z.next=F,fi(f,s.memoizedState)||(kn=!0),s.memoizedState=f,s.baseState=T,s.baseQueue=z,a.lastRenderedState=f}if(i=a.interleaved,i!==null){m=i;do y=m.lane,zt.lanes|=y,ns|=y,m=m.next;while(m!==i)}else m===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function of(i){var s=ni(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=a.dispatch,m=a.pending,y=s.memoizedState;if(m!==null){a.pending=null;var T=m=m.next;do y=i(y,T.action),T=T.next;while(T!==m);fi(y,s.memoizedState)||(kn=!0),s.memoizedState=y,s.baseQueue===null&&(s.baseState=y),a.lastRenderedState=y}return[y,f]}function ym(){}function xm(i,s){var a=zt,f=ni(),m=s(),y=!fi(f.memoizedState,m);if(y&&(f.memoizedState=m,kn=!0),f=f.queue,af(Em.bind(null,a,f,i),[i]),f.getSnapshot!==s||y||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,ia(9,Mm.bind(null,a,f,m,s),void 0,null),un===null)throw Error(t(349));(ts&30)!==0||Sm(a,s,m)}return m}function Sm(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=zt.updateQueue,s===null?(s={lastEffect:null,stores:null},zt.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function Mm(i,s,a,f){s.value=a,s.getSnapshot=f,Tm(s)&&wm(i)}function Em(i,s,a){return a(function(){Tm(s)&&wm(i)})}function Tm(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!fi(i,a)}catch{return!0}}function wm(i){var s=Yi(i,1);s!==null&&gi(s,i,1,-1)}function Am(i){var s=Pi();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:i},s.queue=i,i=i.dispatch=MM.bind(null,zt,i),[s.memoizedState,i]}function ia(i,s,a,f){return i={tag:i,create:s,destroy:a,deps:f,next:null},s=zt.updateQueue,s===null?(s={lastEffect:null,stores:null},zt.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(f=a.next,a.next=i,i.next=f,s.lastEffect=i)),i}function Cm(){return ni().memoizedState}function Pl(i,s,a,f){var m=Pi();zt.flags|=i,m.memoizedState=ia(1|s,a,void 0,f===void 0?null:f)}function bl(i,s,a,f){var m=ni();f=f===void 0?null:f;var y=void 0;if(en!==null){var T=en.memoizedState;if(y=T.destroy,f!==null&&tf(f,T.deps)){m.memoizedState=ia(s,a,y,f);return}}zt.flags|=i,m.memoizedState=ia(1|s,a,y,f)}function Rm(i,s){return Pl(8390656,8,i,s)}function af(i,s){return bl(2048,8,i,s)}function Pm(i,s){return bl(4,2,i,s)}function bm(i,s){return bl(4,4,i,s)}function Lm(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Dm(i,s,a){return a=a!=null?a.concat([i]):null,bl(4,4,Lm.bind(null,s,i),a)}function lf(){}function Nm(i,s){var a=ni();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&tf(s,f[1])?f[0]:(a.memoizedState=[i,s],i)}function Im(i,s){var a=ni();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&tf(s,f[1])?f[0]:(i=i(),a.memoizedState=[i,s],i)}function Um(i,s,a){return(ts&21)===0?(i.baseState&&(i.baseState=!1,kn=!0),i.memoizedState=a):(fi(a,s)||(a=Qa(),zt.lanes|=a,ns|=a,i.baseState=!0),s)}function xM(i,s){var a=Ct;Ct=a!==0&&4>a?a:4,i(!0);var f=ef.transition;ef.transition={};try{i(!1),s()}finally{Ct=a,ef.transition=f}}function Fm(){return ni().memoizedState}function SM(i,s,a){var f=Tr(i);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},Om(i))km(s,a);else if(a=pm(i,s,a,f),a!==null){var m=Pn();gi(a,i,f,m),Bm(a,s,f)}}function MM(i,s,a){var f=Tr(i),m={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(Om(i))km(s,m);else{var y=i.alternate;if(i.lanes===0&&(y===null||y.lanes===0)&&(y=s.lastRenderedReducer,y!==null))try{var T=s.lastRenderedState,F=y(T,a);if(m.hasEagerState=!0,m.eagerState=F,fi(F,T)){var z=s.interleaved;z===null?(m.next=m,Yu(s)):(m.next=z.next,z.next=m),s.interleaved=m;return}}catch{}finally{}a=pm(i,s,m,f),a!==null&&(m=Pn(),gi(a,i,f,m),Bm(a,s,f))}}function Om(i){var s=i.alternate;return i===zt||s!==null&&s===zt}function km(i,s){ea=Rl=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function Bm(i,s,a){if((a&4194240)!==0){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,cu(i,a)}}var Ll={readContext:ti,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},EM={readContext:ti,useCallback:function(i,s){return Pi().memoizedState=[i,s===void 0?null:s],i},useContext:ti,useEffect:Rm,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,Pl(4194308,4,Lm.bind(null,s,i),a)},useLayoutEffect:function(i,s){return Pl(4194308,4,i,s)},useInsertionEffect:function(i,s){return Pl(4,2,i,s)},useMemo:function(i,s){var a=Pi();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var f=Pi();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},f.queue=i,i=i.dispatch=SM.bind(null,zt,i),[f.memoizedState,i]},useRef:function(i){var s=Pi();return i={current:i},s.memoizedState=i},useState:Am,useDebugValue:lf,useDeferredValue:function(i){return Pi().memoizedState=i},useTransition:function(){var i=Am(!1),s=i[0];return i=xM.bind(null,i[1]),Pi().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var f=zt,m=Pi();if(Ot){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),un===null)throw Error(t(349));(ts&30)!==0||Sm(f,s,a)}m.memoizedState=a;var y={value:a,getSnapshot:s};return m.queue=y,Rm(Em.bind(null,f,y,i),[i]),f.flags|=2048,ia(9,Mm.bind(null,f,y,a,s),void 0,null),a},useId:function(){var i=Pi(),s=un.identifierPrefix;if(Ot){var a=qi,f=Xi;a=(f&~(1<<32-Cn(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=ta++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=yM++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},TM={readContext:ti,useCallback:Nm,useContext:ti,useEffect:af,useImperativeHandle:Dm,useInsertionEffect:Pm,useLayoutEffect:bm,useMemo:Im,useReducer:sf,useRef:Cm,useState:function(){return sf(na)},useDebugValue:lf,useDeferredValue:function(i){var s=ni();return Um(s,en.memoizedState,i)},useTransition:function(){var i=sf(na)[0],s=ni().memoizedState;return[i,s]},useMutableSource:ym,useSyncExternalStore:xm,useId:Fm,unstable_isNewReconciler:!1},wM={readContext:ti,useCallback:Nm,useContext:ti,useEffect:af,useImperativeHandle:Dm,useInsertionEffect:Pm,useLayoutEffect:bm,useMemo:Im,useReducer:of,useRef:Cm,useState:function(){return of(na)},useDebugValue:lf,useDeferredValue:function(i){var s=ni();return en===null?s.memoizedState=i:Um(s,en.memoizedState,i)},useTransition:function(){var i=of(na)[0],s=ni().memoizedState;return[i,s]},useMutableSource:ym,useSyncExternalStore:xm,useId:Fm,unstable_isNewReconciler:!1};function hi(i,s){if(i&&i.defaultProps){s=j({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function cf(i,s,a,f){s=i.memoizedState,a=a(f,s),a=a==null?s:j({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var Dl={isMounted:function(i){return(i=i._reactInternals)?Hi(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var f=Pn(),m=Tr(i),y=$i(f,m);y.payload=s,a!=null&&(y.callback=a),s=xr(i,y,m),s!==null&&(gi(s,i,m,f),Tl(s,i,m))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var f=Pn(),m=Tr(i),y=$i(f,m);y.tag=1,y.payload=s,a!=null&&(y.callback=a),s=xr(i,y,m),s!==null&&(gi(s,i,m,f),Tl(s,i,m))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=Pn(),f=Tr(i),m=$i(a,f);m.tag=2,s!=null&&(m.callback=s),s=xr(i,m,f),s!==null&&(gi(s,i,f,a),Tl(s,i,f))}};function zm(i,s,a,f,m,y,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,y,T):s.prototype&&s.prototype.isPureReactComponent?!Go(a,f)||!Go(m,y):!0}function Vm(i,s,a){var f=!1,m=vr,y=s.contextType;return typeof y=="object"&&y!==null?y=ti(y):(m=On(s)?Kr:yn.current,f=s.contextTypes,y=(f=f!=null)?Us(i,m):vr),s=new s(a,y),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Dl,i.stateNode=s,s._reactInternals=i,f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=m,i.__reactInternalMemoizedMaskedChildContext=y),s}function Hm(i,s,a,f){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==i&&Dl.enqueueReplaceState(s,s.state,null)}function uf(i,s,a,f){var m=i.stateNode;m.props=a,m.state=i.memoizedState,m.refs={},$u(i);var y=s.contextType;typeof y=="object"&&y!==null?m.context=ti(y):(y=On(s)?Kr:yn.current,m.context=Us(i,y)),m.state=i.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(cf(i,s,y,a),m.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&Dl.enqueueReplaceState(m,m.state,null),wl(i,a,m,f),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308)}function Gs(i,s){try{var a="",f=s;do a+=he(f),f=f.return;while(f);var m=a}catch(y){m=`
Error generating stack: `+y.message+`
`+y.stack}return{value:i,source:s,stack:m,digest:null}}function ff(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function df(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var AM=typeof WeakMap=="function"?WeakMap:Map;function Gm(i,s,a){a=$i(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Bl||(Bl=!0,Cf=f),df(i,s)},a}function Wm(i,s,a){a=$i(-1,a),a.tag=3;var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var m=s.value;a.payload=function(){return f(m)},a.callback=function(){df(i,s)}}var y=i.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(a.callback=function(){df(i,s),typeof f!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),a}function jm(i,s,a){var f=i.pingCache;if(f===null){f=i.pingCache=new AM;var m=new Set;f.set(s,m)}else m=f.get(s),m===void 0&&(m=new Set,f.set(s,m));m.has(a)||(m.add(a),i=zM.bind(null,i,s,a),s.then(i,i))}function Xm(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function qm(i,s,a,f,m){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=$i(-1,1),s.tag=2,xr(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=m,i)}var CM=L.ReactCurrentOwner,kn=!1;function Rn(i,s,a,f){s.child=i===null?hm(s,null,a,f):Bs(s,i.child,a,f)}function Ym(i,s,a,f,m){a=a.render;var y=s.ref;return Vs(s,m),f=nf(i,s,a,f,y,m),a=rf(),i!==null&&!kn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~m,Ki(i,s,m)):(Ot&&a&&Bu(s),s.flags|=1,Rn(i,s,f,m),s.child)}function $m(i,s,a,f,m){if(i===null){var y=a.type;return typeof y=="function"&&!If(y)&&y.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=y,Km(i,s,y,f,m)):(i=jl(a.type,null,f,s,s.mode,m),i.ref=s.ref,i.return=s,s.child=i)}if(y=i.child,(i.lanes&m)===0){var T=y.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(T,f)&&i.ref===s.ref)return Ki(i,s,m)}return s.flags|=1,i=Ar(y,f),i.ref=s.ref,i.return=s,s.child=i}function Km(i,s,a,f,m){if(i!==null){var y=i.memoizedProps;if(Go(y,f)&&i.ref===s.ref)if(kn=!1,s.pendingProps=f=y,(i.lanes&m)!==0)(i.flags&131072)!==0&&(kn=!0);else return s.lanes=i.lanes,Ki(i,s,m)}return hf(i,s,a,f,m)}function Zm(i,s,a){var f=s.pendingProps,m=f.children,y=i!==null?i.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(js,Yn),Yn|=a;else{if((a&1073741824)===0)return i=y!==null?y.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Dt(js,Yn),Yn|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=y!==null?y.baseLanes:a,Dt(js,Yn),Yn|=f}else y!==null?(f=y.baseLanes|a,s.memoizedState=null):f=a,Dt(js,Yn),Yn|=f;return Rn(i,s,m,a),s.child}function Qm(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function hf(i,s,a,f,m){var y=On(a)?Kr:yn.current;return y=Us(s,y),Vs(s,m),a=nf(i,s,a,f,y,m),f=rf(),i!==null&&!kn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~m,Ki(i,s,m)):(Ot&&f&&Bu(s),s.flags|=1,Rn(i,s,a,m),s.child)}function Jm(i,s,a,f,m){if(On(a)){var y=!0;gl(s)}else y=!1;if(Vs(s,m),s.stateNode===null)Il(i,s),Vm(s,a,f),uf(s,a,f,m),f=!0;else if(i===null){var T=s.stateNode,F=s.memoizedProps;T.props=F;var z=T.context,te=a.contextType;typeof te=="object"&&te!==null?te=ti(te):(te=On(a)?Kr:yn.current,te=Us(s,te));var me=a.getDerivedStateFromProps,_e=typeof me=="function"||typeof T.getSnapshotBeforeUpdate=="function";_e||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==f||z!==te)&&Hm(s,T,f,te),yr=!1;var pe=s.memoizedState;T.state=pe,wl(s,f,T,m),z=s.memoizedState,F!==f||pe!==z||Fn.current||yr?(typeof me=="function"&&(cf(s,a,me,f),z=s.memoizedState),(F=yr||zm(s,a,F,f,pe,z,te))?(_e||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=z),T.props=f,T.state=z,T.context=te,f=F):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{T=s.stateNode,mm(i,s),F=s.memoizedProps,te=s.type===s.elementType?F:hi(s.type,F),T.props=te,_e=s.pendingProps,pe=T.context,z=a.contextType,typeof z=="object"&&z!==null?z=ti(z):(z=On(a)?Kr:yn.current,z=Us(s,z));var De=a.getDerivedStateFromProps;(me=typeof De=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==_e||pe!==z)&&Hm(s,T,f,z),yr=!1,pe=s.memoizedState,T.state=pe,wl(s,f,T,m);var Fe=s.memoizedState;F!==_e||pe!==Fe||Fn.current||yr?(typeof De=="function"&&(cf(s,a,De,f),Fe=s.memoizedState),(te=yr||zm(s,a,te,f,pe,Fe,z)||!1)?(me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,Fe,z),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,Fe,z)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===i.memoizedProps&&pe===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&pe===i.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=Fe),T.props=f,T.state=Fe,T.context=z,f=te):(typeof T.componentDidUpdate!="function"||F===i.memoizedProps&&pe===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&pe===i.memoizedState||(s.flags|=1024),f=!1)}return pf(i,s,a,f,y,m)}function pf(i,s,a,f,m,y){Qm(i,s);var T=(s.flags&128)!==0;if(!f&&!T)return m&&rm(s,a,!1),Ki(i,s,y);f=s.stateNode,CM.current=s;var F=T&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,i!==null&&T?(s.child=Bs(s,i.child,null,y),s.child=Bs(s,null,F,y)):Rn(i,s,F,y),s.memoizedState=f.state,m&&rm(s,a,!0),s.child}function eg(i){var s=i.stateNode;s.pendingContext?nm(i,s.pendingContext,s.pendingContext!==s.context):s.context&&nm(i,s.context,!1),Ku(i,s.containerInfo)}function tg(i,s,a,f,m){return ks(),Gu(m),s.flags|=256,Rn(i,s,a,f),s.child}var mf={dehydrated:null,treeContext:null,retryLane:0};function gf(i){return{baseLanes:i,cachePool:null,transitions:null}}function ng(i,s,a){var f=s.pendingProps,m=Bt.current,y=!1,T=(s.flags&128)!==0,F;if((F=T)||(F=i!==null&&i.memoizedState===null?!1:(m&2)!==0),F?(y=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(m|=1),Dt(Bt,m&1),i===null)return Hu(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=f.children,i=f.fallback,y?(f=s.mode,y=s.child,T={mode:"hidden",children:T},(f&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=T):y=Xl(T,f,0,null),i=os(i,f,a,null),y.return=s,i.return=s,y.sibling=i,s.child=y,s.child.memoizedState=gf(a),s.memoizedState=mf,i):vf(s,T));if(m=i.memoizedState,m!==null&&(F=m.dehydrated,F!==null))return RM(i,s,T,f,F,m,a);if(y){y=f.fallback,T=s.mode,m=i.child,F=m.sibling;var z={mode:"hidden",children:f.children};return(T&1)===0&&s.child!==m?(f=s.child,f.childLanes=0,f.pendingProps=z,s.deletions=null):(f=Ar(m,z),f.subtreeFlags=m.subtreeFlags&14680064),F!==null?y=Ar(F,y):(y=os(y,T,a,null),y.flags|=2),y.return=s,f.return=s,f.sibling=y,s.child=f,f=y,y=s.child,T=i.child.memoizedState,T=T===null?gf(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},y.memoizedState=T,y.childLanes=i.childLanes&~a,s.memoizedState=mf,f}return y=i.child,i=y.sibling,f=Ar(y,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=f,s.memoizedState=null,f}function vf(i,s){return s=Xl({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Nl(i,s,a,f){return f!==null&&Gu(f),Bs(s,i.child,null,a),i=vf(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function RM(i,s,a,f,m,y,T){if(a)return s.flags&256?(s.flags&=-257,f=ff(Error(t(422))),Nl(i,s,T,f)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(y=f.fallback,m=s.mode,f=Xl({mode:"visible",children:f.children},m,0,null),y=os(y,m,T,null),y.flags|=2,f.return=s,y.return=s,f.sibling=y,s.child=f,(s.mode&1)!==0&&Bs(s,i.child,null,T),s.child.memoizedState=gf(T),s.memoizedState=mf,y);if((s.mode&1)===0)return Nl(i,s,T,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var F=f.dgst;return f=F,y=Error(t(419)),f=ff(y,f,void 0),Nl(i,s,T,f)}if(F=(T&i.childLanes)!==0,kn||F){if(f=un,f!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|T))!==0?0:m,m!==0&&m!==y.retryLane&&(y.retryLane=m,Yi(i,m),gi(f,i,m,-1))}return Nf(),f=ff(Error(t(421))),Nl(i,s,T,f)}return m.data==="$?"?(s.flags|=128,s.child=i.child,s=VM.bind(null,i),m._reactRetry=s,null):(i=y.treeContext,qn=mr(m.nextSibling),Xn=s,Ot=!0,di=null,i!==null&&(Jn[ei++]=Xi,Jn[ei++]=qi,Jn[ei++]=Zr,Xi=i.id,qi=i.overflow,Zr=s),s=vf(s,f.children),s.flags|=4096,s)}function ig(i,s,a){i.lanes|=s;var f=i.alternate;f!==null&&(f.lanes|=s),qu(i.return,s,a)}function _f(i,s,a,f,m){var y=i.memoizedState;y===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:m}:(y.isBackwards=s,y.rendering=null,y.renderingStartTime=0,y.last=f,y.tail=a,y.tailMode=m)}function rg(i,s,a){var f=s.pendingProps,m=f.revealOrder,y=f.tail;if(Rn(i,s,f.children,a),f=Bt.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&ig(i,a,s);else if(i.tag===19)ig(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}f&=1}if(Dt(Bt,f),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(a=s.child,m=null;a!==null;)i=a.alternate,i!==null&&Al(i)===null&&(m=a),a=a.sibling;a=m,a===null?(m=s.child,s.child=null):(m=a.sibling,a.sibling=null),_f(s,!1,m,a,y);break;case"backwards":for(a=null,m=s.child,s.child=null;m!==null;){if(i=m.alternate,i!==null&&Al(i)===null){s.child=m;break}i=m.sibling,m.sibling=a,a=m,m=i}_f(s,!0,a,null,y);break;case"together":_f(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Il(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function Ki(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),ns|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Ar(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Ar(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function PM(i,s,a){switch(s.tag){case 3:eg(s),ks();break;case 5:_m(s);break;case 1:On(s.type)&&gl(s);break;case 4:Ku(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,m=s.memoizedProps.value;Dt(Ml,f._currentValue),f._currentValue=m;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Dt(Bt,Bt.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?ng(i,s,a):(Dt(Bt,Bt.current&1),i=Ki(i,s,a),i!==null?i.sibling:null);Dt(Bt,Bt.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(i.flags&128)!==0){if(f)return rg(i,s,a);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Dt(Bt,Bt.current),f)break;return null;case 22:case 23:return s.lanes=0,Zm(i,s,a)}return Ki(i,s,a)}var sg,yf,og,ag;sg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},yf=function(){},og=function(i,s,a,f){var m=i.memoizedProps;if(m!==f){i=s.stateNode,es(Ri.current);var y=null;switch(a){case"input":m=je(i,m),f=je(i,f),y=[];break;case"select":m=j({},m,{value:void 0}),f=j({},f,{value:void 0}),y=[];break;case"textarea":m=ye(i,m),f=ye(i,f),y=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(i.onclick=hl)}it(a,f);var T;a=null;for(te in m)if(!f.hasOwnProperty(te)&&m.hasOwnProperty(te)&&m[te]!=null)if(te==="style"){var F=m[te];for(T in F)F.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else te!=="dangerouslySetInnerHTML"&&te!=="children"&&te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&te!=="autoFocus"&&(o.hasOwnProperty(te)?y||(y=[]):(y=y||[]).push(te,null));for(te in f){var z=f[te];if(F=m!=null?m[te]:void 0,f.hasOwnProperty(te)&&z!==F&&(z!=null||F!=null))if(te==="style")if(F){for(T in F)!F.hasOwnProperty(T)||z&&z.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in z)z.hasOwnProperty(T)&&F[T]!==z[T]&&(a||(a={}),a[T]=z[T])}else a||(y||(y=[]),y.push(te,a)),a=z;else te==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,F=F?F.__html:void 0,z!=null&&F!==z&&(y=y||[]).push(te,z)):te==="children"?typeof z!="string"&&typeof z!="number"||(y=y||[]).push(te,""+z):te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&(o.hasOwnProperty(te)?(z!=null&&te==="onScroll"&&Nt("scroll",i),y||F===z||(y=[])):(y=y||[]).push(te,z))}a&&(y=y||[]).push("style",a);var te=y;(s.updateQueue=te)&&(s.flags|=4)}},ag=function(i,s,a,f){a!==f&&(s.flags|=4)};function ra(i,s){if(!Ot)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null}}function Sn(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,f=0;if(s)for(var m=i.child;m!==null;)a|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=i,m=m.sibling;else for(m=i.child;m!==null;)a|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=i,m=m.sibling;return i.subtreeFlags|=f,i.childLanes=a,s}function bM(i,s,a){var f=s.pendingProps;switch(zu(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(s),null;case 1:return On(s.type)&&ml(),Sn(s),null;case 3:return f=s.stateNode,Hs(),It(Fn),It(yn),Ju(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(i===null||i.child===null)&&(xl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,di!==null&&(bf(di),di=null))),yf(i,s),Sn(s),null;case 5:Zu(s);var m=es(Jo.current);if(a=s.type,i!==null&&s.stateNode!=null)og(i,s,a,f,m),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return Sn(s),null}if(i=es(Ri.current),xl(s)){f=s.stateNode,a=s.type;var y=s.memoizedProps;switch(f[Ci]=s,f[Yo]=y,i=(s.mode&1)!==0,a){case"dialog":Nt("cancel",f),Nt("close",f);break;case"iframe":case"object":case"embed":Nt("load",f);break;case"video":case"audio":for(m=0;m<jo.length;m++)Nt(jo[m],f);break;case"source":Nt("error",f);break;case"img":case"image":case"link":Nt("error",f),Nt("load",f);break;case"details":Nt("toggle",f);break;case"input":nt(f,y),Nt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!y.multiple},Nt("invalid",f);break;case"textarea":ve(f,y),Nt("invalid",f)}it(a,y),m=null;for(var T in y)if(y.hasOwnProperty(T)){var F=y[T];T==="children"?typeof F=="string"?f.textContent!==F&&(y.suppressHydrationWarning!==!0&&dl(f.textContent,F,i),m=["children",F]):typeof F=="number"&&f.textContent!==""+F&&(y.suppressHydrationWarning!==!0&&dl(f.textContent,F,i),m=["children",""+F]):o.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&Nt("scroll",f)}switch(a){case"input":dt(f),st(f,y,!0);break;case"textarea":dt(f),He(f);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(f.onclick=hl)}f=m,s.updateQueue=f,f!==null&&(s.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Pe(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof f.is=="string"?i=T.createElement(a,{is:f.is}):(i=T.createElement(a),a==="select"&&(T=i,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):i=T.createElementNS(i,a),i[Ci]=s,i[Yo]=f,sg(i,s,!1,!1),s.stateNode=i;e:{switch(T=vt(a,f),a){case"dialog":Nt("cancel",i),Nt("close",i),m=f;break;case"iframe":case"object":case"embed":Nt("load",i),m=f;break;case"video":case"audio":for(m=0;m<jo.length;m++)Nt(jo[m],i);m=f;break;case"source":Nt("error",i),m=f;break;case"img":case"image":case"link":Nt("error",i),Nt("load",i),m=f;break;case"details":Nt("toggle",i),m=f;break;case"input":nt(i,f),m=je(i,f),Nt("invalid",i);break;case"option":m=f;break;case"select":i._wrapperState={wasMultiple:!!f.multiple},m=j({},f,{value:void 0}),Nt("invalid",i);break;case"textarea":ve(i,f),m=ye(i,f),Nt("invalid",i);break;default:m=f}it(a,m),F=m;for(y in F)if(F.hasOwnProperty(y)){var z=F[y];y==="style"?We(i,z):y==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&ot(i,z)):y==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&ge(i,z):typeof z=="number"&&ge(i,""+z):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(o.hasOwnProperty(y)?z!=null&&y==="onScroll"&&Nt("scroll",i):z!=null&&w(i,y,z,T))}switch(a){case"input":dt(i),st(i,f,!1);break;case"textarea":dt(i),He(i);break;case"option":f.value!=null&&i.setAttribute("value",""+Ce(f.value));break;case"select":i.multiple=!!f.multiple,y=f.value,y!=null?ee(i,!!f.multiple,y,!1):f.defaultValue!=null&&ee(i,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(i.onclick=hl)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Sn(s),null;case 6:if(i&&s.stateNode!=null)ag(i,s,i.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(a=es(Jo.current),es(Ri.current),xl(s)){if(f=s.stateNode,a=s.memoizedProps,f[Ci]=s,(y=f.nodeValue!==a)&&(i=Xn,i!==null))switch(i.tag){case 3:dl(f.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&dl(f.nodeValue,a,(i.mode&1)!==0)}y&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Ci]=s,s.stateNode=f}return Sn(s),null;case 13:if(It(Bt),f=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Ot&&qn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)um(),ks(),s.flags|=98560,y=!1;else if(y=xl(s),f!==null&&f.dehydrated!==null){if(i===null){if(!y)throw Error(t(318));if(y=s.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[Ci]=s}else ks(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Sn(s),y=!1}else di!==null&&(bf(di),di=null),y=!0;if(!y)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(i!==null&&i.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Bt.current&1)!==0?tn===0&&(tn=3):Nf())),s.updateQueue!==null&&(s.flags|=4),Sn(s),null);case 4:return Hs(),yf(i,s),i===null&&Xo(s.stateNode.containerInfo),Sn(s),null;case 10:return Xu(s.type._context),Sn(s),null;case 17:return On(s.type)&&ml(),Sn(s),null;case 19:if(It(Bt),y=s.memoizedState,y===null)return Sn(s),null;if(f=(s.flags&128)!==0,T=y.rendering,T===null)if(f)ra(y,!1);else{if(tn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=Al(i),T!==null){for(s.flags|=128,ra(y,!1),f=T.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)y=a,i=f,y.flags&=14680066,T=y.alternate,T===null?(y.childLanes=0,y.lanes=i,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=T.childLanes,y.lanes=T.lanes,y.child=T.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=T.memoizedProps,y.memoizedState=T.memoizedState,y.updateQueue=T.updateQueue,y.type=T.type,i=T.dependencies,y.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Dt(Bt,Bt.current&1|2),s.child}i=i.sibling}y.tail!==null&&Ne()>Xs&&(s.flags|=128,f=!0,ra(y,!1),s.lanes=4194304)}else{if(!f)if(i=Al(T),i!==null){if(s.flags|=128,f=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),ra(y,!0),y.tail===null&&y.tailMode==="hidden"&&!T.alternate&&!Ot)return Sn(s),null}else 2*Ne()-y.renderingStartTime>Xs&&a!==1073741824&&(s.flags|=128,f=!0,ra(y,!1),s.lanes=4194304);y.isBackwards?(T.sibling=s.child,s.child=T):(a=y.last,a!==null?a.sibling=T:s.child=T,y.last=T)}return y.tail!==null?(s=y.tail,y.rendering=s,y.tail=s.sibling,y.renderingStartTime=Ne(),s.sibling=null,a=Bt.current,Dt(Bt,f?a&1|2:a&1),s):(Sn(s),null);case 22:case 23:return Df(),f=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(Yn&1073741824)!==0&&(Sn(s),s.subtreeFlags&6&&(s.flags|=8192)):Sn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function LM(i,s){switch(zu(s),s.tag){case 1:return On(s.type)&&ml(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Hs(),It(Fn),It(yn),Ju(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Zu(s),null;case 13:if(It(Bt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));ks()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return It(Bt),null;case 4:return Hs(),null;case 10:return Xu(s.type._context),null;case 22:case 23:return Df(),null;case 24:return null;default:return null}}var Ul=!1,Mn=!1,DM=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function Ws(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){Gt(i,s,f)}else a.current=null}function xf(i,s,a){try{a()}catch(f){Gt(i,s,f)}}var lg=!1;function NM(i,s){if(Lu=tl,i=zp(),Eu(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var m=f.anchorOffset,y=f.focusNode;f=f.focusOffset;try{a.nodeType,y.nodeType}catch{a=null;break e}var T=0,F=-1,z=-1,te=0,me=0,_e=i,pe=null;t:for(;;){for(var De;_e!==a||m!==0&&_e.nodeType!==3||(F=T+m),_e!==y||f!==0&&_e.nodeType!==3||(z=T+f),_e.nodeType===3&&(T+=_e.nodeValue.length),(De=_e.firstChild)!==null;)pe=_e,_e=De;for(;;){if(_e===i)break t;if(pe===a&&++te===m&&(F=T),pe===y&&++me===f&&(z=T),(De=_e.nextSibling)!==null)break;_e=pe,pe=_e.parentNode}_e=De}a=F===-1||z===-1?null:{start:F,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(Du={focusedElem:i,selectionRange:a},tl=!1,Ie=s;Ie!==null;)if(s=Ie,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Ie=i;else for(;Ie!==null;){s=Ie;try{var Fe=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Fe!==null){var ke=Fe.memoizedProps,Yt=Fe.memoizedState,q=s.stateNode,G=q.getSnapshotBeforeUpdate(s.elementType===s.type?ke:hi(s.type,ke),Yt);q.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var Z=s.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Me){Gt(s,s.return,Me)}if(i=s.sibling,i!==null){i.return=s.return,Ie=i;break}Ie=s.return}return Fe=lg,lg=!1,Fe}function sa(i,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&i)===i){var y=m.destroy;m.destroy=void 0,y!==void 0&&xf(s,a,y)}m=m.next}while(m!==f)}}function Fl(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Sf(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function cg(i){var s=i.alternate;s!==null&&(i.alternate=null,cg(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Ci],delete s[Yo],delete s[Fu],delete s[mM],delete s[gM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function ug(i){return i.tag===5||i.tag===3||i.tag===4}function fg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||ug(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Mf(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=hl));else if(f!==4&&(i=i.child,i!==null))for(Mf(i,s,a),i=i.sibling;i!==null;)Mf(i,s,a),i=i.sibling}function Ef(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(f!==4&&(i=i.child,i!==null))for(Ef(i,s,a),i=i.sibling;i!==null;)Ef(i,s,a),i=i.sibling}var mn=null,pi=!1;function Sr(i,s,a){for(a=a.child;a!==null;)dg(i,s,a),a=a.sibling}function dg(i,s,a){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(In,a)}catch{}switch(a.tag){case 5:Mn||Ws(a,s);case 6:var f=mn,m=pi;mn=null,Sr(i,s,a),mn=f,pi=m,mn!==null&&(pi?(i=mn,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):mn.removeChild(a.stateNode));break;case 18:mn!==null&&(pi?(i=mn,a=a.stateNode,i.nodeType===8?Uu(i.parentNode,a):i.nodeType===1&&Uu(i,a),Oo(i)):Uu(mn,a.stateNode));break;case 4:f=mn,m=pi,mn=a.stateNode.containerInfo,pi=!0,Sr(i,s,a),mn=f,pi=m;break;case 0:case 11:case 14:case 15:if(!Mn&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var y=m,T=y.destroy;y=y.tag,T!==void 0&&((y&2)!==0||(y&4)!==0)&&xf(a,s,T),m=m.next}while(m!==f)}Sr(i,s,a);break;case 1:if(!Mn&&(Ws(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(F){Gt(a,s,F)}Sr(i,s,a);break;case 21:Sr(i,s,a);break;case 22:a.mode&1?(Mn=(f=Mn)||a.memoizedState!==null,Sr(i,s,a),Mn=f):Sr(i,s,a);break;default:Sr(i,s,a)}}function hg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new DM),s.forEach(function(f){var m=HM.bind(null,i,f);a.has(f)||(a.add(f),f.then(m,m))})}}function mi(i,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var m=a[f];try{var y=i,T=s,F=T;e:for(;F!==null;){switch(F.tag){case 5:mn=F.stateNode,pi=!1;break e;case 3:mn=F.stateNode.containerInfo,pi=!0;break e;case 4:mn=F.stateNode.containerInfo,pi=!0;break e}F=F.return}if(mn===null)throw Error(t(160));dg(y,T,m),mn=null,pi=!1;var z=m.alternate;z!==null&&(z.return=null),m.return=null}catch(te){Gt(m,s,te)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)pg(s,i),s=s.sibling}function pg(i,s){var a=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(mi(s,i),bi(i),f&4){try{sa(3,i,i.return),Fl(3,i)}catch(ke){Gt(i,i.return,ke)}try{sa(5,i,i.return)}catch(ke){Gt(i,i.return,ke)}}break;case 1:mi(s,i),bi(i),f&512&&a!==null&&Ws(a,a.return);break;case 5:if(mi(s,i),bi(i),f&512&&a!==null&&Ws(a,a.return),i.flags&32){var m=i.stateNode;try{ge(m,"")}catch(ke){Gt(i,i.return,ke)}}if(f&4&&(m=i.stateNode,m!=null)){var y=i.memoizedProps,T=a!==null?a.memoizedProps:y,F=i.type,z=i.updateQueue;if(i.updateQueue=null,z!==null)try{F==="input"&&y.type==="radio"&&y.name!=null&&Ve(m,y),vt(F,T);var te=vt(F,y);for(T=0;T<z.length;T+=2){var me=z[T],_e=z[T+1];me==="style"?We(m,_e):me==="dangerouslySetInnerHTML"?ot(m,_e):me==="children"?ge(m,_e):w(m,me,_e,te)}switch(F){case"input":Pt(m,y);break;case"textarea":xe(m,y);break;case"select":var pe=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!y.multiple;var De=y.value;De!=null?ee(m,!!y.multiple,De,!1):pe!==!!y.multiple&&(y.defaultValue!=null?ee(m,!!y.multiple,y.defaultValue,!0):ee(m,!!y.multiple,y.multiple?[]:"",!1))}m[Yo]=y}catch(ke){Gt(i,i.return,ke)}}break;case 6:if(mi(s,i),bi(i),f&4){if(i.stateNode===null)throw Error(t(162));m=i.stateNode,y=i.memoizedProps;try{m.nodeValue=y}catch(ke){Gt(i,i.return,ke)}}break;case 3:if(mi(s,i),bi(i),f&4&&a!==null&&a.memoizedState.isDehydrated)try{Oo(s.containerInfo)}catch(ke){Gt(i,i.return,ke)}break;case 4:mi(s,i),bi(i);break;case 13:mi(s,i),bi(i),m=i.child,m.flags&8192&&(y=m.memoizedState!==null,m.stateNode.isHidden=y,!y||m.alternate!==null&&m.alternate.memoizedState!==null||(Af=Ne())),f&4&&hg(i);break;case 22:if(me=a!==null&&a.memoizedState!==null,i.mode&1?(Mn=(te=Mn)||me,mi(s,i),Mn=te):mi(s,i),bi(i),f&8192){if(te=i.memoizedState!==null,(i.stateNode.isHidden=te)&&!me&&(i.mode&1)!==0)for(Ie=i,me=i.child;me!==null;){for(_e=Ie=me;Ie!==null;){switch(pe=Ie,De=pe.child,pe.tag){case 0:case 11:case 14:case 15:sa(4,pe,pe.return);break;case 1:Ws(pe,pe.return);var Fe=pe.stateNode;if(typeof Fe.componentWillUnmount=="function"){f=pe,a=pe.return;try{s=f,Fe.props=s.memoizedProps,Fe.state=s.memoizedState,Fe.componentWillUnmount()}catch(ke){Gt(f,a,ke)}}break;case 5:Ws(pe,pe.return);break;case 22:if(pe.memoizedState!==null){vg(_e);continue}}De!==null?(De.return=pe,Ie=De):vg(_e)}me=me.sibling}e:for(me=null,_e=i;;){if(_e.tag===5){if(me===null){me=_e;try{m=_e.stateNode,te?(y=m.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(F=_e.stateNode,z=_e.memoizedProps.style,T=z!=null&&z.hasOwnProperty("display")?z.display:null,F.style.display=et("display",T))}catch(ke){Gt(i,i.return,ke)}}}else if(_e.tag===6){if(me===null)try{_e.stateNode.nodeValue=te?"":_e.memoizedProps}catch(ke){Gt(i,i.return,ke)}}else if((_e.tag!==22&&_e.tag!==23||_e.memoizedState===null||_e===i)&&_e.child!==null){_e.child.return=_e,_e=_e.child;continue}if(_e===i)break e;for(;_e.sibling===null;){if(_e.return===null||_e.return===i)break e;me===_e&&(me=null),_e=_e.return}me===_e&&(me=null),_e.sibling.return=_e.return,_e=_e.sibling}}break;case 19:mi(s,i),bi(i),f&4&&hg(i);break;case 21:break;default:mi(s,i),bi(i)}}function bi(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(ug(a)){var f=a;break e}a=a.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(ge(m,""),f.flags&=-33);var y=fg(i);Ef(i,y,m);break;case 3:case 4:var T=f.stateNode.containerInfo,F=fg(i);Mf(i,F,T);break;default:throw Error(t(161))}}catch(z){Gt(i,i.return,z)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function IM(i,s,a){Ie=i,mg(i)}function mg(i,s,a){for(var f=(i.mode&1)!==0;Ie!==null;){var m=Ie,y=m.child;if(m.tag===22&&f){var T=m.memoizedState!==null||Ul;if(!T){var F=m.alternate,z=F!==null&&F.memoizedState!==null||Mn;F=Ul;var te=Mn;if(Ul=T,(Mn=z)&&!te)for(Ie=m;Ie!==null;)T=Ie,z=T.child,T.tag===22&&T.memoizedState!==null?_g(m):z!==null?(z.return=T,Ie=z):_g(m);for(;y!==null;)Ie=y,mg(y),y=y.sibling;Ie=m,Ul=F,Mn=te}gg(i)}else(m.subtreeFlags&8772)!==0&&y!==null?(y.return=m,Ie=y):gg(i)}}function gg(i){for(;Ie!==null;){var s=Ie;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:Mn||Fl(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!Mn)if(a===null)f.componentDidMount();else{var m=s.elementType===s.type?a.memoizedProps:hi(s.type,a.memoizedProps);f.componentDidUpdate(m,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var y=s.updateQueue;y!==null&&vm(s,y,f);break;case 3:var T=s.updateQueue;if(T!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}vm(s,T,a)}break;case 5:var F=s.stateNode;if(a===null&&s.flags&4){a=F;var z=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var te=s.alternate;if(te!==null){var me=te.memoizedState;if(me!==null){var _e=me.dehydrated;_e!==null&&Oo(_e)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||s.flags&512&&Sf(s)}catch(pe){Gt(s,s.return,pe)}}if(s===i){Ie=null;break}if(a=s.sibling,a!==null){a.return=s.return,Ie=a;break}Ie=s.return}}function vg(i){for(;Ie!==null;){var s=Ie;if(s===i){Ie=null;break}var a=s.sibling;if(a!==null){a.return=s.return,Ie=a;break}Ie=s.return}}function _g(i){for(;Ie!==null;){var s=Ie;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Fl(4,s)}catch(z){Gt(s,a,z)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var m=s.return;try{f.componentDidMount()}catch(z){Gt(s,m,z)}}var y=s.return;try{Sf(s)}catch(z){Gt(s,y,z)}break;case 5:var T=s.return;try{Sf(s)}catch(z){Gt(s,T,z)}}}catch(z){Gt(s,s.return,z)}if(s===i){Ie=null;break}var F=s.sibling;if(F!==null){F.return=s.return,Ie=F;break}Ie=s.return}}var UM=Math.ceil,Ol=L.ReactCurrentDispatcher,Tf=L.ReactCurrentOwner,ii=L.ReactCurrentBatchConfig,_t=0,un=null,Kt=null,gn=0,Yn=0,js=gr(0),tn=0,oa=null,ns=0,kl=0,wf=0,aa=null,Bn=null,Af=0,Xs=1/0,Zi=null,Bl=!1,Cf=null,Mr=null,zl=!1,Er=null,Vl=0,la=0,Rf=null,Hl=-1,Gl=0;function Pn(){return(_t&6)!==0?Ne():Hl!==-1?Hl:Hl=Ne()}function Tr(i){return(i.mode&1)===0?1:(_t&2)!==0&&gn!==0?gn&-gn:_M.transition!==null?(Gl===0&&(Gl=Qa()),Gl):(i=Ct,i!==0||(i=window.event,i=i===void 0?16:xp(i.type)),i)}function gi(i,s,a,f){if(50<la)throw la=0,Rf=null,Error(t(185));Do(i,a,f),((_t&2)===0||i!==un)&&(i===un&&((_t&2)===0&&(kl|=a),tn===4&&wr(i,gn)),zn(i,f),a===1&&_t===0&&(s.mode&1)===0&&(Xs=Ne()+500,vl&&_r()))}function zn(i,s){var a=i.callbackNode;Un(i,s);var f=Qn(i,i===un?gn:0);if(f===0)a!==null&&Le(a),i.callbackNode=null,i.callbackPriority=0;else if(s=f&-f,i.callbackPriority!==s){if(a!=null&&Le(a),s===1)i.tag===0?vM(xg.bind(null,i)):sm(xg.bind(null,i)),hM(function(){(_t&6)===0&&_r()}),a=null;else{switch(dp(f)){case 1:a=tt;break;case 4:a=rt;break;case 16:a=Lt;break;case 536870912:a=qt;break;default:a=Lt}a=Rg(a,yg.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function yg(i,s){if(Hl=-1,Gl=0,(_t&6)!==0)throw Error(t(327));var a=i.callbackNode;if(qs()&&i.callbackNode!==a)return null;var f=Qn(i,i===un?gn:0);if(f===0)return null;if((f&30)!==0||(f&i.expiredLanes)!==0||s)s=Wl(i,f);else{s=f;var m=_t;_t|=2;var y=Mg();(un!==i||gn!==s)&&(Zi=null,Xs=Ne()+500,rs(i,s));do try{kM();break}catch(F){Sg(i,F)}while(!0);ju(),Ol.current=y,_t=m,Kt!==null?s=0:(un=null,gn=0,s=tn)}if(s!==0){if(s===2&&(m=Yr(i),m!==0&&(f=m,s=Pf(i,m))),s===1)throw a=oa,rs(i,0),wr(i,f),zn(i,Ne()),a;if(s===6)wr(i,f);else{if(m=i.current.alternate,(f&30)===0&&!FM(m)&&(s=Wl(i,f),s===2&&(y=Yr(i),y!==0&&(f=y,s=Pf(i,y))),s===1))throw a=oa,rs(i,0),wr(i,f),zn(i,Ne()),a;switch(i.finishedWork=m,i.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:ss(i,Bn,Zi);break;case 3:if(wr(i,f),(f&130023424)===f&&(s=Af+500-Ne(),10<s)){if(Qn(i,0)!==0)break;if(m=i.suspendedLanes,(m&f)!==f){Pn(),i.pingedLanes|=i.suspendedLanes&m;break}i.timeoutHandle=Iu(ss.bind(null,i,Bn,Zi),s);break}ss(i,Bn,Zi);break;case 4:if(wr(i,f),(f&4194240)===f)break;for(s=i.eventTimes,m=-1;0<f;){var T=31-Cn(f);y=1<<T,T=s[T],T>m&&(m=T),f&=~y}if(f=m,f=Ne()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*UM(f/1960))-f,10<f){i.timeoutHandle=Iu(ss.bind(null,i,Bn,Zi),f);break}ss(i,Bn,Zi);break;case 5:ss(i,Bn,Zi);break;default:throw Error(t(329))}}}return zn(i,Ne()),i.callbackNode===a?yg.bind(null,i):null}function Pf(i,s){var a=aa;return i.current.memoizedState.isDehydrated&&(rs(i,s).flags|=256),i=Wl(i,s),i!==2&&(s=Bn,Bn=a,s!==null&&bf(s)),i}function bf(i){Bn===null?Bn=i:Bn.push.apply(Bn,i)}function FM(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var m=a[f],y=m.getSnapshot;m=m.value;try{if(!fi(y(),m))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function wr(i,s){for(s&=~wf,s&=~kl,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-Cn(s),f=1<<a;i[a]=-1,s&=~f}}function xg(i){if((_t&6)!==0)throw Error(t(327));qs();var s=Qn(i,0);if((s&1)===0)return zn(i,Ne()),null;var a=Wl(i,s);if(i.tag!==0&&a===2){var f=Yr(i);f!==0&&(s=f,a=Pf(i,f))}if(a===1)throw a=oa,rs(i,0),wr(i,s),zn(i,Ne()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,ss(i,Bn,Zi),zn(i,Ne()),null}function Lf(i,s){var a=_t;_t|=1;try{return i(s)}finally{_t=a,_t===0&&(Xs=Ne()+500,vl&&_r())}}function is(i){Er!==null&&Er.tag===0&&(_t&6)===0&&qs();var s=_t;_t|=1;var a=ii.transition,f=Ct;try{if(ii.transition=null,Ct=1,i)return i()}finally{Ct=f,ii.transition=a,_t=s,(_t&6)===0&&_r()}}function Df(){Yn=js.current,It(js)}function rs(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,dM(a)),Kt!==null)for(a=Kt.return;a!==null;){var f=a;switch(zu(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&ml();break;case 3:Hs(),It(Fn),It(yn),Ju();break;case 5:Zu(f);break;case 4:Hs();break;case 13:It(Bt);break;case 19:It(Bt);break;case 10:Xu(f.type._context);break;case 22:case 23:Df()}a=a.return}if(un=i,Kt=i=Ar(i.current,null),gn=Yn=s,tn=0,oa=null,wf=kl=ns=0,Bn=aa=null,Jr!==null){for(s=0;s<Jr.length;s++)if(a=Jr[s],f=a.interleaved,f!==null){a.interleaved=null;var m=f.next,y=a.pending;if(y!==null){var T=y.next;y.next=m,f.next=T}a.pending=f}Jr=null}return i}function Sg(i,s){do{var a=Kt;try{if(ju(),Cl.current=Ll,Rl){for(var f=zt.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}Rl=!1}if(ts=0,cn=en=zt=null,ea=!1,ta=0,Tf.current=null,a===null||a.return===null){tn=1,oa=s,Kt=null;break}e:{var y=i,T=a.return,F=a,z=s;if(s=gn,F.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var te=z,me=F,_e=me.tag;if((me.mode&1)===0&&(_e===0||_e===11||_e===15)){var pe=me.alternate;pe?(me.updateQueue=pe.updateQueue,me.memoizedState=pe.memoizedState,me.lanes=pe.lanes):(me.updateQueue=null,me.memoizedState=null)}var De=Xm(T);if(De!==null){De.flags&=-257,qm(De,T,F,y,s),De.mode&1&&jm(y,te,s),s=De,z=te;var Fe=s.updateQueue;if(Fe===null){var ke=new Set;ke.add(z),s.updateQueue=ke}else Fe.add(z);break e}else{if((s&1)===0){jm(y,te,s),Nf();break e}z=Error(t(426))}}else if(Ot&&F.mode&1){var Yt=Xm(T);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),qm(Yt,T,F,y,s),Gu(Gs(z,F));break e}}y=z=Gs(z,F),tn!==4&&(tn=2),aa===null?aa=[y]:aa.push(y),y=T;do{switch(y.tag){case 3:y.flags|=65536,s&=-s,y.lanes|=s;var q=Gm(y,z,s);gm(y,q);break e;case 1:F=z;var G=y.type,Z=y.stateNode;if((y.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(Mr===null||!Mr.has(Z)))){y.flags|=65536,s&=-s,y.lanes|=s;var Me=Wm(y,F,s);gm(y,Me);break e}}y=y.return}while(y!==null)}Tg(a)}catch(ze){s=ze,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function Mg(){var i=Ol.current;return Ol.current=Ll,i===null?Ll:i}function Nf(){(tn===0||tn===3||tn===2)&&(tn=4),un===null||(ns&268435455)===0&&(kl&268435455)===0||wr(un,gn)}function Wl(i,s){var a=_t;_t|=2;var f=Mg();(un!==i||gn!==s)&&(Zi=null,rs(i,s));do try{OM();break}catch(m){Sg(i,m)}while(!0);if(ju(),_t=a,Ol.current=f,Kt!==null)throw Error(t(261));return un=null,gn=0,tn}function OM(){for(;Kt!==null;)Eg(Kt)}function kM(){for(;Kt!==null&&!Ge();)Eg(Kt)}function Eg(i){var s=Cg(i.alternate,i,Yn);i.memoizedProps=i.pendingProps,s===null?Tg(i):Kt=s,Tf.current=null}function Tg(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=bM(a,s,Yn),a!==null){Kt=a;return}}else{if(a=LM(a,s),a!==null){a.flags&=32767,Kt=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{tn=6,Kt=null;return}}if(s=s.sibling,s!==null){Kt=s;return}Kt=s=i}while(s!==null);tn===0&&(tn=5)}function ss(i,s,a){var f=Ct,m=ii.transition;try{ii.transition=null,Ct=1,BM(i,s,a,f)}finally{ii.transition=m,Ct=f}return null}function BM(i,s,a,f){do qs();while(Er!==null);if((_t&6)!==0)throw Error(t(327));a=i.finishedWork;var m=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var y=a.lanes|a.childLanes;if(yS(i,y),i===un&&(Kt=un=null,gn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||zl||(zl=!0,Rg(Lt,function(){return qs(),null})),y=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||y){y=ii.transition,ii.transition=null;var T=Ct;Ct=1;var F=_t;_t|=4,Tf.current=null,NM(i,a),pg(a,i),sM(Du),tl=!!Lu,Du=Lu=null,i.current=a,IM(a),Ke(),_t=F,Ct=T,ii.transition=y}else i.current=a;if(zl&&(zl=!1,Er=i,Vl=m),y=i.pendingLanes,y===0&&(Mr=null),ct(a.stateNode),zn(i,Ne()),s!==null)for(f=i.onRecoverableError,a=0;a<s.length;a++)m=s[a],f(m.value,{componentStack:m.stack,digest:m.digest});if(Bl)throw Bl=!1,i=Cf,Cf=null,i;return(Vl&1)!==0&&i.tag!==0&&qs(),y=i.pendingLanes,(y&1)!==0?i===Rf?la++:(la=0,Rf=i):la=0,_r(),null}function qs(){if(Er!==null){var i=dp(Vl),s=ii.transition,a=Ct;try{if(ii.transition=null,Ct=16>i?16:i,Er===null)var f=!1;else{if(i=Er,Er=null,Vl=0,(_t&6)!==0)throw Error(t(331));var m=_t;for(_t|=4,Ie=i.current;Ie!==null;){var y=Ie,T=y.child;if((Ie.flags&16)!==0){var F=y.deletions;if(F!==null){for(var z=0;z<F.length;z++){var te=F[z];for(Ie=te;Ie!==null;){var me=Ie;switch(me.tag){case 0:case 11:case 15:sa(8,me,y)}var _e=me.child;if(_e!==null)_e.return=me,Ie=_e;else for(;Ie!==null;){me=Ie;var pe=me.sibling,De=me.return;if(cg(me),me===te){Ie=null;break}if(pe!==null){pe.return=De,Ie=pe;break}Ie=De}}}var Fe=y.alternate;if(Fe!==null){var ke=Fe.child;if(ke!==null){Fe.child=null;do{var Yt=ke.sibling;ke.sibling=null,ke=Yt}while(ke!==null)}}Ie=y}}if((y.subtreeFlags&2064)!==0&&T!==null)T.return=y,Ie=T;else e:for(;Ie!==null;){if(y=Ie,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:sa(9,y,y.return)}var q=y.sibling;if(q!==null){q.return=y.return,Ie=q;break e}Ie=y.return}}var G=i.current;for(Ie=G;Ie!==null;){T=Ie;var Z=T.child;if((T.subtreeFlags&2064)!==0&&Z!==null)Z.return=T,Ie=Z;else e:for(T=G;Ie!==null;){if(F=Ie,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Fl(9,F)}}catch(ze){Gt(F,F.return,ze)}if(F===T){Ie=null;break e}var Me=F.sibling;if(Me!==null){Me.return=F.return,Ie=Me;break e}Ie=F.return}}if(_t=m,_r(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(In,i)}catch{}f=!0}return f}finally{Ct=a,ii.transition=s}}return!1}function wg(i,s,a){s=Gs(a,s),s=Gm(i,s,1),i=xr(i,s,1),s=Pn(),i!==null&&(Do(i,1,s),zn(i,s))}function Gt(i,s,a){if(i.tag===3)wg(i,i,a);else for(;s!==null;){if(s.tag===3){wg(s,i,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Mr===null||!Mr.has(f))){i=Gs(a,i),i=Wm(s,i,1),s=xr(s,i,1),i=Pn(),s!==null&&(Do(s,1,i),zn(s,i));break}}s=s.return}}function zM(i,s,a){var f=i.pingCache;f!==null&&f.delete(s),s=Pn(),i.pingedLanes|=i.suspendedLanes&a,un===i&&(gn&a)===a&&(tn===4||tn===3&&(gn&130023424)===gn&&500>Ne()-Af?rs(i,0):wf|=a),zn(i,s)}function Ag(i,s){s===0&&((i.mode&1)===0?s=1:(s=lr,lr<<=1,(lr&130023424)===0&&(lr=4194304)));var a=Pn();i=Yi(i,s),i!==null&&(Do(i,s,a),zn(i,a))}function VM(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),Ag(i,a)}function HM(i,s){var a=0;switch(i.tag){case 13:var f=i.stateNode,m=i.memoizedState;m!==null&&(a=m.retryLane);break;case 19:f=i.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),Ag(i,a)}var Cg;Cg=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||Fn.current)kn=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return kn=!1,PM(i,s,a);kn=(i.flags&131072)!==0}else kn=!1,Ot&&(s.flags&1048576)!==0&&om(s,yl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;Il(i,s),i=s.pendingProps;var m=Us(s,yn.current);Vs(s,a),m=nf(null,s,f,i,m,a);var y=rf();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,On(f)?(y=!0,gl(s)):y=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,$u(s),m.updater=Dl,s.stateNode=m,m._reactInternals=s,uf(s,f,i,a),s=pf(null,s,f,!0,y,a)):(s.tag=0,Ot&&y&&Bu(s),Rn(null,s,m,a),s=s.child),s;case 16:f=s.elementType;e:{switch(Il(i,s),i=s.pendingProps,m=f._init,f=m(f._payload),s.type=f,m=s.tag=WM(f),i=hi(f,i),m){case 0:s=hf(null,s,f,i,a);break e;case 1:s=Jm(null,s,f,i,a);break e;case 11:s=Ym(null,s,f,i,a);break e;case 14:s=$m(null,s,f,hi(f.type,i),a);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:hi(f,m),hf(i,s,f,m,a);case 1:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:hi(f,m),Jm(i,s,f,m,a);case 3:e:{if(eg(s),i===null)throw Error(t(387));f=s.pendingProps,y=s.memoizedState,m=y.element,mm(i,s),wl(s,f,null,a);var T=s.memoizedState;if(f=T.element,y.isDehydrated)if(y={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=y,s.memoizedState=y,s.flags&256){m=Gs(Error(t(423)),s),s=tg(i,s,f,a,m);break e}else if(f!==m){m=Gs(Error(t(424)),s),s=tg(i,s,f,a,m);break e}else for(qn=mr(s.stateNode.containerInfo.firstChild),Xn=s,Ot=!0,di=null,a=hm(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ks(),f===m){s=Ki(i,s,a);break e}Rn(i,s,f,a)}s=s.child}return s;case 5:return _m(s),i===null&&Hu(s),f=s.type,m=s.pendingProps,y=i!==null?i.memoizedProps:null,T=m.children,Nu(f,m)?T=null:y!==null&&Nu(f,y)&&(s.flags|=32),Qm(i,s),Rn(i,s,T,a),s.child;case 6:return i===null&&Hu(s),null;case 13:return ng(i,s,a);case 4:return Ku(s,s.stateNode.containerInfo),f=s.pendingProps,i===null?s.child=Bs(s,null,f,a):Rn(i,s,f,a),s.child;case 11:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:hi(f,m),Ym(i,s,f,m,a);case 7:return Rn(i,s,s.pendingProps,a),s.child;case 8:return Rn(i,s,s.pendingProps.children,a),s.child;case 12:return Rn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,m=s.pendingProps,y=s.memoizedProps,T=m.value,Dt(Ml,f._currentValue),f._currentValue=T,y!==null)if(fi(y.value,T)){if(y.children===m.children&&!Fn.current){s=Ki(i,s,a);break e}}else for(y=s.child,y!==null&&(y.return=s);y!==null;){var F=y.dependencies;if(F!==null){T=y.child;for(var z=F.firstContext;z!==null;){if(z.context===f){if(y.tag===1){z=$i(-1,a&-a),z.tag=2;var te=y.updateQueue;if(te!==null){te=te.shared;var me=te.pending;me===null?z.next=z:(z.next=me.next,me.next=z),te.pending=z}}y.lanes|=a,z=y.alternate,z!==null&&(z.lanes|=a),qu(y.return,a,s),F.lanes|=a;break}z=z.next}}else if(y.tag===10)T=y.type===s.type?null:y.child;else if(y.tag===18){if(T=y.return,T===null)throw Error(t(341));T.lanes|=a,F=T.alternate,F!==null&&(F.lanes|=a),qu(T,a,s),T=y.sibling}else T=y.child;if(T!==null)T.return=y;else for(T=y;T!==null;){if(T===s){T=null;break}if(y=T.sibling,y!==null){y.return=T.return,T=y;break}T=T.return}y=T}Rn(i,s,m.children,a),s=s.child}return s;case 9:return m=s.type,f=s.pendingProps.children,Vs(s,a),m=ti(m),f=f(m),s.flags|=1,Rn(i,s,f,a),s.child;case 14:return f=s.type,m=hi(f,s.pendingProps),m=hi(f.type,m),$m(i,s,f,m,a);case 15:return Km(i,s,s.type,s.pendingProps,a);case 17:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:hi(f,m),Il(i,s),s.tag=1,On(f)?(i=!0,gl(s)):i=!1,Vs(s,a),Vm(s,f,m),uf(s,f,m,a),pf(null,s,f,!0,i,a);case 19:return rg(i,s,a);case 22:return Zm(i,s,a)}throw Error(t(156,s.tag))};function Rg(i,s){return ie(i,s)}function GM(i,s,a,f){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(i,s,a,f){return new GM(i,s,a,f)}function If(i){return i=i.prototype,!(!i||!i.isReactComponent)}function WM(i){if(typeof i=="function")return If(i)?1:0;if(i!=null){if(i=i.$$typeof,i===ce)return 11;if(i===K)return 14}return 2}function Ar(i,s){var a=i.alternate;return a===null?(a=ri(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function jl(i,s,a,f,m,y){var T=2;if(f=i,typeof i=="function")If(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case k:return os(a.children,m,y,s);case J:T=8,m|=8;break;case C:return i=ri(12,a,s,m|2),i.elementType=C,i.lanes=y,i;case fe:return i=ri(13,a,s,m),i.elementType=fe,i.lanes=y,i;case H:return i=ri(19,a,s,m),i.elementType=H,i.lanes=y,i;case Q:return Xl(a,m,y,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case N:T=10;break e;case re:T=9;break e;case ce:T=11;break e;case K:T=14;break e;case se:T=16,f=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=ri(T,a,s,m),s.elementType=i,s.type=f,s.lanes=y,s}function os(i,s,a,f){return i=ri(7,i,f,s),i.lanes=a,i}function Xl(i,s,a,f){return i=ri(22,i,f,s),i.elementType=Q,i.lanes=a,i.stateNode={isHidden:!1},i}function Uf(i,s,a){return i=ri(6,i,null,s),i.lanes=a,i}function Ff(i,s,a){return s=ri(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function jM(i,s,a,f,m){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ws(0),this.expirationTimes=ws(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ws(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Of(i,s,a,f,m,y,T,F,z){return i=new jM(i,s,a,F,z),s===1?(s=1,y===!0&&(s|=8)):s=0,y=ri(3,null,null,s),i.current=y,y.stateNode=i,y.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},$u(y),i}function XM(i,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:f==null?null:""+f,children:i,containerInfo:s,implementation:a}}function Pg(i){if(!i)return vr;i=i._reactInternals;e:{if(Hi(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(On(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(On(a))return im(i,a,s)}return s}function bg(i,s,a,f,m,y,T,F,z){return i=Of(a,f,!0,i,m,y,T,F,z),i.context=Pg(null),a=i.current,f=Pn(),m=Tr(a),y=$i(f,m),y.callback=s??null,xr(a,y,m),i.current.lanes=m,Do(i,m,f),zn(i,f),i}function ql(i,s,a,f){var m=s.current,y=Pn(),T=Tr(m);return a=Pg(a),s.context===null?s.context=a:s.pendingContext=a,s=$i(y,T),s.payload={element:i},f=f===void 0?null:f,f!==null&&(s.callback=f),i=xr(m,s,T),i!==null&&(gi(i,m,T,y),Tl(i,m,T)),T}function Yl(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Lg(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function kf(i,s){Lg(i,s),(i=i.alternate)&&Lg(i,s)}function qM(){return null}var Dg=typeof reportError=="function"?reportError:function(i){console.error(i)};function Bf(i){this._internalRoot=i}$l.prototype.render=Bf.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));ql(i,s,null,null)},$l.prototype.unmount=Bf.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;is(function(){ql(null,i,null,null)}),s[Wi]=null}};function $l(i){this._internalRoot=i}$l.prototype.unstable_scheduleHydration=function(i){if(i){var s=mp();i={blockedOn:null,target:i,priority:s};for(var a=0;a<dr.length&&s!==0&&s<dr[a].priority;a++);dr.splice(a,0,i),a===0&&_p(i)}};function zf(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Kl(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function Ng(){}function YM(i,s,a,f,m){if(m){if(typeof f=="function"){var y=f;f=function(){var te=Yl(T);y.call(te)}}var T=bg(s,f,i,0,null,!1,!1,"",Ng);return i._reactRootContainer=T,i[Wi]=T.current,Xo(i.nodeType===8?i.parentNode:i),is(),T}for(;m=i.lastChild;)i.removeChild(m);if(typeof f=="function"){var F=f;f=function(){var te=Yl(z);F.call(te)}}var z=Of(i,0,!1,null,null,!1,!1,"",Ng);return i._reactRootContainer=z,i[Wi]=z.current,Xo(i.nodeType===8?i.parentNode:i),is(function(){ql(s,z,a,f)}),z}function Zl(i,s,a,f,m){var y=a._reactRootContainer;if(y){var T=y;if(typeof m=="function"){var F=m;m=function(){var z=Yl(T);F.call(z)}}ql(s,T,i,m)}else T=YM(a,s,i,m,f);return Yl(T)}hp=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=Ht(s.pendingLanes);a!==0&&(cu(s,a|1),zn(s,Ne()),(_t&6)===0&&(Xs=Ne()+500,_r()))}break;case 13:is(function(){var f=Yi(i,1);if(f!==null){var m=Pn();gi(f,i,1,m)}}),kf(i,1)}},uu=function(i){if(i.tag===13){var s=Yi(i,134217728);if(s!==null){var a=Pn();gi(s,i,134217728,a)}kf(i,134217728)}},pp=function(i){if(i.tag===13){var s=Tr(i),a=Yi(i,s);if(a!==null){var f=Pn();gi(a,i,s,f)}kf(i,s)}},mp=function(){return Ct},gp=function(i,s){var a=Ct;try{return Ct=i,s()}finally{Ct=a}},Te=function(i,s,a){switch(s){case"input":if(Pt(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==i&&f.form===i.form){var m=pl(f);if(!m)throw Error(t(90));ne(f),Pt(f,m)}}}break;case"textarea":xe(i,a);break;case"select":s=a.value,s!=null&&ee(i,!!a.multiple,s,!1)}},wt=Lf,At=is;var $M={usingClientEntryPoint:!1,Events:[$o,Ns,pl,Qe,qe,Lf]},ca={findFiberByHostInstance:$r,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},KM={bundleType:ca.bundleType,version:ca.version,rendererPackageName:ca.rendererPackageName,rendererConfig:ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=oe(i),i===null?null:i.stateNode},findFiberByHostInstance:ca.findFiberByHostInstance||qM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{In=Ql.inject(KM),gt=Ql}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$M,Vn.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zf(s))throw Error(t(200));return XM(i,s,null,a)},Vn.createRoot=function(i,s){if(!zf(i))throw Error(t(299));var a=!1,f="",m=Dg;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=Of(i,1,!1,null,null,a,!1,f,m),i[Wi]=s.current,Xo(i.nodeType===8?i.parentNode:i),new Bf(s)},Vn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=oe(s),i=i===null?null:i.stateNode,i},Vn.flushSync=function(i){return is(i)},Vn.hydrate=function(i,s,a){if(!Kl(s))throw Error(t(200));return Zl(null,i,s,!0,a)},Vn.hydrateRoot=function(i,s,a){if(!zf(i))throw Error(t(405));var f=a!=null&&a.hydratedSources||null,m=!1,y="",T=Dg;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(y=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),s=bg(s,null,i,1,a??null,m,!1,y,T),i[Wi]=s.current,Xo(i),f)for(i=0;i<f.length;i++)a=f[i],m=a._getVersion,m=m(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,m]:s.mutableSourceEagerHydrationData.push(a,m);return new $l(s)},Vn.render=function(i,s,a){if(!Kl(s))throw Error(t(200));return Zl(null,i,s,!1,a)},Vn.unmountComponentAtNode=function(i){if(!Kl(i))throw Error(t(40));return i._reactRootContainer?(is(function(){Zl(null,null,i,!1,function(){i._reactRootContainer=null,i[Wi]=null})}),!0):!1},Vn.unstable_batchedUpdates=Lf,Vn.unstable_renderSubtreeIntoContainer=function(i,s,a,f){if(!Kl(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Zl(i,s,a,!1,f)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var Vg;function sE(){if(Vg)return Gf.exports;Vg=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),Gf.exports=rE(),Gf.exports}var Hg;function oE(){if(Hg)return Jl;Hg=1;var n=sE();return Jl.createRoot=n.createRoot,Jl.hydrateRoot=n.hydrateRoot,Jl}var aE=oE();const lE=j_(aE);function cE(){const n=de.useRef(null);return de.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=innerWidth/2,t=innerHeight/2,r=e,o=t,l;const c=d=>{e=d.clientX,t=d.clientY},u=()=>{r+=(e-r)*.12,o+=(t-o)*.12,n.current&&(n.current.style.transform=`translate(${r-250}px, ${o-250}px)`),l=requestAnimationFrame(u)};return addEventListener("pointermove",c,{passive:!0}),u(),()=>{removeEventListener("pointermove",c),cancelAnimationFrame(l)}},[]),P.jsx("div",{className:"cursor-glow",ref:n,"aria-hidden":"true"})}const vh=de.createContext({});function Fa(n){const e=de.useRef(null);return e.current===null&&(e.current=n()),e.current}const qc=de.createContext(null),Oa=de.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class uE extends de.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function fE({children:n,isPresent:e}){const t=de.useId(),r=de.useRef(null),o=de.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=de.useContext(Oa);return de.useInsertionEffect(()=>{const{width:c,height:u,top:d,left:h}=o.current;if(e||!r.current||!c||!u)return;r.current.dataset.motionPopId=t;const p=document.createElement("style");return l&&(p.nonce=l),document.head.appendChild(p),p.sheet&&p.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${c}px !important;
            height: ${u}px !important;
            top: ${d}px !important;
            left: ${h}px !important;
          }
        `),()=>{document.head.removeChild(p)}},[e]),P.jsx(uE,{isPresent:e,childRef:r,sizeRef:o,children:de.cloneElement(n,{ref:r})})}const dE=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:c})=>{const u=Fa(hE),d=de.useId(),h=de.useCallback(g=>{u.set(g,!0);for(const v of u.values())if(!v)return;r&&r()},[u,r]),p=de.useMemo(()=>({id:d,initial:e,isPresent:t,custom:o,onExitComplete:h,register:g=>(u.set(g,!1),()=>u.delete(g))}),l?[Math.random(),h]:[t,h]);return de.useMemo(()=>{u.forEach((g,v)=>u.set(v,!1))},[t]),de.useEffect(()=>{!t&&!u.size&&r&&r()},[t]),c==="popLayout"&&(n=P.jsx(fE,{isPresent:t,children:n})),P.jsx(qc.Provider,{value:p,children:n})};function hE(){return new Map}function X_(n=!0){const e=de.useContext(qc);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=de.useId();de.useEffect(()=>{n&&o(l)},[n]);const c=de.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,c]:[!0]}const ec=n=>n.key||"";function Gg(n){const e=[];return de.Children.forEach(n,t=>{de.isValidElement(t)&&e.push(t)}),e}const _h=typeof window<"u",Yc=_h?de.useLayoutEffect:de.useEffect,q_=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:c=!1})=>{const[u,d]=X_(c),h=de.useMemo(()=>Gg(n),[n]),p=c&&!u?[]:h.map(ec),g=de.useRef(!0),v=de.useRef(h),S=Fa(()=>new Map),[E,M]=de.useState(h),[x,_]=de.useState(h);Yc(()=>{g.current=!1,v.current=h;for(let L=0;L<x.length;L++){const O=ec(x[L]);p.includes(O)?S.delete(O):S.get(O)!==!0&&S.set(O,!1)}},[x,p.length,p.join("-")]);const R=[];if(h!==E){let L=[...h];for(let O=0;O<x.length;O++){const U=x[O],k=ec(U);p.includes(k)||(L.splice(O,0,U),R.push(U))}l==="wait"&&R.length&&(L=R),_(Gg(L)),M(h);return}const{forceRender:w}=de.useContext(vh);return P.jsx(P.Fragment,{children:x.map(L=>{const O=ec(L),U=c&&!u?!1:h===x||p.includes(O),k=()=>{if(S.has(O))S.set(O,!0);else return;let J=!0;S.forEach(C=>{C||(J=!1)}),J&&(w==null||w(),_(v.current),c&&(d==null||d()),r&&r())};return P.jsx(dE,{isPresent:U,initial:!g.current||t?void 0:!1,custom:U?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:U?void 0:k,children:L},O)})})},Dn=n=>n;let pE=Dn,Y_=Dn;function yh(n){let e;return()=>(e===void 0&&(e=n()),e)}const zr=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},Ni=n=>n*1e3,Ii=n=>n/1e3,mE={useManualTiming:!1};function gE(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let c={delta:0,timestamp:0,isProcessing:!1};function u(h){l.has(h)&&(d.schedule(h),n()),h(c)}const d={schedule:(h,p=!1,g=!1)=>{const S=g&&r?e:t;return p&&l.add(h),S.has(h)||S.add(h),h},cancel:h=>{t.delete(h),l.delete(h)},process:h=>{if(c=h,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(u),e.clear(),r=!1,o&&(o=!1,d.process(h))}};return d}const tc=["read","resolveKeyframes","update","preRender","render","postRender"],vE=40;function $_(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,c=tc.reduce((_,R)=>(_[R]=gE(l),_),{}),{read:u,resolveKeyframes:d,update:h,preRender:p,render:g,postRender:v}=c,S=()=>{const _=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(_-o.timestamp,vE),1),o.timestamp=_,o.isProcessing=!0,u.process(o),d.process(o),h.process(o),p.process(o),g.process(o),v.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(S))},E=()=>{t=!0,r=!0,o.isProcessing||n(S)};return{schedule:tc.reduce((_,R)=>{const w=c[R];return _[R]=(L,O=!1,U=!1)=>(t||E(),w.schedule(L,O,U)),_},{}),cancel:_=>{for(let R=0;R<tc.length;R++)c[tc[R]].cancel(_)},state:o,steps:c}}const{schedule:Et,cancel:Bi,state:nn,steps:Xf}=$_(typeof requestAnimationFrame<"u"?requestAnimationFrame:Dn,!0),K_=de.createContext({strict:!1}),Wg={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},xo={};for(const n in Wg)xo[n]={isEnabled:e=>Wg[n].some(t=>!!e[t])};function _E(n){for(const e in n)xo[e]={...xo[e],...n[e]}}const yE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Nc(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||yE.has(n)}let Z_=n=>!Nc(n);function xE(n){n&&(Z_=e=>e.startsWith("on")?!Nc(e):n(e))}try{xE(require("@emotion/is-prop-valid").default)}catch{}function SE(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(Z_(o)||t===!0&&Nc(o)||!e&&!Nc(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function ME(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const $c=de.createContext({});function Pa(n){return typeof n=="string"||Array.isArray(n)}function Kc(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const xh=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Sh=["initial",...xh];function Zc(n){return Kc(n.animate)||Sh.some(e=>Pa(n[e]))}function Q_(n){return!!(Zc(n)||n.variants)}function EE(n,e){if(Zc(n)){const{initial:t,animate:r}=n;return{initial:t===!1||Pa(t)?t:void 0,animate:Pa(r)?r:void 0}}return n.inherit!==!1?e:{}}function TE(n){const{initial:e,animate:t}=EE(n,de.useContext($c));return de.useMemo(()=>({initial:e,animate:t}),[jg(e),jg(t)])}function jg(n){return Array.isArray(n)?n.join(" "):n}const wE=Symbol.for("motionComponentSymbol");function uo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function AE(n,e,t){return de.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):uo(t)&&(t.current=r))},[e])}const Mh=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),CE="framerAppearId",J_="data-"+Mh(CE),{schedule:Eh}=$_(queueMicrotask,!1),ey=de.createContext({});function RE(n,e,t,r,o){var l,c;const{visualElement:u}=de.useContext($c),d=de.useContext(K_),h=de.useContext(qc),p=de.useContext(Oa).reducedMotion,g=de.useRef(null);r=r||d.renderer,!g.current&&r&&(g.current=r(n,{visualState:e,parent:u,props:t,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:p}));const v=g.current,S=de.useContext(ey);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&PE(g.current,t,o,S);const E=de.useRef(!1);de.useInsertionEffect(()=>{v&&E.current&&v.update(t,h)});const M=t[J_],x=de.useRef(!!M&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,M))&&((c=window.MotionHasOptimisedAnimation)===null||c===void 0?void 0:c.call(window,M)));return Yc(()=>{v&&(E.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),Eh.render(v.render),x.current&&v.animationState&&v.animationState.animateChanges())}),de.useEffect(()=>{v&&(!x.current&&v.animationState&&v.animationState.animateChanges(),x.current&&(queueMicrotask(()=>{var _;(_=window.MotionHandoffMarkAsComplete)===null||_===void 0||_.call(window,M)}),x.current=!1))}),v}function PE(n,e,t,r){const{layoutId:o,layout:l,drag:c,dragConstraints:u,layoutScroll:d,layoutRoot:h}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:ty(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!c||u&&uo(u),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:d,layoutRoot:h})}function ty(n){if(n)return n.options.allowProjection!==!1?n.projection:ty(n.parent)}function bE({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,c;n&&_E(n);function u(h,p){let g;const v={...de.useContext(Oa),...h,layoutId:LE(h)},{isStatic:S}=v,E=TE(h),M=r(h,S);if(!S&&_h){DE();const x=NE(v);g=x.MeasureLayout,E.visualElement=RE(o,M,v,e,x.ProjectionNode)}return P.jsxs($c.Provider,{value:E,children:[g&&E.visualElement?P.jsx(g,{visualElement:E.visualElement,...v}):null,t(o,h,AE(M,E.visualElement,p),M,S,E.visualElement)]})}u.displayName=`motion.${typeof o=="string"?o:`create(${(c=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&c!==void 0?c:""})`}`;const d=de.forwardRef(u);return d[wE]=o,d}function LE({layoutId:n}){const e=de.useContext(vh).id;return e&&n!==void 0?e+"-"+n:n}function DE(n,e){de.useContext(K_).strict}function NE(n){const{drag:e,layout:t}=xo;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const IE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Th(n){return typeof n!="string"||n.includes("-")?!1:!!(IE.indexOf(n)>-1||/[A-Z]/u.test(n))}function Xg(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function wh(n,e,t,r){if(typeof e=="function"){const[o,l]=Xg(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=Xg(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const zd=n=>Array.isArray(n),UE=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),FE=n=>zd(n)?n[n.length-1]||0:n,Qt=n=>!!(n&&n.getVelocity);function Ac(n){const e=Qt(n)?n.get():n;return UE(e)?e.toValue():e}function OE({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const c={latestValues:kE(r,o,l,n),renderState:e()};return t&&(c.onMount=u=>t({props:r,current:u,...c}),c.onUpdate=u=>t(u)),c}const ny=n=>(e,t)=>{const r=de.useContext($c),o=de.useContext(qc),l=()=>OE(n,e,r,o);return t?l():Fa(l)};function kE(n,e,t,r){const o={},l=r(n,{});for(const v in l)o[v]=Ac(l[v]);let{initial:c,animate:u}=n;const d=Zc(n),h=Q_(n);e&&h&&!d&&n.inherit!==!1&&(c===void 0&&(c=e.initial),u===void 0&&(u=e.animate));let p=t?t.initial===!1:!1;p=p||c===!1;const g=p?u:c;if(g&&typeof g!="boolean"&&!Kc(g)){const v=Array.isArray(g)?g:[g];for(let S=0;S<v.length;S++){const E=wh(n,v[S]);if(E){const{transitionEnd:M,transition:x,..._}=E;for(const R in _){let w=_[R];if(Array.isArray(w)){const L=p?w.length-1:0;w=w[L]}w!==null&&(o[R]=w)}for(const R in M)o[R]=M[R]}}}return o}const Co=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ts=new Set(Co),iy=n=>e=>typeof e=="string"&&e.startsWith(n),ry=iy("--"),BE=iy("var(--"),Ah=n=>BE(n)?zE.test(n.split("/*")[0].trim()):!1,zE=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,sy=(n,e)=>e&&typeof n=="number"?e.transform(n):n,zi=(n,e,t)=>t>e?e:t<n?n:t,Ro={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},ba={...Ro,transform:n=>zi(0,1,n)},nc={...Ro,default:1},ka=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Nr=ka("deg"),Ui=ka("%"),Ze=ka("px"),VE=ka("vh"),HE=ka("vw"),qg={...Ui,parse:n=>Ui.parse(n)/100,transform:n=>Ui.transform(n*100)},GE={borderWidth:Ze,borderTopWidth:Ze,borderRightWidth:Ze,borderBottomWidth:Ze,borderLeftWidth:Ze,borderRadius:Ze,radius:Ze,borderTopLeftRadius:Ze,borderTopRightRadius:Ze,borderBottomRightRadius:Ze,borderBottomLeftRadius:Ze,width:Ze,maxWidth:Ze,height:Ze,maxHeight:Ze,top:Ze,right:Ze,bottom:Ze,left:Ze,padding:Ze,paddingTop:Ze,paddingRight:Ze,paddingBottom:Ze,paddingLeft:Ze,margin:Ze,marginTop:Ze,marginRight:Ze,marginBottom:Ze,marginLeft:Ze,backgroundPositionX:Ze,backgroundPositionY:Ze},WE={rotate:Nr,rotateX:Nr,rotateY:Nr,rotateZ:Nr,scale:nc,scaleX:nc,scaleY:nc,scaleZ:nc,skew:Nr,skewX:Nr,skewY:Nr,distance:Ze,translateX:Ze,translateY:Ze,translateZ:Ze,x:Ze,y:Ze,z:Ze,perspective:Ze,transformPerspective:Ze,opacity:ba,originX:qg,originY:qg,originZ:Ze},Yg={...Ro,transform:Math.round},Ch={...GE,...WE,zIndex:Yg,size:Ze,fillOpacity:ba,strokeOpacity:ba,numOctaves:Yg},jE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},XE=Co.length;function qE(n,e,t){let r="",o=!0;for(let l=0;l<XE;l++){const c=Co[l],u=n[c];if(u===void 0)continue;let d=!0;if(typeof u=="number"?d=u===(c.startsWith("scale")?1:0):d=parseFloat(u)===0,!d||t){const h=sy(u,Ch[c]);if(!d){o=!1;const p=jE[c]||c;r+=`${p}(${h}) `}t&&(e[c]=h)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function Rh(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let c=!1,u=!1;for(const d in e){const h=e[d];if(Ts.has(d)){c=!0;continue}else if(ry(d)){o[d]=h;continue}else{const p=sy(h,Ch[d]);d.startsWith("origin")?(u=!0,l[d]=p):r[d]=p}}if(e.transform||(c||t?r.transform=qE(e,n.transform,t):r.transform&&(r.transform="none")),u){const{originX:d="50%",originY:h="50%",originZ:p=0}=l;r.transformOrigin=`${d} ${h} ${p}`}}const YE={offset:"stroke-dashoffset",array:"stroke-dasharray"},$E={offset:"strokeDashoffset",array:"strokeDasharray"};function KE(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?YE:$E;n[l.offset]=Ze.transform(-r);const c=Ze.transform(e),u=Ze.transform(t);n[l.array]=`${c} ${u}`}function $g(n,e,t){return typeof n=="string"?n:Ze.transform(e+t*n)}function ZE(n,e,t){const r=$g(e,n.x,n.width),o=$g(t,n.y,n.height);return`${r} ${o}`}function Ph(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:c,pathSpacing:u=1,pathOffset:d=0,...h},p,g){if(Rh(n,h,g),p){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:S,dimensions:E}=n;v.transform&&(E&&(S.transform=v.transform),delete v.transform),E&&(o!==void 0||l!==void 0||S.transform)&&(S.transformOrigin=ZE(E,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),r!==void 0&&(v.scale=r),c!==void 0&&KE(v,c,u,d,!1)}const bh=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),oy=()=>({...bh(),attrs:{}}),Lh=n=>typeof n=="string"&&n.toLowerCase()==="svg";function ay(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const ly=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function cy(n,e,t,r){ay(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(ly.has(o)?o:Mh(o),e.attrs[o])}const Ic={};function QE(n){Object.assign(Ic,n)}function uy(n,{layout:e,layoutId:t}){return Ts.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!Ic[n]||n==="opacity")}function Dh(n,e,t){var r;const{style:o}=n,l={};for(const c in o)(Qt(o[c])||e.style&&Qt(e.style[c])||uy(c,n)||((r=t==null?void 0:t.getValue(c))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[c]=o[c]);return l}function fy(n,e,t){const r=Dh(n,e,t);for(const o in n)if(Qt(n[o])||Qt(e[o])){const l=Co.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function JE(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const Kg=["x","y","width","height","cx","cy","r"],e1={useVisualState:ny({scrapeMotionValuesFromProps:fy,createRenderState:oy,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const u in o)if(Ts.has(u)){l=!0;break}}if(!l)return;let c=!e;if(e)for(let u=0;u<Kg.length;u++){const d=Kg[u];n[d]!==e[d]&&(c=!0)}c&&Et.read(()=>{JE(t,r),Et.render(()=>{Ph(r,o,Lh(t.tagName),n.transformTemplate),cy(t,r)})})}})},t1={useVisualState:ny({scrapeMotionValuesFromProps:Dh,createRenderState:bh})};function dy(n,e,t){for(const r in e)!Qt(e[r])&&!uy(r,t)&&(n[r]=e[r])}function n1({transformTemplate:n},e){return de.useMemo(()=>{const t=bh();return Rh(t,e,n),Object.assign({},t.vars,t.style)},[e])}function i1(n,e){const t=n.style||{},r={};return dy(r,t,n),Object.assign(r,n1(n,e)),r}function r1(n,e){const t={},r=i1(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function s1(n,e,t,r){const o=de.useMemo(()=>{const l=oy();return Ph(l,e,Lh(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};dy(l,n.style,n),o.style={...l,...o.style}}return o}function o1(n=!1){return(t,r,o,{latestValues:l},c)=>{const d=(Th(t)?s1:r1)(r,l,c,t),h=SE(r,typeof t=="string",n),p=t!==de.Fragment?{...h,...d,ref:o}:{},{children:g}=r,v=de.useMemo(()=>Qt(g)?g.get():g,[g]);return de.createElement(t,{...p,children:v})}}function a1(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const c={...Th(r)?e1:t1,preloadedFeatures:n,useRender:o1(o),createVisualElement:e,Component:r};return bE(c)}}function hy(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function Qc(n,e,t){const r=n.getProps();return wh(r,e,t!==void 0?t:r.custom,n)}const py=yh(()=>window.ScrollTimeline!==void 0);class l1{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(py()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class my extends l1{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function Nh(n,e){return n?n[e]||n.default||n:void 0}const Uc=2e4;function Ih(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<Uc;)e+=t,r=n.next(e);return e>=Uc?1/0:e}function c1(n,e=100,t){const r=t({...n,keyframes:[0,e]}),o=Math.min(Ih(r),Uc);return{type:"keyframes",ease:l=>r.next(o*l).value/e,duration:Ii(o)}}function Jc(n){return typeof n=="function"}function Zg(n,e){n.timeline=e,n.onfinish=null}const Uh=n=>Array.isArray(n)&&typeof n[0]=="number",u1={linearEasing:void 0};function f1(n,e){const t=yh(n);return()=>{var r;return(r=u1[e])!==null&&r!==void 0?r:t()}}const Fc=f1(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),gy=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(zr(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function vy(n){return!!(typeof n=="function"&&Fc()||!n||typeof n=="string"&&(n in Vd||Fc())||Uh(n)||Array.isArray(n)&&n.every(vy))}const _a=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,Vd={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:_a([0,.65,.55,1]),circOut:_a([.55,0,1,.45]),backIn:_a([.31,.01,.66,-.59]),backOut:_a([.33,1.53,.69,.99])};function _y(n,e){if(n)return typeof n=="function"&&Fc()?gy(n,e):Uh(n)?_a(n):Array.isArray(n)?n.map(t=>_y(t,e)||Vd.easeOut):Vd[n]}const Si={x:!1,y:!1};function yy(){return Si.x||Si.y}function eu(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=t==null?void 0:t[n])!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function xy(n,e){const t=eu(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function Qg(n){return e=>{e.pointerType==="touch"||yy()||n(e)}}function d1(n,e,t={}){const[r,o,l]=xy(n,t),c=Qg(u=>{const{target:d}=u,h=e(u);if(typeof h!="function"||!d)return;const p=Qg(g=>{h(g),d.removeEventListener("pointerleave",p)});d.addEventListener("pointerleave",p,o)});return r.forEach(u=>{u.addEventListener("pointerenter",c,o)}),l}const Sy=(n,e)=>e?n===e?!0:Sy(n,e.parentElement):!1,Fh=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,h1=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function p1(n){return h1.has(n.tagName)||n.tabIndex!==-1}const ya=new WeakSet;function Jg(n){return e=>{e.key==="Enter"&&n(e)}}function qf(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const m1=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=Jg(()=>{if(ya.has(t))return;qf(t,"down");const o=Jg(()=>{qf(t,"up")}),l=()=>qf(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function ev(n){return Fh(n)&&!yy()}function g1(n,e,t={}){const[r,o,l]=xy(n,t),c=u=>{const d=u.currentTarget;if(!ev(u)||ya.has(d))return;ya.add(d);const h=e(u),p=(S,E)=>{window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),!(!ev(S)||!ya.has(d))&&(ya.delete(d),typeof h=="function"&&h(S,{success:E}))},g=S=>{p(S,t.useGlobalTarget||Sy(d,S.target))},v=S=>{p(S,!1)};window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",v,o)};return r.forEach(u=>{!p1(u)&&u.getAttribute("tabindex")===null&&(u.tabIndex=0),(t.useGlobalTarget?window:u).addEventListener("pointerdown",c,o),u.addEventListener("focus",h=>m1(h,o),o)}),l}function v1(n){return n==="x"||n==="y"?Si[n]?null:(Si[n]=!0,()=>{Si[n]=!1}):Si.x||Si.y?null:(Si.x=Si.y=!0,()=>{Si.x=Si.y=!1})}const My=new Set(["width","height","top","left","right","bottom",...Co]);let Cc;function _1(){Cc=void 0}const Fi={now:()=>(Cc===void 0&&Fi.set(nn.isProcessing||mE.useManualTiming?nn.timestamp:performance.now()),Cc),set:n=>{Cc=n,queueMicrotask(_1)}};function Oh(n,e){n.indexOf(e)===-1&&n.push(e)}function tu(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class kh{constructor(){this.subscriptions=[]}add(e){return Oh(this.subscriptions,e),()=>tu(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const c=this.subscriptions[l];c&&c(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function Bh(n,e){return e?n*(1e3/e):0}const tv=30,y1=n=>!isNaN(parseFloat(n));class x1{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=Fi.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Fi.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=y1(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new kh);const r=this.events[e].add(t);return e==="change"?()=>{r(),Et.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=Fi.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>tv)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,tv);return Bh(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Di(n,e){return new x1(n,e)}function S1(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Di(t))}function M1(n,e){const t=Qc(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const c in l){const u=FE(l[c]);S1(n,c,u)}}function E1(n){return!!(Qt(n)&&n.add)}function Hd(n,e){const t=n.getValue("willChange");if(E1(t))return t.add(e)}function Ey(n){return n.props[J_]}const Ty=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,T1=1e-7,w1=12;function A1(n,e,t,r,o){let l,c,u=0;do c=e+(t-e)/2,l=Ty(c,r,o)-n,l>0?t=c:e=c;while(Math.abs(l)>T1&&++u<w1);return c}function Ba(n,e,t,r){if(n===e&&t===r)return Dn;const o=l=>A1(l,0,1,n,t);return l=>l===0||l===1?l:Ty(o(l),e,r)}const wy=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,Ay=n=>e=>1-n(1-e),Cy=Ba(.33,1.53,.69,.99),zh=Ay(Cy),Ry=wy(zh),Py=n=>(n*=2)<1?.5*zh(n):.5*(2-Math.pow(2,-10*(n-1))),Vh=n=>1-Math.sin(Math.acos(n)),by=Ay(Vh),Ly=wy(Vh),Dy=n=>/^0[^.\s]+$/u.test(n);function C1(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Dy(n):!0}const Ma=n=>Math.round(n*1e5)/1e5,Hh=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function R1(n){return n==null}const P1=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Gh=(n,e)=>t=>!!(typeof t=="string"&&P1.test(t)&&t.startsWith(n)||e&&!R1(t)&&Object.prototype.hasOwnProperty.call(t,e)),Ny=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,c,u]=r.match(Hh);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(c),alpha:u!==void 0?parseFloat(u):1}},b1=n=>zi(0,255,n),Yf={...Ro,transform:n=>Math.round(b1(n))},_s={test:Gh("rgb","red"),parse:Ny("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+Yf.transform(n)+", "+Yf.transform(e)+", "+Yf.transform(t)+", "+Ma(ba.transform(r))+")"};function L1(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Gd={test:Gh("#"),parse:L1,transform:_s.transform},fo={test:Gh("hsl","hue"),parse:Ny("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Ui.transform(Ma(e))+", "+Ui.transform(Ma(t))+", "+Ma(ba.transform(r))+")"},wn={test:n=>_s.test(n)||Gd.test(n)||fo.test(n),parse:n=>_s.test(n)?_s.parse(n):fo.test(n)?fo.parse(n):Gd.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?_s.transform(n):fo.transform(n)},D1=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function N1(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Hh))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(D1))===null||t===void 0?void 0:t.length)||0)>0}const Iy="number",Uy="color",I1="var",U1="var(",nv="${}",F1=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function La(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const u=e.replace(F1,d=>(wn.test(d)?(r.color.push(l),o.push(Uy),t.push(wn.parse(d))):d.startsWith(U1)?(r.var.push(l),o.push(I1),t.push(d)):(r.number.push(l),o.push(Iy),t.push(parseFloat(d))),++l,nv)).split(nv);return{values:t,split:u,indexes:r,types:o}}function Fy(n){return La(n).values}function Oy(n){const{split:e,types:t}=La(n),r=e.length;return o=>{let l="";for(let c=0;c<r;c++)if(l+=e[c],o[c]!==void 0){const u=t[c];u===Iy?l+=Ma(o[c]):u===Uy?l+=wn.transform(o[c]):l+=o[c]}return l}}const O1=n=>typeof n=="number"?0:n;function k1(n){const e=Fy(n);return Oy(n)(e.map(O1))}const Vr={test:N1,parse:Fy,createTransformer:Oy,getAnimatableNone:k1},B1=new Set(["brightness","contrast","saturate","opacity"]);function z1(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(Hh)||[];if(!r)return n;const o=t.replace(r,"");let l=B1.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const V1=/\b([a-z-]*)\(.*?\)/gu,Wd={...Vr,getAnimatableNone:n=>{const e=n.match(V1);return e?e.map(z1).join(" "):n}},H1={...Ch,color:wn,backgroundColor:wn,outlineColor:wn,fill:wn,stroke:wn,borderColor:wn,borderTopColor:wn,borderRightColor:wn,borderBottomColor:wn,borderLeftColor:wn,filter:Wd,WebkitFilter:Wd},Wh=n=>H1[n];function ky(n,e){let t=Wh(n);return t!==Wd&&(t=Vr),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const G1=new Set(["auto","none","0"]);function W1(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!G1.has(l)&&La(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=ky(t,o)}const iv=n=>n===Ro||n===Ze,rv=(n,e)=>parseFloat(n.split(", ")[e]),sv=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return rv(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?rv(l[1],n):0}},j1=new Set(["x","y","z"]),X1=Co.filter(n=>!j1.has(n));function q1(n){const e=[];return X1.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const So={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:sv(4,13),y:sv(5,14)};So.translateX=So.x;So.translateY=So.y;const ys=new Set;let jd=!1,Xd=!1;function By(){if(Xd){const n=Array.from(ys).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=q1(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,c])=>{var u;(u=r.getValue(l))===null||u===void 0||u.set(c)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Xd=!1,jd=!1,ys.forEach(n=>n.complete()),ys.clear()}function zy(){ys.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Xd=!0)})}function Y1(){zy(),By()}class jh{constructor(e,t,r,o,l,c=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=c}scheduleResolve(){this.isScheduled=!0,this.isAsync?(ys.add(this),jd||(jd=!0,Et.read(zy),Et.resolveKeyframes(By))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const c=o==null?void 0:o.get(),u=e[e.length-1];if(c!==void 0)e[0]=c;else if(r&&t){const d=r.readValue(t,u);d!=null&&(e[0]=d)}e[0]===void 0&&(e[0]=u),o&&c===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),ys.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,ys.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const Vy=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),$1=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function K1(n){const e=$1.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function Hy(n,e,t=1){const[r,o]=K1(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const c=l.trim();return Vy(c)?parseFloat(c):c}return Ah(o)?Hy(o,e,t+1):o}const Gy=n=>e=>e.test(n),Z1={test:n=>n==="auto",parse:n=>n},Wy=[Ro,Ze,Ui,Nr,HE,VE,Z1],ov=n=>Wy.find(Gy(n));class jy extends jh{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let d=0;d<e.length;d++){let h=e[d];if(typeof h=="string"&&(h=h.trim(),Ah(h))){const p=Hy(h,t.current);p!==void 0&&(e[d]=p),d===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!My.has(r)||e.length!==2)return;const[o,l]=e,c=ov(o),u=ov(l);if(c!==u)if(iv(c)&&iv(u))for(let d=0;d<e.length;d++){const h=e[d];typeof h=="string"&&(e[d]=parseFloat(h))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)C1(e[o])&&r.push(o);r.length&&W1(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=So[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const c=o.length-1,u=o[c];o[c]=So[r](t.measureViewportBox(),window.getComputedStyle(t.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([d,h])=>{t.getValue(d).set(h)}),this.resolveNoneKeyframes()}}const av=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Vr.test(n)||n==="0")&&!n.startsWith("url("));function Q1(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function J1(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],c=av(o,e),u=av(l,e);return!c||!u?!1:Q1(n)||(t==="spring"||Jc(t))&&r}const eT=n=>n!==null;function nu(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(eT),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const tT=40;class Xy{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:c="loop",...u}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Fi.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:c,...u},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>tT?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&Y1(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Fi.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:c,onComplete:u,onUpdate:d,isGenerator:h}=this.options;if(!h&&!J1(e,r,o,l))if(c)this.options.duration=0;else{d&&d(nu(e,this.options,t)),u&&u(),this.resolveFinishedPromise();return}const p=this.initPlayback(e,t);p!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...p},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const kt=(n,e,t)=>n+(e-n)*t;function $f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function nT({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,c=0;if(!e)o=l=c=t;else{const u=t<.5?t*(1+e):t+e-t*e,d=2*t-u;o=$f(d,u,n+1/3),l=$f(d,u,n),c=$f(d,u,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(c*255),alpha:r}}function Oc(n,e){return t=>t>0?e:n}const Kf=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},iT=[Gd,_s,fo],rT=n=>iT.find(e=>e.test(n));function lv(n){const e=rT(n);if(!e)return!1;let t=e.parse(n);return e===fo&&(t=nT(t)),t}const cv=(n,e)=>{const t=lv(n),r=lv(e);if(!t||!r)return Oc(n,e);const o={...t};return l=>(o.red=Kf(t.red,r.red,l),o.green=Kf(t.green,r.green,l),o.blue=Kf(t.blue,r.blue,l),o.alpha=kt(t.alpha,r.alpha,l),_s.transform(o))},sT=(n,e)=>t=>e(n(t)),za=(...n)=>n.reduce(sT),qd=new Set(["none","hidden"]);function oT(n,e){return qd.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function aT(n,e){return t=>kt(n,e,t)}function Xh(n){return typeof n=="number"?aT:typeof n=="string"?Ah(n)?Oc:wn.test(n)?cv:uT:Array.isArray(n)?qy:typeof n=="object"?wn.test(n)?cv:lT:Oc}function qy(n,e){const t=[...n],r=t.length,o=n.map((l,c)=>Xh(l)(l,e[c]));return l=>{for(let c=0;c<r;c++)t[c]=o[c](l);return t}}function lT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Xh(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function cT(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const c=e.types[l],u=n.indexes[c][o[c]],d=(t=n.values[u])!==null&&t!==void 0?t:0;r[l]=d,o[c]++}return r}const uT=(n,e)=>{const t=Vr.createTransformer(e),r=La(n),o=La(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?qd.has(n)&&!o.values.length||qd.has(e)&&!r.values.length?oT(n,e):za(qy(cT(r,o),o.values),t):Oc(n,e)};function Yy(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?kt(n,e,t):Xh(n)(n,e)}const fT=5;function $y(n,e,t){const r=Math.max(e-fT,0);return Bh(t-n(r),e-r)}const jt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Zf=.001;function dT({duration:n=jt.duration,bounce:e=jt.bounce,velocity:t=jt.velocity,mass:r=jt.mass}){let o,l,c=1-e;c=zi(jt.minDamping,jt.maxDamping,c),n=zi(jt.minDuration,jt.maxDuration,Ii(n)),c<1?(o=h=>{const p=h*c,g=p*n,v=p-t,S=Yd(h,c),E=Math.exp(-g);return Zf-v/S*E},l=h=>{const g=h*c*n,v=g*t+t,S=Math.pow(c,2)*Math.pow(h,2)*n,E=Math.exp(-g),M=Yd(Math.pow(h,2),c);return(-o(h)+Zf>0?-1:1)*((v-S)*E)/M}):(o=h=>{const p=Math.exp(-h*n),g=(h-t)*n+1;return-Zf+p*g},l=h=>{const p=Math.exp(-h*n),g=(t-h)*(n*n);return p*g});const u=5/n,d=pT(o,l,u);if(n=Ni(n),isNaN(d))return{stiffness:jt.stiffness,damping:jt.damping,duration:n};{const h=Math.pow(d,2)*r;return{stiffness:h,damping:c*2*Math.sqrt(r*h),duration:n}}}const hT=12;function pT(n,e,t){let r=t;for(let o=1;o<hT;o++)r=r-n(r)/e(r);return r}function Yd(n,e){return n*Math.sqrt(1-e*e)}const mT=["duration","bounce"],gT=["stiffness","damping","mass"];function uv(n,e){return e.some(t=>n[t]!==void 0)}function vT(n){let e={velocity:jt.velocity,stiffness:jt.stiffness,damping:jt.damping,mass:jt.mass,isResolvedFromDuration:!1,...n};if(!uv(n,gT)&&uv(n,mT))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*zi(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:jt.mass,stiffness:o,damping:l}}else{const t=dT(n);e={...e,...t,mass:jt.mass},e.isResolvedFromDuration=!0}return e}function qh(n=jt.visualDuration,e=jt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],c=t.keyframes[t.keyframes.length-1],u={done:!1,value:l},{stiffness:d,damping:h,mass:p,duration:g,velocity:v,isResolvedFromDuration:S}=vT({...t,velocity:-Ii(t.velocity||0)}),E=v||0,M=h/(2*Math.sqrt(d*p)),x=c-l,_=Ii(Math.sqrt(d/p)),R=Math.abs(x)<5;r||(r=R?jt.restSpeed.granular:jt.restSpeed.default),o||(o=R?jt.restDelta.granular:jt.restDelta.default);let w;if(M<1){const O=Yd(_,M);w=U=>{const k=Math.exp(-M*_*U);return c-k*((E+M*_*x)/O*Math.sin(O*U)+x*Math.cos(O*U))}}else if(M===1)w=O=>c-Math.exp(-_*O)*(x+(E+_*x)*O);else{const O=_*Math.sqrt(M*M-1);w=U=>{const k=Math.exp(-M*_*U),J=Math.min(O*U,300);return c-k*((E+M*_*x)*Math.sinh(J)+O*x*Math.cosh(J))/O}}const L={calculatedDuration:S&&g||null,next:O=>{const U=w(O);if(S)u.done=O>=g;else{let k=0;M<1&&(k=O===0?Ni(E):$y(w,O,U));const J=Math.abs(k)<=r,C=Math.abs(c-U)<=o;u.done=J&&C}return u.value=u.done?c:U,u},toString:()=>{const O=Math.min(Ih(L),Uc),U=gy(k=>L.next(O*k).value,O,30);return O+"ms "+U}};return L}function fv({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:c,min:u,max:d,restDelta:h=.5,restSpeed:p}){const g=n[0],v={done:!1,value:g},S=J=>u!==void 0&&J<u||d!==void 0&&J>d,E=J=>u===void 0?d:d===void 0||Math.abs(u-J)<Math.abs(d-J)?u:d;let M=t*e;const x=g+M,_=c===void 0?x:c(x);_!==x&&(M=_-g);const R=J=>-M*Math.exp(-J/r),w=J=>_+R(J),L=J=>{const C=R(J),N=w(J);v.done=Math.abs(C)<=h,v.value=v.done?_:N};let O,U;const k=J=>{S(v.value)&&(O=J,U=qh({keyframes:[v.value,E(v.value)],velocity:$y(w,J,v.value),damping:o,stiffness:l,restDelta:h,restSpeed:p}))};return k(0),{calculatedDuration:null,next:J=>{let C=!1;return!U&&O===void 0&&(C=!0,L(J),k(J)),O!==void 0&&J>=O?U.next(J-O):(!C&&L(J),v)}}}const _T=Ba(.42,0,1,1),yT=Ba(0,0,.58,1),Ky=Ba(.42,0,.58,1),Zy=n=>Array.isArray(n)&&typeof n[0]!="number",xT={linear:Dn,easeIn:_T,easeInOut:Ky,easeOut:yT,circIn:Vh,circInOut:Ly,circOut:by,backIn:zh,backInOut:Ry,backOut:Cy,anticipate:Py},dv=n=>{if(Uh(n)){Y_(n.length===4);const[e,t,r,o]=n;return Ba(e,t,r,o)}else if(typeof n=="string")return xT[n];return n};function ST(n,e,t){const r=[],o=t||Yy,l=n.length-1;for(let c=0;c<l;c++){let u=o(n[c],n[c+1]);if(e){const d=Array.isArray(e)?e[c]||Dn:e;u=za(d,u)}r.push(u)}return r}function Qy(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(Y_(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const c=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const u=ST(e,r,o),d=u.length,h=p=>{if(c&&p<n[0])return e[0];let g=0;if(d>1)for(;g<n.length-2&&!(p<n[g+1]);g++);const v=zr(n[g],n[g+1],p);return u[g](v)};return t?p=>h(zi(n[0],n[l-1],p)):h}function Jy(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=zr(0,e,r);n.push(kt(t,1,o))}}function Yh(n){const e=[0];return Jy(e,n.length-1),e}function MT(n,e){return n.map(t=>t*e)}function ET(n,e){return n.map(()=>e||Ky).splice(0,n.length-1)}function kc({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=Zy(r)?r.map(dv):dv(r),l={done:!1,value:e[0]},c=MT(t&&t.length===e.length?t:Yh(e),n),u=Qy(c,e,{ease:Array.isArray(o)?o:ET(e,o)});return{calculatedDuration:n,next:d=>(l.value=u(d),l.done=d>=n,l)}}const TT=n=>{const e=({timestamp:t})=>n(t);return{start:()=>Et.update(e,!0),stop:()=>Bi(e),now:()=>nn.isProcessing?nn.timestamp:Fi.now()}},wT={decay:fv,inertia:fv,tween:kc,keyframes:kc,spring:qh},AT=n=>n/100;class iu extends Xy{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:d}=this.options;d&&d()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,c=(o==null?void 0:o.KeyframeResolver)||jh,u=(d,h)=>this.onKeyframesResolved(d,h);this.resolver=new c(l,u,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:c=0}=this.options,u=Jc(t)?t:wT[t]||kc;let d,h;u!==kc&&typeof e[0]!="number"&&(d=za(AT,Yy(e[0],e[1])),e=[0,100]);const p=u({...this.options,keyframes:e});l==="mirror"&&(h=u({...this.options,keyframes:[...e].reverse(),velocity:-c})),p.calculatedDuration===null&&(p.calculatedDuration=Ih(p));const{calculatedDuration:g}=p,v=g+o,S=v*(r+1)-o;return{generator:p,mirroredGenerator:h,mapPercentToKeyframes:d,calculatedDuration:g,resolvedDuration:v,totalDuration:S}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:J}=this.options;return{done:!0,value:J[J.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:c,mapPercentToKeyframes:u,keyframes:d,calculatedDuration:h,totalDuration:p,resolvedDuration:g}=r;if(this.startTime===null)return l.next(0);const{delay:v,repeat:S,repeatType:E,repeatDelay:M,onUpdate:x}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-p/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const _=this.currentTime-v*(this.speed>=0?1:-1),R=this.speed>=0?_<0:_>p;this.currentTime=Math.max(_,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=p);let w=this.currentTime,L=l;if(S){const J=Math.min(this.currentTime,p)/g;let C=Math.floor(J),N=J%1;!N&&J>=1&&(N=1),N===1&&C--,C=Math.min(C,S+1),!!(C%2)&&(E==="reverse"?(N=1-N,M&&(N-=M/g)):E==="mirror"&&(L=c)),w=zi(0,1,N)*g}const O=R?{done:!1,value:d[0]}:L.next(w);u&&(O.value=u(O.value));let{done:U}=O;!R&&h!==null&&(U=this.speed>=0?this.currentTime>=p:this.currentTime<=0);const k=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&U);return k&&o!==void 0&&(O.value=nu(d,this.options,o)),x&&x(O.value),k&&this.finish(),O}get duration(){const{resolved:e}=this;return e?Ii(e.calculatedDuration):0}get time(){return Ii(this.currentTime)}set time(e){e=Ni(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=Ii(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=TT,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}function CT(n){return new iu(n)}const RT=new Set(["opacity","clipPath","filter","transform"]);function PT(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:c="loop",ease:u="easeInOut",times:d}={}){const h={[e]:t};d&&(h.offset=d);const p=_y(u,o);return Array.isArray(p)&&(h.easing=p),n.animate(h,{delay:r,duration:o,easing:Array.isArray(p)?"linear":p,fill:"both",iterations:l+1,direction:c==="reverse"?"alternate":"normal"})}const bT=yh(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Bc=10,LT=2e4;function DT(n){return Jc(n.type)||n.type==="spring"||!vy(n.ease)}function NT(n,e){const t=new iu({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<LT;)r=t.sample(l),o.push(r.value),l+=Bc;return{times:void 0,keyframes:o,duration:l-Bc,ease:"linear"}}const ex={anticipate:Py,backInOut:Ry,circInOut:Ly};function IT(n){return n in ex}class hv extends Xy{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new jy(l,(c,u)=>this.onKeyframesResolved(c,u),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:c,motionValue:u,name:d,startTime:h}=this.options;if(!u.owner||!u.owner.current)return!1;if(typeof l=="string"&&Fc()&&IT(l)&&(l=ex[l]),DT(this.options)){const{onComplete:g,onUpdate:v,motionValue:S,element:E,...M}=this.options,x=NT(e,M);e=x.keyframes,e.length===1&&(e[1]=e[0]),r=x.duration,o=x.times,l=x.ease,c="keyframes"}const p=PT(u.owner.current,d,e,{...this.options,duration:r,times:o,ease:l});return p.startTime=h??this.calcStartTime(),this.pendingTimeline?(Zg(p,this.pendingTimeline),this.pendingTimeline=void 0):p.onfinish=()=>{const{onComplete:g}=this.options;u.set(nu(e,this.options,t)),g&&g(),this.cancel(),this.resolveFinishedPromise()},{animation:p,duration:r,times:o,type:c,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return Ii(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return Ii(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=Ni(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return Dn;const{animation:r}=t;Zg(r,e)}return Dn}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:c,times:u}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:h,onUpdate:p,onComplete:g,element:v,...S}=this.options,E=new iu({...S,keyframes:r,duration:o,type:l,ease:c,times:u,isGenerator:!0}),M=Ni(this.time);h.setWithVelocity(E.sample(M-Bc).value,E.sample(M).value,Bc)}const{onStop:d}=this.options;d&&d(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:c,type:u}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:d,transformTemplate:h}=t.owner.getProps();return bT()&&r&&RT.has(r)&&!d&&!h&&!o&&l!=="mirror"&&c!==0&&u!=="inertia"}}const UT={type:"spring",stiffness:500,damping:25,restSpeed:10},FT=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),OT={type:"keyframes",duration:.8},kT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},BT=(n,{keyframes:e})=>e.length>2?OT:Ts.has(n)?n.startsWith("scale")?FT(e[1]):UT:kT;function zT({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:c,repeatDelay:u,from:d,elapsed:h,...p}){return!!Object.keys(p).length}const $h=(n,e,t,r={},o,l)=>c=>{const u=Nh(r,n)||{},d=u.delay||r.delay||0;let{elapsed:h=0}=r;h=h-Ni(d);let p={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...u,delay:-h,onUpdate:v=>{e.set(v),u.onUpdate&&u.onUpdate(v)},onComplete:()=>{c(),u.onComplete&&u.onComplete()},name:n,motionValue:e,element:l?void 0:o};zT(u)||(p={...p,...BT(n,p)}),p.duration&&(p.duration=Ni(p.duration)),p.repeatDelay&&(p.repeatDelay=Ni(p.repeatDelay)),p.from!==void 0&&(p.keyframes[0]=p.from);let g=!1;if((p.type===!1||p.duration===0&&!p.repeatDelay)&&(p.duration=0,p.delay===0&&(g=!0)),g&&!l&&e.get()!==void 0){const v=nu(p.keyframes,u);if(v!==void 0)return Et.update(()=>{p.onUpdate(v),p.onComplete()}),new my([])}return!l&&hv.supports(p)?new hv(p):new iu(p)};function VT({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function Kh(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:c=n.getDefaultTransition(),transitionEnd:u,...d}=e;r&&(c=r);const h=[],p=o&&n.animationState&&n.animationState.getState()[o];for(const g in d){const v=n.getValue(g,(l=n.latestValues[g])!==null&&l!==void 0?l:null),S=d[g];if(S===void 0||p&&VT(p,g))continue;const E={delay:t,...Nh(c||{},g)};let M=!1;if(window.MotionHandoffAnimation){const _=Ey(n);if(_){const R=window.MotionHandoffAnimation(_,g,Et);R!==null&&(E.startTime=R,M=!0)}}Hd(n,g),v.start($h(g,v,S,n.shouldReduceMotion&&My.has(g)?{type:!1}:E,n,M));const x=v.animation;x&&h.push(x)}return u&&Promise.all(h).then(()=>{Et.update(()=>{u&&M1(n,u)})}),h}function $d(n,e,t={}){var r;const o=Qc(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const c=o?()=>Promise.all(Kh(n,o,t)):()=>Promise.resolve(),u=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:p=0,staggerChildren:g,staggerDirection:v}=l;return HT(n,e,p+h,g,v,t)}:()=>Promise.resolve(),{when:d}=l;if(d){const[h,p]=d==="beforeChildren"?[c,u]:[u,c];return h().then(()=>p())}else return Promise.all([c(),u(t.delay)])}function HT(n,e,t=0,r=0,o=1,l){const c=[],u=(n.variantChildren.size-1)*r,d=o===1?(h=0)=>h*r:(h=0)=>u-h*r;return Array.from(n.variantChildren).sort(GT).forEach((h,p)=>{h.notify("AnimationStart",e),c.push($d(h,e,{...l,delay:t+d(p)}).then(()=>h.notify("AnimationComplete",e)))}),Promise.all(c)}function GT(n,e){return n.sortNodePosition(e)}function WT(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>$d(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=$d(n,e,t);else{const o=typeof e=="function"?Qc(n,e,t.custom):e;r=Promise.all(Kh(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const jT=Sh.length;function tx(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?tx(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<jT;t++){const r=Sh[t],o=n.props[r];(Pa(o)||o===!1)&&(e[r]=o)}return e}const XT=[...xh].reverse(),qT=xh.length;function YT(n){return e=>Promise.all(e.map(({animation:t,options:r})=>WT(n,t,r)))}function $T(n){let e=YT(n),t=pv(),r=!0;const o=d=>(h,p)=>{var g;const v=Qc(n,p,d==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);if(v){const{transition:S,transitionEnd:E,...M}=v;h={...h,...M,...E}}return h};function l(d){e=d(n)}function c(d){const{props:h}=n,p=tx(n.parent)||{},g=[],v=new Set;let S={},E=1/0;for(let x=0;x<qT;x++){const _=XT[x],R=t[_],w=h[_]!==void 0?h[_]:p[_],L=Pa(w),O=_===d?R.isActive:null;O===!1&&(E=x);let U=w===p[_]&&w!==h[_]&&L;if(U&&r&&n.manuallyAnimateOnMount&&(U=!1),R.protectedKeys={...S},!R.isActive&&O===null||!w&&!R.prevProp||Kc(w)||typeof w=="boolean")continue;const k=KT(R.prevProp,w);let J=k||_===d&&R.isActive&&!U&&L||x>E&&L,C=!1;const N=Array.isArray(w)?w:[w];let re=N.reduce(o(_),{});O===!1&&(re={});const{prevResolvedValues:ce={}}=R,fe={...ce,...re},H=Q=>{J=!0,v.has(Q)&&(C=!0,v.delete(Q)),R.needsAnimating[Q]=!0;const B=n.getValue(Q);B&&(B.liveStyle=!1)};for(const Q in fe){const B=re[Q],$=ce[Q];if(S.hasOwnProperty(Q))continue;let j=!1;zd(B)&&zd($)?j=!hy(B,$):j=B!==$,j?B!=null?H(Q):v.add(Q):B!==void 0&&v.has(Q)?H(Q):R.protectedKeys[Q]=!0}R.prevProp=w,R.prevResolvedValues=re,R.isActive&&(S={...S,...re}),r&&n.blockInitialAnimation&&(J=!1),J&&(!(U&&k)||C)&&g.push(...N.map(Q=>({animation:Q,options:{type:_}})))}if(v.size){const x={};v.forEach(_=>{const R=n.getBaseTarget(_),w=n.getValue(_);w&&(w.liveStyle=!0),x[_]=R??null}),g.push({animation:x})}let M=!!g.length;return r&&(h.initial===!1||h.initial===h.animate)&&!n.manuallyAnimateOnMount&&(M=!1),r=!1,M?e(g):Promise.resolve()}function u(d,h){var p;if(t[d].isActive===h)return Promise.resolve();(p=n.variantChildren)===null||p===void 0||p.forEach(v=>{var S;return(S=v.animationState)===null||S===void 0?void 0:S.setActive(d,h)}),t[d].isActive=h;const g=c(d);for(const v in t)t[v].protectedKeys={};return g}return{animateChanges:c,setActive:u,setAnimateFunction:l,getState:()=>t,reset:()=>{t=pv(),r=!0}}}function KT(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!hy(e,n):!1}function as(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function pv(){return{animate:as(!0),whileInView:as(),whileHover:as(),whileTap:as(),whileDrag:as(),whileFocus:as(),exit:as()}}class Wr{constructor(e){this.isMounted=!1,this.node=e}update(){}}class ZT extends Wr{constructor(e){super(e),e.animationState||(e.animationState=$T(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();Kc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let QT=0;class JT extends Wr{constructor(){super(...arguments),this.id=QT++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const ew={animation:{Feature:ZT},exit:{Feature:JT}};function Da(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function Va(n){return{point:{x:n.pageX,y:n.pageY}}}const tw=n=>e=>Fh(e)&&n(e,Va(e));function Ea(n,e,t,r){return Da(n,e,tw(t),r)}const mv=(n,e)=>Math.abs(n-e);function nw(n,e){const t=mv(n.x,e.x),r=mv(n.y,e.y);return Math.sqrt(t**2+r**2)}class nx{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=Jf(this.lastMoveEventInfo,this.history),v=this.startEvent!==null,S=nw(g.offset,{x:0,y:0})>=3;if(!v&&!S)return;const{point:E}=g,{timestamp:M}=nn;this.history.push({...E,timestamp:M});const{onStart:x,onMove:_}=this.handlers;v||(x&&x(this.lastMoveEvent,g),this.startEvent=this.lastMoveEvent),_&&_(this.lastMoveEvent,g)},this.handlePointerMove=(g,v)=>{this.lastMoveEvent=g,this.lastMoveEventInfo=Qf(v,this.transformPagePoint),Et.update(this.updatePoint,!0)},this.handlePointerUp=(g,v)=>{this.end();const{onEnd:S,onSessionEnd:E,resumeAnimation:M}=this.handlers;if(this.dragSnapToOrigin&&M&&M(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const x=Jf(g.type==="pointercancel"?this.lastMoveEventInfo:Qf(v,this.transformPagePoint),this.history);this.startEvent&&S&&S(g,x),E&&E(g,x)},!Fh(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const c=Va(e),u=Qf(c,this.transformPagePoint),{point:d}=u,{timestamp:h}=nn;this.history=[{...d,timestamp:h}];const{onSessionStart:p}=t;p&&p(e,Jf(u,this.history)),this.removeListeners=za(Ea(this.contextWindow,"pointermove",this.handlePointerMove),Ea(this.contextWindow,"pointerup",this.handlePointerUp),Ea(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Bi(this.updatePoint)}}function Qf(n,e){return e?{point:e(n.point)}:n}function gv(n,e){return{x:n.x-e.x,y:n.y-e.y}}function Jf({point:n},e){return{point:n,delta:gv(n,ix(e)),offset:gv(n,iw(e)),velocity:rw(e,.1)}}function iw(n){return n[0]}function ix(n){return n[n.length-1]}function rw(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=ix(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>Ni(e)));)t--;if(!r)return{x:0,y:0};const l=Ii(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const c={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return c.x===1/0&&(c.x=0),c.y===1/0&&(c.y=0),c}const rx=1e-4,sw=1-rx,ow=1+rx,sx=.01,aw=0-sx,lw=0+sx;function Zn(n){return n.max-n.min}function cw(n,e,t){return Math.abs(n-e)<=t}function vv(n,e,t,r=.5){n.origin=r,n.originPoint=kt(e.min,e.max,n.origin),n.scale=Zn(t)/Zn(e),n.translate=kt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=sw&&n.scale<=ow||isNaN(n.scale))&&(n.scale=1),(n.translate>=aw&&n.translate<=lw||isNaN(n.translate))&&(n.translate=0)}function Ta(n,e,t,r){vv(n.x,e.x,t.x,r?r.originX:void 0),vv(n.y,e.y,t.y,r?r.originY:void 0)}function _v(n,e,t){n.min=t.min+e.min,n.max=n.min+Zn(e)}function uw(n,e,t){_v(n.x,e.x,t.x),_v(n.y,e.y,t.y)}function yv(n,e,t){n.min=e.min-t.min,n.max=n.min+Zn(e)}function wa(n,e,t){yv(n.x,e.x,t.x),yv(n.y,e.y,t.y)}function fw(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?kt(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?kt(t,n,r.max):Math.min(n,t)),n}function xv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function dw(n,{top:e,left:t,bottom:r,right:o}){return{x:xv(n.x,t,o),y:xv(n.y,e,r)}}function Sv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function hw(n,e){return{x:Sv(n.x,e.x),y:Sv(n.y,e.y)}}function pw(n,e){let t=.5;const r=Zn(n),o=Zn(e);return o>r?t=zr(e.min,e.max-r,n.min):r>o&&(t=zr(n.min,n.max-o,e.min)),zi(0,1,t)}function mw(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Kd=.35;function gw(n=Kd){return n===!1?n=0:n===!0&&(n=Kd),{x:Mv(n,"left","right"),y:Mv(n,"top","bottom")}}function Mv(n,e,t){return{min:Ev(n,e),max:Ev(n,t)}}function Ev(n,e){return typeof n=="number"?n:n[e]||0}const Tv=()=>({translate:0,scale:1,origin:0,originPoint:0}),ho=()=>({x:Tv(),y:Tv()}),wv=()=>({min:0,max:0}),Wt=()=>({x:wv(),y:wv()});function ai(n){return[n("x"),n("y")]}function ox({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function vw({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function _w(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function ed(n){return n===void 0||n===1}function Zd({scale:n,scaleX:e,scaleY:t}){return!ed(n)||!ed(e)||!ed(t)}function ds(n){return Zd(n)||ax(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function ax(n){return Av(n.x)||Av(n.y)}function Av(n){return n&&n!=="0%"}function zc(n,e,t){const r=n-t,o=e*r;return t+o}function Cv(n,e,t,r,o){return o!==void 0&&(n=zc(n,o,r)),zc(n,t,r)+e}function Qd(n,e=0,t=1,r,o){n.min=Cv(n.min,e,t,r,o),n.max=Cv(n.max,e,t,r,o)}function lx(n,{x:e,y:t}){Qd(n.x,e.translate,e.scale,e.originPoint),Qd(n.y,t.translate,t.scale,t.originPoint)}const Rv=.999999999999,Pv=1.0000000000001;function yw(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,c;for(let u=0;u<o;u++){l=t[u],c=l.projectionDelta;const{visualElement:d}=l.options;d&&d.props.style&&d.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&mo(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),c&&(e.x*=c.x.scale,e.y*=c.y.scale,lx(n,c)),r&&ds(l.latestValues)&&mo(n,l.latestValues))}e.x<Pv&&e.x>Rv&&(e.x=1),e.y<Pv&&e.y>Rv&&(e.y=1)}function po(n,e){n.min=n.min+e,n.max=n.max+e}function bv(n,e,t,r,o=.5){const l=kt(n.min,n.max,o);Qd(n,e,t,l,r)}function mo(n,e){bv(n.x,e.x,e.scaleX,e.scale,e.originX),bv(n.y,e.y,e.scaleY,e.scale,e.originY)}function cx(n,e){return ox(_w(n.getBoundingClientRect(),e))}function xw(n,e,t){const r=cx(n,t),{scroll:o}=e;return o&&(po(r.x,o.offset.x),po(r.y,o.offset.y)),r}const ux=({current:n})=>n?n.ownerDocument.defaultView:null,Sw=new WeakMap;class Mw{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Wt(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=p=>{const{dragSnapToOrigin:g}=this.getProps();g?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(Va(p).point)},l=(p,g)=>{const{drag:v,dragPropagation:S,onDragStart:E}=this.getProps();if(v&&!S&&(this.openDragLock&&this.openDragLock(),this.openDragLock=v1(v),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ai(x=>{let _=this.getAxisMotionValue(x).get()||0;if(Ui.test(_)){const{projection:R}=this.visualElement;if(R&&R.layout){const w=R.layout.layoutBox[x];w&&(_=Zn(w)*(parseFloat(_)/100))}}this.originPoint[x]=_}),E&&Et.postRender(()=>E(p,g)),Hd(this.visualElement,"transform");const{animationState:M}=this.visualElement;M&&M.setActive("whileDrag",!0)},c=(p,g)=>{const{dragPropagation:v,dragDirectionLock:S,onDirectionLock:E,onDrag:M}=this.getProps();if(!v&&!this.openDragLock)return;const{offset:x}=g;if(S&&this.currentDirection===null){this.currentDirection=Ew(x),this.currentDirection!==null&&E&&E(this.currentDirection);return}this.updateAxis("x",g.point,x),this.updateAxis("y",g.point,x),this.visualElement.render(),M&&M(p,g)},u=(p,g)=>this.stop(p,g),d=()=>ai(p=>{var g;return this.getAnimationState(p)==="paused"&&((g=this.getAxisMotionValue(p).animation)===null||g===void 0?void 0:g.play())}),{dragSnapToOrigin:h}=this.getProps();this.panSession=new nx(e,{onSessionStart:o,onStart:l,onMove:c,onSessionEnd:u,resumeAnimation:d},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:h,contextWindow:ux(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&Et.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!ic(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let c=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(c=fw(c,this.constraints[e],this.elastic[e])),l.set(c)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&uo(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=dw(o.layoutBox,t):this.constraints=!1,this.elastic=gw(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&ai(c=>{this.constraints!==!1&&this.getAxisMotionValue(c)&&(this.constraints[c]=mw(o.layoutBox[c],this.constraints[c]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!uo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=xw(r,o.root,this.visualElement.getTransformPagePoint());let c=hw(o.layout.layoutBox,l);if(t){const u=t(vw(c));this.hasMutatedConstraints=!!u,u&&(c=ox(u))}return c}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:c,onDragTransitionEnd:u}=this.getProps(),d=this.constraints||{},h=ai(p=>{if(!ic(p,t,this.currentDirection))return;let g=d&&d[p]||{};c&&(g={min:0,max:0});const v=o?200:1e6,S=o?40:1e7,E={type:"inertia",velocity:r?e[p]:0,bounceStiffness:v,bounceDamping:S,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(p,E)});return Promise.all(h).then(u)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return Hd(this.visualElement,e),r.start($h(e,r,0,t,this.visualElement,!1))}stopAnimation(){ai(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){ai(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){ai(t=>{const{drag:r}=this.getProps();if(!ic(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:c,max:u}=o.layout.layoutBox[t];l.set(e[t]-kt(c,u,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!uo(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ai(c=>{const u=this.getAxisMotionValue(c);if(u&&this.constraints!==!1){const d=u.get();o[c]=pw({min:d,max:d},this.constraints[c])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),ai(c=>{if(!ic(c,e,null))return;const u=this.getAxisMotionValue(c),{min:d,max:h}=this.constraints[c];u.set(kt(d,h,o[c]))})}addListeners(){if(!this.visualElement.current)return;Sw.set(this.visualElement,this);const e=this.visualElement.current,t=Ea(e,"pointerdown",d=>{const{drag:h,dragListener:p=!0}=this.getProps();h&&p&&this.start(d)}),r=()=>{const{dragConstraints:d}=this.getProps();uo(d)&&d.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),Et.read(r);const c=Da(window,"resize",()=>this.scalePositionWithinConstraints()),u=o.addEventListener("didUpdate",(({delta:d,hasLayoutChanged:h})=>{this.isDragging&&h&&(ai(p=>{const g=this.getAxisMotionValue(p);g&&(this.originPoint[p]+=d[p].translate,g.set(g.get()+d[p].translate))}),this.visualElement.render())}));return()=>{c(),t(),l(),u&&u()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:c=Kd,dragMomentum:u=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:c,dragMomentum:u}}}function ic(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function Ew(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class Tw extends Wr{constructor(e){super(e),this.removeGroupControls=Dn,this.removeListeners=Dn,this.controls=new Mw(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Dn}unmount(){this.removeGroupControls(),this.removeListeners()}}const Lv=n=>(e,t)=>{n&&Et.postRender(()=>n(e,t))};class ww extends Wr{constructor(){super(...arguments),this.removePointerDownListener=Dn}onPointerDown(e){this.session=new nx(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:ux(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:Lv(e),onStart:Lv(t),onMove:r,onEnd:(l,c)=>{delete this.session,o&&Et.postRender(()=>o(l,c))}}}mount(){this.removePointerDownListener=Ea(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Rc={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Dv(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const fa={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(Ze.test(n))n=parseFloat(n);else return n;const t=Dv(n,e.target.x),r=Dv(n,e.target.y);return`${t}% ${r}%`}},Aw={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=Vr.parse(n);if(o.length>5)return r;const l=Vr.createTransformer(n),c=typeof o[0]!="number"?1:0,u=t.x.scale*e.x,d=t.y.scale*e.y;o[0+c]/=u,o[1+c]/=d;const h=kt(u,d,.5);return typeof o[2+c]=="number"&&(o[2+c]/=h),typeof o[3+c]=="number"&&(o[3+c]/=h),l(o)}};class Cw extends de.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;QE(Rw),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Rc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,c=r.projection;return c&&(c.isPresent=l,o||e.layoutDependency!==t||t===void 0?c.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?c.promote():c.relegate()||Et.postRender(()=>{const u=c.getStack();(!u||!u.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),Eh.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function fx(n){const[e,t]=X_(),r=de.useContext(vh);return P.jsx(Cw,{...n,layoutGroup:r,switchLayoutGroup:de.useContext(ey),isPresent:e,safeToRemove:t})}const Rw={borderRadius:{...fa,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:fa,borderTopRightRadius:fa,borderBottomLeftRadius:fa,borderBottomRightRadius:fa,boxShadow:Aw};function dx(n,e,t){const r=Qt(n)?n:Di(n);return r.start($h("",r,e,t)),r.animation}function hx(n){return n instanceof SVGElement&&n.tagName!=="svg"}const Pw=(n,e)=>n.depth-e.depth;class bw{constructor(){this.children=[],this.isDirty=!1}add(e){Oh(this.children,e),this.isDirty=!0}remove(e){tu(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Pw),this.isDirty=!1,this.children.forEach(e)}}function Lw(n,e){const t=Fi.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(Bi(r),n(l-e))};return Et.read(r,!0),()=>Bi(r)}const px=["TopLeft","TopRight","BottomLeft","BottomRight"],Dw=px.length,Nv=n=>typeof n=="string"?parseFloat(n):n,Iv=n=>typeof n=="number"||Ze.test(n);function Nw(n,e,t,r,o,l){o?(n.opacity=kt(0,t.opacity!==void 0?t.opacity:1,Iw(r)),n.opacityExit=kt(e.opacity!==void 0?e.opacity:1,0,Uw(r))):l&&(n.opacity=kt(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let c=0;c<Dw;c++){const u=`border${px[c]}Radius`;let d=Uv(e,u),h=Uv(t,u);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||Iv(d)===Iv(h)?(n[u]=Math.max(kt(Nv(d),Nv(h),r),0),(Ui.test(h)||Ui.test(d))&&(n[u]+="%")):n[u]=h}(e.rotate||t.rotate)&&(n.rotate=kt(e.rotate||0,t.rotate||0,r))}function Uv(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const Iw=mx(0,.5,by),Uw=mx(.5,.95,Dn);function mx(n,e,t){return r=>r<n?0:r>e?1:t(zr(n,e,r))}function Fv(n,e){n.min=e.min,n.max=e.max}function si(n,e){Fv(n.x,e.x),Fv(n.y,e.y)}function Ov(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function kv(n,e,t,r,o){return n-=e,n=zc(n,1/t,r),o!==void 0&&(n=zc(n,1/o,r)),n}function Fw(n,e=0,t=1,r=.5,o,l=n,c=n){if(Ui.test(e)&&(e=parseFloat(e),e=kt(c.min,c.max,e/100)-c.min),typeof e!="number")return;let u=kt(l.min,l.max,r);n===l&&(u-=e),n.min=kv(n.min,e,t,u,o),n.max=kv(n.max,e,t,u,o)}function Bv(n,e,[t,r,o],l,c){Fw(n,e[t],e[r],e[o],e.scale,l,c)}const Ow=["x","scaleX","originX"],kw=["y","scaleY","originY"];function zv(n,e,t,r){Bv(n.x,e,Ow,t?t.x:void 0,r?r.x:void 0),Bv(n.y,e,kw,t?t.y:void 0,r?r.y:void 0)}function Vv(n){return n.translate===0&&n.scale===1}function gx(n){return Vv(n.x)&&Vv(n.y)}function Hv(n,e){return n.min===e.min&&n.max===e.max}function Bw(n,e){return Hv(n.x,e.x)&&Hv(n.y,e.y)}function Gv(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function vx(n,e){return Gv(n.x,e.x)&&Gv(n.y,e.y)}function Wv(n){return Zn(n.x)/Zn(n.y)}function jv(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class zw{constructor(){this.members=[]}add(e){Oh(this.members,e),e.scheduleRender()}remove(e){if(tu(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function Vw(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,c=(t==null?void 0:t.z)||0;if((o||l||c)&&(r=`translate3d(${o}px, ${l}px, ${c}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:p,rotateX:g,rotateY:v,skewX:S,skewY:E}=t;h&&(r=`perspective(${h}px) ${r}`),p&&(r+=`rotate(${p}deg) `),g&&(r+=`rotateX(${g}deg) `),v&&(r+=`rotateY(${v}deg) `),S&&(r+=`skewX(${S}deg) `),E&&(r+=`skewY(${E}deg) `)}const u=n.x.scale*e.x,d=n.y.scale*e.y;return(u!==1||d!==1)&&(r+=`scale(${u}, ${d})`),r||"none"}const hs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},xa=typeof window<"u"&&window.MotionDebug!==void 0,td=["","X","Y","Z"],Hw={visibility:"hidden"},Xv=1e3;let Gw=0;function nd(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function _x(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=Ey(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Et,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&_x(r)}function yx({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(c={},u=e==null?void 0:e()){this.id=Gw++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,xa&&(hs.totalNodes=hs.resolvedTargetDeltas=hs.recalculatedProjection=0),this.nodes.forEach(Xw),this.nodes.forEach(Zw),this.nodes.forEach(Qw),this.nodes.forEach(qw),xa&&window.MotionDebug.record(hs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=c,this.root=u?u.root||u:this,this.path=u?[...u.path,u]:[],this.parent=u,this.depth=u?u.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new bw)}addEventListener(c,u){return this.eventHandlers.has(c)||this.eventHandlers.set(c,new kh),this.eventHandlers.get(c).add(u)}notifyListeners(c,...u){const d=this.eventHandlers.get(c);d&&d.notify(...u)}hasListeners(c){return this.eventHandlers.has(c)}mount(c,u=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=hx(c),this.instance=c;const{layoutId:d,layout:h,visualElement:p}=this.options;if(p&&!p.current&&p.mount(c),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),u&&(h||d)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(c,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=Lw(v,250),Rc.hasAnimatedSinceResize&&(Rc.hasAnimatedSinceResize=!1,this.nodes.forEach(Yv))})}d&&this.root.registerSharedNode(d,this),this.options.animate!==!1&&p&&(d||h)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeTargetChanged:S,layout:E})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const M=this.options.transition||p.getDefaultTransition()||iA,{onLayoutAnimationStart:x,onLayoutAnimationComplete:_}=p.getProps(),R=!this.targetLayout||!vx(this.targetLayout,E)||S,w=!v&&S;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||w||v&&(R||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(g,w);const L={...Nh(M,"layout"),onPlay:x,onComplete:_};(p.shouldReduceMotion||this.options.layoutRoot)&&(L.delay=0,L.type=!1),this.startAnimation(L)}else v||Yv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=E})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const c=this.getStack();c&&c.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Bi(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Jw),this.animationId++)}getTransformTemplate(){const{visualElement:c}=this.options;return c&&c.getProps().transformTemplate}willUpdate(c=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&_x(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let p=0;p<this.path.length;p++){const g=this.path[p];g.shouldResetTransform=!0,g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:u,layout:d}=this.options;if(u===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),c&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(qv);return}this.isUpdating||this.nodes.forEach($w),this.isUpdating=!1,this.nodes.forEach(Kw),this.nodes.forEach(Ww),this.nodes.forEach(jw),this.clearAllSnapshots();const u=Fi.now();nn.delta=zi(0,1e3/60,u-nn.timestamp),nn.timestamp=u,nn.isProcessing=!0,Xf.update.process(nn),Xf.preRender.process(nn),Xf.render.process(nn),nn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Eh.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(Yw),this.sharedNodes.forEach(eA)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Et.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Et.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const c=this.layout;this.layout=this.measure(!1),this.layoutCorrected=Wt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:u}=this.options;u&&u.notify("LayoutMeasure",this.layout.layoutBox,c?c.layoutBox:void 0)}updateScroll(c="measure"){let u=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===c&&(u=!1),u){const d=r(this.instance);this.scroll={animationId:this.root.animationId,phase:c,isRoot:d,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const c=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,u=this.projectionDelta&&!gx(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,p=h!==this.prevTransformTemplateValue;c&&(u||ds(this.latestValues)||p)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(c=!0){const u=this.measurePageBox();let d=this.removeElementScroll(u);return c&&(d=this.removeTransform(d)),rA(d),{animationId:this.root.animationId,measuredBox:u,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var c;const{visualElement:u}=this.options;if(!u)return Wt();const d=u.measureViewportBox();if(!(((c=this.scroll)===null||c===void 0?void 0:c.wasRoot)||this.path.some(sA))){const{scroll:p}=this.root;p&&(po(d.x,p.offset.x),po(d.y,p.offset.y))}return d}removeElementScroll(c){var u;const d=Wt();if(si(d,c),!((u=this.scroll)===null||u===void 0)&&u.wasRoot)return d;for(let h=0;h<this.path.length;h++){const p=this.path[h],{scroll:g,options:v}=p;p!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&si(d,c),po(d.x,g.offset.x),po(d.y,g.offset.y))}return d}applyTransform(c,u=!1){const d=Wt();si(d,c);for(let h=0;h<this.path.length;h++){const p=this.path[h];!u&&p.options.layoutScroll&&p.scroll&&p!==p.root&&mo(d,{x:-p.scroll.offset.x,y:-p.scroll.offset.y}),ds(p.latestValues)&&mo(d,p.latestValues)}return ds(this.latestValues)&&mo(d,this.latestValues),d}removeTransform(c){const u=Wt();si(u,c);for(let d=0;d<this.path.length;d++){const h=this.path[d];if(!h.instance||!ds(h.latestValues))continue;Zd(h.latestValues)&&h.updateSnapshot();const p=Wt(),g=h.measurePageBox();si(p,g),zv(u,h.latestValues,h.snapshot?h.snapshot.layoutBox:void 0,p)}return ds(this.latestValues)&&zv(u,this.latestValues),u}setTargetDelta(c){this.targetDelta=c,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(c){this.options={...this.options,...c,crossfade:c.crossfade!==void 0?c.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==nn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(c=!1){var u;const d=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=d.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=d.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=d.isSharedProjectionDirty);const h=!!this.resumingFrom||this!==d;if(!(c||h&&this.isSharedProjectionDirty||this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=nn.timestamp,!this.targetDelta&&!this.relativeTarget){const S=this.getClosestProjectingParent();S&&S.layout&&this.animationProgress!==1?(this.relativeParent=S,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Wt(),this.relativeTargetOrigin=Wt(),wa(this.relativeTargetOrigin,this.layout.layoutBox,S.layout.layoutBox),si(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=Wt(),this.targetWithTransforms=Wt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),uw(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):si(this.target,this.layout.layoutBox),lx(this.target,this.targetDelta)):si(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const S=this.getClosestProjectingParent();S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?(this.relativeParent=S,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Wt(),this.relativeTargetOrigin=Wt(),wa(this.relativeTargetOrigin,this.target,S.target),si(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}xa&&hs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Zd(this.parent.latestValues)||ax(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var c;const u=this.getLead(),d=!!this.resumingFrom||this!==u;let h=!0;if((this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty)&&(h=!1),d&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(h=!1),this.resolvedRelativeTargetAt===nn.timestamp&&(h=!1),h)return;const{layout:p,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||g))return;si(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,S=this.treeScale.y;yw(this.layoutCorrected,this.treeScale,this.path,d),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=Wt());const{target:E}=u;if(!E){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Ov(this.prevProjectionDelta.x,this.projectionDelta.x),Ov(this.prevProjectionDelta.y,this.projectionDelta.y)),Ta(this.projectionDelta,this.layoutCorrected,E,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==S||!jv(this.projectionDelta.x,this.prevProjectionDelta.x)||!jv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E)),xa&&hs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(c=!0){var u;if((u=this.options.visualElement)===null||u===void 0||u.scheduleRender(),c){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=ho(),this.projectionDelta=ho(),this.projectionDeltaWithTransform=ho()}setAnimationOrigin(c,u=!1){const d=this.snapshot,h=d?d.latestValues:{},p={...this.latestValues},g=ho();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!u;const v=Wt(),S=d?d.source:void 0,E=this.layout?this.layout.source:void 0,M=S!==E,x=this.getStack(),_=!x||x.members.length<=1,R=!!(M&&!_&&this.options.crossfade===!0&&!this.path.some(nA));this.animationProgress=0;let w;this.mixTargetDelta=L=>{const O=L/1e3;$v(g.x,c.x,O),$v(g.y,c.y,O),this.setTargetDelta(g),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(wa(v,this.layout.layoutBox,this.relativeParent.layout.layoutBox),tA(this.relativeTarget,this.relativeTargetOrigin,v,O),w&&Bw(this.relativeTarget,w)&&(this.isProjectionDirty=!1),w||(w=Wt()),si(w,this.relativeTarget)),M&&(this.animationValues=p,Nw(p,h,this.latestValues,O,R,_)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=O},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(c){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Bi(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Et.update(()=>{Rc.hasAnimatedSinceResize=!0,this.currentAnimation=dx(0,Xv,{...c,onUpdate:u=>{this.mixTargetDelta(u),c.onUpdate&&c.onUpdate(u)},onComplete:()=>{c.onComplete&&c.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const c=this.getStack();c&&c.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Xv),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const c=this.getLead();let{targetWithTransforms:u,target:d,layout:h,latestValues:p}=c;if(!(!u||!d||!h)){if(this!==c&&this.layout&&h&&xx(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||Wt();const g=Zn(this.layout.layoutBox.x);d.x.min=c.target.x.min,d.x.max=d.x.min+g;const v=Zn(this.layout.layoutBox.y);d.y.min=c.target.y.min,d.y.max=d.y.min+v}si(u,d),mo(u,p),Ta(this.projectionDeltaWithTransform,this.layoutCorrected,u,p)}}registerSharedNode(c,u){this.sharedNodes.has(c)||this.sharedNodes.set(c,new zw),this.sharedNodes.get(c).add(u);const h=u.options.initialPromotionConfig;u.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(u):void 0})}isLead(){const c=this.getStack();return c?c.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())===null||c===void 0?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())===null||c===void 0?void 0:c.prevLead:void 0}getStack(){const{layoutId:c}=this.options;if(c)return this.root.sharedNodes.get(c)}promote({needsReset:c,transition:u,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),c&&(this.projectionDelta=void 0,this.needsReset=!0),u&&this.setOptions({transition:u})}relegate(){const c=this.getStack();return c?c.relegate(this):!1}resetSkewAndRotation(){const{visualElement:c}=this.options;if(!c)return;let u=!1;const{latestValues:d}=c;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(u=!0),!u)return;const h={};d.z&&nd("z",c,h,this.animationValues);for(let p=0;p<td.length;p++)nd(`rotate${td[p]}`,c,h,this.animationValues),nd(`skew${td[p]}`,c,h,this.animationValues);c.render();for(const p in h)c.setStaticValue(p,h[p]),this.animationValues&&(this.animationValues[p]=h[p]);c.scheduleRender()}getProjectionStyles(c){var u,d;if(!this.instance||this.isSVG)return;if(!this.isVisible)return Hw;const h={visibility:""},p=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,h.opacity="",h.pointerEvents=Ac(c==null?void 0:c.pointerEvents)||"",h.transform=p?p(this.latestValues,""):"none",h;const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){const M={};return this.options.layoutId&&(M.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,M.pointerEvents=Ac(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!ds(this.latestValues)&&(M.transform=p?p({},""):"none",this.hasProjected=!1),M}const v=g.animationValues||g.latestValues;this.applyTransformsToTarget(),h.transform=Vw(this.projectionDeltaWithTransform,this.treeScale,v),p&&(h.transform=p(v,h.transform));const{x:S,y:E}=this.projectionDelta;h.transformOrigin=`${S.origin*100}% ${E.origin*100}% 0`,g.animationValues?h.opacity=g===this?(d=(u=v.opacity)!==null&&u!==void 0?u:this.latestValues.opacity)!==null&&d!==void 0?d:1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:h.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const M in Ic){if(v[M]===void 0)continue;const{correct:x,applyTo:_}=Ic[M],R=h.transform==="none"?v[M]:x(v[M],g);if(_){const w=_.length;for(let L=0;L<w;L++)h[_[L]]=R}else h[M]=R}return this.options.layoutId&&(h.pointerEvents=g===this?Ac(c==null?void 0:c.pointerEvents)||"":"none"),h}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(c=>{var u;return(u=c.currentAnimation)===null||u===void 0?void 0:u.stop()}),this.root.nodes.forEach(qv),this.root.sharedNodes.clear()}}}function Ww(n){n.updateLayout()}function jw(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,c=t.source!==n.layout.source;l==="size"?ai(g=>{const v=c?t.measuredBox[g]:t.layoutBox[g],S=Zn(v);v.min=r[g].min,v.max=v.min+S}):xx(l,t.layoutBox,r)&&ai(g=>{const v=c?t.measuredBox[g]:t.layoutBox[g],S=Zn(r[g]);v.max=v.min+S,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+S)});const u=ho();Ta(u,r,t.layoutBox);const d=ho();c?Ta(d,n.applyTransform(o,!0),t.measuredBox):Ta(d,r,t.layoutBox);const h=!gx(u);let p=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:S}=g;if(v&&S){const E=Wt();wa(E,t.layoutBox,v.layoutBox);const M=Wt();wa(M,r,S.layoutBox),vx(E,M)||(p=!0),g.options.layoutRoot&&(n.relativeTarget=M,n.relativeTargetOrigin=E,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:d,layoutDelta:u,hasLayoutChanged:h,hasRelativeTargetChanged:p})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function Xw(n){xa&&hs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function qw(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function Yw(n){n.clearSnapshot()}function qv(n){n.clearMeasurements()}function $w(n){n.isLayoutDirty=!1}function Kw(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function Yv(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function Zw(n){n.resolveTargetDelta()}function Qw(n){n.calcProjection()}function Jw(n){n.resetSkewAndRotation()}function eA(n){n.removeLeadSnapshot()}function $v(n,e,t){n.translate=kt(e.translate,0,t),n.scale=kt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function Kv(n,e,t,r){n.min=kt(e.min,t.min,r),n.max=kt(e.max,t.max,r)}function tA(n,e,t,r){Kv(n.x,e.x,t.x,r),Kv(n.y,e.y,t.y,r)}function nA(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const iA={duration:.45,ease:[.4,0,.1,1]},Zv=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Qv=Zv("applewebkit/")&&!Zv("chrome/")?Math.round:Dn;function Jv(n){n.min=Qv(n.min),n.max=Qv(n.max)}function rA(n){Jv(n.x),Jv(n.y)}function xx(n,e,t){return n==="position"||n==="preserve-aspect"&&!cw(Wv(e),Wv(t),.2)}function sA(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const oA=yx({attachResizeListener:(n,e)=>Da(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),id={current:void 0},Sx=yx({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!id.current){const n=new oA({});n.mount(window),n.setOptions({layoutScroll:!0}),id.current=n}return id.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),aA={pan:{Feature:ww},drag:{Feature:Tw,ProjectionNode:Sx,MeasureLayout:fx}};function e0(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&Et.postRender(()=>l(e,Va(e)))}class lA extends Wr{mount(){const{current:e}=this.node;e&&(this.unmount=d1(e,t=>(e0(this.node,t,"Start"),r=>e0(this.node,r,"End"))))}unmount(){}}class cA extends Wr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=za(Da(this.node.current,"focus",()=>this.onFocus()),Da(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function t0(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&Et.postRender(()=>l(e,Va(e)))}class uA extends Wr{mount(){const{current:e}=this.node;e&&(this.unmount=g1(e,t=>(t0(this.node,t,"Start"),(r,{success:o})=>t0(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const Jd=new WeakMap,rd=new WeakMap,fA=n=>{const e=Jd.get(n.target);e&&e(n)},dA=n=>{n.forEach(fA)};function hA({root:n,...e}){const t=n||document;rd.has(t)||rd.set(t,{});const r=rd.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(dA,{root:n,...e})),r[o]}function pA(n,e,t){const r=hA(e);return Jd.set(n,t),r.observe(n),()=>{Jd.delete(n),r.unobserve(n)}}const mA={some:0,all:1};class gA extends Wr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,c={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:mA[o]},u=d=>{const{isIntersecting:h}=d;if(this.isInView===h||(this.isInView=h,l&&!h&&this.hasEnteredView))return;h&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",h);const{onViewportEnter:p,onViewportLeave:g}=this.node.getProps(),v=h?p:g;v&&v(d)};return pA(this.node.current,c,u)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(vA(e,t))&&this.startObserver()}unmount(){}}function vA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const _A={inView:{Feature:gA},tap:{Feature:uA},focus:{Feature:cA},hover:{Feature:lA}},yA={layout:{ProjectionNode:Sx,MeasureLayout:fx}},Vc={current:null},Zh={current:!1};function Mx(){if(Zh.current=!0,!!_h)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>Vc.current=n.matches;n.addListener(e),e()}else Vc.current=!1}const xA=[...Wy,wn,Vr],SA=n=>xA.find(Gy(n)),Mo=new WeakMap;function MA(n,e,t){for(const r in e){const o=e[r],l=t[r];if(Qt(o))n.addValue(r,o);else if(Qt(l))n.addValue(r,Di(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const c=n.getValue(r);c.liveStyle===!0?c.jump(o):c.hasAnimated||c.set(o)}else{const c=n.getStaticValue(r);n.addValue(r,Di(c!==void 0?c:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const n0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class Ex{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:c},u={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=jh,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const S=Fi.now();this.renderScheduledAt<S&&(this.renderScheduledAt=S,Et.render(this.render,!1,!0))};const{latestValues:d,renderState:h,onUpdate:p}=c;this.onUpdate=p,this.latestValues=d,this.baseTarget={...d},this.initialValues=t.initial?{...d}:{},this.renderState=h,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=u,this.blockInitialAnimation=!!l,this.isControllingVariants=Zc(t),this.isVariantNode=Q_(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const S in v){const E=v[S];d[S]!==void 0&&Qt(E)&&E.set(d[S],!1)}}mount(e){this.current=e,Mo.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),Zh.current||Mx(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Vc.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Mo.delete(this.current),this.projection&&this.projection.unmount(),Bi(this.notifyUpdate),Bi(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=Ts.has(e),o=t.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&Et.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let c;window.MotionCheckAppearSync&&(c=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),c&&c(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in xo){const t=xo[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Wt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<n0.length;r++){const o=n0[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,c=e[l];c&&(this.propEventSubscriptions[o]=this.on(o,c))}this.prevMotionValues=MA(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Di(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(Vy(o)||Dy(o))?o=parseFloat(o):!SA(o)&&Vr.test(t)&&(o=ky(e,t)),this.setBaseTarget(e,Qt(o)?o.get():o)),Qt(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const c=wh(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);c&&(o=c[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!Qt(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new kh),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class Tx extends Ex{constructor(){super(...arguments),this.KeyframeResolver=jy}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Qt(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function EA(n){return window.getComputedStyle(n)}class wx extends Tx{constructor(){super(...arguments),this.type="html",this.renderInstance=ay}readValueFromInstance(e,t){if(Ts.has(t)){const r=Wh(t);return r&&r.default||0}else{const r=EA(e),o=(ry(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return cx(e,t)}build(e,t,r){Rh(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return Dh(e,t,r)}}class Ax extends Tx{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Wt}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Ts.has(t)){const r=Wh(t);return r&&r.default||0}return t=ly.has(t)?t:Mh(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return fy(e,t,r)}build(e,t,r){Ph(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){cy(e,t,r,o)}mount(e){this.isSVGTag=Lh(e.tagName),super.mount(e)}}const TA=(n,e)=>Th(n)?new Ax(e):new wx(e,{allowProjection:n!==de.Fragment}),wA=a1({...ew,..._A,...aA,...yA},TA),Xt=ME(wA);function Cx(n,e){let t;const r=()=>{const{currentTime:o}=e,c=(o===null?0:o.value)/100;t!==c&&n(c),t=c};return Et.update(r,!0),()=>Bi(r)}const Pc=new WeakMap;let Ir;function AA(n,e){if(e){const{inlineSize:t,blockSize:r}=e[0];return{width:t,height:r}}else return n instanceof SVGElement&&"getBBox"in n?n.getBBox():{width:n.offsetWidth,height:n.offsetHeight}}function CA({target:n,contentRect:e,borderBoxSize:t}){var r;(r=Pc.get(n))===null||r===void 0||r.forEach(o=>{o({target:n,contentSize:e,get size(){return AA(n,t)}})})}function RA(n){n.forEach(CA)}function PA(){typeof ResizeObserver>"u"||(Ir=new ResizeObserver(RA))}function bA(n,e){Ir||PA();const t=eu(n);return t.forEach(r=>{let o=Pc.get(r);o||(o=new Set,Pc.set(r,o)),o.add(e),Ir==null||Ir.observe(r)}),()=>{t.forEach(r=>{const o=Pc.get(r);o==null||o.delete(e),o!=null&&o.size||Ir==null||Ir.unobserve(r)})}}const bc=new Set;let Aa;function LA(){Aa=()=>{const n={width:window.innerWidth,height:window.innerHeight},e={target:window,size:n,contentSize:n};bc.forEach(t=>t(e))},window.addEventListener("resize",Aa)}function DA(n){return bc.add(n),Aa||LA(),()=>{bc.delete(n),!bc.size&&Aa&&(Aa=void 0)}}function NA(n,e){return typeof n=="function"?DA(n):bA(n,e)}const IA=50,i0=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),UA=()=>({time:0,x:i0(),y:i0()}),FA={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function r0(n,e,t,r){const o=t[e],{length:l,position:c}=FA[e],u=o.current,d=t.time;o.current=n[`scroll${c}`],o.scrollLength=n[`scroll${l}`]-n[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=zr(0,o.scrollLength,o.current);const h=r-d;o.velocity=h>IA?0:Bh(o.current-u,h)}function OA(n,e,t){r0(n,"x",e,t),r0(n,"y",e,t),e.time=t}function kA(n,e){const t={x:0,y:0};let r=n;for(;r&&r!==e;)if(r instanceof HTMLElement)t.x+=r.offsetLeft,t.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const o=r.getBoundingClientRect();r=r.parentElement;const l=r.getBoundingClientRect();t.x+=o.left-l.left,t.y+=o.top-l.top}else if(r instanceof SVGGraphicsElement){const{x:o,y:l}=r.getBBox();t.x+=o,t.y+=l;let c=null,u=r.parentNode;for(;!c;)u.tagName==="svg"&&(c=u),u=r.parentNode;r=c}else break;return t}const eh={start:0,center:.5,end:1};function s0(n,e,t=0){let r=0;if(n in eh&&(n=eh[n]),typeof n=="string"){const o=parseFloat(n);n.endsWith("px")?r=o:n.endsWith("%")?n=o/100:n.endsWith("vw")?r=o/100*document.documentElement.clientWidth:n.endsWith("vh")?r=o/100*document.documentElement.clientHeight:n=o}return typeof n=="number"&&(r=e*n),t+r}const BA=[0,0];function zA(n,e,t,r){let o=Array.isArray(n)?n:BA,l=0,c=0;return typeof n=="number"?o=[n,n]:typeof n=="string"&&(n=n.trim(),n.includes(" ")?o=n.split(" "):o=[n,eh[n]?n:"0"]),l=s0(o[0],t,r),c=s0(o[1],e),l-c}const VA={All:[[0,0],[1,1]]},HA={x:0,y:0};function GA(n){return"getBBox"in n&&n.tagName!=="svg"?n.getBBox():{width:n.clientWidth,height:n.clientHeight}}function WA(n,e,t){const{offset:r=VA.All}=t,{target:o=n,axis:l="y"}=t,c=l==="y"?"height":"width",u=o!==n?kA(o,n):HA,d=o===n?{width:n.scrollWidth,height:n.scrollHeight}:GA(o),h={width:n.clientWidth,height:n.clientHeight};e[l].offset.length=0;let p=!e[l].interpolate;const g=r.length;for(let v=0;v<g;v++){const S=zA(r[v],h[c],d[c],u[l]);!p&&S!==e[l].interpolatorOffsets[v]&&(p=!0),e[l].offset[v]=S}p&&(e[l].interpolate=Qy(e[l].offset,Yh(r),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=zi(0,1,e[l].interpolate(e[l].current))}function jA(n,e=n,t){if(t.x.targetOffset=0,t.y.targetOffset=0,e!==n){let r=e;for(;r&&r!==n;)t.x.targetOffset+=r.offsetLeft,t.y.targetOffset+=r.offsetTop,r=r.offsetParent}t.x.targetLength=e===n?e.scrollWidth:e.clientWidth,t.y.targetLength=e===n?e.scrollHeight:e.clientHeight,t.x.containerLength=n.clientWidth,t.y.containerLength=n.clientHeight}function XA(n,e,t,r={}){return{measure:()=>jA(n,r.target,t),update:o=>{OA(n,t,o),(r.offset||r.target)&&WA(n,t,r)},notify:()=>e(t)}}const da=new WeakMap,o0=new WeakMap,sd=new WeakMap,a0=n=>n===document.documentElement?window:n;function Qh(n,{container:e=document.documentElement,...t}={}){let r=sd.get(e);r||(r=new Set,sd.set(e,r));const o=UA(),l=XA(e,n,o,t);if(r.add(l),!da.has(e)){const u=()=>{for(const v of r)v.measure()},d=()=>{for(const v of r)v.update(nn.timestamp)},h=()=>{for(const v of r)v.notify()},p=()=>{Et.read(u,!1,!0),Et.read(d,!1,!0),Et.update(h,!1,!0)};da.set(e,p);const g=a0(e);window.addEventListener("resize",p,{passive:!0}),e!==document.documentElement&&o0.set(e,NA(e,p)),g.addEventListener("scroll",p,{passive:!0})}const c=da.get(e);return Et.read(c,!1,!0),()=>{var u;Bi(c);const d=sd.get(e);if(!d||(d.delete(l),d.size))return;const h=da.get(e);da.delete(e),h&&(a0(e).removeEventListener("scroll",h),(u=o0.get(e))===null||u===void 0||u(),window.removeEventListener("resize",h))}}function qA({source:n,container:e,axis:t="y"}){n&&(e=n);const r={value:0},o=Qh(l=>{r.value=l[t].progress*100},{container:e,axis:t});return{currentTime:r,cancel:o}}const od=new Map;function Rx({source:n,container:e=document.documentElement,axis:t="y"}={}){n&&(e=n),od.has(e)||od.set(e,{});const r=od.get(e);return r[t]||(r[t]=py()?new ScrollTimeline({source:e,axis:t}):qA({source:e,axis:t})),r[t]}function YA(n){return n.length===2}function Px(n){return n&&(n.target||n.offset)}function $A(n,e){return YA(n)||Px(e)?Qh(t=>{n(t[e.axis].progress,t)},e):Cx(n,Rx(e))}function KA(n,e){if(n.flatten(),Px(e))return n.pause(),Qh(t=>{n.time=n.duration*t[e.axis].progress},e);{const t=Rx(e);return n.attachTimeline?n.attachTimeline(t,r=>(r.pause(),Cx(o=>{r.time=r.duration*o},t))):Dn}}function ZA(n,{axis:e="y",...t}={}){const r={axis:e,...t};return typeof n=="function"?$A(n,r):KA(n,r)}function l0(n,e){pE(!!(!e||e.current))}const QA=()=>({scrollX:Di(0),scrollY:Di(0),scrollXProgress:Di(0),scrollYProgress:Di(0)});function JA({container:n,target:e,layoutEffect:t=!0,...r}={}){const o=Fa(QA);return(t?Yc:de.useEffect)(()=>(l0("target",e),l0("container",n),ZA((c,{x:u,y:d})=>{o.scrollX.set(u.current),o.scrollXProgress.set(u.progress),o.scrollY.set(d.current),o.scrollYProgress.set(d.progress)},{...r,container:(n==null?void 0:n.current)||void 0,target:(e==null?void 0:e.current)||void 0})),[n,e,JSON.stringify(r.offset)]),o}function eC(n){const e=Fa(()=>Di(n)),{isStatic:t}=de.useContext(Oa);if(t){const[,r]=de.useState(n);de.useEffect(()=>e.on("change",r),[])}return e}function c0(n){return typeof n=="number"?n:parseFloat(n)}function tC(n,e={}){const{isStatic:t}=de.useContext(Oa),r=de.useRef(null),o=eC(Qt(n)?c0(n.get()):n),l=de.useRef(o.get()),c=de.useRef(()=>{}),u=()=>{const h=r.current;h&&h.time===0&&h.sample(nn.delta),d(),r.current=CT({keyframes:[o.get(),l.current],velocity:o.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...e,onUpdate:c.current})},d=()=>{r.current&&r.current.stop()};return de.useInsertionEffect(()=>o.attach((h,p)=>t?p(h):(l.current=h,c.current=p,Et.update(u),o.get()),d),[JSON.stringify(e)]),Yc(()=>{if(Qt(n))return n.on("change",h=>o.set(c0(h)))},[o]),o}function Jh(){!Zh.current&&Mx();const[n]=de.useState(Vc.current);return n}const nC=(n,e,t)=>{const r=e-n;return((t-n)%r+r)%r+n};function bx(n,e){return Zy(n)?n[nC(0,n.length,e)]:n}function ep(n){return typeof n=="object"&&!Array.isArray(n)}function Lx(n,e,t,r){return typeof n=="string"&&ep(e)?eu(n,t,r):n instanceof NodeList?Array.from(n):Array.isArray(n)?n:[n]}function iC(n,e,t){return n*(e+1)}function u0(n,e,t,r){var o;return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:(o=r.get(e))!==null&&o!==void 0?o:n}function rC(n,e,t){for(let r=0;r<n.length;r++){const o=n[r];o.at>e&&o.at<t&&(tu(n,o),r--)}}function sC(n,e,t,r,o,l){rC(n,o,l);for(let c=0;c<e.length;c++)n.push({value:e[c],at:kt(o,l,r[c]),easing:bx(t,c)})}function oC(n,e){for(let t=0;t<n.length;t++)n[t]=n[t]/(e+1)}function aC(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}const lC="easeInOut";function cC(n,{defaultTransition:e={},...t}={},r,o){const l=e.duration||.3,c=new Map,u=new Map,d={},h=new Map;let p=0,g=0,v=0;for(let S=0;S<n.length;S++){const E=n[S];if(typeof E=="string"){h.set(E,g);continue}else if(!Array.isArray(E)){h.set(E.name,u0(g,E.at,p,h));continue}let[M,x,_={}]=E;_.at!==void 0&&(g=u0(g,_.at,p,h));let R=0;const w=(L,O,U,k=0,J=0)=>{const C=uC(L),{delay:N=0,times:re=Yh(C),type:ce="keyframes",repeat:fe,repeatType:H,repeatDelay:K=0,...se}=O;let{ease:Q=e.ease||"easeOut",duration:B}=O;const $=typeof N=="function"?N(k,J):N,j=C.length,I=Jc(ce)?ce:o==null?void 0:o[ce];if(j<=2&&I){let he=100;if(j===2&&hC(C)){const Ce=C[1]-C[0];he=Math.abs(Ce)}const Se={...se};B!==void 0&&(Se.duration=Ni(B));const Ee=c1(Se,he,I);Q=Ee.ease,B=Ee.duration}B??(B=l);const W=g+$;re.length===1&&re[0]===0&&(re[1]=1);const X=re.length-C.length;if(X>0&&Jy(re,X),C.length===1&&C.unshift(null),fe){B=iC(B,fe);const he=[...C],Se=[...re];Q=Array.isArray(Q)?[...Q]:[Q];const Ee=[...Q];for(let Ce=0;Ce<fe;Ce++){C.push(...he);for(let be=0;be<he.length;be++)re.push(Se[be]+(Ce+1)),Q.push(be===0?"linear":bx(Ee,be-1))}oC(re,fe)}const ue=W+B;sC(U,C,Q,re,W,ue),R=Math.max($+B,R),v=Math.max(ue,v)};if(Qt(M)){const L=f0(M,u);w(x,_,d0("default",L))}else{const L=Lx(M,x,r,d),O=L.length;for(let U=0;U<O;U++){x=x,_=_;const k=L[U],J=f0(k,u);for(const C in x)w(x[C],fC(_,C),d0(C,J),U,O)}}p=g,g+=R}return u.forEach((S,E)=>{for(const M in S){const x=S[M];x.sort(aC);const _=[],R=[],w=[];for(let O=0;O<x.length;O++){const{at:U,value:k,easing:J}=x[O];_.push(k),R.push(zr(0,v,U)),w.push(J||"easeOut")}R[0]!==0&&(R.unshift(0),_.unshift(_[0]),w.unshift(lC)),R[R.length-1]!==1&&(R.push(1),_.push(null)),c.has(E)||c.set(E,{keyframes:{},transition:{}});const L=c.get(E);L.keyframes[M]=_,L.transition[M]={...e,duration:v,ease:w,times:R,...t}}}),c}function f0(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function d0(n,e){return e[n]||(e[n]=[]),e[n]}function uC(n){return Array.isArray(n)?n:[n]}function fC(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}const dC=n=>typeof n=="number",hC=n=>n.every(dC);function pC(n,e){return n in e}class mC extends Ex{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,t){if(pC(t,e)){const r=e[t];if(typeof r=="string"||typeof r=="number")return r}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return Wt()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}}function gC(n){const e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},t=hx(n)?new Ax(e):new wx(e);t.mount(n),Mo.set(n,t)}function vC(n){const e={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},t=new mC(e);t.mount(n),Mo.set(n,t)}function _C(n,e){return Qt(n)||typeof n=="number"||typeof n=="string"&&!ep(e)}function Dx(n,e,t,r){const o=[];if(_C(n,e))o.push(dx(n,ep(e)&&e.default||e,t&&(t.default||t)));else{const l=Lx(n,e,r),c=l.length;for(let u=0;u<c;u++){const d=l[u],h=d instanceof Element?gC:vC;Mo.has(d)||h(d);const p=Mo.get(d),g={...t};"delay"in g&&typeof g.delay=="function"&&(g.delay=g.delay(u,c)),o.push(...Kh(p,{...e,transition:g},{}))}}return o}function yC(n,e,t){const r=[];return cC(n,e,t,{spring:qh}).forEach(({keyframes:l,transition:c},u)=>{r.push(...Dx(u,l,c))}),r}function xC(n){return Array.isArray(n)&&n.some(Array.isArray)}function SC(n){function e(t,r,o){let l=[];return xC(t)?l=yC(t,r,n):l=Dx(t,r,o,n),new my(l)}return e}const MC=SC(),EC={some:0,all:1};function TC(n,e,{root:t,margin:r,amount:o="some"}={}){const l=eu(n),c=new WeakMap,u=h=>{h.forEach(p=>{const g=c.get(p.target);if(p.isIntersecting!==!!g)if(p.isIntersecting){const v=e(p);typeof v=="function"?c.set(p.target,v):d.unobserve(p.target)}else typeof g=="function"&&(g(p),c.delete(p.target))})},d=new IntersectionObserver(u,{root:t,rootMargin:r,threshold:typeof o=="number"?o:EC[o]});return l.forEach(h=>d.observe(h)),()=>d.disconnect()}function wC(n,{root:e,margin:t,amount:r,once:o=!1}={}){const[l,c]=de.useState(!1);return de.useEffect(()=>{if(!n.current||o&&l)return;const u=()=>(c(!0),o?void 0:()=>c(!1)),d={root:e&&e.current||void 0,margin:t,amount:r};return TC(n.current,u,d)},[e,n,t,o,r]),l}const rn=n=>"/company/"+String(n).replace(/^\//,""),th={name:"Surve Infotech Pvt. Ltd.",founded:1995,location:"1st Floor, Kolhapur Engg.Assn Building Shivaji Udyamnagar,Engineering Building, Kolhapur-416008,Maharashtra, India",description:"IT solutions, software development, GIS and drone survey services to help organizations grow and transform digitally.",about:"Surve Infotech Pvt. Ltd. is a distinguished engineering company, deeply committed to delivering top-notch technical services and innovative software solutions. With a keen focus on drawing preparation, design, digitization, and application development, we have carved a niche for ourselves in the engineering sector.",servicesIntro:"30+ years of engineering excellence and digital innovation. At Surve Infotech Pvt. Ltd., we combine technology, precision, and expertise to deliver solutions that drive growth and transformation."},nh={location:"1st Floor, Kolhapur Engg.Assn Building Shivaji Udyamnagar,Engineering Building, Kolhapur-416008,Maharashtra, India",email:"info@surveindia.com",phone:"0231 2655436"},ih=[{name:"Home",href:"#top",id:"top"},{name:"Services",href:"#services",id:"services"},{name:"Projects",href:"#projects",id:"projects"},{name:"Vision",href:"#vision",id:"vision"},{name:"About",href:"#about",id:"about"},{name:"Contact",href:"#contact",id:"contact"}],tp=[{slug:"gis-mapping",name:"GIS & Mapping Solutions",short:"Transform geographic information into actionable spatial intelligence.",image:rn("images/gis.jpg"),details:"GIS mapping, digitization, spatial data organization, map production and location-based technical workflows.",features:["Geospatial data digitization","Mapping and visualization","Spatial data management","GIS-driven workflows"]},{slug:"drone-surveys",name:"Drone Surveys",short:"Capture the world from above with precise aerial survey workflows.",image:rn("images/drone.jpg"),details:"Drone-assisted aerial surveys and visual documentation to support engineering, terrain understanding and project planning.",features:["Aerial site documentation","Survey imagery","Terrain visualization","Project monitoring support"]},{slug:"software-development",name:"Software Development / Android",short:"Purpose-built applications that simplify complex work.",image:rn("images/software.jpg"),details:"Custom software and Android application development for data-centric, technical and business workflows.",features:["Web applications","Android applications","Workflow digitization","Custom dashboards"]},{slug:"engineering-cad",name:"Engineering & CAD Services",short:"Engineering precision translated into dependable digital drawings.",image:rn("images/cad.jpg"),details:"Technical drawing preparation, CAD drafting, engineering design support and drawing digitization.",features:["CAD drafting","Drawing preparation","Digitization","Design documentation"]},{slug:"remote-sensing",name:"Remote Sensing & Digital Image Processing",short:"See patterns and possibilities hidden in complex imagery.",image:rn("images/remote.jpg"),details:"Remote sensing workflows, satellite imagery interpretation and digital image processing for spatial insights.",features:["Satellite imagery","Image processing","Visual interpretation","Geospatial analysis support"]}],AC=[{year:"1995",title:"Our beginning",description:"Established in 1995 as Surve Consultancy Services Pvt. Ltd. Started Computer Aided Design and Drafting Services, Digitisation, Scanning and Reverse Engineering Services."},{year:"1998",title:"Software development",description:"Started software development services."},{year:"2005",title:"New name",description:"Changed name as Surve Infotech Pvt. Ltd."},{year:"2006",title:"GIS / Mapping & MRSAC",description:"Started GIS / Mapping services. Empaneled member with Maharashtra Remote Sensing Application Centre (MRSAC), Nagpur."},{year:"2018",title:"DGPS Survey",description:"Started DGPS Survey services."},{year:"2020",title:"COVID-19 contribution",description:"Contribution in the COVID-19 pandemic period (2020-21) to District Administration through a web-based dashboard for monitoring and health data collection of 11.5 lakh citizens through Android-based mobiles and remedies distribution for Kolhapur District - MAHAAYUSH, with health analysis and hospital bed availability. KOLHAPURI WARRIORS DASHBOARD for resource and volunteer management."},{year:"2022",title:"Geology & Mining empanelment",description:"Empanelment with Dept of Geology and Mining, Govt of Maharashtra."},{year:"2023",title:"Drone Survey",description:"Started Drone survey services."},{year:"2024",title:"PWD empanelment",description:"Empanelment with PWD, Maharashtra."},{year:"2025",title:"ISO 9001 Certified",description:""}],CC=["Essential, innovative and cost-effective technology solutions.","To create valuable services and products for organizations.","To lead in providing strategic IT / ITES solutions.","To earn the trust of clients as quality solutions and services providers."],RC="We are an experienced, energetic and innovative IT-enabled service providing company, based in Maharashtra, India, that provides solutions in the Engineering and GIS field.",PC=[{slug:"geospatial-mapping",title:"Geospatial Mapping",category:"GIS",image:rn("images/gis.jpg"),description:"Illustrative GIS mapping and geospatial visualization showcase."},{slug:"aerial-survey",title:"Aerial Survey Workflows",category:"Drone Survey",image:rn("images/drone.jpg"),description:"Illustrative aerial survey and site documentation showcase."},{slug:"digital-engineering",title:"Digital Engineering",category:"Engineering",image:rn("images/cad.jpg"),description:"Illustrative CAD drawing and technical design showcase."},{slug:"digital-applications",title:"Digital Applications",category:"Software",image:rn("images/software.jpg"),description:"Illustrative custom software and Android application showcase."}],rh=[{name:"Geographic Information Systems",icon:"Map",detail:"Spatial mapping and geospatial information workflows."},{name:"Drone Surveying",icon:"Plane",detail:"Aerial imaging and field survey support."},{name:"CAD & Engineering Design",icon:"PenTool",detail:"Technical drawings and engineering digitization."},{name:"Remote Sensing",icon:"Satellite",detail:"Satellite imagery and digital image processing."},{name:"Software Engineering",icon:"Code2",detail:"Web, Android and custom digital tools."}];function bC(){const[n,e]=de.useState(()=>{try{return!sessionStorage.getItem("surve-splash")}catch{return!0}});return de.useEffect(()=>{if(!n)return;const t=setTimeout(()=>{e(!1);try{sessionStorage.setItem("surve-splash","1")}catch{}},1700);return()=>clearTimeout(t)},[n]),P.jsx(q_,{children:n&&P.jsxs(Xt.div,{className:"preloader",exit:{opacity:0,scale:1.04},transition:{duration:.7,ease:[.22,1,.36,1]},children:[P.jsx(Xt.img,{src:rn("surve-logo-night.png"),alt:"Surve Infotech",initial:{opacity:0,y:14,scale:.94},animate:{opacity:1,y:0,scale:1},transition:{duration:.8}}),P.jsx("div",{className:"pre-bar",children:P.jsx("i",{})}),P.jsx("small",{children:"LOADING EXPERIENCE"})]})})}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LC=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Nx=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var DC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NC=de.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...u},d)=>de.createElement("svg",{ref:d,...DC,width:e,height:e,stroke:n,strokeWidth:r?Number(t)*24/Number(e):t,className:Nx("lucide",o),...u},[...c.map(([h,p])=>de.createElement(h,p)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=(n,e)=>{const t=de.forwardRef(({className:r,...o},l)=>de.createElement(NC,{ref:l,iconNode:e,className:Nx(`lucide-${LC(n)}`,r),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=xt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IC=xt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UC=xt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FC=xt("BadgeCheck",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OC=xt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kC=xt("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BC=xt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zC=xt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VC=xt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HC=xt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GC=xt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=xt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WC=xt("Flag",[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jC=xt("HeartPulse",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"1uw2ng"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XC=xt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qC=xt("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YC=xt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=xt("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $C=xt("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KC=xt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZC=xt("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QC=xt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JC=xt("MoveUpRight",[["path",{d:"M13 5H19V11",key:"1n1gyv"}],["path",{d:"M19 5L5 19",key:"72u4yj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eR=xt("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tR=xt("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=xt("Pickaxe",[["path",{d:"M14.531 12.469 6.619 20.38a1 1 0 1 1-3-3l7.912-7.912",key:"we99rg"}],["path",{d:"M15.686 4.314A12.5 12.5 0 0 0 5.461 2.958 1 1 0 0 0 5.58 4.71a22 22 0 0 1 6.318 3.393",key:"1w6hck"}],["path",{d:"M17.7 3.7a1 1 0 0 0-1.4 0l-4.6 4.6a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z",key:"15hgfx"}],["path",{d:"M19.686 8.314a12.501 12.501 0 0 1 1.356 10.225 1 1 0 0 1-1.751-.119 22 22 0 0 0-3.393-6.319",key:"452b4h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iR=xt("Plane",[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rR=xt("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=xt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=xt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=xt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lR=xt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=xt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function uR(){const[n,e]=de.useState(!1);return de.useEffect(()=>{const t=()=>e(window.scrollY>600);return t(),addEventListener("scroll",t,{passive:!0}),()=>removeEventListener("scroll",t)},[]),P.jsx(q_,{children:n&&P.jsx(Xt.button,{className:"to-top","aria-label":"Back to top",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),initial:{opacity:0,scale:.5,y:20},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.5,y:20},whileHover:{y:-4},children:P.jsx(IC,{size:20})})})}function fR(){const[n,e]=de.useState(()=>document.documentElement.dataset.theme||"dark");de.useEffect(()=>{document.documentElement.dataset.theme=n;try{localStorage.setItem("surve-theme",n)}catch{}},[n]);const t=n==="dark";return P.jsx("button",{className:"theme-btn",onClick:()=>e(t?"light":"dark"),"aria-label":t?"Switch to day mode":"Switch to night mode",title:t?"Day mode":"Night mode",children:t?P.jsx(aR,{size:18}):P.jsx(QC,{size:18})})}function dR(){const[n,e]=de.useState(!1),[t,r]=de.useState(!1),[o,l]=de.useState("top");de.useEffect(()=>{const u=()=>r(window.scrollY>20);return u(),window.addEventListener("scroll",u,{passive:!0}),()=>window.removeEventListener("scroll",u)},[]),de.useEffect(()=>{const u=ih.map(h=>h.id==="top"?"home":h.id),d=()=>{const h=window.scrollY+140;let p="top";u.forEach(g=>{const v=document.getElementById(g);v&&v.offsetTop<=h&&(p=g==="home"?"top":g)}),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&(p="contact"),l(p)};return d(),window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[]),de.useEffect(()=>(document.body.style.overflow=n?"hidden":"",()=>{document.body.style.overflow=""}),[n]);const c=(u,d)=>{u.preventDefault(),e(!1);const h=d.slice(1),p=h==="top"?null:document.getElementById(h);p?p.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:0,behavior:"smooth"});try{history.replaceState(null,"",d)}catch{}};return P.jsx(Xt.header,{className:`nav-wrap ${t||n?"solid":""}`,initial:{y:-90,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8,delay:.2,ease:[.22,1,.36,1]},children:P.jsxs("nav",{className:"nav container",children:[P.jsxs("a",{href:"#top",onClick:u=>c(u,"#top"),className:"brand","aria-label":"Surve Infotech home",children:[P.jsx("img",{className:"logo-night",src:rn("surve-logo-night.png"),alt:"Surve Infotech"}),P.jsx("img",{className:"logo-day",src:rn("surve-logo-day.png"),alt:"Surve Infotech"})]}),P.jsx("div",{className:`nav-links ${n?"show":""}`,children:ih.map((u,d)=>P.jsx(Xt.span,{className:"nav-item",initial:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:{delay:.45+d*.06},children:P.jsx("a",{href:u.href,className:o===u.id?"active":"",onClick:h=>c(h,u.href),children:u.name})},u.href))}),P.jsxs("div",{className:"nav-actions",children:[P.jsx(fR,{}),P.jsx("button",{className:"menu-btn",onClick:()=>e(!n),"aria-label":"Toggle navigation","aria-expanded":n,children:n?P.jsx(cR,{}):P.jsx(KC,{})})]})]})})}function hR(){return P.jsxs("footer",{className:"footer",children:[P.jsxs("div",{className:"container footer-top",children:[P.jsxs("div",{children:[P.jsx("div",{className:"eyebrow",children:"SURVE INFOTECH PVT. LTD."}),P.jsxs("h2",{children:["Let's build what's ",P.jsx("span",{children:"next."})]})]}),P.jsx("a",{href:"#contact",className:"round-link","aria-label":"Contact us",children:P.jsx(JC,{})})]}),P.jsxs("div",{className:"container footer-cols",children:[P.jsxs("div",{children:[P.jsx("img",{className:"foot-logo logo-night",src:rn("surve-logo-night.png"),alt:"Surve Infotech"}),P.jsx("img",{className:"foot-logo logo-day",src:rn("surve-logo-day.png"),alt:"Surve Infotech"}),P.jsxs("p",{className:"muted",children:["Engineering precision and innovative IT-enabled solutions since ",th.founded,"."]}),P.jsxs("p",{className:"muted foot-loc",children:[P.jsx(Fx,{size:16})," ",th.location]})]}),P.jsxs("div",{children:[P.jsx("h4",{children:"Explore"}),ih.map(n=>P.jsx("a",{href:n.href,children:n.name},n.href))]}),P.jsxs("div",{children:[P.jsx("h4",{children:"Our Expertise"}),tp.map(n=>P.jsx("a",{href:"#services",children:n.name},n.slug))]})]}),P.jsxs("div",{className:"container footer-bottom",children:[P.jsxs("span",{children:["© ",new Date().getFullYear()," Surve Infotech Pvt. Ltd. All rights reserved."]}),P.jsx("span",{children:"Engineering · GIS · Digital Innovation"}),P.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:"Back to top ↑"})]})]})}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const np="160",pR=0,h0=1,mR=2,Ox=1,gR=2,ir=3,Hr=0,Nn=1,rr=2,Or=0,_o=1,sh=2,p0=3,m0=4,vR=5,gs=100,_R=101,yR=102,g0=103,v0=104,xR=200,SR=201,MR=202,ER=203,oh=204,ah=205,TR=206,wR=207,AR=208,CR=209,RR=210,PR=211,bR=212,LR=213,DR=214,NR=0,IR=1,UR=2,Hc=3,FR=4,OR=5,kR=6,BR=7,ip=0,zR=1,VR=2,kr=0,HR=1,GR=2,WR=3,jR=4,XR=5,qR=6,kx=300,Eo=301,To=302,lh=303,ch=304,ru=306,uh=1e3,Ei=1001,fh=1002,Ln=1003,_0=1004,ad=1005,li=1006,YR=1007,Na=1008,Br=1009,$R=1010,KR=1011,rp=1012,Bx=1013,Ur=1014,Fr=1015,Ia=1016,zx=1017,Vx=1018,xs=1020,ZR=1021,Ti=1023,QR=1024,JR=1025,Ss=1026,wo=1027,eP=1028,Hx=1029,tP=1030,Gx=1031,Wx=1033,ld=33776,cd=33777,ud=33778,fd=33779,y0=35840,x0=35841,S0=35842,M0=35843,jx=36196,E0=37492,T0=37496,w0=37808,A0=37809,C0=37810,R0=37811,P0=37812,b0=37813,L0=37814,D0=37815,N0=37816,I0=37817,U0=37818,F0=37819,O0=37820,k0=37821,dd=36492,B0=36494,z0=36495,nP=36283,V0=36284,H0=36285,G0=36286,Xx=3e3,Ms=3001,iP=3200,rP=3201,qx=0,sP=1,ui="",hn="srgb",or="srgb-linear",sp="display-p3",su="display-p3-linear",Gc="linear",Ut="srgb",Wc="rec709",jc="p3",Ys=7680,W0=519,oP=512,aP=513,lP=514,Yx=515,cP=516,uP=517,fP=518,dP=519,j0=35044,X0="300 es",dh=1035,sr=2e3,Xc=2001;class Po{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=Math.PI/180,hh=180/Math.PI;function Ha(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]).toLowerCase()}function Gn(n,e,t){return Math.max(e,Math.min(t,n))}function hP(n,e){return(n%e+e)%e}function pd(n,e,t){return(1-t)*n+t*e}function q0(n){return(n&n-1)===0&&n!==0}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ha(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Tt{constructor(e=0,t=0){Tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Gn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,r,o,l,c,u,d,h){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,u,d,h)}set(e,t,r,o,l,c,u,d,h){const p=this.elements;return p[0]=e,p[1]=o,p[2]=u,p[3]=t,p[4]=l,p[5]=d,p[6]=r,p[7]=c,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],u=r[3],d=r[6],h=r[1],p=r[4],g=r[7],v=r[2],S=r[5],E=r[8],M=o[0],x=o[3],_=o[6],R=o[1],w=o[4],L=o[7],O=o[2],U=o[5],k=o[8];return l[0]=c*M+u*R+d*O,l[3]=c*x+u*w+d*U,l[6]=c*_+u*L+d*k,l[1]=h*M+p*R+g*O,l[4]=h*x+p*w+g*U,l[7]=h*_+p*L+g*k,l[2]=v*M+S*R+E*O,l[5]=v*x+S*w+E*U,l[8]=v*_+S*L+E*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8];return t*c*p-t*u*h-r*l*p+r*u*d+o*l*h-o*c*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],g=p*c-u*h,v=u*d-p*l,S=h*l-c*d,E=t*g+r*v+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=g*M,e[1]=(o*h-p*r)*M,e[2]=(u*r-o*c)*M,e[3]=v*M,e[4]=(p*t-o*d)*M,e[5]=(o*l-u*t)*M,e[6]=S*M,e[7]=(r*d-h*t)*M,e[8]=(c*t-r*l)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,u){const d=Math.cos(l),h=Math.sin(l);return this.set(r*d,r*h,-r*(d*c+h*u)+c+e,-o*h,o*d,-o*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(md.makeScale(e,t)),this}rotate(e){return this.premultiply(md.makeRotation(-e)),this}translate(e,t){return this.premultiply(md.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const md=new pt;function $x(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pP(){const n=Ua("canvas");return n.style.display="block",n}const Y0={};function Ca(n){n in Y0||(Y0[n]=!0,console.warn(n))}const $0=new pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),K0=new pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rc={[or]:{transfer:Gc,primaries:Wc,toReference:n=>n,fromReference:n=>n},[hn]:{transfer:Ut,primaries:Wc,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[su]:{transfer:Gc,primaries:jc,toReference:n=>n.applyMatrix3(K0),fromReference:n=>n.applyMatrix3($0)},[sp]:{transfer:Ut,primaries:jc,toReference:n=>n.convertSRGBToLinear().applyMatrix3(K0),fromReference:n=>n.applyMatrix3($0).convertLinearToSRGB()}},mP=new Set([or,su]),Rt={enabled:!0,_workingColorSpace:or,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mP.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const r=rc[e].toReference,o=rc[t].fromReference;return o(r(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return rc[n].primaries},getTransfer:function(n){return n===ui?Gc:rc[n].transfer}};function yo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gd(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $s;class Kx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=Ua("canvas")),$s.width=e.width,$s.height=e.height;const r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=$s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ua("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=yo(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(yo(t[r]/255)*255):t[r]=yo(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gP=0;class Zx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gP++}),this.uuid=Ha(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?l.push(vd(o[c].image)):l.push(vd(o[c]))}else l=vd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function vd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vP=0;class Wn extends Po{constructor(e=Wn.DEFAULT_IMAGE,t=Wn.DEFAULT_MAPPING,r=Ei,o=Ei,l=li,c=Na,u=Ti,d=Br,h=Wn.DEFAULT_ANISOTROPY,p=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vP++}),this.uuid=Ha(),this.name="",this.source=new Zx(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof p=="string"?this.colorSpace=p:(Ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=p===Ms?hn:ui),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uh:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uh:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===hn?Ms:Xx}set encoding(e){Ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ms?hn:ui}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=kx;Wn.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,t=0,r=0,o=1){pn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,h=d[0],p=d[4],g=d[8],v=d[1],S=d[5],E=d[9],M=d[2],x=d[6],_=d[10];if(Math.abs(p-v)<.01&&Math.abs(g-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+v)<.1&&Math.abs(g+M)<.1&&Math.abs(E+x)<.1&&Math.abs(h+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(h+1)/2,L=(S+1)/2,O=(_+1)/2,U=(p+v)/4,k=(g+M)/4,J=(E+x)/4;return w>L&&w>O?w<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(w),o=U/r,l=k/r):L>O?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=U/o,l=J/o):O<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),r=k/l,o=J/l),this.set(r,o,l,t),this}let R=Math.sqrt((x-E)*(x-E)+(g-M)*(g-M)+(v-p)*(v-p));return Math.abs(R)<.001&&(R=1),this.x=(x-E)/R,this.y=(g-M)/R,this.z=(v-p)/R,this.w=Math.acos((h+S+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _P extends Po{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t);const o={width:e,height:t,depth:1};r.encoding!==void 0&&(Ca("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===Ms?hn:ui),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new Wn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Zx(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends _P{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Qx extends Wn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yP extends Wn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ga{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,u){let d=r[o+0],h=r[o+1],p=r[o+2],g=r[o+3];const v=l[c+0],S=l[c+1],E=l[c+2],M=l[c+3];if(u===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g;return}if(u===1){e[t+0]=v,e[t+1]=S,e[t+2]=E,e[t+3]=M;return}if(g!==M||d!==v||h!==S||p!==E){let x=1-u;const _=d*v+h*S+p*E+g*M,R=_>=0?1:-1,w=1-_*_;if(w>Number.EPSILON){const O=Math.sqrt(w),U=Math.atan2(O,_*R);x=Math.sin(x*U)/O,u=Math.sin(u*U)/O}const L=u*R;if(d=d*x+v*L,h=h*x+S*L,p=p*x+E*L,g=g*x+M*L,x===1-u){const O=1/Math.sqrt(d*d+h*h+p*p+g*g);d*=O,h*=O,p*=O,g*=O}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,c){const u=r[o],d=r[o+1],h=r[o+2],p=r[o+3],g=l[c],v=l[c+1],S=l[c+2],E=l[c+3];return e[t]=u*E+p*g+d*S-h*v,e[t+1]=d*E+p*v+h*g-u*S,e[t+2]=h*E+p*S+u*v-d*g,e[t+3]=p*E-u*g-d*v-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(r/2),p=u(o/2),g=u(l/2),v=d(r/2),S=d(o/2),E=d(l/2);switch(c){case"XYZ":this._x=v*p*g+h*S*E,this._y=h*S*g-v*p*E,this._z=h*p*E+v*S*g,this._w=h*p*g-v*S*E;break;case"YXZ":this._x=v*p*g+h*S*E,this._y=h*S*g-v*p*E,this._z=h*p*E-v*S*g,this._w=h*p*g+v*S*E;break;case"ZXY":this._x=v*p*g-h*S*E,this._y=h*S*g+v*p*E,this._z=h*p*E+v*S*g,this._w=h*p*g-v*S*E;break;case"ZYX":this._x=v*p*g-h*S*E,this._y=h*S*g+v*p*E,this._z=h*p*E-v*S*g,this._w=h*p*g+v*S*E;break;case"YZX":this._x=v*p*g+h*S*E,this._y=h*S*g+v*p*E,this._z=h*p*E-v*S*g,this._w=h*p*g-v*S*E;break;case"XZY":this._x=v*p*g-h*S*E,this._y=h*S*g-v*p*E,this._z=h*p*E+v*S*g,this._w=h*p*g+v*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],u=t[5],d=t[9],h=t[2],p=t[6],g=t[10],v=r+u+g;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(p-d)*S,this._y=(l-h)*S,this._z=(c-o)*S}else if(r>u&&r>g){const S=2*Math.sqrt(1+r-u-g);this._w=(p-d)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(l+h)/S}else if(u>g){const S=2*Math.sqrt(1+u-r-g);this._w=(l-h)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(d+p)/S}else{const S=2*Math.sqrt(1+g-r-u);this._w=(c-o)/S,this._x=(l+h)/S,this._y=(d+p)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,u=t._x,d=t._y,h=t._z,p=t._w;return this._x=r*p+c*u+o*h-l*d,this._y=o*p+c*d+l*u-r*h,this._z=l*p+c*h+r*d-o*u,this._w=c*p-r*u-o*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,c=this._w;let u=c*e._w+r*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=r,this._y=o,this._z=l,this;const d=1-u*u;if(d<=Number.EPSILON){const S=1-t;return this._w=S*c+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),p=Math.atan2(h,u),g=Math.sin((1-t)*p)/h,v=Math.sin(t*p)/h;return this._w=c*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),o=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(t*Math.cos(o),r*Math.sin(l),r*Math.cos(l),t*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ae{constructor(e=0,t=0,r=0){ae.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*o-u*r),p=2*(u*t-l*o),g=2*(l*r-c*t);return this.x=t+d*h+c*g-u*p,this.y=r+d*p+u*h-l*g,this.z=o+d*g+l*p-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,u=t.y,d=t.z;return this.x=o*d-l*u,this.y=l*c-r*d,this.z=r*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Gn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(t),this.y=r*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _d=new ae,Z0=new Ga;class Wa{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=l.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,vi):vi.fromBufferAttribute(l,c),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sc.copy(r.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),oc.subVectors(this.max,pa),Ks.subVectors(e.a,pa),Zs.subVectors(e.b,pa),Qs.subVectors(e.c,pa),Rr.subVectors(Zs,Ks),Pr.subVectors(Qs,Zs),ls.subVectors(Ks,Qs);let t=[0,-Rr.z,Rr.y,0,-Pr.z,Pr.y,0,-ls.z,ls.y,Rr.z,0,-Rr.x,Pr.z,0,-Pr.x,ls.z,0,-ls.x,-Rr.y,Rr.x,0,-Pr.y,Pr.x,0,-ls.y,ls.x,0];return!yd(t,Ks,Zs,Qs,oc)||(t=[1,0,0,0,1,0,0,0,1],!yd(t,Ks,Zs,Qs,oc))?!1:(ac.crossVectors(Rr,Pr),t=[ac.x,ac.y,ac.z],yd(t,Ks,Zs,Qs,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qi=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],vi=new ae,sc=new Wa,Ks=new ae,Zs=new ae,Qs=new ae,Rr=new ae,Pr=new ae,ls=new ae,pa=new ae,oc=new ae,ac=new ae,cs=new ae;function yd(n,e,t,r,o){for(let l=0,c=n.length-3;l<=c;l+=3){cs.fromArray(n,l);const u=o.x*Math.abs(cs.x)+o.y*Math.abs(cs.y)+o.z*Math.abs(cs.z),d=e.dot(cs),h=t.dot(cs),p=r.dot(cs);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>u)return!1}return!0}const xP=new Wa,ma=new ae,xd=new ae;class op{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):xP.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);const t=ma.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ma,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(xd)),this.expandByPoint(ma.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new ae,Sd=new ae,lc=new ae,br=new ae,Md=new ae,cc=new ae,Ed=new ae;class SP{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Sd.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(lc),u=br.dot(this.direction),d=-br.dot(lc),h=br.lengthSq(),p=Math.abs(1-c*c);let g,v,S,E;if(p>0)if(g=c*d-u,v=c*u-d,E=l*p,g>=0)if(v>=-E)if(v<=E){const M=1/p;g*=M,v*=M,S=g*(g+c*v+2*u)+v*(c*g+v+2*d)+h}else v=l,g=Math.max(0,-(c*v+u)),S=-g*g+v*(v+2*d)+h;else v=-l,g=Math.max(0,-(c*v+u)),S=-g*g+v*(v+2*d)+h;else v<=-E?(g=Math.max(0,-(-c*l+u)),v=g>0?-l:Math.min(Math.max(-l,-d),l),S=-g*g+v*(v+2*d)+h):v<=E?(g=0,v=Math.min(Math.max(-l,-d),l),S=v*(v+2*d)+h):(g=Math.max(0,-(c*l+u)),v=g>0?l:Math.min(Math.max(-l,-d),l),S=-g*g+v*(v+2*d)+h);else v=c>0?-l:l,g=Math.max(0,-(c*v+u)),S=-g*g+v*(v+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Sd).addScaledVector(lc,v),S}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);const r=Ji.dot(this.direction),o=Ji.dot(Ji)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,u,d;const h=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),p>=0?(l=(e.min.y-v.y)*p,c=(e.max.y-v.y)*p):(l=(e.max.y-v.y)*p,c=(e.min.y-v.y)*p),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),g>=0?(u=(e.min.z-v.z)*g,d=(e.max.z-v.z)*g):(u=(e.max.z-v.z)*g,d=(e.min.z-v.z)*g),r>d||u>o)||((u>r||r!==r)&&(r=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,r,o,l){Md.subVectors(t,e),cc.subVectors(r,e),Ed.crossVectors(Md,cc);let c=this.direction.dot(Ed),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;br.subVectors(this.origin,e);const d=u*this.direction.dot(cc.crossVectors(br,cc));if(d<0)return null;const h=u*this.direction.dot(Md.cross(br));if(h<0||d+h>c)return null;const p=-u*br.dot(Ed);return p<0?null:this.at(p/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn{constructor(e,t,r,o,l,c,u,d,h,p,g,v,S,E,M,x){sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,u,d,h,p,g,v,S,E,M,x)}set(e,t,r,o,l,c,u,d,h,p,g,v,S,E,M,x){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=c,_[9]=u,_[13]=d,_[2]=h,_[6]=p,_[10]=g,_[14]=v,_[3]=S,_[7]=E,_[11]=M,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sn().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Js.setFromMatrixColumn(e,0).length(),l=1/Js.setFromMatrixColumn(e,1).length(),c=1/Js.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(o),h=Math.sin(o),p=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=c*p,S=c*g,E=u*p,M=u*g;t[0]=d*p,t[4]=-d*g,t[8]=h,t[1]=S+E*h,t[5]=v-M*h,t[9]=-u*d,t[2]=M-v*h,t[6]=E+S*h,t[10]=c*d}else if(e.order==="YXZ"){const v=d*p,S=d*g,E=h*p,M=h*g;t[0]=v+M*u,t[4]=E*u-S,t[8]=c*h,t[1]=c*g,t[5]=c*p,t[9]=-u,t[2]=S*u-E,t[6]=M+v*u,t[10]=c*d}else if(e.order==="ZXY"){const v=d*p,S=d*g,E=h*p,M=h*g;t[0]=v-M*u,t[4]=-c*g,t[8]=E+S*u,t[1]=S+E*u,t[5]=c*p,t[9]=M-v*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const v=c*p,S=c*g,E=u*p,M=u*g;t[0]=d*p,t[4]=E*h-S,t[8]=v*h+M,t[1]=d*g,t[5]=M*h+v,t[9]=S*h-E,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const v=c*d,S=c*h,E=u*d,M=u*h;t[0]=d*p,t[4]=M-v*g,t[8]=E*g+S,t[1]=g,t[5]=c*p,t[9]=-u*p,t[2]=-h*p,t[6]=S*g+E,t[10]=v-M*g}else if(e.order==="XZY"){const v=c*d,S=c*h,E=u*d,M=u*h;t[0]=d*p,t[4]=-g,t[8]=h*p,t[1]=v*g+M,t[5]=c*p,t[9]=S*g-E,t[2]=E*g-S,t[6]=u*p,t[10]=M*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MP,e,EP)}lookAt(e,t,r){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Lr.crossVectors(r,$n),Lr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Lr.crossVectors(r,$n)),Lr.normalize(),uc.crossVectors($n,Lr),o[0]=Lr.x,o[4]=uc.x,o[8]=$n.x,o[1]=Lr.y,o[5]=uc.y,o[9]=$n.y,o[2]=Lr.z,o[6]=uc.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],u=r[4],d=r[8],h=r[12],p=r[1],g=r[5],v=r[9],S=r[13],E=r[2],M=r[6],x=r[10],_=r[14],R=r[3],w=r[7],L=r[11],O=r[15],U=o[0],k=o[4],J=o[8],C=o[12],N=o[1],re=o[5],ce=o[9],fe=o[13],H=o[2],K=o[6],se=o[10],Q=o[14],B=o[3],$=o[7],j=o[11],I=o[15];return l[0]=c*U+u*N+d*H+h*B,l[4]=c*k+u*re+d*K+h*$,l[8]=c*J+u*ce+d*se+h*j,l[12]=c*C+u*fe+d*Q+h*I,l[1]=p*U+g*N+v*H+S*B,l[5]=p*k+g*re+v*K+S*$,l[9]=p*J+g*ce+v*se+S*j,l[13]=p*C+g*fe+v*Q+S*I,l[2]=E*U+M*N+x*H+_*B,l[6]=E*k+M*re+x*K+_*$,l[10]=E*J+M*ce+x*se+_*j,l[14]=E*C+M*fe+x*Q+_*I,l[3]=R*U+w*N+L*H+O*B,l[7]=R*k+w*re+L*K+O*$,l[11]=R*J+w*ce+L*se+O*j,l[15]=R*C+w*fe+L*Q+O*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],u=e[5],d=e[9],h=e[13],p=e[2],g=e[6],v=e[10],S=e[14],E=e[3],M=e[7],x=e[11],_=e[15];return E*(+l*d*g-o*h*g-l*u*v+r*h*v+o*u*S-r*d*S)+M*(+t*d*S-t*h*v+l*c*v-o*c*S+o*h*p-l*d*p)+x*(+t*h*g-t*u*S-l*c*g+r*c*S+l*u*p-r*h*p)+_*(-o*u*p-t*d*g+t*u*v+o*c*g-r*c*v+r*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],g=e[9],v=e[10],S=e[11],E=e[12],M=e[13],x=e[14],_=e[15],R=g*x*h-M*v*h+M*d*S-u*x*S-g*d*_+u*v*_,w=E*v*h-p*x*h-E*d*S+c*x*S+p*d*_-c*v*_,L=p*M*h-E*g*h+E*u*S-c*M*S-p*u*_+c*g*_,O=E*g*d-p*M*d-E*u*v+c*M*v+p*u*x-c*g*x,U=t*R+r*w+o*L+l*O;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/U;return e[0]=R*k,e[1]=(M*v*l-g*x*l-M*o*S+r*x*S+g*o*_-r*v*_)*k,e[2]=(u*x*l-M*d*l+M*o*h-r*x*h-u*o*_+r*d*_)*k,e[3]=(g*d*l-u*v*l-g*o*h+r*v*h+u*o*S-r*d*S)*k,e[4]=w*k,e[5]=(p*x*l-E*v*l+E*o*S-t*x*S-p*o*_+t*v*_)*k,e[6]=(E*d*l-c*x*l-E*o*h+t*x*h+c*o*_-t*d*_)*k,e[7]=(c*v*l-p*d*l+p*o*h-t*v*h-c*o*S+t*d*S)*k,e[8]=L*k,e[9]=(E*g*l-p*M*l-E*r*S+t*M*S+p*r*_-t*g*_)*k,e[10]=(c*M*l-E*u*l+E*r*h-t*M*h-c*r*_+t*u*_)*k,e[11]=(p*u*l-c*g*l-p*r*h+t*g*h+c*r*S-t*u*S)*k,e[12]=O*k,e[13]=(p*M*o-E*g*o+E*r*v-t*M*v-p*r*x+t*g*x)*k,e[14]=(E*u*o-c*M*o-E*r*d+t*M*d+c*r*x-t*u*x)*k,e[15]=(c*g*o-p*u*o+p*r*d-t*g*d-c*r*v+t*u*v)*k,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,u=e.y,d=e.z,h=l*c,p=l*u;return this.set(h*c+r,h*u-o*d,h*d+o*u,0,h*u+o*d,p*u+r,p*d-o*c,0,h*d-o*u,p*d+o*c,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,u=t._z,d=t._w,h=l+l,p=c+c,g=u+u,v=l*h,S=l*p,E=l*g,M=c*p,x=c*g,_=u*g,R=d*h,w=d*p,L=d*g,O=r.x,U=r.y,k=r.z;return o[0]=(1-(M+_))*O,o[1]=(S+L)*O,o[2]=(E-w)*O,o[3]=0,o[4]=(S-L)*U,o[5]=(1-(v+_))*U,o[6]=(x+R)*U,o[7]=0,o[8]=(E+w)*k,o[9]=(x-R)*k,o[10]=(1-(v+M))*k,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Js.set(o[0],o[1],o[2]).length();const c=Js.set(o[4],o[5],o[6]).length(),u=Js.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],_i.copy(this);const h=1/l,p=1/c,g=1/u;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=p,_i.elements[5]*=p,_i.elements[6]*=p,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,t.setFromRotationMatrix(_i),r.x=l,r.y=c,r.z=u,this}makePerspective(e,t,r,o,l,c,u=sr){const d=this.elements,h=2*l/(t-e),p=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let S,E;if(u===sr)S=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(u===Xc)S=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=p,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,l,c,u=sr){const d=this.elements,h=1/(t-e),p=1/(r-o),g=1/(c-l),v=(t+e)*h,S=(r+o)*p;let E,M;if(u===sr)E=(c+l)*g,M=-2*g;else if(u===Xc)E=l*g,M=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-S,d[2]=0,d[6]=0,d[10]=M,d[14]=-E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Js=new ae,_i=new sn,MP=new ae(0,0,0),EP=new ae(1,1,1),Lr=new ae,uc=new ae,$n=new ae,Q0=new sn,J0=new Ga;class ou{constructor(e=0,t=0,r=0,o=ou.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],p=o[9],g=o[2],v=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-Gn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Gn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-Gn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-p,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J0.setFromEuler(this),this.setFromQuaternion(J0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ou.DEFAULT_ORDER="XYZ";class Jx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let TP=0;const e_=new ae,eo=new Ga,er=new sn,fc=new ae,ga=new ae,wP=new ae,AP=new Ga,t_=new ae(1,0,0),n_=new ae(0,1,0),i_=new ae(0,0,1),CP={type:"added"},RP={type:"removed"};class vn extends Po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:TP++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new ae,t=new ou,r=new Ga,o=new ae(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new sn},normalMatrix:{value:new pt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(t_,e)}rotateY(e){return this.rotateOnAxis(n_,e)}rotateZ(e){return this.rotateOnAxis(i_,e)}translateOnAxis(e,t){return e_.copy(e).applyQuaternion(this.quaternion),this.position.add(e_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(t_,e)}translateY(e){return this.translateOnAxis(n_,e)}translateZ(e){return this.translateOnAxis(i_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?fc.copy(e):fc.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ga,fc,this.up):er.lookAt(fc,ga,this.up),this.quaternion.setFromRotationMatrix(er),o&&(er.extractRotation(o.matrixWorld),eo.setFromRotationMatrix(er),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(CP)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(RP)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,wP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,AP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++){const l=t[r];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++){const u=o[l];u.matrixWorldAutoUpdate===!0&&u.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxGeometryCount=this._maxGeometryCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const g=d[h];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(l(e.materials,this.material[d]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];o.animations.push(l(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),p=c(e.images),g=c(e.shapes),v=c(e.skeletons),S=c(e.animations),E=c(e.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),p.length>0&&(r.images=p),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=o,r;function c(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}vn.DEFAULT_UP=new ae(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new ae,tr=new ae,Td=new ae,nr=new ae,to=new ae,no=new ae,r_=new ae,wd=new ae,Ad=new ae,Cd=new ae;let dc=!1;class Mi{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),yi.subVectors(e,t),o.cross(yi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){yi.subVectors(o,t),tr.subVectors(r,t),Td.subVectors(e,t);const c=yi.dot(yi),u=yi.dot(tr),d=yi.dot(Td),h=tr.dot(tr),p=tr.dot(Td),g=c*h-u*u;if(g===0)return l.set(0,0,0),null;const v=1/g,S=(h*d-u*p)*v,E=(c*p-u*d)*v;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getUV(e,t,r,o,l,c,u,d){return dc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dc=!0),this.getInterpolation(e,t,r,o,l,c,u,d)}static getInterpolation(e,t,r,o,l,c,u,d){return this.getBarycoord(e,t,r,o,nr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,nr.x),d.addScaledVector(c,nr.y),d.addScaledVector(u,nr.z),d)}static isFrontFacing(e,t,r,o){return yi.subVectors(r,t),tr.subVectors(e,t),yi.cross(tr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),yi.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,o,l){return dc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dc=!0),Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}getInterpolation(e,t,r,o,l){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,u;to.subVectors(o,r),no.subVectors(l,r),wd.subVectors(e,r);const d=to.dot(wd),h=no.dot(wd);if(d<=0&&h<=0)return t.copy(r);Ad.subVectors(e,o);const p=to.dot(Ad),g=no.dot(Ad);if(p>=0&&g<=p)return t.copy(o);const v=d*g-p*h;if(v<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(r).addScaledVector(to,c);Cd.subVectors(e,l);const S=to.dot(Cd),E=no.dot(Cd);if(E>=0&&S<=E)return t.copy(l);const M=S*h-d*E;if(M<=0&&h>=0&&E<=0)return u=h/(h-E),t.copy(r).addScaledVector(no,u);const x=p*E-S*g;if(x<=0&&g-p>=0&&S-E>=0)return r_.subVectors(l,o),u=(g-p)/(g-p+(S-E)),t.copy(o).addScaledVector(r_,u);const _=1/(x+M+v);return c=M*_,u=v*_,t.copy(r).addScaledVector(to,c).addScaledVector(no,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const eS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},hc={h:0,s:0,l:0};function Rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Rt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Rt.workingColorSpace){if(e=hP(e,1),t=Gn(t,0,1),r=Gn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Rd(c,l,e+1/3),this.g=Rd(c,l,e),this.b=Rd(c,l,e-1/3)}return Rt.toWorkingColorSpace(this,o),this}setStyle(e,t=hn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const r=eS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}copyLinearToSRGB(e){return this.r=gd(e.r),this.g=gd(e.g),this.b=gd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Rt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(Gn(Tn.r*255,0,255))*65536+Math.round(Gn(Tn.g*255,0,255))*256+Math.round(Gn(Tn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,c=Math.max(r,o,l),u=Math.min(r,o,l);let d,h;const p=(u+c)/2;if(u===c)d=0,h=0;else{const g=c-u;switch(h=p<=.5?g/(c+u):g/(2-c-u),c){case r:d=(o-l)/g+(o<l?6:0);break;case o:d=(l-r)/g+2;break;case l:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=hn){Rt.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(hc);const r=pd(Dr.h,hc.h,t),o=pd(Dr.s,hc.s,t),l=pd(Dr.l,hc.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new yt;yt.NAMES=eS;let PP=0;class ja extends Po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PP++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=_o,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Hc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(r.blending=this.blending),this.side!==Hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==oh&&(r.blendSrc=this.blendSrc),this.blendDst!==ah&&(r.blendDst=this.blendDst),this.blendEquation!==gs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Hc&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==W0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const u in l){const d=l[u];delete d.metadata,c.push(d)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class tS extends ja{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new ae,pc=new Tt;class Oi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=j0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ha(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Hn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ha(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ha(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ha(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ha(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array),o=Hn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array),o=Hn(o,this.array),l=Hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==j0&&(e.usage=this.usage),e}}class nS extends Oi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class iS extends Oi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class ki extends Oi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let bP=0;const oi=new sn,Pd=new vn,io=new ae,Kn=new Wa,va=new Wa,dn=new ae;class jr extends Po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bP++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($x(e)?iS:nS)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new pt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,r){return oi.makeTranslation(e,t,r),this.applyMatrix4(oi),this}scale(e,t,r){return oi.makeScale(e,t,r),this.applyMatrix4(oi),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new ki(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new op);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const u=t[l];va.setFromBufferAttribute(u),this.morphTargetsRelative?(dn.addVectors(Kn.min,va.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,va.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(va.min),Kn.expandByPoint(va.max))}Kn.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)dn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(dn));if(t)for(let l=0,c=t.length;l<c;l++){const u=t[l],d=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)dn.fromBufferAttribute(u,h),d&&(io.fromBufferAttribute(e,h),dn.add(io)),o=Math.max(o,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,o=t.position.array,l=t.normal.array,c=t.uv.array,u=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*u),4));const d=this.getAttribute("tangent").array,h=[],p=[];for(let N=0;N<u;N++)h[N]=new ae,p[N]=new ae;const g=new ae,v=new ae,S=new ae,E=new Tt,M=new Tt,x=new Tt,_=new ae,R=new ae;function w(N,re,ce){g.fromArray(o,N*3),v.fromArray(o,re*3),S.fromArray(o,ce*3),E.fromArray(c,N*2),M.fromArray(c,re*2),x.fromArray(c,ce*2),v.sub(g),S.sub(g),M.sub(E),x.sub(E);const fe=1/(M.x*x.y-x.x*M.y);isFinite(fe)&&(_.copy(v).multiplyScalar(x.y).addScaledVector(S,-M.y).multiplyScalar(fe),R.copy(S).multiplyScalar(M.x).addScaledVector(v,-x.x).multiplyScalar(fe),h[N].add(_),h[re].add(_),h[ce].add(_),p[N].add(R),p[re].add(R),p[ce].add(R))}let L=this.groups;L.length===0&&(L=[{start:0,count:r.length}]);for(let N=0,re=L.length;N<re;++N){const ce=L[N],fe=ce.start,H=ce.count;for(let K=fe,se=fe+H;K<se;K+=3)w(r[K+0],r[K+1],r[K+2])}const O=new ae,U=new ae,k=new ae,J=new ae;function C(N){k.fromArray(l,N*3),J.copy(k);const re=h[N];O.copy(re),O.sub(k.multiplyScalar(k.dot(re))).normalize(),U.crossVectors(J,re);const fe=U.dot(p[N])<0?-1:1;d[N*4]=O.x,d[N*4+1]=O.y,d[N*4+2]=O.z,d[N*4+3]=fe}for(let N=0,re=L.length;N<re;++N){const ce=L[N],fe=ce.start,H=ce.count;for(let K=fe,se=fe+H;K<se;K+=3)C(r[K+0]),C(r[K+1]),C(r[K+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,S=r.count;v<S;v++)r.setXYZ(v,0,0,0);const o=new ae,l=new ae,c=new ae,u=new ae,d=new ae,h=new ae,p=new ae,g=new ae;if(e)for(let v=0,S=e.count;v<S;v+=3){const E=e.getX(v+0),M=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,M),c.fromBufferAttribute(t,x),p.subVectors(c,l),g.subVectors(o,l),p.cross(g),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,x),u.add(p),d.add(p),h.add(p),r.setXYZ(E,u.x,u.y,u.z),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let v=0,S=t.count;v<S;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),p.subVectors(c,l),g.subVectors(o,l),p.cross(g),r.setXYZ(v+0,p.x,p.y,p.z),r.setXYZ(v+1,p.x,p.y,p.z),r.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(u,d){const h=u.array,p=u.itemSize,g=u.normalized,v=new h.constructor(d.length*p);let S=0,E=0;for(let M=0,x=d.length;M<x;M++){u.isInterleavedBufferAttribute?S=d[M]*u.data.stride+u.offset:S=d[M]*p;for(let _=0;_<p;_++)v[E++]=h[S++]}return new Oi(v,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jr,r=this.index.array,o=this.attributes;for(const u in o){const d=o[u],h=e(d,r);t.setAttribute(u,h)}const l=this.morphAttributes;for(const u in l){const d=[],h=l[u];for(let p=0,g=h.length;p<g;p++){const v=h[p],S=e(v,r);d.push(S)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let g=0,v=h.length;g<v;g++){const S=h[g];p.push(S.toJSON(e.data))}p.length>0&&(o[d]=p,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const p=o[h];this.setAttribute(h,p.clone(t))}const l=e.morphAttributes;for(const h in l){const p=[],g=l[h];for(let v=0,S=g.length;v<S;v++)p.push(g[v].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,p=c.length;h<p;h++){const g=c[h];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s_=new sn,us=new SP,mc=new op,o_=new ae,ro=new ae,so=new ae,oo=new ae,bd=new ae,gc=new ae,vc=new Tt,_c=new Tt,yc=new Tt,a_=new ae,l_=new ae,c_=new ae,xc=new ae,Sc=new ae;class wi extends vn{constructor(e=new jr,t=new tS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){gc.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const p=u[d],g=l[d];p!==0&&(bd.fromBufferAttribute(g,e),c?gc.addScaledVector(bd,p):gc.addScaledVector(bd.sub(t),p))}t.add(gc)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),mc.copy(r.boundingSphere),mc.applyMatrix4(l),us.copy(e.ray).recast(e.near),!(mc.containsPoint(us.origin)===!1&&(us.intersectSphere(mc,o_)===null||us.origin.distanceToSquared(o_)>(e.far-e.near)**2))&&(s_.copy(l).invert(),us.copy(e.ray).applyMatrix4(s_),!(r.boundingBox!==null&&us.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,u=l.index,d=l.attributes.position,h=l.attributes.uv,p=l.attributes.uv1,g=l.attributes.normal,v=l.groups,S=l.drawRange;if(u!==null)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const x=v[E],_=c[x.materialIndex],R=Math.max(x.start,S.start),w=Math.min(u.count,Math.min(x.start+x.count,S.start+S.count));for(let L=R,O=w;L<O;L+=3){const U=u.getX(L),k=u.getX(L+1),J=u.getX(L+2);o=Mc(this,_,e,r,h,p,g,U,k,J),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),M=Math.min(u.count,S.start+S.count);for(let x=E,_=M;x<_;x+=3){const R=u.getX(x),w=u.getX(x+1),L=u.getX(x+2);o=Mc(this,c,e,r,h,p,g,R,w,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const x=v[E],_=c[x.materialIndex],R=Math.max(x.start,S.start),w=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let L=R,O=w;L<O;L+=3){const U=L,k=L+1,J=L+2;o=Mc(this,_,e,r,h,p,g,U,k,J),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,S.start),M=Math.min(d.count,S.start+S.count);for(let x=E,_=M;x<_;x+=3){const R=x,w=x+1,L=x+2;o=Mc(this,c,e,r,h,p,g,R,w,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function LP(n,e,t,r,o,l,c,u){let d;if(e.side===Nn?d=r.intersectTriangle(c,l,o,!0,u):d=r.intersectTriangle(o,l,c,e.side===Hr,u),d===null)return null;Sc.copy(u),Sc.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Sc);return h<t.near||h>t.far?null:{distance:h,point:Sc.clone(),object:n}}function Mc(n,e,t,r,o,l,c,u,d,h){n.getVertexPosition(u,ro),n.getVertexPosition(d,so),n.getVertexPosition(h,oo);const p=LP(n,e,t,r,ro,so,oo,xc);if(p){o&&(vc.fromBufferAttribute(o,u),_c.fromBufferAttribute(o,d),yc.fromBufferAttribute(o,h),p.uv=Mi.getInterpolation(xc,ro,so,oo,vc,_c,yc,new Tt)),l&&(vc.fromBufferAttribute(l,u),_c.fromBufferAttribute(l,d),yc.fromBufferAttribute(l,h),p.uv1=Mi.getInterpolation(xc,ro,so,oo,vc,_c,yc,new Tt),p.uv2=p.uv1),c&&(a_.fromBufferAttribute(c,u),l_.fromBufferAttribute(c,d),c_.fromBufferAttribute(c,h),p.normal=Mi.getInterpolation(xc,ro,so,oo,a_,l_,c_,new ae),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const g={a:u,b:d,c:h,normal:new ae,materialIndex:0};Mi.getNormal(ro,so,oo,g.normal),p.face=g}return p}class Xa extends jr{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const u=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const d=[],h=[],p=[],g=[];let v=0,S=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,o,c,2),E("x","z","y",1,-1,e,r,-t,o,c,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new ki(h,3)),this.setAttribute("normal",new ki(p,3)),this.setAttribute("uv",new ki(g,2));function E(M,x,_,R,w,L,O,U,k,J,C){const N=L/k,re=O/J,ce=L/2,fe=O/2,H=U/2,K=k+1,se=J+1;let Q=0,B=0;const $=new ae;for(let j=0;j<se;j++){const I=j*re-fe;for(let W=0;W<K;W++){const X=W*N-ce;$[M]=X*R,$[x]=I*w,$[_]=H,h.push($.x,$.y,$.z),$[M]=0,$[x]=0,$[_]=U>0?1:-1,p.push($.x,$.y,$.z),g.push(W/k),g.push(1-j/J),Q+=1}}for(let j=0;j<J;j++)for(let I=0;I<k;I++){const W=v+I+K*j,X=v+I+K*(j+1),ue=v+(I+1)+K*(j+1),he=v+(I+1)+K*j;d.push(W,X,he),d.push(X,ue,he),B+=6}u.addGroup(S,B,C),S+=B,v+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const r=Ao(n[t]);for(const o in r)e[o]=r[o]}return e}function DP(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rS(n){return n.getRenderTarget()===null?n.outputColorSpace:Rt.workingColorSpace}const NP={clone:Ao,merge:bn};var IP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gr extends ja{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IP,this.fragmentShader=UP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=DP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class sS extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ci extends sS{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hd*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;l+=c.offsetX*o/d,t-=c.offsetY*r/h,o*=c.width/d,r*=c.height/h}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ao=-90,lo=1;class FP extends vn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ci(ao,lo,e,t);o.layers=this.layers,this.add(o);const l=new ci(ao,lo,e,t);l.layers=this.layers,this.add(l);const c=new ci(ao,lo,e,t);c.layers=this.layers,this.add(c);const u=new ci(ao,lo,e,t);u.layers=this.layers,this.add(u);const d=new ci(ao,lo,e,t);d.layers=this.layers,this.add(d);const h=new ci(ao,lo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,u,d]=t;for(const h of t)this.remove(h);if(e===sr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Xc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,u,d,h,p]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(g,v,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class oS extends Wn{constructor(e,t,r,o,l,c,u,d,h,p){e=e!==void 0?e:[],t=t!==void 0?t:Eo,super(e,t,r,o,l,c,u,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class OP extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];t.encoding!==void 0&&(Ca("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ms?hn:ui),this.texture=new oS(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Xa(5,5,5),l=new Gr({name:"CubemapFromEquirect",uniforms:Ao(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Nn,blending:Or});l.uniforms.tEquirect.value=t;const c=new wi(o,l),u=t.minFilter;return t.minFilter===Na&&(t.minFilter=li),new FP(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}const Ld=new ae,kP=new ae,BP=new pt;class ps{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ld.subVectors(r,t).cross(kP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ld),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||BP.getNormalMatrix(e),o=this.coplanarPoint(Ld).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new op,Ec=new ae;class ap{constructor(e=new ps,t=new ps,r=new ps,o=new ps,l=new ps,c=new ps){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(l),u[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=sr){const r=this.planes,o=e.elements,l=o[0],c=o[1],u=o[2],d=o[3],h=o[4],p=o[5],g=o[6],v=o[7],S=o[8],E=o[9],M=o[10],x=o[11],_=o[12],R=o[13],w=o[14],L=o[15];if(r[0].setComponents(d-l,v-h,x-S,L-_).normalize(),r[1].setComponents(d+l,v+h,x+S,L+_).normalize(),r[2].setComponents(d+c,v+p,x+E,L+R).normalize(),r[3].setComponents(d-c,v-p,x-E,L-R).normalize(),r[4].setComponents(d-u,v-g,x-M,L-w).normalize(),t===sr)r[5].setComponents(d+u,v+g,x+M,L+w).normalize();else if(t===Xc)r[5].setComponents(u,g,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Ec.x=o.normal.x>0?e.max.x:e.min.x,Ec.y=o.normal.y>0?e.max.y:e.min.y,Ec.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function aS(){let n=null,e=!1,t=null,r=null;function o(l,c){t(l,c),r=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function zP(n,e){const t=e.isWebGL2,r=new WeakMap;function o(h,p){const g=h.array,v=h.usage,S=g.byteLength,E=n.createBuffer();n.bindBuffer(p,E),n.bufferData(p,g,v),h.onUploadCallback();let M;if(g instanceof Float32Array)M=n.FLOAT;else if(g instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)M=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=n.SHORT;else if(g instanceof Uint32Array)M=n.UNSIGNED_INT;else if(g instanceof Int32Array)M=n.INT;else if(g instanceof Int8Array)M=n.BYTE;else if(g instanceof Uint8Array)M=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:E,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:S}}function l(h,p,g){const v=p.array,S=p._updateRange,E=p.updateRanges;if(n.bindBuffer(g,h),S.count===-1&&E.length===0&&n.bufferSubData(g,0,v),E.length!==0){for(let M=0,x=E.length;M<x;M++){const _=E[M];t?n.bufferSubData(g,_.start*v.BYTES_PER_ELEMENT,v,_.start,_.count):n.bufferSubData(g,_.start*v.BYTES_PER_ELEMENT,v.subarray(_.start,_.start+_.count))}p.clearUpdateRanges()}S.count!==-1&&(t?n.bufferSubData(g,S.offset*v.BYTES_PER_ELEMENT,v,S.offset,S.count):n.bufferSubData(g,S.offset*v.BYTES_PER_ELEMENT,v.subarray(S.offset,S.offset+S.count)),S.count=-1),p.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=r.get(h);p&&(n.deleteBuffer(p.buffer),r.delete(h))}function d(h,p){if(h.isGLBufferAttribute){const v=r.get(h);(!v||v.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const g=r.get(h);if(g===void 0)r.set(h,o(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(g.buffer,h,p),g.version=h.version}}return{get:c,remove:u,update:d}}class lp extends jr{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,u=Math.floor(r),d=Math.floor(o),h=u+1,p=d+1,g=e/u,v=t/d,S=[],E=[],M=[],x=[];for(let _=0;_<p;_++){const R=_*v-c;for(let w=0;w<h;w++){const L=w*g-l;E.push(L,-R,0),M.push(0,0,1),x.push(w/u),x.push(1-_/d)}}for(let _=0;_<d;_++)for(let R=0;R<u;R++){const w=R+h*_,L=R+h*(_+1),O=R+1+h*(_+1),U=R+1+h*_;S.push(w,L,U),S.push(L,O,U)}this.setIndex(S),this.setAttribute("position",new ki(E,3)),this.setAttribute("normal",new ki(M,3)),this.setAttribute("uv",new ki(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lp(e.width,e.height,e.widthSegments,e.heightSegments)}}var VP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HP=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,GP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jP=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,XP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qP=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,YP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$P=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ZP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JP=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,c2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,u2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,d2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v2="gl_FragColor = linearToOutputTexel( gl_FragColor );",_2=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,y2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P2=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,b2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,U2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,z2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,V2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,q2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Y2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eb=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,nb=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Eb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ib=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ub=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Yb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eL=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tL=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nL=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iL=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rL=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sL=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oL=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aL=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lL=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cL=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uL=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fL=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dL=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hL=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pL=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gL=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vL=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_L=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:VP,alphahash_pars_fragment:HP,alphamap_fragment:GP,alphamap_pars_fragment:WP,alphatest_fragment:jP,alphatest_pars_fragment:XP,aomap_fragment:qP,aomap_pars_fragment:YP,batching_pars_vertex:$P,batching_vertex:KP,begin_vertex:ZP,beginnormal_vertex:QP,bsdfs:JP,iridescence_fragment:e2,bumpmap_pars_fragment:t2,clipping_planes_fragment:n2,clipping_planes_pars_fragment:i2,clipping_planes_pars_vertex:r2,clipping_planes_vertex:s2,color_fragment:o2,color_pars_fragment:a2,color_pars_vertex:l2,color_vertex:c2,common:u2,cube_uv_reflection_fragment:f2,defaultnormal_vertex:d2,displacementmap_pars_vertex:h2,displacementmap_vertex:p2,emissivemap_fragment:m2,emissivemap_pars_fragment:g2,colorspace_fragment:v2,colorspace_pars_fragment:_2,envmap_fragment:y2,envmap_common_pars_fragment:x2,envmap_pars_fragment:S2,envmap_pars_vertex:M2,envmap_physical_pars_fragment:I2,envmap_vertex:E2,fog_vertex:T2,fog_pars_vertex:w2,fog_fragment:A2,fog_pars_fragment:C2,gradientmap_pars_fragment:R2,lightmap_fragment:P2,lightmap_pars_fragment:b2,lights_lambert_fragment:L2,lights_lambert_pars_fragment:D2,lights_pars_begin:N2,lights_toon_fragment:U2,lights_toon_pars_fragment:F2,lights_phong_fragment:O2,lights_phong_pars_fragment:k2,lights_physical_fragment:B2,lights_physical_pars_fragment:z2,lights_fragment_begin:V2,lights_fragment_maps:H2,lights_fragment_end:G2,logdepthbuf_fragment:W2,logdepthbuf_pars_fragment:j2,logdepthbuf_pars_vertex:X2,logdepthbuf_vertex:q2,map_fragment:Y2,map_pars_fragment:$2,map_particle_fragment:K2,map_particle_pars_fragment:Z2,metalnessmap_fragment:Q2,metalnessmap_pars_fragment:J2,morphcolor_vertex:eb,morphnormal_vertex:tb,morphtarget_pars_vertex:nb,morphtarget_vertex:ib,normal_fragment_begin:rb,normal_fragment_maps:sb,normal_pars_fragment:ob,normal_pars_vertex:ab,normal_vertex:lb,normalmap_pars_fragment:cb,clearcoat_normal_fragment_begin:ub,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:db,iridescence_pars_fragment:hb,opaque_fragment:pb,packing:mb,premultiplied_alpha_fragment:gb,project_vertex:vb,dithering_fragment:_b,dithering_pars_fragment:yb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:Sb,shadowmap_pars_fragment:Mb,shadowmap_pars_vertex:Eb,shadowmap_vertex:Tb,shadowmask_pars_fragment:wb,skinbase_vertex:Ab,skinning_pars_vertex:Cb,skinning_vertex:Rb,skinnormal_vertex:Pb,specularmap_fragment:bb,specularmap_pars_fragment:Lb,tonemapping_fragment:Db,tonemapping_pars_fragment:Nb,transmission_fragment:Ib,transmission_pars_fragment:Ub,uv_pars_fragment:Fb,uv_pars_vertex:Ob,uv_vertex:kb,worldpos_vertex:Bb,background_vert:zb,background_frag:Vb,backgroundCube_vert:Hb,backgroundCube_frag:Gb,cube_vert:Wb,cube_frag:jb,depth_vert:Xb,depth_frag:qb,distanceRGBA_vert:Yb,distanceRGBA_frag:$b,equirect_vert:Kb,equirect_frag:Zb,linedashed_vert:Qb,linedashed_frag:Jb,meshbasic_vert:eL,meshbasic_frag:tL,meshlambert_vert:nL,meshlambert_frag:iL,meshmatcap_vert:rL,meshmatcap_frag:sL,meshnormal_vert:oL,meshnormal_frag:aL,meshphong_vert:lL,meshphong_frag:cL,meshphysical_vert:uL,meshphysical_frag:fL,meshtoon_vert:dL,meshtoon_frag:hL,points_vert:pL,points_frag:mL,shadow_vert:gL,shadow_frag:vL,sprite_vert:_L,sprite_frag:yL},Ae={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Li={basic:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:bn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:bn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new yt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:bn([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:bn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:bn([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:bn([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:bn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:bn([Ae.lights,Ae.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Li.physical={uniforms:bn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Tc={r:0,b:0,g:0};function xL(n,e,t,r,o,l,c){const u=new yt(0);let d=l===!0?0:1,h,p,g=null,v=0,S=null;function E(x,_){let R=!1,w=_.isScene===!0?_.background:null;w&&w.isTexture&&(w=(_.backgroundBlurriness>0?t:e).get(w)),w===null?M(u,d):w&&w.isColor&&(M(w,1),R=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(n.autoClear||R)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),w&&(w.isCubeTexture||w.mapping===ru)?(p===void 0&&(p=new wi(new Xa(1,1,1),new Gr({name:"BackgroundCubeMaterial",uniforms:Ao(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,U,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,p.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ut,(g!==w||v!==w.version||S!==n.toneMapping)&&(p.material.needsUpdate=!0,g=w,v=w.version,S=n.toneMapping),p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new wi(new lp(2,2),new Gr({name:"BackgroundMaterial",uniforms:Ao(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||v!==w.version||S!==n.toneMapping)&&(h.material.needsUpdate=!0,g=w,v=w.version,S=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function M(x,_){x.getRGB(Tc,rS(n)),r.buffers.color.setClear(Tc.r,Tc.g,Tc.b,_,c)}return{getClearColor:function(){return u},setClearColor:function(x,_=1){u.set(x),d=_,M(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(x){d=x,M(u,d)},render:E}}function SL(n,e,t,r){const o=n.getParameter(n.MAX_VERTEX_ATTRIBS),l=r.isWebGL2?null:e.get("OES_vertex_array_object"),c=r.isWebGL2||l!==null,u={},d=x(null);let h=d,p=!1;function g(H,K,se,Q,B){let $=!1;if(c){const j=M(Q,se,K);h!==j&&(h=j,S(h.object)),$=_(H,Q,se,B),$&&R(H,Q,se,B)}else{const j=K.wireframe===!0;(h.geometry!==Q.id||h.program!==se.id||h.wireframe!==j)&&(h.geometry=Q.id,h.program=se.id,h.wireframe=j,$=!0)}B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),($||p)&&(p=!1,J(H,K,se,Q),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function v(){return r.isWebGL2?n.createVertexArray():l.createVertexArrayOES()}function S(H){return r.isWebGL2?n.bindVertexArray(H):l.bindVertexArrayOES(H)}function E(H){return r.isWebGL2?n.deleteVertexArray(H):l.deleteVertexArrayOES(H)}function M(H,K,se){const Q=se.wireframe===!0;let B=u[H.id];B===void 0&&(B={},u[H.id]=B);let $=B[K.id];$===void 0&&($={},B[K.id]=$);let j=$[Q];return j===void 0&&(j=x(v()),$[Q]=j),j}function x(H){const K=[],se=[],Q=[];for(let B=0;B<o;B++)K[B]=0,se[B]=0,Q[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:se,attributeDivisors:Q,object:H,attributes:{},index:null}}function _(H,K,se,Q){const B=h.attributes,$=K.attributes;let j=0;const I=se.getAttributes();for(const W in I)if(I[W].location>=0){const ue=B[W];let he=$[W];if(he===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(he=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(he=H.instanceColor)),ue===void 0||ue.attribute!==he||he&&ue.data!==he.data)return!0;j++}return h.attributesNum!==j||h.index!==Q}function R(H,K,se,Q){const B={},$=K.attributes;let j=0;const I=se.getAttributes();for(const W in I)if(I[W].location>=0){let ue=$[W];ue===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(ue=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(ue=H.instanceColor));const he={};he.attribute=ue,ue&&ue.data&&(he.data=ue.data),B[W]=he,j++}h.attributes=B,h.attributesNum=j,h.index=Q}function w(){const H=h.newAttributes;for(let K=0,se=H.length;K<se;K++)H[K]=0}function L(H){O(H,0)}function O(H,K){const se=h.newAttributes,Q=h.enabledAttributes,B=h.attributeDivisors;se[H]=1,Q[H]===0&&(n.enableVertexAttribArray(H),Q[H]=1),B[H]!==K&&((r.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,K),B[H]=K)}function U(){const H=h.newAttributes,K=h.enabledAttributes;for(let se=0,Q=K.length;se<Q;se++)K[se]!==H[se]&&(n.disableVertexAttribArray(se),K[se]=0)}function k(H,K,se,Q,B,$,j){j===!0?n.vertexAttribIPointer(H,K,se,B,$):n.vertexAttribPointer(H,K,se,Q,B,$)}function J(H,K,se,Q){if(r.isWebGL2===!1&&(H.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;w();const B=Q.attributes,$=se.getAttributes(),j=K.defaultAttributeValues;for(const I in $){const W=$[I];if(W.location>=0){let X=B[I];if(X===void 0&&(I==="instanceMatrix"&&H.instanceMatrix&&(X=H.instanceMatrix),I==="instanceColor"&&H.instanceColor&&(X=H.instanceColor)),X!==void 0){const ue=X.normalized,he=X.itemSize,Se=t.get(X);if(Se===void 0)continue;const Ee=Se.buffer,Ce=Se.type,be=Se.bytesPerElement,Be=r.isWebGL2===!0&&(Ce===n.INT||Ce===n.UNSIGNED_INT||X.gpuType===Bx);if(X.isInterleavedBufferAttribute){const dt=X.data,ne=dt.stride,$t=X.offset;if(dt.isInstancedInterleavedBuffer){for(let je=0;je<W.locationSize;je++)O(W.location+je,dt.meshPerAttribute);H.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let je=0;je<W.locationSize;je++)L(W.location+je);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let je=0;je<W.locationSize;je++)k(W.location+je,he/W.locationSize,Ce,ue,ne*be,($t+he/W.locationSize*je)*be,Be)}else{if(X.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)O(W.location+dt,X.meshPerAttribute);H.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let dt=0;dt<W.locationSize;dt++)L(W.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let dt=0;dt<W.locationSize;dt++)k(W.location+dt,he/W.locationSize,Ce,ue,he*be,he/W.locationSize*dt*be,Be)}}else if(j!==void 0){const ue=j[I];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}U()}function C(){ce();for(const H in u){const K=u[H];for(const se in K){const Q=K[se];for(const B in Q)E(Q[B].object),delete Q[B];delete K[se]}delete u[H]}}function N(H){if(u[H.id]===void 0)return;const K=u[H.id];for(const se in K){const Q=K[se];for(const B in Q)E(Q[B].object),delete Q[B];delete K[se]}delete u[H.id]}function re(H){for(const K in u){const se=u[K];if(se[H.id]===void 0)continue;const Q=se[H.id];for(const B in Q)E(Q[B].object),delete Q[B];delete se[H.id]}}function ce(){fe(),p=!0,h!==d&&(h=d,S(h.object))}function fe(){d.geometry=null,d.program=null,d.wireframe=!1}return{setup:g,reset:ce,resetDefaultState:fe,dispose:C,releaseStatesOfGeometry:N,releaseStatesOfProgram:re,initAttributes:w,enableAttribute:L,disableUnusedAttributes:U}}function ML(n,e,t,r){const o=r.isWebGL2;let l;function c(p){l=p}function u(p,g){n.drawArrays(l,p,g),t.update(g,l,1)}function d(p,g,v){if(v===0)return;let S,E;if(o)S=n,E="drawArraysInstanced";else if(S=e.get("ANGLE_instanced_arrays"),E="drawArraysInstancedANGLE",S===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}S[E](l,p,g,v),t.update(g,l,v)}function h(p,g,v){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<v;E++)this.render(p[E],g[E]);else{S.multiDrawArraysWEBGL(l,p,0,g,0,v);let E=0;for(let M=0;M<v;M++)E+=g[M];t.update(E,l,1)}}this.setMode=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function EL(n,e,t){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const c=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=c||e.has("WEBGL_draw_buffers"),p=t.logarithmicDepthBuffer===!0,g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),E=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),M=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,L=c||e.has("OES_texture_float"),O=w&&L,U=c?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:c,drawBuffers:h,getMaxAnisotropy:o,getMaxPrecision:l,precision:u,logarithmicDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:E,maxAttributes:M,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:R,vertexTextures:w,floatFragmentTextures:L,floatVertexTextures:O,maxSamples:U}}function TL(n){const e=this;let t=null,r=0,o=!1,l=!1;const c=new ps,u=new pt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const S=g.length!==0||v||r!==0||o;return o=v,r=g.length,S},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=p(g,v,0)},this.setState=function(g,v,S){const E=g.clippingPlanes,M=g.clipIntersection,x=g.clipShadows,_=n.get(g);if(!o||E===null||E.length===0||l&&!x)l?p(null):h();else{const R=l?0:r,w=R*4;let L=_.clippingState||null;d.value=L,L=p(E,v,w,S);for(let O=0;O!==w;++O)L[O]=t[O];_.clippingState=L,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=R}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(g,v,S,E){const M=g!==null?g.length:0;let x=null;if(M!==0){if(x=d.value,E!==!0||x===null){const _=S+M*4,R=v.matrixWorldInverse;u.getNormalMatrix(R),(x===null||x.length<_)&&(x=new Float32Array(_));for(let w=0,L=S;w!==M;++w,L+=4)c.copy(g[w]).applyMatrix4(R,u),c.normal.toArray(x,L),x[L+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function wL(n){let e=new WeakMap;function t(c,u){return u===lh?c.mapping=Eo:u===ch&&(c.mapping=To),c}function r(c){if(c&&c.isTexture){const u=c.mapping;if(u===lh||u===ch)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new OP(d.height/2);return h.fromEquirectangularTexture(n,c),e.set(c,h),c.addEventListener("dispose",o),t(h.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class lS extends sS{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,u=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,c=l+h*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(l,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const go=4,u_=[.125,.215,.35,.446,.526,.582],vs=20,Dd=new lS,f_=new yt;let Nd=null,Id=0,Ud=0;const ms=(1+Math.sqrt(5))/2,co=1/ms,d_=[new ae(1,1,1),new ae(-1,1,1),new ae(1,1,-1),new ae(-1,1,-1),new ae(0,ms,co),new ae(0,ms,-co),new ae(co,0,ms),new ae(-co,0,ms),new ae(ms,co,0),new ae(-ms,co,0)];class h_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Nd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nd,Id,Ud),e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Eo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel();const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:li,minFilter:li,generateMipmaps:!1,type:Ia,format:Ti,colorSpace:or,depthBuffer:!1},o=p_(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p_(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AL(l)),this._blurMaterial=CL(l,e,t)}return o}_compileMaterial(e){const t=new wi(this._lodPlanes[0],e);this._renderer.compile(t,Dd)}_sceneToCubeUV(e,t,r,o){const u=new ci(90,1,t,r),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,v=p.toneMapping;p.getClearColor(f_),p.toneMapping=kr,p.autoClear=!1;const S=new tS({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),E=new wi(new Xa,S);let M=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,M=!0):(S.color.copy(f_),M=!0);for(let _=0;_<6;_++){const R=_%3;R===0?(u.up.set(0,d[_],0),u.lookAt(h[_],0,0)):R===1?(u.up.set(0,0,d[_]),u.lookAt(0,h[_],0)):(u.up.set(0,d[_],0),u.lookAt(0,0,h[_]));const w=this._cubeSize;wc(o,R*w,_>2?w:0,w,w),p.setRenderTarget(o),M&&p.render(E,u),p.render(e,u)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=v,p.autoClear=g,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Eo||e.mapping===To;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m_());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new wi(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const d=this._cubeSize;wc(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,Dd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=d_[(o-1)%d_.length];this._blur(e,o-1,o,l,c)}t.autoClear=r}_blur(e,t,r,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",l),this._halfBlur(c,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,c,u){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new wi(this._lodPlanes[o],h),v=h.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*vs-1),M=l/E,x=isFinite(l)?1+Math.floor(p*M):vs;x>vs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${vs}`);const _=[];let R=0;for(let k=0;k<vs;++k){const J=k/M,C=Math.exp(-J*J/2);_.push(C),k===0?R+=C:k<x&&(R+=2*C)}for(let k=0;k<_.length;k++)_[k]=_[k]/R;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=_,v.latitudinal.value=c==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:w}=this;v.dTheta.value=E,v.mipInt.value=w-r;const L=this._sizeLods[o],O=3*L*(o>w-go?o-w+go:0),U=4*(this._cubeSize-L);wc(t,O,U,3*L,2*L),d.setRenderTarget(t),d.render(g,Dd)}}function AL(n){const e=[],t=[],r=[];let o=n;const l=n-go+1+u_.length;for(let c=0;c<l;c++){const u=Math.pow(2,o);t.push(u);let d=1/u;c>n-go?d=u_[c-n+go-1]:c===0&&(d=0),r.push(d);const h=1/(u-2),p=-h,g=1+h,v=[p,p,g,p,g,g,p,p,g,g,p,g],S=6,E=6,M=3,x=2,_=1,R=new Float32Array(M*E*S),w=new Float32Array(x*E*S),L=new Float32Array(_*E*S);for(let U=0;U<S;U++){const k=U%3*2/3-1,J=U>2?0:-1,C=[k,J,0,k+2/3,J,0,k+2/3,J+1,0,k,J,0,k+2/3,J+1,0,k,J+1,0];R.set(C,M*E*U),w.set(v,x*E*U);const N=[U,U,U,U,U,U];L.set(N,_*E*U)}const O=new jr;O.setAttribute("position",new Oi(R,M)),O.setAttribute("uv",new Oi(w,x)),O.setAttribute("faceIndex",new Oi(L,_)),e.push(O),o>go&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function p_(n,e,t){const r=new Es(n,e,t);return r.texture.mapping=ru,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function wc(n,e,t,r,o){n.viewport.set(e,t,r,o),n.scissor.set(e,t,r,o)}function CL(n,e,t){const r=new Float32Array(vs),o=new ae(0,1,0);return new Gr({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function m_(){return new Gr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function g_(){return new Gr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function cp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function RL(n){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const d=u.mapping,h=d===lh||d===ch,p=d===Eo||d===To;if(h||p)if(u.isRenderTargetTexture&&u.needsPMREMUpdate===!0){u.needsPMREMUpdate=!1;let g=e.get(u);return t===null&&(t=new h_(n)),g=h?t.fromEquirectangular(u,g):t.fromCubemap(u,g),e.set(u,g),g.texture}else{if(e.has(u))return e.get(u).texture;{const g=u.image;if(h&&g&&g.height>0||p&&g&&o(g)){t===null&&(t=new h_(n));const v=h?t.fromEquirectangular(u):t.fromCubemap(u);return e.set(u,v),u.addEventListener("dispose",l),v.texture}else return null}}}return u}function o(u){let d=0;const h=6;for(let p=0;p<h;p++)u[p]!==void 0&&d++;return d===h}function l(u){const d=u.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function PL(n){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(r){r.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(r){const o=t(r);return o===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function bL(n,e,t,r){const o={},l=new WeakMap;function c(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);for(const E in v.morphAttributes){const M=v.morphAttributes[E];for(let x=0,_=M.length;x<_;x++)e.remove(M[x])}v.removeEventListener("dispose",c),delete o[v.id];const S=l.get(v);S&&(e.remove(S),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(g,v){return o[v.id]===!0||(v.addEventListener("dispose",c),o[v.id]=!0,t.memory.geometries++),v}function d(g){const v=g.attributes;for(const E in v)e.update(v[E],n.ARRAY_BUFFER);const S=g.morphAttributes;for(const E in S){const M=S[E];for(let x=0,_=M.length;x<_;x++)e.update(M[x],n.ARRAY_BUFFER)}}function h(g){const v=[],S=g.index,E=g.attributes.position;let M=0;if(S!==null){const R=S.array;M=S.version;for(let w=0,L=R.length;w<L;w+=3){const O=R[w+0],U=R[w+1],k=R[w+2];v.push(O,U,U,k,k,O)}}else if(E!==void 0){const R=E.array;M=E.version;for(let w=0,L=R.length/3-1;w<L;w+=3){const O=w+0,U=w+1,k=w+2;v.push(O,U,U,k,k,O)}}else return;const x=new($x(v)?iS:nS)(v,1);x.version=M;const _=l.get(g);_&&e.remove(_),l.set(g,x)}function p(g){const v=l.get(g);if(v){const S=g.index;S!==null&&v.version<S.version&&h(g)}else h(g);return l.get(g)}return{get:u,update:d,getWireframeAttribute:p}}function LL(n,e,t,r){const o=r.isWebGL2;let l;function c(S){l=S}let u,d;function h(S){u=S.type,d=S.bytesPerElement}function p(S,E){n.drawElements(l,E,u,S*d),t.update(E,l,1)}function g(S,E,M){if(M===0)return;let x,_;if(o)x=n,_="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[_](l,E,u,S*d,M),t.update(E,l,M)}function v(S,E,M){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<M;_++)this.render(S[_]/d,E[_]);else{x.multiDrawElementsWEBGL(l,E,0,u,S,0,M);let _=0;for(let R=0;R<M;R++)_+=E[R];t.update(_,l,1)}}this.setMode=c,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=v}function DL(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,u){switch(t.calls++,c){case n.TRIANGLES:t.triangles+=u*(l/3);break;case n.LINES:t.lines+=u*(l/2);break;case n.LINE_STRIP:t.lines+=u*(l-1);break;case n.LINE_LOOP:t.lines+=u*l;break;case n.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function NL(n,e){return n[0]-e[0]}function IL(n,e){return Math.abs(e[1])-Math.abs(n[1])}function UL(n,e,t){const r={},o=new Float32Array(8),l=new WeakMap,c=new pn,u=[];for(let h=0;h<8;h++)u[h]=[h,0];function d(h,p,g){const v=h.morphTargetInfluences;if(e.isWebGL2===!0){const E=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,M=E!==void 0?E.length:0;let x=l.get(p);if(x===void 0||x.count!==M){let K=function(){fe.dispose(),l.delete(p),p.removeEventListener("dispose",K)};var S=K;x!==void 0&&x.texture.dispose();const w=p.morphAttributes.position!==void 0,L=p.morphAttributes.normal!==void 0,O=p.morphAttributes.color!==void 0,U=p.morphAttributes.position||[],k=p.morphAttributes.normal||[],J=p.morphAttributes.color||[];let C=0;w===!0&&(C=1),L===!0&&(C=2),O===!0&&(C=3);let N=p.attributes.position.count*C,re=1;N>e.maxTextureSize&&(re=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const ce=new Float32Array(N*re*4*M),fe=new Qx(ce,N,re,M);fe.type=Fr,fe.needsUpdate=!0;const H=C*4;for(let se=0;se<M;se++){const Q=U[se],B=k[se],$=J[se],j=N*re*4*se;for(let I=0;I<Q.count;I++){const W=I*H;w===!0&&(c.fromBufferAttribute(Q,I),ce[j+W+0]=c.x,ce[j+W+1]=c.y,ce[j+W+2]=c.z,ce[j+W+3]=0),L===!0&&(c.fromBufferAttribute(B,I),ce[j+W+4]=c.x,ce[j+W+5]=c.y,ce[j+W+6]=c.z,ce[j+W+7]=0),O===!0&&(c.fromBufferAttribute($,I),ce[j+W+8]=c.x,ce[j+W+9]=c.y,ce[j+W+10]=c.z,ce[j+W+11]=$.itemSize===4?c.w:1)}}x={count:M,texture:fe,size:new Tt(N,re)},l.set(p,x),p.addEventListener("dispose",K)}let _=0;for(let w=0;w<v.length;w++)_+=v[w];const R=p.morphTargetsRelative?1:1-_;g.getUniforms().setValue(n,"morphTargetBaseInfluence",R),g.getUniforms().setValue(n,"morphTargetInfluences",v),g.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),g.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{const E=v===void 0?0:v.length;let M=r[p.id];if(M===void 0||M.length!==E){M=[];for(let L=0;L<E;L++)M[L]=[L,0];r[p.id]=M}for(let L=0;L<E;L++){const O=M[L];O[0]=L,O[1]=v[L]}M.sort(IL);for(let L=0;L<8;L++)L<E&&M[L][1]?(u[L][0]=M[L][0],u[L][1]=M[L][1]):(u[L][0]=Number.MAX_SAFE_INTEGER,u[L][1]=0);u.sort(NL);const x=p.morphAttributes.position,_=p.morphAttributes.normal;let R=0;for(let L=0;L<8;L++){const O=u[L],U=O[0],k=O[1];U!==Number.MAX_SAFE_INTEGER&&k?(x&&p.getAttribute("morphTarget"+L)!==x[U]&&p.setAttribute("morphTarget"+L,x[U]),_&&p.getAttribute("morphNormal"+L)!==_[U]&&p.setAttribute("morphNormal"+L,_[U]),o[L]=k,R+=k):(x&&p.hasAttribute("morphTarget"+L)===!0&&p.deleteAttribute("morphTarget"+L),_&&p.hasAttribute("morphNormal"+L)===!0&&p.deleteAttribute("morphNormal"+L),o[L]=0)}const w=p.morphTargetsRelative?1:1-R;g.getUniforms().setValue(n,"morphTargetBaseInfluence",w),g.getUniforms().setValue(n,"morphTargetInfluences",o)}}return{update:d}}function FL(n,e,t,r){let o=new WeakMap;function l(d){const h=r.render.frame,p=d.geometry,g=e.get(d,p);if(o.get(g)!==h&&(e.update(g),o.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==h&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return g}function c(){o=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:c}}class cS extends Wn{constructor(e,t,r,o,l,c,u,d,h,p){if(p=p!==void 0?p:Ss,p!==Ss&&p!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===Ss&&(r=Ur),r===void 0&&p===wo&&(r=xs),super(null,o,l,c,u,d,p,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Ln,this.minFilter=d!==void 0?d:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const uS=new Wn,fS=new cS(1,1);fS.compareFunction=Yx;const dS=new Qx,hS=new yP,pS=new oS,v_=[],__=[],y_=new Float32Array(16),x_=new Float32Array(9),S_=new Float32Array(4);function bo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=v_[o];if(l===void 0&&(l=new Float32Array(o),v_[o]=l),e!==0){r.toArray(l,0);for(let c=1,u=0;c!==e;++c)u+=t,n[c].toArray(l,u)}return l}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function au(n,e){let t=__[e];t===void 0&&(t=new Int32Array(e),__[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function OL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function BL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function zL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function VL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;S_.set(r),n.uniformMatrix2fv(this.addr,!1,S_),an(t,r)}}function HL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;x_.set(r),n.uniformMatrix3fv(this.addr,!1,x_),an(t,r)}}function GL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;y_.set(r),n.uniformMatrix4fv(this.addr,!1,y_),an(t,r)}}function WL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function XL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function qL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function YL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $L(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function KL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function ZL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function QL(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);const l=this.type===n.SAMPLER_2D_SHADOW?fS:uS;t.setTexture2D(e||l,o)}function JL(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||hS,o)}function eD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||pS,o)}function tD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||dS,o)}function nD(n){switch(n){case 5126:return OL;case 35664:return kL;case 35665:return BL;case 35666:return zL;case 35674:return VL;case 35675:return HL;case 35676:return GL;case 5124:case 35670:return WL;case 35667:case 35671:return jL;case 35668:case 35672:return XL;case 35669:case 35673:return qL;case 5125:return YL;case 36294:return $L;case 36295:return KL;case 36296:return ZL;case 35678:case 36198:case 36298:case 36306:case 35682:return QL;case 35679:case 36299:case 36307:return JL;case 35680:case 36300:case 36308:case 36293:return eD;case 36289:case 36303:case 36311:case 36292:return tD}}function iD(n,e){n.uniform1fv(this.addr,e)}function rD(n,e){const t=bo(e,this.size,2);n.uniform2fv(this.addr,t)}function sD(n,e){const t=bo(e,this.size,3);n.uniform3fv(this.addr,t)}function oD(n,e){const t=bo(e,this.size,4);n.uniform4fv(this.addr,t)}function aD(n,e){const t=bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lD(n,e){const t=bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cD(n,e){const t=bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uD(n,e){n.uniform1iv(this.addr,e)}function fD(n,e){n.uniform2iv(this.addr,e)}function dD(n,e){n.uniform3iv(this.addr,e)}function hD(n,e){n.uniform4iv(this.addr,e)}function pD(n,e){n.uniform1uiv(this.addr,e)}function mD(n,e){n.uniform2uiv(this.addr,e)}function gD(n,e){n.uniform3uiv(this.addr,e)}function vD(n,e){n.uniform4uiv(this.addr,e)}function _D(n,e,t){const r=this.cache,o=e.length,l=au(t,o);on(r,l)||(n.uniform1iv(this.addr,l),an(r,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||uS,l[c])}function yD(n,e,t){const r=this.cache,o=e.length,l=au(t,o);on(r,l)||(n.uniform1iv(this.addr,l),an(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||hS,l[c])}function xD(n,e,t){const r=this.cache,o=e.length,l=au(t,o);on(r,l)||(n.uniform1iv(this.addr,l),an(r,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||pS,l[c])}function SD(n,e,t){const r=this.cache,o=e.length,l=au(t,o);on(r,l)||(n.uniform1iv(this.addr,l),an(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||dS,l[c])}function MD(n){switch(n){case 5126:return iD;case 35664:return rD;case 35665:return sD;case 35666:return oD;case 35674:return aD;case 35675:return lD;case 35676:return cD;case 5124:case 35670:return uD;case 35667:case 35671:return fD;case 35668:case 35672:return dD;case 35669:case 35673:return hD;case 5125:return pD;case 36294:return mD;case 36295:return gD;case 36296:return vD;case 35678:case 36198:case 36298:case 36306:case 35682:return _D;case 35679:case 36299:case 36307:return yD;case 35680:case 36300:case 36308:case 36293:return xD;case 36289:case 36303:case 36311:case 36292:return SD}}class ED{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=nD(t.type)}}class TD{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MD(t.type)}}class wD{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const u=o[l];u.setValue(e,t[u.id],r)}}}const Fd=/(\w+)(\])?(\[|\.)?/g;function M_(n,e){n.seq.push(e),n.map[e.id]=e}function AD(n,e,t){const r=n.name,o=r.length;for(Fd.lastIndex=0;;){const l=Fd.exec(r),c=Fd.lastIndex;let u=l[1];const d=l[2]==="]",h=l[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===o){M_(t,h===void 0?new ED(u,n,e):new TD(u,n,e));break}else{let g=t.map[u];g===void 0&&(g=new wD(u),M_(t,g)),t=g}}}class Lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);AD(l,c,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const u=t[l],d=r[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function E_(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const CD=37297;let RD=0;function PD(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const u=c+1;r.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return r.join(`
`)}function bD(n){const e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(n);let r;switch(e===t?r="":e===jc&&t===Wc?r="LinearDisplayP3ToLinearSRGB":e===Wc&&t===jc&&(r="LinearSRGBToLinearDisplayP3"),n){case or:case su:return[r,"LinearTransferOETF"];case hn:case sp:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[r,"LinearTransferOETF"]}}function T_(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+PD(n.getShaderSource(e),c)}else return o}function LD(n,e){const t=bD(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function DD(n,e){let t;switch(e){case HR:t="Linear";break;case GR:t="Reinhard";break;case WR:t="OptimizedCineon";break;case jR:t="ACESFilmic";break;case qR:t="AgX";break;case XR:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ND(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vo).join(`
`)}function ID(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vo).join(`
`)}function UD(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function FD(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),c=l.name;let u=1;l.type===n.FLOAT_MAT2&&(u=2),l.type===n.FLOAT_MAT3&&(u=3),l.type===n.FLOAT_MAT4&&(u=4),t[c]={type:l.type,location:n.getAttribLocation(e,c),locationSize:u}}return t}function vo(n){return n!==""}function w_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function A_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OD=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(OD,BD)}const kD=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function BD(n,e){let t=ut[e];if(t===void 0){const r=kD.get(e);if(r!==void 0)t=ut[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}const zD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(n){return n.replace(zD,VD)}function VD(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function R_(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HD(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ox?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gR?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function GD(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Eo:case To:e="ENVMAP_TYPE_CUBE";break;case ru:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WD(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function jD(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ip:e="ENVMAP_BLENDING_MULTIPLY";break;case zR:e="ENVMAP_BLENDING_MIX";break;case VR:e="ENVMAP_BLENDING_ADD";break}return e}function XD(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function qD(n,e,t,r){const o=n.getContext(),l=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=HD(t),h=GD(t),p=WD(t),g=jD(t),v=XD(t),S=t.isWebGL2?"":ND(t),E=ID(t),M=UD(l),x=o.createProgram();let _,R,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(vo).join(`
`),_.length>0&&(_+=`
`),R=[S,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(vo).join(`
`),R.length>0&&(R+=`
`)):(_=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),R=[S,R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?ut.tonemapping_pars_fragment:"",t.toneMapping!==kr?DD("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,LD("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),c=mh(c),c=w_(c,t),c=A_(c,t),u=mh(u),u=w_(u,t),u=A_(u,t),c=C_(c),u=C_(u),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[E,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,R=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===X0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===X0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R);const L=w+_+c,O=w+R+u,U=E_(o,o.VERTEX_SHADER,L),k=E_(o,o.FRAGMENT_SHADER,O);o.attachShader(x,U),o.attachShader(x,k),t.index0AttributeName!==void 0?o.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function J(ce){if(n.debug.checkShaderErrors){const fe=o.getProgramInfoLog(x).trim(),H=o.getShaderInfoLog(U).trim(),K=o.getShaderInfoLog(k).trim();let se=!0,Q=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,U,k);else{const B=T_(o,U,"vertex"),$=T_(o,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Program Info Log: `+fe+`
`+B+`
`+$)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(H===""||K==="")&&(Q=!1);Q&&(ce.diagnostics={runnable:se,programLog:fe,vertexShader:{log:H,prefix:_},fragmentShader:{log:K,prefix:R}})}o.deleteShader(U),o.deleteShader(k),C=new Lc(o,x),N=FD(o,x)}let C;this.getUniforms=function(){return C===void 0&&J(this),C};let N;this.getAttributes=function(){return N===void 0&&J(this),N};let re=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return re===!1&&(re=o.getProgramParameter(x,CD)),re},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RD++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=k,this}let YD=0;class $D{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new KD(e),t.set(e,r)),r}}class KD{constructor(e){this.id=YD++,this.code=e,this.usedTimes=0}}function ZD(n,e,t,r,o,l,c){const u=new Jx,d=new $D,h=[],p=o.isWebGL2,g=o.logarithmicDepthBuffer,v=o.vertexTextures;let S=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return C===0?"uv":`uv${C}`}function x(C,N,re,ce,fe){const H=ce.fog,K=fe.geometry,se=C.isMeshStandardMaterial?ce.environment:null,Q=(C.isMeshStandardMaterial?t:e).get(C.envMap||se),B=Q&&Q.mapping===ru?Q.image.height:null,$=E[C.type];C.precision!==null&&(S=o.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const j=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,I=j!==void 0?j.length:0;let W=0;K.morphAttributes.position!==void 0&&(W=1),K.morphAttributes.normal!==void 0&&(W=2),K.morphAttributes.color!==void 0&&(W=3);let X,ue,he,Se;if($){const ln=Li[$];X=ln.vertexShader,ue=ln.fragmentShader}else X=C.vertexShader,ue=C.fragmentShader,d.update(C),he=d.getVertexShaderID(C),Se=d.getFragmentShaderID(C);const Ee=n.getRenderTarget(),Ce=fe.isInstancedMesh===!0,be=fe.isBatchedMesh===!0,Be=!!C.map,dt=!!C.matcap,ne=!!Q,$t=!!C.aoMap,je=!!C.lightMap,nt=!!C.bumpMap,Ve=!!C.normalMap,Pt=!!C.displacementMap,st=!!C.emissiveMap,D=!!C.metalnessMap,A=!!C.roughnessMap,ee=C.anisotropy>0,ye=C.clearcoat>0,ve=C.iridescence>0,xe=C.sheen>0,He=C.transmission>0,Pe=ee&&!!C.anisotropyMap,Ue=ye&&!!C.clearcoatMap,Xe=ye&&!!C.clearcoatNormalMap,ot=ye&&!!C.clearcoatRoughnessMap,ge=ve&&!!C.iridescenceMap,mt=ve&&!!C.iridescenceThicknessMap,ft=xe&&!!C.sheenColorMap,et=xe&&!!C.sheenRoughnessMap,We=!!C.specularMap,Oe=!!C.specularColorMap,it=!!C.specularIntensityMap,vt=He&&!!C.transmissionMap,bt=He&&!!C.thicknessMap,at=!!C.gradientMap,Te=!!C.alphaMap,V=C.alphaTest>0,we=!!C.alphaHash,Re=!!C.extensions,Qe=!!K.attributes.uv1,qe=!!K.attributes.uv2,wt=!!K.attributes.uv3;let At=kr;return C.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(At=n.toneMapping),{isWebGL2:p,shaderID:$,shaderType:C.type,shaderName:C.name,vertexShader:X,fragmentShader:ue,defines:C.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:be,instancing:Ce,instancingColor:Ce&&fe.instanceColor!==null,supportsVertexTextures:v,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:or,map:Be,matcap:dt,envMap:ne,envMapMode:ne&&Q.mapping,envMapCubeUVHeight:B,aoMap:$t,lightMap:je,bumpMap:nt,normalMap:Ve,displacementMap:v&&Pt,emissiveMap:st,normalMapObjectSpace:Ve&&C.normalMapType===sP,normalMapTangentSpace:Ve&&C.normalMapType===qx,metalnessMap:D,roughnessMap:A,anisotropy:ee,anisotropyMap:Pe,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ot,iridescence:ve,iridescenceMap:ge,iridescenceThicknessMap:mt,sheen:xe,sheenColorMap:ft,sheenRoughnessMap:et,specularMap:We,specularColorMap:Oe,specularIntensityMap:it,transmission:He,transmissionMap:vt,thicknessMap:bt,gradientMap:at,opaque:C.transparent===!1&&C.blending===_o,alphaMap:Te,alphaTest:V,alphaHash:we,combine:C.combine,mapUv:Be&&M(C.map.channel),aoMapUv:$t&&M(C.aoMap.channel),lightMapUv:je&&M(C.lightMap.channel),bumpMapUv:nt&&M(C.bumpMap.channel),normalMapUv:Ve&&M(C.normalMap.channel),displacementMapUv:Pt&&M(C.displacementMap.channel),emissiveMapUv:st&&M(C.emissiveMap.channel),metalnessMapUv:D&&M(C.metalnessMap.channel),roughnessMapUv:A&&M(C.roughnessMap.channel),anisotropyMapUv:Pe&&M(C.anisotropyMap.channel),clearcoatMapUv:Ue&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:et&&M(C.sheenRoughnessMap.channel),specularMapUv:We&&M(C.specularMap.channel),specularColorMapUv:Oe&&M(C.specularColorMap.channel),specularIntensityMapUv:it&&M(C.specularIntensityMap.channel),transmissionMapUv:vt&&M(C.transmissionMap.channel),thicknessMapUv:bt&&M(C.thicknessMap.channel),alphaMapUv:Te&&M(C.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ve||ee),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vertexUv1s:Qe,vertexUv2s:qe,vertexUv3s:wt,pointsUvs:fe.isPoints===!0&&!!K.attributes.uv&&(Be||Te),fog:!!H,useFog:C.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:fe.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:W,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:C.dithering,shadowMapEnabled:n.shadowMap.enabled&&re.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Be&&C.map.isVideoTexture===!0&&Rt.getTransfer(C.map.colorSpace)===Ut,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===rr,flipSided:C.side===Nn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:Re&&C.extensions.derivatives===!0,extensionFragDepth:Re&&C.extensions.fragDepth===!0,extensionDrawBuffers:Re&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&C.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:p||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function _(C){const N=[];if(C.shaderID?N.push(C.shaderID):(N.push(C.customVertexShaderID),N.push(C.customFragmentShaderID)),C.defines!==void 0)for(const re in C.defines)N.push(re),N.push(C.defines[re]);return C.isRawShaderMaterial===!1&&(R(N,C),w(N,C),N.push(n.outputColorSpace)),N.push(C.customProgramCacheKey),N.join()}function R(C,N){C.push(N.precision),C.push(N.outputColorSpace),C.push(N.envMapMode),C.push(N.envMapCubeUVHeight),C.push(N.mapUv),C.push(N.alphaMapUv),C.push(N.lightMapUv),C.push(N.aoMapUv),C.push(N.bumpMapUv),C.push(N.normalMapUv),C.push(N.displacementMapUv),C.push(N.emissiveMapUv),C.push(N.metalnessMapUv),C.push(N.roughnessMapUv),C.push(N.anisotropyMapUv),C.push(N.clearcoatMapUv),C.push(N.clearcoatNormalMapUv),C.push(N.clearcoatRoughnessMapUv),C.push(N.iridescenceMapUv),C.push(N.iridescenceThicknessMapUv),C.push(N.sheenColorMapUv),C.push(N.sheenRoughnessMapUv),C.push(N.specularMapUv),C.push(N.specularColorMapUv),C.push(N.specularIntensityMapUv),C.push(N.transmissionMapUv),C.push(N.thicknessMapUv),C.push(N.combine),C.push(N.fogExp2),C.push(N.sizeAttenuation),C.push(N.morphTargetsCount),C.push(N.morphAttributeCount),C.push(N.numDirLights),C.push(N.numPointLights),C.push(N.numSpotLights),C.push(N.numSpotLightMaps),C.push(N.numHemiLights),C.push(N.numRectAreaLights),C.push(N.numDirLightShadows),C.push(N.numPointLightShadows),C.push(N.numSpotLightShadows),C.push(N.numSpotLightShadowsWithMaps),C.push(N.numLightProbes),C.push(N.shadowMapType),C.push(N.toneMapping),C.push(N.numClippingPlanes),C.push(N.numClipIntersection),C.push(N.depthPacking)}function w(C,N){u.disableAll(),N.isWebGL2&&u.enable(0),N.supportsVertexTextures&&u.enable(1),N.instancing&&u.enable(2),N.instancingColor&&u.enable(3),N.matcap&&u.enable(4),N.envMap&&u.enable(5),N.normalMapObjectSpace&&u.enable(6),N.normalMapTangentSpace&&u.enable(7),N.clearcoat&&u.enable(8),N.iridescence&&u.enable(9),N.alphaTest&&u.enable(10),N.vertexColors&&u.enable(11),N.vertexAlphas&&u.enable(12),N.vertexUv1s&&u.enable(13),N.vertexUv2s&&u.enable(14),N.vertexUv3s&&u.enable(15),N.vertexTangents&&u.enable(16),N.anisotropy&&u.enable(17),N.alphaHash&&u.enable(18),N.batching&&u.enable(19),C.push(u.mask),u.disableAll(),N.fog&&u.enable(0),N.useFog&&u.enable(1),N.flatShading&&u.enable(2),N.logarithmicDepthBuffer&&u.enable(3),N.skinning&&u.enable(4),N.morphTargets&&u.enable(5),N.morphNormals&&u.enable(6),N.morphColors&&u.enable(7),N.premultipliedAlpha&&u.enable(8),N.shadowMapEnabled&&u.enable(9),N.useLegacyLights&&u.enable(10),N.doubleSided&&u.enable(11),N.flipSided&&u.enable(12),N.useDepthPacking&&u.enable(13),N.dithering&&u.enable(14),N.transmission&&u.enable(15),N.sheen&&u.enable(16),N.opaque&&u.enable(17),N.pointsUvs&&u.enable(18),N.decodeVideoTexture&&u.enable(19),C.push(u.mask)}function L(C){const N=E[C.type];let re;if(N){const ce=Li[N];re=NP.clone(ce.uniforms)}else re=C.uniforms;return re}function O(C,N){let re;for(let ce=0,fe=h.length;ce<fe;ce++){const H=h[ce];if(H.cacheKey===N){re=H,++re.usedTimes;break}}return re===void 0&&(re=new qD(n,N,C,l),h.push(re)),re}function U(C){if(--C.usedTimes===0){const N=h.indexOf(C);h[N]=h[h.length-1],h.pop(),C.destroy()}}function k(C){d.remove(C)}function J(){d.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:L,acquireProgram:O,releaseProgram:U,releaseShaderCache:k,programs:h,dispose:J}}function QD(){let n=new WeakMap;function e(l){let c=n.get(l);return c===void 0&&(c={},n.set(l,c)),c}function t(l){n.delete(l)}function r(l,c,u){n.get(l)[c]=u}function o(){n=new WeakMap}return{get:e,remove:t,update:r,dispose:o}}function JD(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function P_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function b_(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(g,v,S,E,M,x){let _=n[e];return _===void 0?(_={id:g.id,object:g,geometry:v,material:S,groupOrder:E,renderOrder:g.renderOrder,z:M,group:x},n[e]=_):(_.id=g.id,_.object=g,_.geometry=v,_.material=S,_.groupOrder=E,_.renderOrder=g.renderOrder,_.z=M,_.group=x),e++,_}function u(g,v,S,E,M,x){const _=c(g,v,S,E,M,x);S.transmission>0?r.push(_):S.transparent===!0?o.push(_):t.push(_)}function d(g,v,S,E,M,x){const _=c(g,v,S,E,M,x);S.transmission>0?r.unshift(_):S.transparent===!0?o.unshift(_):t.unshift(_)}function h(g,v){t.length>1&&t.sort(g||JD),r.length>1&&r.sort(v||P_),o.length>1&&o.sort(v||P_)}function p(){for(let g=e,v=n.length;g<v;g++){const S=n[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:u,unshift:d,finish:p,sort:h}}function e3(){let n=new WeakMap;function e(r,o){const l=n.get(r);let c;return l===void 0?(c=new b_,n.set(r,[c])):o>=l.length?(c=new b_,l.push(c)):c=l[o],c}function t(){n=new WeakMap}return{get:e,dispose:t}}function t3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ae,color:new yt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return n[e.id]=t,t}}}function n3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let i3=0;function r3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s3(n,e){const t=new t3,r=n3(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)o.probe.push(new ae);const l=new ae,c=new sn,u=new sn;function d(p,g){let v=0,S=0,E=0;for(let ce=0;ce<9;ce++)o.probe[ce].set(0,0,0);let M=0,x=0,_=0,R=0,w=0,L=0,O=0,U=0,k=0,J=0,C=0;p.sort(r3);const N=g===!0?Math.PI:1;for(let ce=0,fe=p.length;ce<fe;ce++){const H=p[ce],K=H.color,se=H.intensity,Q=H.distance,B=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=K.r*se*N,S+=K.g*se*N,E+=K.b*se*N;else if(H.isLightProbe){for(let $=0;$<9;$++)o.probe[$].addScaledVector(H.sh.coefficients[$],se);C++}else if(H.isDirectionalLight){const $=t.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity*N),H.castShadow){const j=H.shadow,I=r.get(H);I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,o.directionalShadow[M]=I,o.directionalShadowMap[M]=B,o.directionalShadowMatrix[M]=H.shadow.matrix,L++}o.directional[M]=$,M++}else if(H.isSpotLight){const $=t.get(H);$.position.setFromMatrixPosition(H.matrixWorld),$.color.copy(K).multiplyScalar(se*N),$.distance=Q,$.coneCos=Math.cos(H.angle),$.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),$.decay=H.decay,o.spot[_]=$;const j=H.shadow;if(H.map&&(o.spotLightMap[k]=H.map,k++,j.updateMatrices(H),H.castShadow&&J++),o.spotLightMatrix[_]=j.matrix,H.castShadow){const I=r.get(H);I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,o.spotShadow[_]=I,o.spotShadowMap[_]=B,U++}_++}else if(H.isRectAreaLight){const $=t.get(H);$.color.copy(K).multiplyScalar(se),$.halfWidth.set(H.width*.5,0,0),$.halfHeight.set(0,H.height*.5,0),o.rectArea[R]=$,R++}else if(H.isPointLight){const $=t.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity*N),$.distance=H.distance,$.decay=H.decay,H.castShadow){const j=H.shadow,I=r.get(H);I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,I.shadowCameraNear=j.camera.near,I.shadowCameraFar=j.camera.far,o.pointShadow[x]=I,o.pointShadowMap[x]=B,o.pointShadowMatrix[x]=H.shadow.matrix,O++}o.point[x]=$,x++}else if(H.isHemisphereLight){const $=t.get(H);$.skyColor.copy(H.color).multiplyScalar(se*N),$.groundColor.copy(H.groundColor).multiplyScalar(se*N),o.hemi[w]=$,w++}}R>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ae.LTC_FLOAT_1,o.rectAreaLTC2=Ae.LTC_FLOAT_2):(o.rectAreaLTC1=Ae.LTC_HALF_1,o.rectAreaLTC2=Ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ae.LTC_FLOAT_1,o.rectAreaLTC2=Ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ae.LTC_HALF_1,o.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=v,o.ambient[1]=S,o.ambient[2]=E;const re=o.hash;(re.directionalLength!==M||re.pointLength!==x||re.spotLength!==_||re.rectAreaLength!==R||re.hemiLength!==w||re.numDirectionalShadows!==L||re.numPointShadows!==O||re.numSpotShadows!==U||re.numSpotMaps!==k||re.numLightProbes!==C)&&(o.directional.length=M,o.spot.length=_,o.rectArea.length=R,o.point.length=x,o.hemi.length=w,o.directionalShadow.length=L,o.directionalShadowMap.length=L,o.pointShadow.length=O,o.pointShadowMap.length=O,o.spotShadow.length=U,o.spotShadowMap.length=U,o.directionalShadowMatrix.length=L,o.pointShadowMatrix.length=O,o.spotLightMatrix.length=U+k-J,o.spotLightMap.length=k,o.numSpotLightShadowsWithMaps=J,o.numLightProbes=C,re.directionalLength=M,re.pointLength=x,re.spotLength=_,re.rectAreaLength=R,re.hemiLength=w,re.numDirectionalShadows=L,re.numPointShadows=O,re.numSpotShadows=U,re.numSpotMaps=k,re.numLightProbes=C,o.version=i3++)}function h(p,g){let v=0,S=0,E=0,M=0,x=0;const _=g.matrixWorldInverse;for(let R=0,w=p.length;R<w;R++){const L=p[R];if(L.isDirectionalLight){const O=o.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(l),O.direction.transformDirection(_),v++}else if(L.isSpotLight){const O=o.spot[E];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(_),O.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(l),O.direction.transformDirection(_),E++}else if(L.isRectAreaLight){const O=o.rectArea[M];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(_),u.identity(),c.copy(L.matrixWorld),c.premultiply(_),u.extractRotation(c),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(u),O.halfHeight.applyMatrix4(u),M++}else if(L.isPointLight){const O=o.point[S];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(_),S++}else if(L.isHemisphereLight){const O=o.hemi[x];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(_),x++}}}return{setup:d,setupView:h,state:o}}function L_(n,e){const t=new s3(n,e),r=[],o=[];function l(){r.length=0,o.length=0}function c(g){r.push(g)}function u(g){o.push(g)}function d(g){t.setup(r,g)}function h(g){t.setupView(r,g)}return{init:l,state:{lightsArray:r,shadowsArray:o,lights:t},setupLights:d,setupLightsView:h,pushLight:c,pushShadow:u}}function o3(n,e){let t=new WeakMap;function r(l,c=0){const u=t.get(l);let d;return u===void 0?(d=new L_(n,e),t.set(l,[d])):c>=u.length?(d=new L_(n,e),u.push(d)):d=u[c],d}function o(){t=new WeakMap}return{get:r,dispose:o}}class a3 extends ja{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iP,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class l3 extends ja{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const c3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f3(n,e,t){let r=new ap;const o=new Tt,l=new Tt,c=new pn,u=new a3({depthPacking:rP}),d=new l3,h={},p=t.maxTextureSize,g={[Hr]:Nn,[Nn]:Hr,[rr]:rr},v=new Gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:c3,fragmentShader:u3}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const E=new jr;E.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new wi(E,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ox;let _=this.type;this.render=function(U,k,J){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;const C=n.getRenderTarget(),N=n.getActiveCubeFace(),re=n.getActiveMipmapLevel(),ce=n.state;ce.setBlending(Or),ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);const fe=_!==ir&&this.type===ir,H=_===ir&&this.type!==ir;for(let K=0,se=U.length;K<se;K++){const Q=U[K],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const $=B.getFrameExtents();if(o.multiply($),l.copy(B.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(l.x=Math.floor(p/$.x),o.x=l.x*$.x,B.mapSize.x=l.x),o.y>p&&(l.y=Math.floor(p/$.y),o.y=l.y*$.y,B.mapSize.y=l.y)),B.map===null||fe===!0||H===!0){const I=this.type!==ir?{minFilter:Ln,magFilter:Ln}:{};B.map!==null&&B.map.dispose(),B.map=new Es(o.x,o.y,I),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const j=B.getViewportCount();for(let I=0;I<j;I++){const W=B.getViewport(I);c.set(l.x*W.x,l.y*W.y,l.x*W.z,l.y*W.w),ce.viewport(c),B.updateMatrices(Q,I),r=B.getFrustum(),L(k,J,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ir&&R(B,J),B.needsUpdate=!1}_=this.type,x.needsUpdate=!1,n.setRenderTarget(C,N,re)};function R(U,k){const J=e.update(M);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Es(o.x,o.y)),v.uniforms.shadow_pass.value=U.map.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(k,null,J,v,M,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(k,null,J,S,M,null)}function w(U,k,J,C){let N=null;const re=J.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(re!==void 0)N=re;else if(N=J.isPointLight===!0?d:u,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const ce=N.uuid,fe=k.uuid;let H=h[ce];H===void 0&&(H={},h[ce]=H);let K=H[fe];K===void 0&&(K=N.clone(),H[fe]=K,k.addEventListener("dispose",O)),N=K}if(N.visible=k.visible,N.wireframe=k.wireframe,C===ir?N.side=k.shadowSide!==null?k.shadowSide:k.side:N.side=k.shadowSide!==null?k.shadowSide:g[k.side],N.alphaMap=k.alphaMap,N.alphaTest=k.alphaTest,N.map=k.map,N.clipShadows=k.clipShadows,N.clippingPlanes=k.clippingPlanes,N.clipIntersection=k.clipIntersection,N.displacementMap=k.displacementMap,N.displacementScale=k.displacementScale,N.displacementBias=k.displacementBias,N.wireframeLinewidth=k.wireframeLinewidth,N.linewidth=k.linewidth,J.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const ce=n.properties.get(N);ce.light=J}return N}function L(U,k,J,C,N){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&N===ir)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,U.matrixWorld);const fe=e.update(U),H=U.material;if(Array.isArray(H)){const K=fe.groups;for(let se=0,Q=K.length;se<Q;se++){const B=K[se],$=H[B.materialIndex];if($&&$.visible){const j=w(U,$,C,N);U.onBeforeShadow(n,U,k,J,fe,j,B),n.renderBufferDirect(J,null,fe,j,U,B),U.onAfterShadow(n,U,k,J,fe,j,B)}}}else if(H.visible){const K=w(U,H,C,N);U.onBeforeShadow(n,U,k,J,fe,K,null),n.renderBufferDirect(J,null,fe,K,U,null),U.onAfterShadow(n,U,k,J,fe,K,null)}}const ce=U.children;for(let fe=0,H=ce.length;fe<H;fe++)L(ce[fe],k,J,C,N)}function O(U){U.target.removeEventListener("dispose",O);for(const J in h){const C=h[J],N=U.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}}function d3(n,e,t){const r=t.isWebGL2;function o(){let V=!1;const we=new pn;let Re=null;const Qe=new pn(0,0,0,0);return{setMask:function(qe){Re!==qe&&!V&&(n.colorMask(qe,qe,qe,qe),Re=qe)},setLocked:function(qe){V=qe},setClear:function(qe,wt,At,Vt,ln){ln===!0&&(qe*=Vt,wt*=Vt,At*=Vt),we.set(qe,wt,At,Vt),Qe.equals(we)===!1&&(n.clearColor(qe,wt,At,Vt),Qe.copy(we))},reset:function(){V=!1,Re=null,Qe.set(-1,0,0,0)}}}function l(){let V=!1,we=null,Re=null,Qe=null;return{setTest:function(qe){qe?be(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(qe){we!==qe&&!V&&(n.depthMask(qe),we=qe)},setFunc:function(qe){if(Re!==qe){switch(qe){case NR:n.depthFunc(n.NEVER);break;case IR:n.depthFunc(n.ALWAYS);break;case UR:n.depthFunc(n.LESS);break;case Hc:n.depthFunc(n.LEQUAL);break;case FR:n.depthFunc(n.EQUAL);break;case OR:n.depthFunc(n.GEQUAL);break;case kR:n.depthFunc(n.GREATER);break;case BR:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=qe}},setLocked:function(qe){V=qe},setClear:function(qe){Qe!==qe&&(n.clearDepth(qe),Qe=qe)},reset:function(){V=!1,we=null,Re=null,Qe=null}}}function c(){let V=!1,we=null,Re=null,Qe=null,qe=null,wt=null,At=null,Vt=null,ln=null;return{setTest:function(St){V||(St?be(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(St){we!==St&&!V&&(n.stencilMask(St),we=St)},setFunc:function(St,Jt,_n){(Re!==St||Qe!==Jt||qe!==_n)&&(n.stencilFunc(St,Jt,_n),Re=St,Qe=Jt,qe=_n)},setOp:function(St,Jt,_n){(wt!==St||At!==Jt||Vt!==_n)&&(n.stencilOp(St,Jt,_n),wt=St,At=Jt,Vt=_n)},setLocked:function(St){V=St},setClear:function(St){ln!==St&&(n.clearStencil(St),ln=St)},reset:function(){V=!1,we=null,Re=null,Qe=null,qe=null,wt=null,At=null,Vt=null,ln=null}}}const u=new o,d=new l,h=new c,p=new WeakMap,g=new WeakMap;let v={},S={},E=new WeakMap,M=[],x=null,_=!1,R=null,w=null,L=null,O=null,U=null,k=null,J=null,C=new yt(0,0,0),N=0,re=!1,ce=null,fe=null,H=null,K=null,se=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=$>=2);let I=null,W={};const X=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),he=new pn().fromArray(X),Se=new pn().fromArray(ue);function Ee(V,we,Re,Qe){const qe=new Uint8Array(4),wt=n.createTexture();n.bindTexture(V,wt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<Re;At++)r&&(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)?n.texImage3D(we,0,n.RGBA,1,1,Qe,0,n.RGBA,n.UNSIGNED_BYTE,qe):n.texImage2D(we+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,qe);return wt}const Ce={};Ce[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Ce[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),be(n.DEPTH_TEST),d.setFunc(Hc),st(!1),D(h0),be(n.CULL_FACE),Ve(Or);function be(V){v[V]!==!0&&(n.enable(V),v[V]=!0)}function Be(V){v[V]!==!1&&(n.disable(V),v[V]=!1)}function dt(V,we){return S[V]!==we?(n.bindFramebuffer(V,we),S[V]=we,r&&(V===n.DRAW_FRAMEBUFFER&&(S[n.FRAMEBUFFER]=we),V===n.FRAMEBUFFER&&(S[n.DRAW_FRAMEBUFFER]=we)),!0):!1}function ne(V,we){let Re=M,Qe=!1;if(V)if(Re=E.get(we),Re===void 0&&(Re=[],E.set(we,Re)),V.isWebGLMultipleRenderTargets){const qe=V.texture;if(Re.length!==qe.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,At=qe.length;wt<At;wt++)Re[wt]=n.COLOR_ATTACHMENT0+wt;Re.length=qe.length,Qe=!0}}else Re[0]!==n.COLOR_ATTACHMENT0&&(Re[0]=n.COLOR_ATTACHMENT0,Qe=!0);else Re[0]!==n.BACK&&(Re[0]=n.BACK,Qe=!0);Qe&&(t.isWebGL2?n.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function $t(V){return x!==V?(n.useProgram(V),x=V,!0):!1}const je={[gs]:n.FUNC_ADD,[_R]:n.FUNC_SUBTRACT,[yR]:n.FUNC_REVERSE_SUBTRACT};if(r)je[g0]=n.MIN,je[v0]=n.MAX;else{const V=e.get("EXT_blend_minmax");V!==null&&(je[g0]=V.MIN_EXT,je[v0]=V.MAX_EXT)}const nt={[xR]:n.ZERO,[SR]:n.ONE,[MR]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[RR]:n.SRC_ALPHA_SATURATE,[AR]:n.DST_COLOR,[TR]:n.DST_ALPHA,[ER]:n.ONE_MINUS_SRC_COLOR,[ah]:n.ONE_MINUS_SRC_ALPHA,[CR]:n.ONE_MINUS_DST_COLOR,[wR]:n.ONE_MINUS_DST_ALPHA,[PR]:n.CONSTANT_COLOR,[bR]:n.ONE_MINUS_CONSTANT_COLOR,[LR]:n.CONSTANT_ALPHA,[DR]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(V,we,Re,Qe,qe,wt,At,Vt,ln,St){if(V===Or){_===!0&&(Be(n.BLEND),_=!1);return}if(_===!1&&(be(n.BLEND),_=!0),V!==vR){if(V!==R||St!==re){if((w!==gs||U!==gs)&&(n.blendEquation(n.FUNC_ADD),w=gs,U=gs),St)switch(V){case _o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.ONE,n.ONE);break;case p0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case m0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case p0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case m0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}L=null,O=null,k=null,J=null,C.set(0,0,0),N=0,R=V,re=St}return}qe=qe||we,wt=wt||Re,At=At||Qe,(we!==w||qe!==U)&&(n.blendEquationSeparate(je[we],je[qe]),w=we,U=qe),(Re!==L||Qe!==O||wt!==k||At!==J)&&(n.blendFuncSeparate(nt[Re],nt[Qe],nt[wt],nt[At]),L=Re,O=Qe,k=wt,J=At),(Vt.equals(C)===!1||ln!==N)&&(n.blendColor(Vt.r,Vt.g,Vt.b,ln),C.copy(Vt),N=ln),R=V,re=!1}function Pt(V,we){V.side===rr?Be(n.CULL_FACE):be(n.CULL_FACE);let Re=V.side===Nn;we&&(Re=!Re),st(Re),V.blending===_o&&V.transparent===!1?Ve(Or):Ve(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),d.setFunc(V.depthFunc),d.setTest(V.depthTest),d.setMask(V.depthWrite),u.setMask(V.colorWrite);const Qe=V.stencilWrite;h.setTest(Qe),Qe&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(V){ce!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),ce=V)}function D(V){V!==pR?(be(n.CULL_FACE),V!==fe&&(V===h0?n.cullFace(n.BACK):V===mR?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),fe=V}function A(V){V!==H&&(B&&n.lineWidth(V),H=V)}function ee(V,we,Re){V?(be(n.POLYGON_OFFSET_FILL),(K!==we||se!==Re)&&(n.polygonOffset(we,Re),K=we,se=Re)):Be(n.POLYGON_OFFSET_FILL)}function ye(V){V?be(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function ve(V){V===void 0&&(V=n.TEXTURE0+Q-1),I!==V&&(n.activeTexture(V),I=V)}function xe(V,we,Re){Re===void 0&&(I===null?Re=n.TEXTURE0+Q-1:Re=I);let Qe=W[Re];Qe===void 0&&(Qe={type:void 0,texture:void 0},W[Re]=Qe),(Qe.type!==V||Qe.texture!==we)&&(I!==Re&&(n.activeTexture(Re),I=Re),n.bindTexture(V,we||Ce[V]),Qe.type=V,Qe.texture=we)}function He(){const V=W[I];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xe(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(V){he.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),he.copy(V))}function vt(V){Se.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Se.copy(V))}function bt(V,we){let Re=g.get(we);Re===void 0&&(Re=new WeakMap,g.set(we,Re));let Qe=Re.get(V);Qe===void 0&&(Qe=n.getUniformBlockIndex(we,V.name),Re.set(V,Qe))}function at(V,we){const Qe=g.get(we).get(V);p.get(we)!==Qe&&(n.uniformBlockBinding(we,Qe,V.__bindingPointIndex),p.set(we,Qe))}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),r===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),v={},I=null,W={},S={},E=new WeakMap,M=[],x=null,_=!1,R=null,w=null,L=null,O=null,U=null,k=null,J=null,C=new yt(0,0,0),N=0,re=!1,ce=null,fe=null,H=null,K=null,se=null,he.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:be,disable:Be,bindFramebuffer:dt,drawBuffers:ne,useProgram:$t,setBlending:Ve,setMaterial:Pt,setFlipSided:st,setCullFace:D,setLineWidth:A,setPolygonOffset:ee,setScissorTest:ye,activeTexture:ve,bindTexture:xe,unbindTexture:He,compressedTexImage2D:Pe,compressedTexImage3D:Ue,texImage2D:We,texImage3D:Oe,updateUBOMapping:bt,uniformBlockBinding:at,texStorage2D:ft,texStorage3D:et,texSubImage2D:Xe,texSubImage3D:ot,compressedTexSubImage2D:ge,compressedTexSubImage3D:mt,scissor:it,viewport:vt,reset:Te}}function h3(n,e,t,r,o,l,c){const u=o.isWebGL2,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new WeakMap;let g;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,A){return S?new OffscreenCanvas(D,A):Ua("canvas")}function M(D,A,ee,ye){let ve=1;if((D.width>ye||D.height>ye)&&(ve=ye/Math.max(D.width,D.height)),ve<1||A===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){const xe=A?ph:Math.floor,He=xe(ve*D.width),Pe=xe(ve*D.height);g===void 0&&(g=E(He,Pe));const Ue=ee?E(He,Pe):g;return Ue.width=He,Ue.height=Pe,Ue.getContext("2d").drawImage(D,0,0,He,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+He+"x"+Pe+")."),Ue}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function x(D){return q0(D.width)&&q0(D.height)}function _(D){return u?!1:D.wrapS!==Ei||D.wrapT!==Ei||D.minFilter!==Ln&&D.minFilter!==li}function R(D,A){return D.generateMipmaps&&A&&D.minFilter!==Ln&&D.minFilter!==li}function w(D){n.generateMipmap(D)}function L(D,A,ee,ye,ve=!1){if(u===!1)return A;if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe=A;if(A===n.RED&&(ee===n.FLOAT&&(xe=n.R32F),ee===n.HALF_FLOAT&&(xe=n.R16F),ee===n.UNSIGNED_BYTE&&(xe=n.R8)),A===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(xe=n.R8UI),ee===n.UNSIGNED_SHORT&&(xe=n.R16UI),ee===n.UNSIGNED_INT&&(xe=n.R32UI),ee===n.BYTE&&(xe=n.R8I),ee===n.SHORT&&(xe=n.R16I),ee===n.INT&&(xe=n.R32I)),A===n.RG&&(ee===n.FLOAT&&(xe=n.RG32F),ee===n.HALF_FLOAT&&(xe=n.RG16F),ee===n.UNSIGNED_BYTE&&(xe=n.RG8)),A===n.RGBA){const He=ve?Gc:Rt.getTransfer(ye);ee===n.FLOAT&&(xe=n.RGBA32F),ee===n.HALF_FLOAT&&(xe=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(xe=He===Ut?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function O(D,A,ee){return R(D,ee)===!0||D.isFramebufferTexture&&D.minFilter!==Ln&&D.minFilter!==li?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function U(D){return D===Ln||D===_0||D===ad?n.NEAREST:n.LINEAR}function k(D){const A=D.target;A.removeEventListener("dispose",k),C(A),A.isVideoTexture&&p.delete(A)}function J(D){const A=D.target;A.removeEventListener("dispose",J),re(A)}function C(D){const A=r.get(D);if(A.__webglInit===void 0)return;const ee=D.source,ye=v.get(ee);if(ye){const ve=ye[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&N(D),Object.keys(ye).length===0&&v.delete(ee)}r.remove(D)}function N(D){const A=r.get(D);n.deleteTexture(A.__webglTexture);const ee=D.source,ye=v.get(ee);delete ye[A.__cacheKey],c.memory.textures--}function re(D){const A=D.texture,ee=r.get(D),ye=r.get(A);if(ye.__webglTexture!==void 0&&(n.deleteTexture(ye.__webglTexture),c.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(ee.__webglFramebuffer[ve]))for(let xe=0;xe<ee.__webglFramebuffer[ve].length;xe++)n.deleteFramebuffer(ee.__webglFramebuffer[ve][xe]);else n.deleteFramebuffer(ee.__webglFramebuffer[ve]);ee.__webglDepthbuffer&&n.deleteRenderbuffer(ee.__webglDepthbuffer[ve])}else{if(Array.isArray(ee.__webglFramebuffer))for(let ve=0;ve<ee.__webglFramebuffer.length;ve++)n.deleteFramebuffer(ee.__webglFramebuffer[ve]);else n.deleteFramebuffer(ee.__webglFramebuffer);if(ee.__webglDepthbuffer&&n.deleteRenderbuffer(ee.__webglDepthbuffer),ee.__webglMultisampledFramebuffer&&n.deleteFramebuffer(ee.__webglMultisampledFramebuffer),ee.__webglColorRenderbuffer)for(let ve=0;ve<ee.__webglColorRenderbuffer.length;ve++)ee.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(ee.__webglColorRenderbuffer[ve]);ee.__webglDepthRenderbuffer&&n.deleteRenderbuffer(ee.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let ve=0,xe=A.length;ve<xe;ve++){const He=r.get(A[ve]);He.__webglTexture&&(n.deleteTexture(He.__webglTexture),c.memory.textures--),r.remove(A[ve])}r.remove(A),r.remove(D)}let ce=0;function fe(){ce=0}function H(){const D=ce;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),ce+=1,D}function K(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function se(D,A){const ee=r.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const ye=D.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(ee,D,A);return}}t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+A)}function Q(D,A){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){he(ee,D,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+A)}function B(D,A){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){he(ee,D,A);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+A)}function $(D,A){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){Se(ee,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+A)}const j={[uh]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},I={[Ln]:n.NEAREST,[_0]:n.NEAREST_MIPMAP_NEAREST,[ad]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[YR]:n.LINEAR_MIPMAP_NEAREST,[Na]:n.LINEAR_MIPMAP_LINEAR},W={[oP]:n.NEVER,[dP]:n.ALWAYS,[aP]:n.LESS,[Yx]:n.LEQUAL,[lP]:n.EQUAL,[fP]:n.GEQUAL,[cP]:n.GREATER,[uP]:n.NOTEQUAL};function X(D,A,ee){if(ee?(n.texParameteri(D,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,j[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,I[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,I[A.minFilter])):(n.texParameteri(D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==Ei||A.wrapT!==Ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(D,n.TEXTURE_MAG_FILTER,U(A.magFilter)),n.texParameteri(D,n.TEXTURE_MIN_FILTER,U(A.minFilter)),A.minFilter!==Ln&&A.minFilter!==li&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ye=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Ln||A.minFilter!==ad&&A.minFilter!==Na||A.type===Fr&&e.has("OES_texture_float_linear")===!1||u===!1&&A.type===Ia&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||r.get(A).__currentAnisotropy)&&(n.texParameterf(D,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy)}}function ue(D,A){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",k));const ye=A.source;let ve=v.get(ye);ve===void 0&&(ve={},v.set(ye,ve));const xe=K(A);if(xe!==D.__cacheKey){ve[xe]===void 0&&(ve[xe]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),ve[xe].usedTimes++;const He=ve[D.__cacheKey];He!==void 0&&(ve[D.__cacheKey].usedTimes--,He.usedTimes===0&&N(A)),D.__cacheKey=xe,D.__webglTexture=ve[xe].texture}return ee}function he(D,A,ee){let ye=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=n.TEXTURE_3D);const ve=ue(D,A),xe=A.source;t.bindTexture(ye,D.__webglTexture,n.TEXTURE0+ee);const He=r.get(xe);if(xe.version!==He.__version||ve===!0){t.activeTexture(n.TEXTURE0+ee);const Pe=Rt.getPrimaries(Rt.workingColorSpace),Ue=A.colorSpace===ui?null:Rt.getPrimaries(A.colorSpace),Xe=A.colorSpace===ui||Pe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const ot=_(A)&&x(A.image)===!1;let ge=M(A.image,ot,!1,o.maxTextureSize);ge=st(A,ge);const mt=x(ge)||u,ft=l.convert(A.format,A.colorSpace);let et=l.convert(A.type),We=L(A.internalFormat,ft,et,A.colorSpace,A.isVideoTexture);X(ye,A,mt);let Oe;const it=A.mipmaps,vt=u&&A.isVideoTexture!==!0&&We!==jx,bt=He.__version===void 0||ve===!0,at=O(A,ge,mt);if(A.isDepthTexture)We=n.DEPTH_COMPONENT,u?A.type===Fr?We=n.DEPTH_COMPONENT32F:A.type===Ur?We=n.DEPTH_COMPONENT24:A.type===xs?We=n.DEPTH24_STENCIL8:We=n.DEPTH_COMPONENT16:A.type===Fr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ss&&We===n.DEPTH_COMPONENT&&A.type!==rp&&A.type!==Ur&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ur,et=l.convert(A.type)),A.format===wo&&We===n.DEPTH_COMPONENT&&(We=n.DEPTH_STENCIL,A.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=xs,et=l.convert(A.type))),bt&&(vt?t.texStorage2D(n.TEXTURE_2D,1,We,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,We,ge.width,ge.height,0,ft,et,null));else if(A.isDataTexture)if(it.length>0&&mt){vt&&bt&&t.texStorage2D(n.TEXTURE_2D,at,We,it[0].width,it[0].height);for(let Te=0,V=it.length;Te<V;Te++)Oe=it[Te],vt?t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Oe.width,Oe.height,ft,et,Oe.data):t.texImage2D(n.TEXTURE_2D,Te,We,Oe.width,Oe.height,0,ft,et,Oe.data);A.generateMipmaps=!1}else vt?(bt&&t.texStorage2D(n.TEXTURE_2D,at,We,ge.width,ge.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,ft,et,ge.data)):t.texImage2D(n.TEXTURE_2D,0,We,ge.width,ge.height,0,ft,et,ge.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){vt&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,We,it[0].width,it[0].height,ge.depth);for(let Te=0,V=it.length;Te<V;Te++)Oe=it[Te],A.format!==Ti?ft!==null?vt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Oe.width,Oe.height,ge.depth,ft,Oe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,We,Oe.width,Oe.height,ge.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Oe.width,Oe.height,ge.depth,ft,et,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,We,Oe.width,Oe.height,ge.depth,0,ft,et,Oe.data)}else{vt&&bt&&t.texStorage2D(n.TEXTURE_2D,at,We,it[0].width,it[0].height);for(let Te=0,V=it.length;Te<V;Te++)Oe=it[Te],A.format!==Ti?ft!==null?vt?t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Oe.width,Oe.height,ft,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,We,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Oe.width,Oe.height,ft,et,Oe.data):t.texImage2D(n.TEXTURE_2D,Te,We,Oe.width,Oe.height,0,ft,et,Oe.data)}else if(A.isDataArrayTexture)vt?(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,We,ge.width,ge.height,ge.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,ft,et,ge.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,ge.width,ge.height,ge.depth,0,ft,et,ge.data);else if(A.isData3DTexture)vt?(bt&&t.texStorage3D(n.TEXTURE_3D,at,We,ge.width,ge.height,ge.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,ft,et,ge.data)):t.texImage3D(n.TEXTURE_3D,0,We,ge.width,ge.height,ge.depth,0,ft,et,ge.data);else if(A.isFramebufferTexture){if(bt)if(vt)t.texStorage2D(n.TEXTURE_2D,at,We,ge.width,ge.height);else{let Te=ge.width,V=ge.height;for(let we=0;we<at;we++)t.texImage2D(n.TEXTURE_2D,we,We,Te,V,0,ft,et,null),Te>>=1,V>>=1}}else if(it.length>0&&mt){vt&&bt&&t.texStorage2D(n.TEXTURE_2D,at,We,it[0].width,it[0].height);for(let Te=0,V=it.length;Te<V;Te++)Oe=it[Te],vt?t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ft,et,Oe):t.texImage2D(n.TEXTURE_2D,Te,We,ft,et,Oe);A.generateMipmaps=!1}else vt?(bt&&t.texStorage2D(n.TEXTURE_2D,at,We,ge.width,ge.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,et,ge)):t.texImage2D(n.TEXTURE_2D,0,We,ft,et,ge);R(A,mt)&&w(ye),He.__version=xe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Se(D,A,ee){if(A.image.length!==6)return;const ye=ue(D,A),ve=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ee);const xe=r.get(ve);if(ve.version!==xe.__version||ye===!0){t.activeTexture(n.TEXTURE0+ee);const He=Rt.getPrimaries(Rt.workingColorSpace),Pe=A.colorSpace===ui?null:Rt.getPrimaries(A.colorSpace),Ue=A.colorSpace===ui||He===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Xe=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let Te=0;Te<6;Te++)!Xe&&!ot?ge[Te]=M(A.image[Te],!1,!0,o.maxCubemapSize):ge[Te]=ot?A.image[Te].image:A.image[Te],ge[Te]=st(A,ge[Te]);const mt=ge[0],ft=x(mt)||u,et=l.convert(A.format,A.colorSpace),We=l.convert(A.type),Oe=L(A.internalFormat,et,We,A.colorSpace),it=u&&A.isVideoTexture!==!0,vt=xe.__version===void 0||ye===!0;let bt=O(A,mt,ft);X(n.TEXTURE_CUBE_MAP,A,ft);let at;if(Xe){it&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Oe,mt.width,mt.height);for(let Te=0;Te<6;Te++){at=ge[Te].mipmaps;for(let V=0;V<at.length;V++){const we=at[V];A.format!==Ti?et!==null?it?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V,0,0,we.width,we.height,et,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V,0,0,we.width,we.height,et,We,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V,Oe,we.width,we.height,0,et,We,we.data)}}}else{at=A.mipmaps,it&&vt&&(at.length>0&&bt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Oe,ge[0].width,ge[0].height));for(let Te=0;Te<6;Te++)if(ot){it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge[Te].width,ge[Te].height,et,We,ge[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Oe,ge[Te].width,ge[Te].height,0,et,We,ge[Te].data);for(let V=0;V<at.length;V++){const Re=at[V].image[Te].image;it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V+1,0,0,Re.width,Re.height,et,We,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V+1,Oe,Re.width,Re.height,0,et,We,Re.data)}}else{it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,et,We,ge[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Oe,et,We,ge[Te]);for(let V=0;V<at.length;V++){const we=at[V];it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V+1,0,0,et,We,we.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,V+1,Oe,et,We,we.image[Te])}}}R(A,ft)&&w(n.TEXTURE_CUBE_MAP),xe.__version=ve.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ee(D,A,ee,ye,ve,xe){const He=l.convert(ee.format,ee.colorSpace),Pe=l.convert(ee.type),Ue=L(ee.internalFormat,He,Pe,ee.colorSpace);if(!r.get(A).__hasExternalTextures){const ot=Math.max(1,A.width>>xe),ge=Math.max(1,A.height>>xe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,xe,Ue,ot,ge,A.depth,0,He,Pe,null):t.texImage2D(ve,xe,Ue,ot,ge,0,He,Pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ve(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ve,r.get(ee).__webglTexture,0,nt(A)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,ve,r.get(ee).__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(D,A,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer&&!A.stencilBuffer){let ye=u===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(ee||Ve(A)){const ve=A.depthTexture;ve&&ve.isDepthTexture&&(ve.type===Fr?ye=n.DEPTH_COMPONENT32F:ve.type===Ur&&(ye=n.DEPTH_COMPONENT24));const xe=nt(A);Ve(A)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ye,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ye,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,ye,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,D)}else if(A.depthBuffer&&A.stencilBuffer){const ye=nt(A);ee&&Ve(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,n.DEPTH24_STENCIL8,A.width,A.height):Ve(A)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,D)}else{const ye=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ve=0;ve<ye.length;ve++){const xe=ye[ve],He=l.convert(xe.format,xe.colorSpace),Pe=l.convert(xe.type),Ue=L(xe.internalFormat,He,Pe,xe.colorSpace),Xe=nt(A);ee&&Ve(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ue,A.width,A.height):Ve(A)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,Ue,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),se(A.depthTexture,0);const ye=r.get(A.depthTexture).__webglTexture,ve=nt(A);if(A.depthTexture.format===Ss)Ve(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ye,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ye,0);else if(A.depthTexture.format===wo)Ve(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ye,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Be(D){const A=r.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");be(A.__webglFramebuffer,D)}else if(ee){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]=n.createRenderbuffer(),Ce(A.__webglDepthbuffer[ye],D,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),Ce(A.__webglDepthbuffer,D,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(D,A,ee){const ye=r.get(D);A!==void 0&&Ee(ye.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Be(D)}function ne(D){const A=D.texture,ee=r.get(D),ye=r.get(A);D.addEventListener("dispose",J),D.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=A.version,c.memory.textures++);const ve=D.isWebGLCubeRenderTarget===!0,xe=D.isWebGLMultipleRenderTargets===!0,He=x(D)||u;if(ve){ee.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(u&&A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[Pe]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)ee.__webglFramebuffer[Pe][Ue]=n.createFramebuffer()}else ee.__webglFramebuffer[Pe]=n.createFramebuffer()}else{if(u&&A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)ee.__webglFramebuffer[Pe]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(xe)if(o.drawBuffers){const Pe=D.texture;for(let Ue=0,Xe=Pe.length;Ue<Xe;Ue++){const ot=r.get(Pe[Ue]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),c.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(u&&D.samples>0&&Ve(D)===!1){const Pe=xe?A:[A];ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Pe.length;Ue++){const Xe=Pe[Ue];ee.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue]);const ot=l.convert(Xe.format,Xe.colorSpace),ge=l.convert(Xe.type),mt=L(Xe.internalFormat,ot,ge,Xe.colorSpace,D.isXRRenderTarget===!0),ft=nt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,mt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),X(n.TEXTURE_CUBE_MAP,A,He);for(let Pe=0;Pe<6;Pe++)if(u&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Ee(ee.__webglFramebuffer[Pe][Ue],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue);else Ee(ee.__webglFramebuffer[Pe],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);R(A,He)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){const Pe=D.texture;for(let Ue=0,Xe=Pe.length;Ue<Xe;Ue++){const ot=Pe[Ue],ge=r.get(ot);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),X(n.TEXTURE_2D,ot,He),Ee(ee.__webglFramebuffer,D,ot,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),R(ot,He)&&w(n.TEXTURE_2D)}t.unbindTexture()}else{let Pe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(u?Pe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Pe,ye.__webglTexture),X(Pe,A,He),u&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Ee(ee.__webglFramebuffer[Ue],D,A,n.COLOR_ATTACHMENT0,Pe,Ue);else Ee(ee.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,Pe,0);R(A,He)&&w(Pe),t.unbindTexture()}D.depthBuffer&&Be(D)}function $t(D){const A=x(D)||u,ee=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ye=0,ve=ee.length;ye<ve;ye++){const xe=ee[ye];if(R(xe,A)){const He=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Pe=r.get(xe).__webglTexture;t.bindTexture(He,Pe),w(He),t.unbindTexture()}}}function je(D){if(u&&D.samples>0&&Ve(D)===!1){const A=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],ee=D.width,ye=D.height;let ve=n.COLOR_BUFFER_BIT;const xe=[],He=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=r.get(D),Ue=D.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Xe=0;Xe<A.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Xe=0;Xe<A.length;Xe++){xe.push(n.COLOR_ATTACHMENT0+Xe),D.depthBuffer&&xe.push(He);const ot=Pe.__ignoreDepthValues!==void 0?Pe.__ignoreDepthValues:!1;if(ot===!1&&(D.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Ue&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Xe]),ot===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[He]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[He])),Ue){const ge=r.get(A[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,ee,ye,0,0,ee,ye,ve,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let Xe=0;Xe<A.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Xe]);const ot=r.get(A[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,ot,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}}function nt(D){return Math.min(o.maxSamples,D.samples)}function Ve(D){const A=r.get(D);return u&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(D){const A=c.render.frame;p.get(D)!==A&&(p.set(D,A),D.update())}function st(D,A){const ee=D.colorSpace,ye=D.format,ve=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===dh||ee!==or&&ee!==ui&&(Rt.getTransfer(ee)===Ut?u===!1?e.has("EXT_sRGB")===!0&&ye===Ti?(D.format=dh,D.minFilter=li,D.generateMipmaps=!1):A=Kx.sRGBToLinear(A):(ye!==Ti||ve!==Br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),A}this.allocateTextureUnit=H,this.resetTextureUnits=fe,this.setTexture2D=se,this.setTexture2DArray=Q,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=dt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ve}function p3(n,e,t){const r=t.isWebGL2;function o(l,c=ui){let u;const d=Rt.getTransfer(c);if(l===Br)return n.UNSIGNED_BYTE;if(l===zx)return n.UNSIGNED_SHORT_4_4_4_4;if(l===Vx)return n.UNSIGNED_SHORT_5_5_5_1;if(l===$R)return n.BYTE;if(l===KR)return n.SHORT;if(l===rp)return n.UNSIGNED_SHORT;if(l===Bx)return n.INT;if(l===Ur)return n.UNSIGNED_INT;if(l===Fr)return n.FLOAT;if(l===Ia)return r?n.HALF_FLOAT:(u=e.get("OES_texture_half_float"),u!==null?u.HALF_FLOAT_OES:null);if(l===ZR)return n.ALPHA;if(l===Ti)return n.RGBA;if(l===QR)return n.LUMINANCE;if(l===JR)return n.LUMINANCE_ALPHA;if(l===Ss)return n.DEPTH_COMPONENT;if(l===wo)return n.DEPTH_STENCIL;if(l===dh)return u=e.get("EXT_sRGB"),u!==null?u.SRGB_ALPHA_EXT:null;if(l===eP)return n.RED;if(l===Hx)return n.RED_INTEGER;if(l===tP)return n.RG;if(l===Gx)return n.RG_INTEGER;if(l===Wx)return n.RGBA_INTEGER;if(l===ld||l===cd||l===ud||l===fd)if(d===Ut)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(l===ld)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===cd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===ud)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===fd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(l===ld)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===cd)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===ud)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===fd)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===y0||l===x0||l===S0||l===M0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(l===y0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===x0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===S0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===M0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===jx)return u=e.get("WEBGL_compressed_texture_etc1"),u!==null?u.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===E0||l===T0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(l===E0)return d===Ut?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(l===T0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===w0||l===A0||l===C0||l===R0||l===P0||l===b0||l===L0||l===D0||l===N0||l===I0||l===U0||l===F0||l===O0||l===k0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(l===w0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===A0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===C0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===R0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===P0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===b0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===L0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===D0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===N0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===I0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===U0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===F0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===O0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===k0)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===dd||l===B0||l===z0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(l===dd)return d===Ut?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===B0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===z0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===nP||l===V0||l===H0||l===G0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(l===dd)return u.COMPRESSED_RED_RGTC1_EXT;if(l===V0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===H0)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===G0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===xs?r?n.UNSIGNED_INT_24_8:(u=e.get("WEBGL_depth_texture"),u!==null?u.UNSIGNED_INT_24_8_WEBGL:null):n[l]!==void 0?n[l]:null}return{convert:o}}class m3 extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Sa extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g3={type:"move"};class Od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,r),_=this._getHandJoint(h,M);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}const p=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=p.position.distanceTo(g.position),S=.02,E=.005;h.inputState.pinching&&v>S+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=S-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(g3)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Sa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class v3 extends Po{constructor(e,t){super();const r=this;let o=null,l=1,c=null,u="local-floor",d=1,h=null,p=null,g=null,v=null,S=null,E=null;const M=t.getContextAttributes();let x=null,_=null;const R=[],w=[],L=new Tt;let O=null;const U=new ci;U.layers.enable(1),U.viewport=new pn;const k=new ci;k.layers.enable(2),k.viewport=new pn;const J=[U,k],C=new m3;C.layers.enable(1),C.layers.enable(2);let N=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=R[X];return ue===void 0&&(ue=new Od,R[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=R[X];return ue===void 0&&(ue=new Od,R[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=R[X];return ue===void 0&&(ue=new Od,R[X]=ue),ue.getHandSpace()};function ce(X){const ue=w.indexOf(X.inputSource);if(ue===-1)return;const he=R[ue];he!==void 0&&(he.update(X.inputSource,X.frame,h||c),he.dispatchEvent({type:X.type,data:X.inputSource}))}function fe(){o.removeEventListener("select",ce),o.removeEventListener("selectstart",ce),o.removeEventListener("selectend",ce),o.removeEventListener("squeeze",ce),o.removeEventListener("squeezestart",ce),o.removeEventListener("squeezeend",ce),o.removeEventListener("end",fe),o.removeEventListener("inputsourceschange",H);for(let X=0;X<R.length;X++){const ue=w[X];ue!==null&&(w[X]=null,R[X].disconnect(ue))}N=null,re=null,e.setRenderTarget(x),S=null,v=null,g=null,o=null,_=null,W.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){l=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(X){if(o=X,o!==null){if(x=e.getRenderTarget(),o.addEventListener("select",ce),o.addEventListener("selectstart",ce),o.addEventListener("selectend",ce),o.addEventListener("squeeze",ce),o.addEventListener("squeezestart",ce),o.addEventListener("squeezeend",ce),o.addEventListener("end",fe),o.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(L),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ue={antialias:o.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,ue),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),_=new Es(S.framebufferWidth,S.framebufferHeight,{format:Ti,type:Br,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ue=null,he=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?wo:Ss,he=M.stencil?xs:Ur);const Ee={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Ee),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),_=new Es(v.textureWidth,v.textureHeight,{format:Ti,type:Br,depthTexture:new cS(v.textureWidth,v.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0});const Ce=e.properties.get(_);Ce.__ignoreDepthValues=v.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(u),W.setContext(o),W.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode};function H(X){for(let ue=0;ue<X.removed.length;ue++){const he=X.removed[ue],Se=w.indexOf(he);Se>=0&&(w[Se]=null,R[Se].disconnect(he))}for(let ue=0;ue<X.added.length;ue++){const he=X.added[ue];let Se=w.indexOf(he);if(Se===-1){for(let Ce=0;Ce<R.length;Ce++)if(Ce>=w.length){w.push(he),Se=Ce;break}else if(w[Ce]===null){w[Ce]=he,Se=Ce;break}if(Se===-1)break}const Ee=R[Se];Ee&&Ee.connect(he)}}const K=new ae,se=new ae;function Q(X,ue,he){K.setFromMatrixPosition(ue.matrixWorld),se.setFromMatrixPosition(he.matrixWorld);const Se=K.distanceTo(se),Ee=ue.projectionMatrix.elements,Ce=he.projectionMatrix.elements,be=Ee[14]/(Ee[10]-1),Be=Ee[14]/(Ee[10]+1),dt=(Ee[9]+1)/Ee[5],ne=(Ee[9]-1)/Ee[5],$t=(Ee[8]-1)/Ee[0],je=(Ce[8]+1)/Ce[0],nt=be*$t,Ve=be*je,Pt=Se/(-$t+je),st=Pt*-$t;ue.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(st),X.translateZ(Pt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const D=be+Pt,A=Be+Pt,ee=nt-st,ye=Ve+(Se-st),ve=dt*Be/A*D,xe=ne*Be/A*D;X.projectionMatrix.makePerspective(ee,ye,ve,xe,D,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function B(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(o===null)return;C.near=k.near=U.near=X.near,C.far=k.far=U.far=X.far,(N!==C.near||re!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,re=C.far);const ue=X.parent,he=C.cameras;B(C,ue);for(let Se=0;Se<he.length;Se++)B(he[Se],ue);he.length===2?Q(C,U,k):C.projectionMatrix.copy(U.projectionMatrix),$(X,C,ue)};function $(X,ue,he){he===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=hh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&S===null))return d},this.setFoveation=function(X){d=X,v!==null&&(v.fixedFoveation=X),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=X)};let j=null;function I(X,ue){if(p=ue.getViewerPose(h||c),E=ue,p!==null){const he=p.views;S!==null&&(e.setRenderTargetFramebuffer(_,S.framebuffer),e.setRenderTarget(_));let Se=!1;he.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let Ee=0;Ee<he.length;Ee++){const Ce=he[Ee];let be=null;if(S!==null)be=S.getViewport(Ce);else{const dt=g.getViewSubImage(v,Ce);be=dt.viewport,Ee===0&&(e.setRenderTargetTextures(_,dt.colorTexture,v.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(_))}let Be=J[Ee];Be===void 0&&(Be=new ci,Be.layers.enable(Ee),Be.viewport=new pn,J[Ee]=Be),Be.matrix.fromArray(Ce.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ce.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(be.x,be.y,be.width,be.height),Ee===0&&(C.matrix.copy(Be.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(Be)}}for(let he=0;he<R.length;he++){const Se=w[he],Ee=R[he];Se!==null&&Ee!==void 0&&Ee.update(Se,ue,h||c)}j&&j(X,ue),ue.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ue}),E=null}const W=new aS;W.setAnimationLoop(I),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}}function _3(n,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function r(x,_){_.color.getRGB(x.fogColor.value,rS(n)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function o(x,_,R,w,L){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(x,_):_.isMeshToonMaterial?(l(x,_),g(x,_)):_.isMeshPhongMaterial?(l(x,_),p(x,_)):_.isMeshStandardMaterial?(l(x,_),v(x,_),_.isMeshPhysicalMaterial&&S(x,_,L)):_.isMeshMatcapMaterial?(l(x,_),E(x,_)):_.isMeshDepthMaterial?l(x,_):_.isMeshDistanceMaterial?(l(x,_),M(x,_)):_.isMeshNormalMaterial?l(x,_):_.isLineBasicMaterial?(c(x,_),_.isLineDashedMaterial&&u(x,_)):_.isPointsMaterial?d(x,_,R,w):_.isSpriteMaterial?h(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Nn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Nn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);const R=e.get(_).envMap;if(R&&(x.envMap.value=R,x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap){x.lightMap.value=_.lightMap;const w=n._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=_.lightMapIntensity*w,t(_.lightMap,x.lightMapTransform)}_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function u(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function d(x,_,R,w){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*R,x.scale.value=w*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function p(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function g(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function v(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),e.get(_).envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function S(x,_,R){x.ior.value=_.ior,_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&x.clearcoatNormalScale.value.negate())),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=R.texture,x.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,_){_.matcap&&(x.matcap.value=_.matcap)}function M(x,_){const R=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(R.matrixWorld),x.nearDistance.value=R.shadow.camera.near,x.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function y3(n,e,t,r){let o={},l={},c=[];const u=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function d(R,w){const L=w.program;r.uniformBlockBinding(R,L)}function h(R,w){let L=o[R.id];L===void 0&&(E(R),L=p(R),o[R.id]=L,R.addEventListener("dispose",x));const O=w.program;r.updateUBOMapping(R,O);const U=e.render.frame;l[R.id]!==U&&(v(R),l[R.id]=U)}function p(R){const w=g();R.__bindingPointIndex=w;const L=n.createBuffer(),O=R.__size,U=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,O,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,L),L}function g(){for(let R=0;R<u;R++)if(c.indexOf(R)===-1)return c.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(R){const w=o[R.id],L=R.uniforms,O=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let U=0,k=L.length;U<k;U++){const J=Array.isArray(L[U])?L[U]:[L[U]];for(let C=0,N=J.length;C<N;C++){const re=J[C];if(S(re,U,C,O)===!0){const ce=re.__offset,fe=Array.isArray(re.value)?re.value:[re.value];let H=0;for(let K=0;K<fe.length;K++){const se=fe[K],Q=M(se);typeof se=="number"||typeof se=="boolean"?(re.__data[0]=se,n.bufferSubData(n.UNIFORM_BUFFER,ce+H,re.__data)):se.isMatrix3?(re.__data[0]=se.elements[0],re.__data[1]=se.elements[1],re.__data[2]=se.elements[2],re.__data[3]=0,re.__data[4]=se.elements[3],re.__data[5]=se.elements[4],re.__data[6]=se.elements[5],re.__data[7]=0,re.__data[8]=se.elements[6],re.__data[9]=se.elements[7],re.__data[10]=se.elements[8],re.__data[11]=0):(se.toArray(re.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ce,re.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function S(R,w,L,O){const U=R.value,k=w+"_"+L;if(O[k]===void 0)return typeof U=="number"||typeof U=="boolean"?O[k]=U:O[k]=U.clone(),!0;{const J=O[k];if(typeof U=="number"||typeof U=="boolean"){if(J!==U)return O[k]=U,!0}else if(J.equals(U)===!1)return J.copy(U),!0}return!1}function E(R){const w=R.uniforms;let L=0;const O=16;for(let k=0,J=w.length;k<J;k++){const C=Array.isArray(w[k])?w[k]:[w[k]];for(let N=0,re=C.length;N<re;N++){const ce=C[N],fe=Array.isArray(ce.value)?ce.value:[ce.value];for(let H=0,K=fe.length;H<K;H++){const se=fe[H],Q=M(se),B=L%O;B!==0&&O-B<Q.boundary&&(L+=O-B),ce.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=L,L+=Q.storage}}}const U=L%O;return U>0&&(L+=O-U),R.__size=L,R.__cache={},this}function M(R){const w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function x(R){const w=R.target;w.removeEventListener("dispose",x);const L=c.indexOf(w.__bindingPointIndex);c.splice(L,1),n.deleteBuffer(o[w.id]),delete o[w.id],delete l[w.id]}function _(){for(const R in o)n.deleteBuffer(o[R]);c=[],o={},l={}}return{bind:d,update:h,dispose:_}}class mS{constructor(e={}){const{canvas:t=pP(),context:r=null,depth:o=!0,stencil:l=!0,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let v;r!==null?v=r.getContextAttributes().alpha:v=c;const S=new Uint32Array(4),E=new Int32Array(4);let M=null,x=null;const _=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this._useLegacyLights=!1,this.toneMapping=kr,this.toneMappingExposure=1;const w=this;let L=!1,O=0,U=0,k=null,J=-1,C=null;const N=new pn,re=new pn;let ce=null;const fe=new yt(0);let H=0,K=t.width,se=t.height,Q=1,B=null,$=null;const j=new pn(0,0,K,se),I=new pn(0,0,K,se);let W=!1;const X=new ap;let ue=!1,he=!1,Se=null;const Ee=new sn,Ce=new Tt,be=new ae,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function dt(){return k===null?Q:1}let ne=r;function $t(b,Y){for(let oe=0;oe<b.length;oe++){const le=b[oe],ie=t.getContext(le,Y);if(ie!==null)return ie}return null}try{const b={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${np}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",we,!1),ne===null){const Y=["webgl2","webgl","experimental-webgl"];if(w.isWebGL1Renderer===!0&&Y.shift(),ne=$t(Y,b),ne===null)throw $t(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let je,nt,Ve,Pt,st,D,A,ee,ye,ve,xe,He,Pe,Ue,Xe,ot,ge,mt,ft,et,We,Oe,it,vt;function bt(){je=new PL(ne),nt=new EL(ne,je,e),je.init(nt),Oe=new p3(ne,je,nt),Ve=new d3(ne,je,nt),Pt=new DL(ne),st=new QD,D=new h3(ne,je,Ve,st,nt,Oe,Pt),A=new wL(w),ee=new RL(w),ye=new zP(ne,nt),it=new SL(ne,je,ye,nt),ve=new bL(ne,ye,Pt,it),xe=new FL(ne,ve,ye,Pt),ft=new UL(ne,nt,D),ot=new TL(st),He=new ZD(w,A,ee,je,nt,it,ot),Pe=new _3(w,st),Ue=new e3,Xe=new o3(je,nt),mt=new xL(w,A,ee,Ve,xe,v,d),ge=new f3(w,xe,nt),vt=new y3(ne,Pt,nt,Ve),et=new ML(ne,je,Pt,nt),We=new LL(ne,je,Pt,nt),Pt.programs=He.programs,w.capabilities=nt,w.extensions=je,w.properties=st,w.renderLists=Ue,w.shadowMap=ge,w.state=Ve,w.info=Pt}bt();const at=new v3(w,ne);this.xr=at,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const b=je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(K,se,!1))},this.getSize=function(b){return b.set(K,se)},this.setSize=function(b,Y,oe=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,se=Y,t.width=Math.floor(b*Q),t.height=Math.floor(Y*Q),oe===!0&&(t.style.width=b+"px",t.style.height=Y+"px"),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(K*Q,se*Q).floor()},this.setDrawingBufferSize=function(b,Y,oe){K=b,se=Y,Q=oe,t.width=Math.floor(b*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,b,Y)},this.getCurrentViewport=function(b){return b.copy(N)},this.getViewport=function(b){return b.copy(j)},this.setViewport=function(b,Y,oe,le){b.isVector4?j.set(b.x,b.y,b.z,b.w):j.set(b,Y,oe,le),Ve.viewport(N.copy(j).multiplyScalar(Q).floor())},this.getScissor=function(b){return b.copy(I)},this.setScissor=function(b,Y,oe,le){b.isVector4?I.set(b.x,b.y,b.z,b.w):I.set(b,Y,oe,le),Ve.scissor(re.copy(I).multiplyScalar(Q).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(b){Ve.setScissorTest(W=b)},this.setOpaqueSort=function(b){B=b},this.setTransparentSort=function(b){$=b},this.getClearColor=function(b){return b.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(b=!0,Y=!0,oe=!0){let le=0;if(b){let ie=!1;if(k!==null){const Le=k.texture.format;ie=Le===Wx||Le===Gx||Le===Hx}if(ie){const Le=k.texture.type,Ge=Le===Br||Le===Ur||Le===rp||Le===xs||Le===zx||Le===Vx,Ke=mt.getClearColor(),Ne=mt.getClearAlpha(),lt=Ke.r,tt=Ke.g,rt=Ke.b;Ge?(S[0]=lt,S[1]=tt,S[2]=rt,S[3]=Ne,ne.clearBufferuiv(ne.COLOR,0,S)):(E[0]=lt,E[1]=tt,E[2]=rt,E[3]=Ne,ne.clearBufferiv(ne.COLOR,0,E))}else le|=ne.COLOR_BUFFER_BIT}Y&&(le|=ne.DEPTH_BUFFER_BIT),oe&&(le|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ue.dispose(),Xe.dispose(),st.dispose(),A.dispose(),ee.dispose(),xe.dispose(),it.dispose(),vt.dispose(),He.dispose(),at.dispose(),at.removeEventListener("sessionstart",ln),at.removeEventListener("sessionend",St),Se&&(Se.dispose(),Se=null),Jt.stop()};function Te(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const b=Pt.autoReset,Y=ge.enabled,oe=ge.autoUpdate,le=ge.needsUpdate,ie=ge.type;bt(),Pt.autoReset=b,ge.enabled=Y,ge.autoUpdate=oe,ge.needsUpdate=le,ge.type=ie}function we(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Re(b){const Y=b.target;Y.removeEventListener("dispose",Re),Qe(Y)}function Qe(b){qe(b),st.remove(b)}function qe(b){const Y=st.get(b).programs;Y!==void 0&&(Y.forEach(function(oe){He.releaseProgram(oe)}),b.isShaderMaterial&&He.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,oe,le,ie,Le){Y===null&&(Y=Be);const Ge=ie.isMesh&&ie.matrixWorld.determinant()<0,Ke=lu(b,Y,oe,le,ie);Ve.setMaterial(le,Ge);let Ne=oe.index,lt=1;if(le.wireframe===!0){if(Ne=ve.getWireframeAttribute(oe),Ne===void 0)return;lt=2}const tt=oe.drawRange,rt=oe.attributes.position;let Lt=tt.start*lt,An=(tt.start+tt.count)*lt;Le!==null&&(Lt=Math.max(Lt,Le.start*lt),An=Math.min(An,(Le.start+Le.count)*lt)),Ne!==null?(Lt=Math.max(Lt,0),An=Math.min(An,Ne.count)):rt!=null&&(Lt=Math.max(Lt,0),An=Math.min(An,rt.count));const qt=An-Lt;if(qt<0||qt===1/0)return;it.setup(ie,le,Ke,oe,Ne);let In,gt=et;if(Ne!==null&&(In=ye.get(Ne),gt=We,gt.setIndex(In)),ie.isMesh)le.wireframe===!0?(Ve.setLineWidth(le.wireframeLinewidth*dt()),gt.setMode(ne.LINES)):gt.setMode(ne.TRIANGLES);else if(ie.isLine){let ct=le.linewidth;ct===void 0&&(ct=1),Ve.setLineWidth(ct*dt()),ie.isLineSegments?gt.setMode(ne.LINES):ie.isLineLoop?gt.setMode(ne.LINE_LOOP):gt.setMode(ne.LINE_STRIP)}else ie.isPoints?gt.setMode(ne.POINTS):ie.isSprite&&gt.setMode(ne.TRIANGLES);if(ie.isBatchedMesh)gt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)gt.renderInstances(Lt,qt,ie.count);else if(oe.isInstancedBufferGeometry){const ct=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Cn=Math.min(oe.instanceCount,ct);gt.renderInstances(Lt,qt,Cn)}else gt.render(Lt,qt)};function wt(b,Y,oe){b.transparent===!0&&b.side===rr&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,ar(b,Y,oe),b.side=Hr,b.needsUpdate=!0,ar(b,Y,oe),b.side=rr):ar(b,Y,oe)}this.compile=function(b,Y,oe=null){oe===null&&(oe=b),x=Xe.get(oe),x.init(),R.push(x),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(x.pushLight(ie),ie.castShadow&&x.pushShadow(ie))}),b!==oe&&b.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(x.pushLight(ie),ie.castShadow&&x.pushShadow(ie))}),x.setupLights(w._useLegacyLights);const le=new Set;return b.traverse(function(ie){const Le=ie.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Ke=Le[Ge];wt(Ke,oe,ie),le.add(Ke)}else wt(Le,oe,ie),le.add(Le)}),R.pop(),x=null,le},this.compileAsync=function(b,Y,oe=null){const le=this.compile(b,Y,oe);return new Promise(ie=>{function Le(){if(le.forEach(function(Ge){st.get(Ge).currentProgram.isReady()&&le.delete(Ge)}),le.size===0){ie(b);return}setTimeout(Le,10)}je.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let At=null;function Vt(b){At&&At(b)}function ln(){Jt.stop()}function St(){Jt.start()}const Jt=new aS;Jt.setAnimationLoop(Vt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){At=b,at.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},at.addEventListener("sessionstart",ln),at.addEventListener("sessionend",St),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(Y),Y=at.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,Y,k),x=Xe.get(b,R.length),x.init(),R.push(x),Ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X.setFromProjectionMatrix(Ee),he=this.localClippingEnabled,ue=ot.init(this.clippingPlanes,he),M=Ue.get(b,_.length),M.init(),_.push(M),_n(b,Y,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(B,$),this.info.render.frame++,ue===!0&&ot.beginShadows();const oe=x.state.shadowsArray;if(ge.render(oe,b,Y),ue===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(M,b),x.setupLights(w._useLegacyLights),Y.isArrayCamera){const le=Y.cameras;for(let ie=0,Le=le.length;ie<Le;ie++){const Ge=le[ie];qa(M,b,Ge,Ge.viewport)}}else qa(M,b,Y);k!==null&&(D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(w,b,Y),it.resetDefaultState(),J=-1,C=null,R.pop(),R.length>0?x=R[R.length-1]:x=null,_.pop(),_.length>0?M=_[_.length-1]:M=null};function _n(b,Y,oe,le){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)oe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)x.pushLight(b),b.castShadow&&x.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){le&&be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);const Ge=xe.update(b),Ke=b.material;Ke.visible&&M.push(b,Ge,Ke,oe,be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){const Ge=xe.update(b),Ke=b.material;if(le&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),be.copy(b.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),be.copy(Ge.boundingSphere.center)),be.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ke)){const Ne=Ge.groups;for(let lt=0,tt=Ne.length;lt<tt;lt++){const rt=Ne[lt],Lt=Ke[rt.materialIndex];Lt&&Lt.visible&&M.push(b,Ge,Lt,oe,be.z,rt)}}else Ke.visible&&M.push(b,Ge,Ke,oe,be.z,null)}}const Le=b.children;for(let Ge=0,Ke=Le.length;Ge<Ke;Ge++)_n(Le[Ge],Y,oe,le)}function qa(b,Y,oe,le){const ie=b.opaque,Le=b.transmissive,Ge=b.transparent;x.setupLightsView(oe),ue===!0&&ot.setGlobalState(w.clippingPlanes,oe),Le.length>0&&Xr(ie,Le,Y,oe),le&&Ve.viewport(N.copy(le)),ie.length>0&&Vi(ie,Y,oe),Le.length>0&&Vi(Le,Y,oe),Ge.length>0&&Vi(Ge,Y,oe),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Xr(b,Y,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;const Le=nt.isWebGL2;Se===null&&(Se=new Es(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")?Ia:Br,minFilter:Na,samples:Le?4:0})),w.getDrawingBufferSize(Ce),Le?Se.setSize(Ce.x,Ce.y):Se.setSize(ph(Ce.x),ph(Ce.y));const Ge=w.getRenderTarget();w.setRenderTarget(Se),w.getClearColor(fe),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear();const Ke=w.toneMapping;w.toneMapping=kr,Vi(b,oe,le),D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se);let Ne=!1;for(let lt=0,tt=Y.length;lt<tt;lt++){const rt=Y[lt],Lt=rt.object,An=rt.geometry,qt=rt.material,In=rt.group;if(qt.side===rr&&Lt.layers.test(le.layers)){const gt=qt.side;qt.side=Nn,qt.needsUpdate=!0,qr(Lt,oe,le,An,qt,In),qt.side=gt,qt.needsUpdate=!0,Ne=!0}}Ne===!0&&(D.updateMultisampleRenderTarget(Se),D.updateRenderTargetMipmap(Se)),w.setRenderTarget(Ge),w.setClearColor(fe,H),w.toneMapping=Ke}function Vi(b,Y,oe){const le=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Le=b.length;ie<Le;ie++){const Ge=b[ie],Ke=Ge.object,Ne=Ge.geometry,lt=le===null?Ge.material:le,tt=Ge.group;Ke.layers.test(oe.layers)&&qr(Ke,Y,oe,Ne,lt,tt)}}function qr(b,Y,oe,le,ie,Le){b.onBeforeRender(w,Y,oe,le,ie,Le),b.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ie.onBeforeRender(w,Y,oe,le,b,Le),ie.transparent===!0&&ie.side===rr&&ie.forceSinglePass===!1?(ie.side=Nn,ie.needsUpdate=!0,w.renderBufferDirect(oe,Y,le,ie,b,Le),ie.side=Hr,ie.needsUpdate=!0,w.renderBufferDirect(oe,Y,le,ie,b,Le),ie.side=rr):w.renderBufferDirect(oe,Y,le,ie,b,Le),b.onAfterRender(w,Y,oe,le,ie,Le)}function ar(b,Y,oe){Y.isScene!==!0&&(Y=Be);const le=st.get(b),ie=x.state.lights,Le=x.state.shadowsArray,Ge=ie.state.version,Ke=He.getParameters(b,ie.state,Le,Y,oe),Ne=He.getProgramCacheKey(Ke);let lt=le.programs;le.environment=b.isMeshStandardMaterial?Y.environment:null,le.fog=Y.fog,le.envMap=(b.isMeshStandardMaterial?ee:A).get(b.envMap||le.environment),lt===void 0&&(b.addEventListener("dispose",Re),lt=new Map,le.programs=lt);let tt=lt.get(Ne);if(tt!==void 0){if(le.currentProgram===tt&&le.lightsStateVersion===Ge)return $a(b,Ke),tt}else Ke.uniforms=He.getUniforms(b),b.onBuild(oe,Ke,w),b.onBeforeCompile(Ke,w),tt=He.acquireProgram(Ke,Ne),lt.set(Ne,tt),le.uniforms=Ke.uniforms;const rt=le.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(rt.clippingPlanes=ot.uniform),$a(b,Ke),le.needsLights=Ka(b),le.lightsStateVersion=Ge,le.needsLights&&(rt.ambientLightColor.value=ie.state.ambient,rt.lightProbe.value=ie.state.probe,rt.directionalLights.value=ie.state.directional,rt.directionalLightShadows.value=ie.state.directionalShadow,rt.spotLights.value=ie.state.spot,rt.spotLightShadows.value=ie.state.spotShadow,rt.rectAreaLights.value=ie.state.rectArea,rt.ltc_1.value=ie.state.rectAreaLTC1,rt.ltc_2.value=ie.state.rectAreaLTC2,rt.pointLights.value=ie.state.point,rt.pointLightShadows.value=ie.state.pointShadow,rt.hemisphereLights.value=ie.state.hemi,rt.directionalShadowMap.value=ie.state.directionalShadowMap,rt.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,rt.spotShadowMap.value=ie.state.spotShadowMap,rt.spotLightMatrix.value=ie.state.spotLightMatrix,rt.spotLightMap.value=ie.state.spotLightMap,rt.pointShadowMap.value=ie.state.pointShadowMap,rt.pointShadowMatrix.value=ie.state.pointShadowMatrix),le.currentProgram=tt,le.uniformsList=null,tt}function Ya(b){if(b.uniformsList===null){const Y=b.currentProgram.getUniforms();b.uniformsList=Lc.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function $a(b,Y){const oe=st.get(b);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function lu(b,Y,oe,le,ie){Y.isScene!==!0&&(Y=Be),D.resetTextureUnits();const Le=Y.fog,Ge=le.isMeshStandardMaterial?Y.environment:null,Ke=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:or,Ne=(le.isMeshStandardMaterial?ee:A).get(le.envMap||Ge),lt=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,tt=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),rt=!!oe.morphAttributes.position,Lt=!!oe.morphAttributes.normal,An=!!oe.morphAttributes.color;let qt=kr;le.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(qt=w.toneMapping);const In=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,gt=In!==void 0?In.length:0,ct=st.get(le),Cn=x.state.lights;if(ue===!0&&(he===!0||b!==C)){const Un=b===C&&le.id===J;ot.setState(le,b,Un)}let Ft=!1;le.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Cn.state.version||ct.outputColorSpace!==Ke||ie.isBatchedMesh&&ct.batching===!1||!ie.isBatchedMesh&&ct.batching===!0||ie.isInstancedMesh&&ct.instancing===!1||!ie.isInstancedMesh&&ct.instancing===!0||ie.isSkinnedMesh&&ct.skinning===!1||!ie.isSkinnedMesh&&ct.skinning===!0||ie.isInstancedMesh&&ct.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ct.instancingColor===!1&&ie.instanceColor!==null||ct.envMap!==Ne||le.fog===!0&&ct.fog!==Le||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==ot.numPlanes||ct.numIntersection!==ot.numIntersection)||ct.vertexAlphas!==lt||ct.vertexTangents!==tt||ct.morphTargets!==rt||ct.morphNormals!==Lt||ct.morphColors!==An||ct.toneMapping!==qt||nt.isWebGL2===!0&&ct.morphTargetsCount!==gt)&&(Ft=!0):(Ft=!0,ct.__version=le.version);let Gi=ct.currentProgram;Ft===!0&&(Gi=ar(le,Y,ie));let Za=!1,Ai=!1,lr=!1;const Ht=Gi.getUniforms(),Qn=ct.uniforms;if(Ve.useProgram(Gi.program)&&(Za=!0,Ai=!0,lr=!0),le.id!==J&&(J=le.id,Ai=!0),Za||C!==b){Ht.setValue(ne,"projectionMatrix",b.projectionMatrix),Ht.setValue(ne,"viewMatrix",b.matrixWorldInverse);const Un=Ht.map.cameraPosition;Un!==void 0&&Un.setValue(ne,be.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&Ht.setValue(ne,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ht.setValue(ne,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,Ai=!0,lr=!0)}if(ie.isSkinnedMesh){Ht.setOptional(ne,ie,"bindMatrix"),Ht.setOptional(ne,ie,"bindMatrixInverse");const Un=ie.skeleton;Un&&(nt.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),Ht.setValue(ne,"boneTexture",Un.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ie.isBatchedMesh&&(Ht.setOptional(ne,ie,"batchingTexture"),Ht.setValue(ne,"batchingTexture",ie._matricesTexture,D));const Lo=oe.morphAttributes;if((Lo.position!==void 0||Lo.normal!==void 0||Lo.color!==void 0&&nt.isWebGL2===!0)&&ft.update(ie,oe,Gi),(Ai||ct.receiveShadow!==ie.receiveShadow)&&(ct.receiveShadow=ie.receiveShadow,Ht.setValue(ne,"receiveShadow",ie.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Qn.envMap.value=Ne,Qn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Ai&&(Ht.setValue(ne,"toneMappingExposure",w.toneMappingExposure),ct.needsLights&&Hi(Qn,lr),Le&&le.fog===!0&&Pe.refreshFogUniforms(Qn,Le),Pe.refreshMaterialUniforms(Qn,le,Q,se,Se),Lc.upload(ne,Ya(ct),Qn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Lc.upload(ne,Ya(ct),Qn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ht.setValue(ne,"center",ie.center),Ht.setValue(ne,"modelViewMatrix",ie.modelViewMatrix),Ht.setValue(ne,"normalMatrix",ie.normalMatrix),Ht.setValue(ne,"modelMatrix",ie.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Un=le.uniformsGroups;for(let Yr=0,Qa=Un.length;Yr<Qa;Yr++)if(nt.isWebGL2){const ws=Un[Yr];vt.update(ws,Gi),vt.bind(ws,Gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gi}function Hi(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function Ka(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,Y,oe){st.get(b.texture).__webglTexture=Y,st.get(b.depthTexture).__webglTexture=oe;const le=st.get(b);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,Y){const oe=st.get(b);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,oe=0){k=b,O=Y,U=oe;let le=!0,ie=null,Le=!1,Ge=!1;if(b){const Ne=st.get(b);Ne.__useDefaultFramebuffer!==void 0?(Ve.bindFramebuffer(ne.FRAMEBUFFER,null),le=!1):Ne.__webglFramebuffer===void 0?D.setupRenderTarget(b):Ne.__hasExternalTextures&&D.rebindTextures(b,st.get(b.texture).__webglTexture,st.get(b.depthTexture).__webglTexture);const lt=b.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ge=!0);const tt=st.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?ie=tt[Y][oe]:ie=tt[Y],Le=!0):nt.isWebGL2&&b.samples>0&&D.useMultisampledRTT(b)===!1?ie=st.get(b).__webglMultisampledFramebuffer:Array.isArray(tt)?ie=tt[oe]:ie=tt,N.copy(b.viewport),re.copy(b.scissor),ce=b.scissorTest}else N.copy(j).multiplyScalar(Q).floor(),re.copy(I).multiplyScalar(Q).floor(),ce=W;if(Ve.bindFramebuffer(ne.FRAMEBUFFER,ie)&&nt.drawBuffers&&le&&Ve.drawBuffers(b,ie),Ve.viewport(N),Ve.scissor(re),Ve.setScissorTest(ce),Le){const Ne=st.get(b.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,oe)}else if(Ge){const Ne=st.get(b.texture),lt=Y||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Ne.__webglTexture,oe||0,lt)}J=-1},this.readRenderTargetPixels=function(b,Y,oe,le,ie,Le,Ge){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=st.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ke=Ke[Ge]),Ke){Ve.bindFramebuffer(ne.FRAMEBUFFER,Ke);try{const Ne=b.texture,lt=Ne.format,tt=Ne.type;if(lt!==Ti&&Oe.convert(lt)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const rt=tt===Ia&&(je.has("EXT_color_buffer_half_float")||nt.isWebGL2&&je.has("EXT_color_buffer_float"));if(tt!==Br&&Oe.convert(tt)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(tt===Fr&&(nt.isWebGL2||je.has("OES_texture_float")||je.has("WEBGL_color_buffer_float")))&&!rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-le&&oe>=0&&oe<=b.height-ie&&ne.readPixels(Y,oe,le,ie,Oe.convert(lt),Oe.convert(tt),Le)}finally{const Ne=k!==null?st.get(k).__webglFramebuffer:null;Ve.bindFramebuffer(ne.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(b,Y,oe=0){const le=Math.pow(2,-oe),ie=Math.floor(Y.image.width*le),Le=Math.floor(Y.image.height*le);D.setTexture2D(Y,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,oe,0,0,b.x,b.y,ie,Le),Ve.unbindTexture()},this.copyTextureToTexture=function(b,Y,oe,le=0){const ie=Y.image.width,Le=Y.image.height,Ge=Oe.convert(oe.format),Ke=Oe.convert(oe.type);D.setTexture2D(oe,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,oe.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,oe.unpackAlignment),Y.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,le,b.x,b.y,ie,Le,Ge,Ke,Y.image.data):Y.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,le,b.x,b.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ge,Y.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,le,b.x,b.y,Ge,Ke,Y.image),le===0&&oe.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),Ve.unbindTexture()},this.copyTextureToTexture3D=function(b,Y,oe,le,ie=0){if(w.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Le=b.max.x-b.min.x+1,Ge=b.max.y-b.min.y+1,Ke=b.max.z-b.min.z+1,Ne=Oe.convert(le.format),lt=Oe.convert(le.type);let tt;if(le.isData3DTexture)D.setTexture3D(le,0),tt=ne.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)D.setTexture2DArray(le,0),tt=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,le.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,le.unpackAlignment);const rt=ne.getParameter(ne.UNPACK_ROW_LENGTH),Lt=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),An=ne.getParameter(ne.UNPACK_SKIP_PIXELS),qt=ne.getParameter(ne.UNPACK_SKIP_ROWS),In=ne.getParameter(ne.UNPACK_SKIP_IMAGES),gt=oe.isCompressedTexture?oe.mipmaps[ie]:oe.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,gt.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,gt.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,b.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,b.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,b.min.z),oe.isDataTexture||oe.isData3DTexture?ne.texSubImage3D(tt,ie,Y.x,Y.y,Y.z,Le,Ge,Ke,Ne,lt,gt.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(tt,ie,Y.x,Y.y,Y.z,Le,Ge,Ke,Ne,gt.data)):ne.texSubImage3D(tt,ie,Y.x,Y.y,Y.z,Le,Ge,Ke,Ne,lt,gt),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,rt),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Lt),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,An),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,qt),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,In),ie===0&&le.generateMipmaps&&ne.generateMipmap(tt),Ve.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),Ve.unbindTexture()},this.resetState=function(){O=0,U=0,k=null,Ve.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===sp?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===su?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===hn?Ms:Xx}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ms?hn:or}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class x3 extends mS{}x3.prototype.isWebGL1Renderer=!0;class S3 extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Ra extends jr{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(c+u,Math.PI);let h=0;const p=[],g=new ae,v=new ae,S=[],E=[],M=[],x=[];for(let _=0;_<=r;_++){const R=[],w=_/r;let L=0;_===0&&c===0?L=.5/t:_===r&&d===Math.PI&&(L=-.5/t);for(let O=0;O<=t;O++){const U=O/t;g.x=-e*Math.cos(o+U*l)*Math.sin(c+w*u),g.y=e*Math.cos(c+w*u),g.z=e*Math.sin(o+U*l)*Math.sin(c+w*u),E.push(g.x,g.y,g.z),v.copy(g).normalize(),M.push(v.x,v.y,v.z),x.push(U+L,1-w),R.push(h++)}p.push(R)}for(let _=0;_<r;_++)for(let R=0;R<t;R++){const w=p[_][R+1],L=p[_][R],O=p[_+1][R],U=p[_+1][R+1];(_!==0||c>0)&&S.push(w,L,U),(_!==r-1||d<Math.PI)&&S.push(L,O,U)}this.setIndex(S),this.setAttribute("position",new ki(E,3)),this.setAttribute("normal",new ki(M,3)),this.setAttribute("uv",new ki(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class D_ extends ja{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new yt(16777215),this.specular=new yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qx,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const N_={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class M3{constructor(e,t,r){const o=this;let l=!1,c=0,u=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(p){u++,l===!1&&o.onStart!==void 0&&o.onStart(p,c,u),l=!0},this.itemEnd=function(p){c++,o.onProgress!==void 0&&o.onProgress(p,c,u),c===u&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(p){o.onError!==void 0&&o.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,g){return h.push(p,g),this},this.removeHandler=function(p){const g=h.indexOf(p);return g!==-1&&h.splice(g,2),this},this.getHandler=function(p){for(let g=0,v=h.length;g<v;g+=2){const S=h[g],E=h[g+1];if(S.global&&(S.lastIndex=0),S.test(p))return E}return null}}}const E3=new M3;class up{constructor(e){this.manager=e!==void 0?e:E3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}up.DEFAULT_MATERIAL_NAME="__DEFAULT";class T3 extends up{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=N_.get(e);if(c!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0),c;const u=Ua("img");function d(){p(),N_.add(e,this),t&&t(this),l.manager.itemEnd(e)}function h(g){p(),o&&o(g),l.manager.itemError(e),l.manager.itemEnd(e)}function p(){u.removeEventListener("load",d,!1),u.removeEventListener("error",h,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),l.manager.itemStart(e),u.src=e,u}}class w3 extends up{constructor(e){super(e)}load(e,t,r,o){const l=new Wn,c=new T3(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){l.image=u,l.needsUpdate=!0,t!==void 0&&t(l)},r,o),l}}class fp extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class A3 extends fp{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kd=new sn,I_=new ae,U_=new ae;class C3{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ap,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;I_.setFromMatrixPosition(e.matrixWorld),t.position.copy(I_),U_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U_),t.updateMatrixWorld(),kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class R3 extends C3{constructor(){super(new lS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P3 extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new R3}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class b3 extends fp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:np}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=np);const F_=[rn("textures/earth.jpg"),"https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg"],O_=Math.PI+.21;function L3(){const e=de.useRef(null),t=de.useRef(null),r=de.useRef(null),o=de.useRef(!0);return o.current=!0,de.useEffect(()=>{const l=e.current,c=new mS({antialias:!0,alpha:!0});c.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),l.appendChild(c.domElement);const u=new S3,d=new ci(30,1,.1,100);d.position.z=4.6;const h=new P3(16777215,2.3);h.position.set(-2.2,1.4,5),u.add(h,new b3(12375295,1.15),new A3(14478591,2768742,.8));const p=new Sa;p.rotation.x=.32,u.add(p);const g=new D_({color:4163286,shininess:14,specular:2373199,emissive:731733,emissiveIntensity:.55}),v=new wi(new Ra(1,64,64),g);v.rotation.y=O_,p.add(v),u.add(new wi(new Ra(1.1,40,40),new Gr({vertexShader:"varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 vN; void main(){ float i = pow(max(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 0.0), 3.0); gl_FragColor = vec4(0.42,0.78,1.0,1.0) * i; }",blending:sh,side:Nn,transparent:!0,depthWrite:!1})));const S=new wi(new Ra(1.012,48,48),new D_({transparent:!0,opacity:0,depthWrite:!1,color:16777215}));p.add(S);const E=new w3;E.setCrossOrigin("anonymous"),E.load("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_clouds_1024.png",ce=>{S.material.map=ce,S.material.opacity=.5,S.material.needsUpdate=!0},void 0,()=>{});const M=ce=>{ce>=F_.length||E.load(F_[ce],fe=>{fe.colorSpace=hn,fe.anisotropy=c.capabilities.getMaxAnisotropy(),g.map=fe,g.emissiveMap=fe,g.emissive.set(16777215),g.emissiveIntensity=.42,g.color.set(16777215),g.needsUpdate=!0},void 0,()=>M(ce+1))};M(0);const x=()=>{const ce=l.clientWidth,fe=l.clientHeight;c.setSize(ce,fe,!1),c.domElement.style.width="100%",c.domElement.style.height="100%",d.aspect=ce/fe,d.updateProjectionMatrix()},_=new ResizeObserver(x);_.observe(l),x();const R=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let w=null,L=0;const O={secs:[],mid:[]};let U="";const k=ce=>{const fe=Math.min(Math.max((ce-.2)/.6,0),1);return fe*fe*(3-2*fe)},J=()=>{if(!o.current||window.innerWidth<=900){l.style.left="",l.style.transform="",w=null;return}const ce=window.innerWidth,fe=l.clientWidth/1.235,H={left:.04*ce+fe/2,right:.96*ce-fe/2};(!O.secs.length||L%45===0)&&(O.secs=[...document.querySelectorAll("[data-earth]")],O.mid=O.secs.map(I=>{const W=I.getBoundingClientRect();return window.scrollY+W.top+W.height/2}));const K=O.secs,se=O.mid;if(!K.length)return;const Q=window.scrollY+window.innerHeight*.5;let B=0;for(;B<K.length-1&&Q>=se[B+1];)B++;let $=H[K[B].dataset.earth],j=0;if(B<K.length-1&&Q>se[B]){const I=(Q-se[B])/(se[B+1]-se[B]);j=k(I),$=H[K[B].dataset.earth]+(H[K[B+1].dataset.earth]-H[K[B].dataset.earth])*j}w=w===null?$:w+($-w)*.14,l.style.left=w+"px",l.style.transform=`translate(-50%, -50%) scale(${1-.1*Math.sin(Math.PI*j)})`};let C;const N=performance.now(),re=ce=>{if(C=requestAnimationFrame(re),!document.hidden){if(L++,v.rotation.y=O_+(R?0:(ce-N)*5e-5)+window.scrollY*.0022,J(),r.current)if(o.current){const fe=window.innerWidth<=900,H=Math.min(Math.max(window.scrollY/(window.innerHeight*(fe?.45:.7)),0),1),K=document.documentElement.dataset.theme==="light",se=fe?K?.1:.16:K?.32:.6,Q=fe?K?.3:.42:1,B=(Q-H*(Q-se)).toFixed(2);B!==U&&(U=B,r.current.style.opacity=B)}else U!==""&&(U="",r.current.style.opacity="");S.rotation.y=v.rotation.y*1.06+.4,c.render(u,d)}};return C=requestAnimationFrame(re),()=>{cancelAnimationFrame(C),_.disconnect(),c.dispose(),g.map&&g.map.dispose(),l.removeChild(c.domElement)}},[]),P.jsxs(P.Fragment,{children:[P.jsx("div",{className:"sat-bg","aria-hidden":"true",children:P.jsx("div",{className:"sat-img",ref:t,style:{backgroundImage:`url(${rn("satellite-bg.jpg")})`}})}),P.jsxs("div",{className:"stars","aria-hidden":"true",children:[P.jsx("i",{}),P.jsx("i",{}),P.jsx("i",{})]}),P.jsx("div",{ref:r,className:"earth-layer ","aria-hidden":"true",children:P.jsxs("div",{className:"earth-canvas",ref:e,children:[P.jsx("span",{className:"orbit o1",children:P.jsx("i",{})}),P.jsx("span",{className:"orbit o2",children:P.jsx("i",{})})]})})]})}function D3(){const{scrollYProgress:n}=JA(),e=tC(n,{stiffness:120,damping:24,mass:.3});return P.jsx("div",{className:"progress","aria-hidden":"true",children:P.jsx(Xt.i,{style:{scaleX:e}})})}const N3=[.22,1,.36,1],k_={up:{y:40},down:{y:-40},left:{x:-50},right:{x:50},zoom:{scale:.92},none:{}};function xi({children:n,className:e="",delay:t=0,direction:r="up"}){const l=Jh()?{}:k_[r]||k_.up;return P.jsx(Xt.div,{className:e,initial:{opacity:0,...l},whileInView:{opacity:1,x:0,y:0,scale:1},viewport:{once:!0,amount:.15},transition:{duration:.8,delay:t,ease:N3},children:n})}const I3=[.22,1,.36,1];function Bd({text:n,className:e="",delay:t=0,stagger:r=.07,as:o="span"}){const l=Jh(),c=Xt[o]||Xt.span,u=n.split(" ");return P.jsx(c,{className:`split ${e}`,initial:"hidden",animate:"show","aria-label":n,variants:{hidden:{},show:{transition:{staggerChildren:l?0:r,delayChildren:t}}},children:u.map((d,h)=>P.jsxs("span",{className:"split-mask","aria-hidden":"true",children:[P.jsx(Xt.span,{className:"split-word",variants:{hidden:{y:l?0:"110%",rotate:l?0:4},show:{y:0,rotate:0,transition:{duration:.9,ease:I3}}},children:d}),h<u.length-1?" ":""]},h))})}function U3({words:n,speed:e=70,pause:t=1600}){const[r,o]=de.useState(0),[l,c]=de.useState(""),[u,d]=de.useState(!1);return de.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){c(n[0]);return}const h=n[r%n.length];let p;return!u&&l===h?p=setTimeout(()=>d(!0),t):u&&l===""?(d(!1),o(r+1)):p=setTimeout(()=>c(u?h.slice(0,l.length-1):h.slice(0,l.length+1)),u?e/2:e),()=>clearTimeout(p)},[l,u,r,n,e,t]),P.jsxs("span",{className:"typer",children:[l,P.jsx("i",{className:"caret"})]})}function B_({children:n,strength:e=.25}){const t=de.useRef(null),r=l=>{const c=t.current;if(!c)return;const u=c.getBoundingClientRect();c.style.transform=`translate(${(l.clientX-u.left-u.width/2)*e}px, ${(l.clientY-u.top-u.height/2)*e}px)`},o=()=>{t.current&&(t.current.style.transform="")};return P.jsx("span",{className:"magnetic",ref:t,onPointerMove:r,onPointerLeave:o,children:n})}function z_({children:n,className:e="",max:t=8}){const r=de.useRef(null),o=c=>{const u=r.current;if(!u||c.pointerType==="touch")return;const d=u.getBoundingClientRect(),h=(c.clientX-d.left)/d.width,p=(c.clientY-d.top)/d.height;u.style.setProperty("--rx",`${(.5-p)*t}deg`),u.style.setProperty("--ry",`${(h-.5)*t}deg`),u.style.setProperty("--mx",`${h*100}%`),u.style.setProperty("--my",`${p*100}%`)},l=()=>{const c=r.current;c&&(c.style.setProperty("--rx","0deg"),c.style.setProperty("--ry","0deg"))};return P.jsx("div",{ref:r,className:`tilt ${e}`,onPointerMove:o,onPointerLeave:l,children:n})}const Dc={serviceId:"service_h41gin4",templateId:"template_9yemvzn",publicKey:"61DSjIdHHOd_FI9mr"},F3=()=>Object.values(Dc).every(n=>n&&!String(n).startsWith("YOUR_")),V_=String(nh.email).includes("@")?` Please email us at ${nh.email}.`:"";function O3(){const[n,e]=de.useState({ok:!0,text:""}),[t,r]=de.useState(!1);async function o(l){if(l.preventDefault(),t)return;const c=l.currentTarget,u=new FormData(c);if(u.get("website"))return;if(!F3()){e({ok:!1,text:`The enquiry form is not configured yet.${V_}`});return}const d=String(u.get("service")||"General enquiry"),h={from_name:u.get("name"),reply_to:u.get("email"),phone:u.get("phone")||"Not provided",service:d,subject:`Website enquiry: ${d}`,message:u.get("message"),sent_at:new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})};r(!0),e({ok:!0,text:""});try{const p=await fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:Dc.serviceId,template_id:Dc.templateId,user_id:Dc.publicKey,template_params:h})});if(!p.ok)throw new Error(await p.text().catch(()=>"")||"send failed");e({ok:!0,text:"Thank you! Your enquiry was sent successfully. We will get back to you soon."}),c.reset()}catch(p){console.error("EmailJS error:",p),e({ok:!1,text:`Sorry, your enquiry could not be sent. Please try again later.${V_}`})}finally{r(!1)}}return P.jsxs("form",{onSubmit:o,className:"contact-form glass",children:[P.jsx("h3",{children:"Send Us an Enquiry"}),P.jsxs("div",{className:"form-two",children:[P.jsxs("label",{children:[P.jsx("small",{children:"FULL NAME *"}),P.jsx("input",{name:"name",required:!0,maxLength:120,placeholder:"Your name"})]}),P.jsxs("label",{children:[P.jsx("small",{children:"EMAIL ADDRESS *"}),P.jsx("input",{type:"email",name:"email",required:!0,maxLength:180,placeholder:"you@example.com"})]}),P.jsxs("label",{children:[P.jsx("small",{children:"PHONE NUMBER"}),P.jsx("input",{type:"tel",name:"phone",maxLength:30,placeholder:"Your phone number"})]}),P.jsxs("label",{children:[P.jsx("small",{children:"SERVICE REQUIRED"}),P.jsxs("select",{name:"service",defaultValue:"General enquiry",children:[P.jsx("option",{children:"General enquiry"}),tp.map(l=>P.jsx("option",{children:l.name},l.slug))]})]})]}),P.jsxs("label",{children:[P.jsx("small",{children:"MESSAGE *"}),P.jsx("textarea",{name:"message",required:!0,maxLength:5e3,rows:5,placeholder:"Tell us about your project..."})]}),P.jsx("input",{name:"website",tabIndex:-1,autoComplete:"off","aria-hidden":"true",style:{position:"absolute",left:"-9999px",opacity:0,height:0,width:0}}),P.jsxs("button",{disabled:t,className:"btn",type:"submit",children:[t?"Sending...":"Submit Enquiry"," ",P.jsx(Ix,{size:17})]}),P.jsx("p",{role:"status","aria-live":"polite",className:n.ok?"form-ok":"form-err",children:n.text})]})}const H_=[WC,HC,tR,$C,Ux,jC,nR,iR,OC,FC];function k3({items:n}){const e=de.useRef(null),t=de.useRef(null),r=de.useRef(null),o=de.useRef(null),[l,c]=de.useState(0),u=de.useRef({travel:0,top:90}),d=()=>{const g=e.current,v=r.current,S=t.current;if(!g||!v||!S)return;const{travel:E,top:M}=u.current,x=g.getBoundingClientRect(),_=E>0?Math.min(Math.max((M-x.top)/E,0),1):0;v.scrollLeft=_*E,o.current&&(o.current.style.transform=`scaleX(${_})`),c(R=>Math.abs(R-_)>.004?_:R)},h=()=>{const g=e.current,v=r.current,S=t.current;if(!g||!v||!S)return;const E=Math.max(0,v.scrollWidth-v.clientWidth);u.current={travel:E,top:parseFloat(getComputedStyle(S).top)||90},g.style.height=`${S.offsetHeight+E}px`,d()};de.useEffect(()=>{h();let g=0;const v=()=>{cancelAnimationFrame(g),g=requestAnimationFrame(d)},S=new ResizeObserver(h);S.observe(r.current),S.observe(t.current),window.addEventListener("scroll",v,{passive:!0}),window.addEventListener("resize",h);const E=setTimeout(h,600);return()=>{cancelAnimationFrame(g),clearTimeout(E),S.disconnect(),window.removeEventListener("scroll",v),window.removeEventListener("resize",h)}},[n.length]);const p=g=>{const v=r.current.querySelector(".ms-card"),S=(v?v.offsetWidth+14:260)*g;window.scrollBy({top:S,behavior:"smooth"})};return P.jsx("div",{className:"ms",ref:e,children:P.jsxs("div",{className:"ms-sticky",ref:t,children:[P.jsxs("div",{className:"ms-bar",children:[P.jsx("span",{className:"ms-hint",children:"Keep scrolling to explore ↓"}),P.jsxs("div",{className:"ms-arrows",children:[P.jsx("button",{type:"button",onClick:()=>p(-1),disabled:l<=.005,"aria-label":"Earlier milestones",children:P.jsx(BC,{size:18})}),P.jsx("button",{type:"button",onClick:()=>p(1),disabled:l>=.995,"aria-label":"Later milestones",children:P.jsx(zC,{size:18})})]})]}),P.jsx("div",{className:"ms-scroll",ref:r,"aria-label":"Company milestones",children:P.jsxs("ol",{className:"ms-track",children:[P.jsx("i",{className:"ms-line"}),n.map((g,v)=>{const S=H_[v%H_.length],E=v===n.length-1;return P.jsxs(Xt.li,{className:`ms-card${E?" latest":""}${g.description&&g.description.length>170?" wide":""}`,initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.6,delay:Math.min(v,4)*.07},children:[P.jsx("span",{className:"ms-dot"}),P.jsx("span",{className:"ms-ico",children:P.jsx(S,{size:20})}),P.jsx("strong",{children:g.year}),P.jsx("h3",{children:g.title}),g.description&&P.jsx("p",{children:g.description}),P.jsx("span",{className:"ms-ghost","aria-hidden":"true",children:String(v+1).padStart(2,"0")})]},g.year+g.title)})]})}),P.jsx("div",{className:"ms-progress","aria-hidden":"true",children:P.jsx("i",{ref:o})})]})})}function B3({to:n,suffix:e=""}){const t=de.useRef(null),r=wC(t,{once:!0,amount:.6});return de.useEffect(()=>{if(!r||!t.current)return;const o=t.current,l=MC(0,n,{duration:2,ease:"easeOut",onUpdate:c=>{o.textContent=Math.round(c)+e}});return()=>l.stop()},[r,n,e]),P.jsx("span",{ref:t,children:n+e})}const z3=[.22,1,.36,1],V3=[{to:30,suffix:"+",label:"Years of excellence",Icon:UC},{to:1995,suffix:"",label:"Established",Icon:kC},{to:5,suffix:"",label:"Core service categories",Icon:XC}];function H3(){return P.jsx(Xt.div,{className:"stat-cards",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.4},variants:{hidden:{},show:{transition:{staggerChildren:.15}}},children:V3.map(({Icon:n,...e})=>P.jsxs(Xt.div,{className:"stat-card",whileHover:{y:-6},variants:{hidden:{opacity:0,y:30,scale:.92},show:{opacity:1,y:0,scale:1,transition:{duration:.7,ease:z3}}},children:[P.jsx("span",{className:"stat-ico",children:P.jsx(n,{size:22})}),P.jsxs("div",{className:"stat-body",children:[P.jsx("strong",{children:P.jsx(B3,{to:e.to,suffix:e.suffix})}),P.jsx("small",{children:e.label})]}),P.jsx("span",{className:"stat-bar",children:P.jsx("i",{})})]},e.label))})}const gS={company:th,contact:nh,services:tp,milestones:AC,objectives:CC,vision:RC,projects:PC,technology:rh},vS=de.createContext(gS);function G3({children:n}){return P.jsx(vS.Provider,{value:gS,children:n})}const _S=()=>de.useContext(vS),W3=[.22,1,.36,1],G_=[lR,qC,rR,oR];function j3(){const{objectives:n}=_S();return P.jsx("div",{className:"obj-grid",children:n.map((e,t)=>{const r=G_[t%G_.length];return P.jsxs(Xt.div,{className:"obj-card",initial:{opacity:0,x:t%2?40:-40,y:20},whileInView:{opacity:1,x:0,y:0},viewport:{once:!0,amount:.3},transition:{duration:.8,delay:t*.1,ease:W3},whileHover:{y:-6},children:[P.jsx("span",{className:"obj-num",children:String(t+1).padStart(2,"0")}),P.jsx("span",{className:"obj-ico",children:P.jsx(r,{size:22})}),P.jsx("p",{children:e})]},t)})})}const W_=[.22,1,.36,1],X3=[{icon:sR,title:"Understand",text:"We study your requirement, site and data needs."},{icon:Ux,title:"Capture",text:"Field survey, drone, DGPS or scanning gathers precise data."},{icon:GC,title:"Process",text:"GIS, CAD and image processing turn raw data into insight."},{icon:eR,title:"Deliver",text:"Maps, drawings and applications ready to use."}];function q3(){const n=Jh();return P.jsxs(Xt.ol,{className:"process",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.3},variants:{hidden:{},show:{transition:{staggerChildren:n?0:.28,delayChildren:.1}}},children:[P.jsx(Xt.i,{className:"process-line",variants:{hidden:{scaleX:n?1:0},show:{scaleX:1,transition:{duration:1.4,ease:W_}}}}),X3.map((e,t)=>P.jsxs(Xt.li,{className:"process-step",variants:{hidden:{opacity:n?1:0,y:n?0:30,scale:n?1:.9},show:{opacity:1,y:0,scale:1,transition:{duration:.7,ease:W_}}},children:[P.jsxs("span",{className:"process-ico",children:[P.jsx(e.icon,{size:24}),P.jsx("b",{children:String(t+1).padStart(2,"0")})]}),P.jsx("h3",{children:e.title}),P.jsx("p",{children:e.text})]},e.title))]})}function Y3(){const{company:n,services:e,milestones:t,projects:r,contact:o,vision:l}=_S();let c=!1;try{c=!!sessionStorage.getItem("surve-splash")}catch{}const u=c?.15:1.7;return P.jsxs("div",{className:"home",id:"top",children:[P.jsxs("section",{className:"hero-v2",id:"home","data-earth":"left",children:[P.jsxs("div",{className:"hero-side",children:[P.jsxs(Xt.div,{className:"eyebrow",initial:{opacity:0,x:-24},animate:{opacity:1,x:0},transition:{duration:.7,delay:u},children:[P.jsx("span",{className:"pulse-dot"}),"ENGINEERING · GIS · DIGITAL INNOVATION"]}),P.jsxs("h1",{className:"hero-name","aria-label":"Surve Infotech Pvt. Ltd.",children:[P.jsx(Bd,{text:"Surve",delay:u+.1}),P.jsx("br",{}),P.jsx(Bd,{text:"Infotech",delay:u+.25}),P.jsx("br",{}),P.jsx("span",{className:"hero-grad",children:P.jsx(Bd,{text:"Pvt. Ltd.",delay:u+.4})})]}),P.jsxs(Xt.p,{className:"hero-type",initial:{opacity:0},animate:{opacity:1},transition:{delay:u+.7},children:["We deliver ",P.jsx(U3,{words:["GIS & Mapping","Drone Surveys","Software Development","CAD Engineering","Remote Sensing"]})]}),P.jsx(Xt.p,{className:"hero-lead",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.8,delay:u+.8},children:n.description}),P.jsxs(Xt.div,{className:"btn-row",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.8,delay:u+1},children:[P.jsx(B_,{children:P.jsxs("a",{href:"#services",className:"btn",children:["Explore Our Services ",P.jsx(Ix,{size:17})]})}),P.jsx(B_,{children:P.jsx("a",{href:"#contact",className:"btn ghost",children:"Get in touch"})})]}),P.jsxs(Xt.div,{className:"hero-bottom",initial:{opacity:0},animate:{opacity:1},transition:{delay:u+1.3},children:[P.jsx("span",{children:"MAHARASHTRA, INDIA"}),P.jsxs("a",{href:"#services",className:"scroll-cue",children:[P.jsx("i",{className:"mouse",children:P.jsx("b",{})})," SCROLL TO EXPLORE"]})]})]}),P.jsx("div",{className:"hero-coordinate",children:"18° 42' N 74° 14' E"})]}),P.jsx("div",{className:"marquee","aria-hidden":"true",children:P.jsx("div",{className:"marquee-track",children:[...e,...e].map((d,h)=>P.jsx("span",{children:d.name},h))})}),P.jsx("div",{className:"marquee reverse","aria-hidden":"true",children:P.jsx("div",{className:"marquee-track",children:[...rh,...rh].map((d,h)=>P.jsx("span",{children:d.name},h))})}),P.jsx("section",{className:"sx",id:"services","data-earth":"right",children:P.jsxs("div",{className:"side-col",children:[P.jsxs(xi,{className:"sec-head",children:[P.jsx("div",{children:P.jsxs("h2",{className:"display",children:["Our core ",P.jsx("span",{children:"services"})]})}),P.jsx("p",{className:"sx-text",children:n.servicesIntro})]}),P.jsx("div",{className:"svc-grid",children:e.map((d,h)=>P.jsx(xi,{delay:h*.08,direction:"zoom",children:P.jsx(z_,{children:P.jsxs("article",{className:"svc-tile",children:[P.jsxs("div",{className:"svc-tile-img",children:[P.jsx("img",{src:d.image,alt:d.name,loading:"lazy"}),P.jsx("span",{className:"svc-no",children:String(h+1).padStart(2,"0")})]}),P.jsxs("div",{className:"svc-tile-body",children:[P.jsx("h3",{children:d.name}),P.jsx("p",{children:d.short})]})]})})},d.slug))}),P.jsxs(xi,{className:"how-head",children:[P.jsx("div",{className:"eyebrow",children:"HOW WE WORK"}),P.jsxs("h3",{className:"how-title",children:["From requirement to ",P.jsx("span",{children:"delivery"})]})]}),P.jsx(q3,{})]})}),P.jsx("section",{className:"sx sx-projects",id:"projects","data-earth":"left",children:P.jsxs("div",{className:"side-col",children:[P.jsxs(xi,{className:"sec-head",children:[P.jsx("div",{children:P.jsxs("h2",{className:"display",children:["Project ",P.jsx("span",{children:"showcase"})]})}),P.jsx("p",{className:"note",style:{margin:0},children:"Illustrative capability showcases — replace with verified company case studies before launch."})]}),P.jsx("div",{className:"proj-bento",children:r.map((d,h)=>P.jsx(xi,{direction:h%2?"right":"left",children:P.jsx(z_,{children:P.jsxs("article",{className:"proj-card",children:[P.jsx("img",{src:d.image,alt:d.title,loading:"lazy"}),P.jsxs("div",{children:[P.jsx("small",{children:d.category.toUpperCase()}),P.jsx("h3",{children:d.title})]})]})})},d.slug))})]})}),P.jsx("section",{className:"sx",id:"vision","data-earth":"right",children:P.jsxs("div",{className:"side-col",children:[P.jsxs(xi,{className:"sec-head",children:[P.jsx("div",{children:P.jsxs("h2",{className:"display",children:["Driven by purpose. ",P.jsx("span",{children:"Built on trust."})]})}),P.jsx("p",{className:"sx-text",children:l})]}),P.jsx(j3,{})]})}),P.jsx("section",{className:"sx",id:"about","data-earth":"left",children:P.jsxs("div",{className:"side-col",children:[P.jsxs("div",{className:"about-split",children:[P.jsxs(xi,{direction:"left",className:"about-copy",children:[P.jsxs("h2",{className:"display",children:["Three decades of ",P.jsx("span",{children:"IT solutions excellence"})]}),P.jsx("p",{className:"sx-text",children:n.about}),P.jsx("ul",{className:"about-tags","aria-label":"What we do",children:["Software development","GIS & geospatial","Digitization","Drone & DGPS surveys"].map(d=>P.jsxs("li",{children:[P.jsx(VC,{size:16}),d]},d))})]}),P.jsxs(xi,{direction:"right",className:"about-collage",children:[P.jsx("figure",{className:"ac ac-main",children:P.jsx("img",{src:rn("images/about-main.jpg"),alt:"Drone survey over a river valley with a GIS overlay"})}),P.jsxs("figure",{className:"ac ac-drone",children:[P.jsx("img",{src:rn("images/about-drone.jpg"),alt:"Survey drone in flight",loading:"lazy"}),P.jsx("figcaption",{children:"Drone surveys"})]}),P.jsxs("figure",{className:"ac ac-gis",children:[P.jsx("img",{src:rn("images/about-gis.jpg"),alt:"3D terrain mesh generated from survey data",loading:"lazy"}),P.jsx("figcaption",{children:"Terrain & GIS"})]}),P.jsxs("span",{className:"float-badge",children:[P.jsx("b",{children:"Since"}),n.founded]})]})]}),P.jsx(H3,{}),P.jsxs(xi,{className:"how-head",children:[P.jsx("div",{className:"eyebrow",children:"OUR JOURNEY"}),P.jsxs("h3",{className:"how-title ms-title",children:["Milestones that ",P.jsx("span",{children:"define us"})]})]}),P.jsx(k3,{items:t})]})}),P.jsx("section",{className:"sx sx-last",id:"contact","data-earth":"right",children:P.jsx("div",{className:"side-col",children:P.jsxs("div",{className:"contact-split",children:[P.jsxs(xi,{direction:"left",children:[P.jsxs("h2",{className:"display",children:["Let's build the ",P.jsx("span",{children:"future together."})]}),P.jsx("p",{className:"sx-text",children:"Connect with our team to discuss your engineering, GIS, drone survey or software requirements."}),P.jsxs("div",{className:"cinfo-list",children:[P.jsxs("div",{className:"cinfo-pill",children:[P.jsx("span",{children:P.jsx(Fx,{size:18})}),P.jsxs("div",{children:[P.jsx("small",{children:"LOCATION"}),P.jsx("b",{children:o.location})]})]}),P.jsxs("div",{className:"cinfo-pill",children:[P.jsx("span",{children:P.jsx(YC,{size:18})}),P.jsxs("div",{children:[P.jsx("small",{children:"EMAIL"}),P.jsx("b",{children:o.email})]})]}),P.jsxs("div",{className:"cinfo-pill",children:[P.jsx("span",{children:P.jsx(ZC,{size:18})}),P.jsxs("div",{children:[P.jsx("small",{children:"PHONE"}),P.jsx("b",{children:o.phone})]})]})]})]}),P.jsx(xi,{direction:"right",children:P.jsx(O3,{})})]})})})]})}function $3(){return P.jsxs(P.Fragment,{children:[P.jsx(bC,{}),P.jsx(cE,{}),P.jsx(uR,{}),P.jsx(D3,{}),P.jsx(L3,{}),"   ",P.jsx(dR,{}),P.jsx("main",{style:{position:"relative",zIndex:2},children:P.jsx(Y3,{})}),P.jsx(hR,{})]})}lE.createRoot(document.getElementById("root")).render(P.jsx(tE.StrictMode,{children:P.jsx(G3,{children:P.jsx($3,{})})}));
