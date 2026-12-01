const __MAGIC__=()=>{let e,t,s,o,i,l,r,a,n,c,f,p,d,m,u,h,y,g,{h:w,app:b}=(e={},t=[],s=e=>e,o=t.map,i=Array.isArray,l=e=>"function"==typeof e,r=e=>{let t="";if("string"==typeof e)return e;if(i(e))for(let s=0,o;s<e.length;s++)(o=r(e[s]))&&(t+=(t&&" ")+o);else for(let s in e)e[s]&&(t+=(t&&" ")+s);return t},a=(e,t)=>{for(let s in{...e,...t})if(l(i(e[s])?e[s][0]:e[s]))t[s]=e[s];else if(e[s]!==t[s])return!0},n=e=>null==e?e:e.key,c=(e,t,s,o,i,l)=>{if("style"===t)for(let i in{...s,...o})s=null==o||null==o[i]?"":o[i],"-"===i[0]?e[t].setProperty(i,s):e[t][i]=s;else"o"===t[0]&&"n"===t[1]?((e.events||(e.events={}))[t=t.slice(2)]=o)?s||e.addEventListener(t,i):e.removeEventListener(t,i):!l&&"list"!==t&&"form"!==t&&t in e?e[t]=null==o?"":o:null==o||!1===o?e.removeAttribute(t):e.setAttribute(t,o)},f=(e,t,s)=>{s=s||"svg"===e.tag;let o=e.props,i=3===e.type?document.createTextNode(e.tag):s?document.createElementNS("http://www.w3.org/2000/svg",e.tag,o.is&&o):document.createElement(e.tag,o.is&&o);for(let e in o)c(i,e,null,o[e],t,s);for(let o=0;o<e.children.length;o++)i.appendChild(f(e.children[o]=d(e.children[o]),t,s));return e.node=i},p=(e,t,s,o,i,l)=>{if(s===o);else if(null!=s&&3===s.type&&3===o.type)s.tag!==o.tag&&(t.nodeValue=o.tag);else if(null==s||s.tag!==o.tag)t=e.insertBefore(f(o=d(o),i,l),t),null!=s&&e.removeChild(s.node);else{let e,r,a,m,u=s.props,h=o.props,y=s.children,g=o.children,w=0,b=0,v=y.length-1,x=g.length-1;for(let e in l=l||"svg"===o.tag,{...u,...h})("value"===e||"selected"===e||"checked"===e?t[e]:u[e])!==h[e]&&c(t,e,u[e],h[e],i,l);for(;b<=x&&w<=v&&null!=(a=n(y[w]))&&a===n(g[b]);)p(t,y[w].node,y[w],g[b]=d(g[b++],y[w++]),i,l);for(;b<=x&&w<=v&&null!=(a=n(y[v]))&&a===n(g[x]);)p(t,y[v].node,y[v],g[x]=d(g[x--],y[v--]),i,l);if(w>v)for(;b<=x;)t.insertBefore(f(g[b]=d(g[b++]),i,l),(r=y[w])&&r.node);else if(b>x)for(;w<=v;)t.removeChild(y[w++].node);else{let o={},c={};for(let e=w;e<=v;e++)null!=(a=y[e].key)&&(c[a]=y[e]);for(;b<=x;){if(a=n(r=y[w]),m=n(g[b]=d(g[b],r)),o[a]||null!=m&&m===n(y[w+1])){null==a&&t.removeChild(r.node),w++;continue}null==m||1===s.type?(null==a&&(p(t,r&&r.node,r,g[b],i,l),b++),w++):(a===m?(p(t,r.node,r,g[b],i,l),o[m]=!0,w++):null!=(e=c[m])?(p(t,t.insertBefore(e.node,r&&r.node),e,g[b],i,l),o[m]=!0):p(t,r&&r.node,null,g[b],i,l),b++)}for(;w<=v;)null==n(r=y[w++])&&t.removeChild(r.node);for(let e in c)null==o[e]&&t.removeChild(c[e].node)}}return o.node=t},d=(e,t)=>!0!==e&&!1!==e&&e?l(e.tag)?((!t||null==t.memo||((e,t)=>{for(let s in e)if(e[s]!==t[s])return!0;for(let s in t)if(e[s]!==t[s])return!0})(t.memo,e.memo))&&((t=e.tag(e.memo)).memo=e.memo),t):"string"==typeof e||"number"==typeof e?h(e):e:h(""),m=t=>3===t.nodeType?h(t.nodeValue,t):u(t.nodeName.toLowerCase(),e,o.call(t.childNodes,m),1,t),u=(e,{key:t,...s},o,i,l)=>({tag:e,props:s,key:t,children:o,type:i,node:l}),h=(s,o)=>u(s,e,t,3,o),y=e=>i(e)?e.flat(1/0).map(e=>y(e)):"string"==typeof e||"number"==typeof e?h(e):e,{h:(s,{class:o,...l},a=t)=>(a=i(a)?a:[a],u(s,{...l,...o?{class:r(o)}:e},y(a))),app:({node:o,view:r,subscriptions:n,dispatch:c=s,init:f=e})=>{let d,u,h=o&&m(o),y=[],g=e=>{d!==e&&(null==(d=e)&&(c=n=w=s),n&&(y=((e,s=t,o)=>{let i=[];for(let t=0,l,r;t<e.length||t<s.length;t++)l=e[t],i.push((r=s[t])&&!0!==r?!l||r[0]!==l[0]||a(r[1],l[1])?[r[0],r[1],(l&&l[2](),r[0](o,r[1]))]:l:l&&l[2]());return i})(y,n(d),c)),r&&!u&&requestAnimationFrame(w,u=!0))},w=()=>o=p(o.parentNode,o,h,h=r(d),b,u=!1),b=function(e){c(this.events[e.type],e)};return(c=c((e,t)=>l(e)?c(e(d,t)):i(e)?l(e[0])?c(e[0],e[1]):e.slice(1).map(e=>e&&!0!==e&&(e[0]||e)(c,e[1]),g(e[0])):g(e)))(f),c}}),v=e=>(t={},s)=>{if(H.is(s,"undefined")){if(t.props)return w(e,{},[t]);H.is(t,"string")||H.is.number(t)||H.is(t,"function")||H.is.array(t)?(s=t,t={}):H.is(t.View,"function")&&(s=t.View,t={})}return w(e,t,s)},x=v("a");v("abbr"),v("address"),v("animate"),v("animateMotion"),v("animateTransform"),v("area"),v("article"),v("aside"),v("audio"),v("b"),v("base"),v("bdi"),v("bdo"),v("blockquote"),v("body"),v("br");let k=v("button");v("canvas"),v("caption");let C=v("circle");v("cite"),v("clipPath");let N=v("code");v("col"),v("colgroup"),v("color-profile"),v("data"),v("datalist"),v("dd"),v("defs"),v("del"),v("desc"),v("description"),v("details"),v("dfn"),v("dialog"),v("discard");let j=v("div");v("dl"),v("dt"),v("ellipse"),v("em"),v("embed"),v("feBlend"),v("feColorMatrix"),v("feComponentTransfer"),v("feComposite"),v("feConvolveMatrix"),v("feDiffuseLighting"),v("feDisplacementMap"),v("feDistantLight"),v("feDropShadow"),v("feFlood"),v("feFuncA"),v("feFuncB"),v("feFuncG"),v("feFuncR"),v("feGaussianBlur"),v("feImage"),v("feMerge"),v("feMergeNode"),v("feMorphology"),v("feOffset"),v("fePointLight"),v("feSpecularLighting"),v("feSpotLight"),v("feTile"),v("feTurbulence"),v("fencedframe"),v("fieldset"),v("figcaption"),v("figure"),v("filter");let $=v("footer");v("foreignObject"),v("form");let M=v("g");v("h1");let F=v("h2"),A=v("h3"),L=v("h4"),T=v("h5");v("h6"),v("hatch"),v("hatchpath"),v("head");let E=v("header");v("hgroup"),v("hr"),v("html"),v("i"),v("iframe"),v("image");let B=v("img"),S=v("input");v("ins"),v("kbd"),v("label"),v("legend");let I=v("li");v("line"),v("linearGradient"),v("link");let W=v("main");v("map"),v("mark"),v("marker"),v("mask"),v("math"),v("menu"),v("mesh"),v("meshgradient"),v("meshpatch"),v("meshrow"),v("meta"),v("metadata"),v("meter"),v("mpath");let O=v("nav");v("noscript"),v("object"),v("ol"),v("optgroup"),v("option"),v("output");let R=v("p");v("param");let z=v("path");v("pattern"),v("picture"),v("polygon"),v("polyline");let D=v("pre");v("progress"),v("q"),v("radialGradient"),v("rb"),v("rect"),v("rp"),v("rt"),v("rtc"),v("ruby"),v("s"),v("samp"),v("script"),v("search"),v("section"),v("select"),v("selectedcontent"),v("set"),v("slot"),v("small"),v("solidcolor"),v("source");let P=v("span");v("stop"),v("strong"),v("style"),v("sub"),v("summary"),v("sup");let q=v("svg");v("switch"),v("symbol"),v("table"),v("tbody"),v("td"),v("template"),v("text"),v("textPath"),v("textarea"),v("tfoot"),v("th"),v("thead"),v("time"),v("title"),v("tr"),v("track"),v("tspan"),v("u");let _=v("ul");v("unknown"),v("use"),v("var"),v("video"),v("view"),v("wbr");let G=({to:e,action:t=J.go,text:s,...o},i)=>{let{href:l,nofollow:r,noreferrer:a,...n}=o;return n.href=e=e||l||"",s&&i?s=[s,i]:s||(s=i||e),"/"===e[0]||"#"===e[0]?n.onclick=(e,s)=>s?(s.preventDefault(),t(e,s)):e:(n.target="_blank",n.rel="noopener",r&&(n.rel+=" nofollow"),a&&(n.rel=`${n.rel} noreferrer`)),x(n,s)},U=e=>{let{collapse:t,items:s=[],text:o,url:i,...l}=e,r={class:{}},{to:a}=l;a===i&&(r.class.active=!0);let n=[];return(!t||i.includes(a??"undefined"))&&s.length&&(n=_(s.map(e=>U({url:i,collapse:t,...e})))),I(r,[a?G(l,o):P(l,o),n])},V=(e,t)=>{"string"==typeof e?e={content:e}:t?e={content:t,...e}:Array.isArray(e)&&(e={content:e.join("")});let{content:s,lines:o=!0}=e;return j({class:{Pre:!0,lines:o&&"false"!==o}},[j({class:"menu"},[k({onclick:[J.pre.clip,e=>({e,content:s})]},"copy")]),D(s.trim().split("\n").map(V.Line))])};V.Comment=e=>P({class:"comment"},e),V.Line=e=>N({class:"line"},V.Words(e)),V.Word=e=>{if(!e)return"";let t=e.includes("://"),s=e.startsWith("mailto:")||e.includes("@")&&e.includes(".");if(t||s)return G({to:e,text:e});let o="";return("state"===e?o="state":"actions"===e?o="actions":"effects"===e?o="effects":"subscriptions"===e?o="subscriptions":H.pre.keywords.includes(e)?o="keyword":H.pre.builtins.includes(e)?o="builtin":H.pre.booleans.includes(e)&&(o="boolean"),o)?P({class:o},e):e},V.Words=e=>{let[t,...s]=e.split(H.pre.commentRegex);if(!t.endsWith(":")&&s.length)return[V.Words(t),V.Comment(s.join("").split(H.pre.wordRegex).map(V.Word))];let o=[],i=e;return(e.replace(H.pre.stringRegex,e=>{if(i){let[t,s]=i.split(e);t&&o.push(t.split(H.pre.wordRegex).map(V.Word).filter(e=>e)),i=s}o.push(P({class:"string"},e))}),i!==e)?(i&&o.push(i.split(H.pre.wordRegex).map(V.Word).filter(e=>e)),o):e.split(H.pre.wordRegex).filter(e=>e).map(V.Word)};let H={is:((g=(e,t)=>"function"==typeof g[t]?g[t](e):typeof e===t).number=e=>e===+e,g.integer=e=>e===+e&&e===(0|e),g.float=e=>e===+e,g.array=e=>Array.isArray(e),g.regexp=e=>e instanceof RegExp,g.date=e=>e instanceof Date,g.error=e=>e instanceof Error,g.nil=e=>null===e,g.null=e=>null===e,g.promise=e=>e instanceof Promise,g.objectNative=e=>"[object Object]"===Object.prototype.toString.call(e),g),pre:{booleans:["true","false"],builtins:["Array","Object","String","Number","RegExp","Null","Symbol","Set","WeakSet","Map","WeakMap","setInterval","setTimeout","Promise","JSON","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"],commentRegex:/(\/\/)/gim,keywords:["let","this","long","package","float","goto","private","class","if","short","while","protected","with","debugger","case","continue","volatile","interface","instanceof","super","synchronized","throw","extends","final","export","throws","try","import","double","enum","boolean","abstract","function","implements","typeof","transient","break","default","do","static","void","int","new","async","native","switch","else","delete","null","public","var","await","byte","finally","catch","in","return","for","get","const","char","module","exports","require","npm","install","=>"],stringRegex:/("|')(.*?)\1/gim,wordRegex:/( )/gim},preventDefault:e=>(e.preventDefault(),e)},J={changeTheme:e=>({...e,pageClass:{...e.pageClass,light:"dark"===e.theme},theme:"dark"===e.theme?"light":"dark"}),go:(e,t)=>{if(!t||!t.currentTarget)return e;let s=t.currentTarget.href.replace(window.location.origin,""),[o,i=""]=s.split("#");if(o===e.url&&i===e.hash)return i&&(window.location.hash=i),e;let l=e.pages,r=l&&l[o]&&l[o].title;r&&(document.title=e.title=r),o!==e.url?i||window.scrollTo({top:0}):window.location.hash=i;let{scrollY:a}=window;return window.history.pushState({url:o,hash:i,scrollY:a},String(e.title),s),{...e,url:o,hash:i,prev:e.url}},nospy:{toggle:e=>(e.nospy.show=!e.nospy.show,{...e})},pop:(e,t)=>{let{pathname:s,hash:o}=window.location;o=o.substring(1);let i=0;return t&&t.state&&(s=t.state.url,o=t.state.hash,i=t.state.scrollY||0),o?window.location.hash=o:window.scroll({top:i}),{...e,url:s,hash:o}},pre:{clip:(e,{content:t})=>{if("u">typeof document&&"function"==typeof document.execCommand){let e=document.createElement("textarea");e.id="copy",e.innerHTML=t,document.body.appendChild(e);let s=document.getElementById("copy");s.select(),document.execCommand("copy"),document.body.removeChild(s)}return e}}},Y=(e,t)=>{let s=s=>e(t,s);return addEventListener("popstate",s),()=>removeEventListener("popstate",s)},K={"/css/":e=>[F(e.title),R("parse/stringify/write css in js"),R("NO dynamic css, css gets output as css file. whenever possible, use dynamic classes instead."),R(["if there is absolute need for dynamic css,"," feel free to use the style property of the"," html tag / webcomponent you want to dynamically change,"," unfortunately, this library will not help you with that."]),(e=>{if("string"==typeof e)e={project:e};else if(!e.project)return;let{branch:t="master",host:s="github"}=e,{project:o=!1}=e,i="",l=o;o.startsWith("@")?(i="@",o=o.substr(1)):l=o.split("/")[1];let r=[["npm",(e=o)=>e&&{to:`https://www.npmjs.com/package/${l}`,src:`https://img.shields.io/npm/v/${i}${e}?color=blue`}],["node",(e=o)=>e&&{src:`https://img.shields.io/node/v/${i}${e}?color=blue`}],["license",(e=o)=>e&&{src:`https://img.shields.io/npm/l/${i}${e}?color=blue`}],["travis",(e=o)=>e&&{to:`https://travis-ci.com/${e}`,src:`https://img.shields.io/travis/com/${e}/${t}`}],["appveyor",(e=o)=>{if(e){let[s,o]=e.split("/");return s=s.replace(/-/g,""),{to:`https://ci.appveyor.com/project/${s}/${o}/branch/${t}`,src:`https://img.shields.io/appveyor/ci/${s}/${o}/${t}.svg`}}}],["coveralls",(e=o)=>({to:`https://coveralls.io/${s}/${e}`,src:`https://img.shields.io/coveralls/${s}/${e}/${t}.svg`})],["snyk",(e=o)=>e&&{to:`https://snyk.io/test/${s}/${e}`,src:`https://img.shields.io/snyk/vulnerabilities/github/${e}.svg`}]].map(([t,s])=>s(e[t]));if(r.length)return _({class:"GitBadges"},r.map(({to:e,src:t})=>{if(!t)return;let s=(e=>{"string"==typeof e&&(e={src:e});let{loading:t="lazy"}=e;if(e.src)return Object.hasOwn(e,"alt")||(e.title?e.alt=e.title:e.alt=""),e.loading=t,B(e)})({src:t,height:"23"});return e?I(G({to:e},s)):I(s)}))})("@magic/css"),F({id:"installation"},"installation"),V("npm install --save-exact @magic/css"),F({id:"usage"},"usage:"),L({id:"cli"},"cli:"),R("@magic/css includes a cli script that can handle most usecases the internal javascript api allows."),R(["to use this cli from any directory, ",V("npm install -g @magic/css")," is a useful shortcut."," after the global install, you can just call `mcss` from anywhere in your terminal to see the help."]),V(`
@magic/css
commands:
stringify - convert css in js to css
parse     - convert css in js to an array of key value pairs
full      - get a full result object.

flags:
--minified - output minified css - alias: ["--m", "-m"]
--help     - alias: ["-h"]
--out      - directory to write output files to. omit to print to stdout - alias: ["--o", "-o"]
--in       - directory with source files, needs index.js to exist - alias: ["--i", "-i"]

examples:
mcss parse --in ./css --out ./css
mcss stringify --in ./styles --out ./css
`),A({id:"import"},"import"),V("import css from '@magic/css'"),F({id:"api"},"api"),A({id:"api-css"},"css (full result)"),V(`
import css from '@magic/css'

const style = {
  body: {
    color: 'green',
  },
  '.class': {
    color: 'orange',
  },
  '#id': {
    color: 'purple'
  },
}

const result = await css(style)

// returns
Object {
  // nicely formatted css string
  css: 'body { color: green; }\\n .class { color: orange; }\\n #id { color: purple; }\\n',
  // minimal whitespace
  minified: 'body{color:green}.class{color:orange}#id{color:purple}',
  // array of used classes if any
  classes: ['.class'],
  // array of used ids if any
  ids: ['#id'],
  // array of used selectors
  selectors: ['body', '.class', '#id'],
  //ast of this css object
  parsed: [['body', { color: 'green' }], ['.class', { color: 'orange' }], ['#id', { color: 'purple' }]],
}`),A({id:"api-parse"},"parse"),V(`
const style = {
  '.className': {
    '#id': {
      color: 'orange',
    },
  },
}

const ast = css.parse(style)
// ast
[['.className #id', { color: 'orange' } ]]
`),A({id:"api-stringify"},"stringify"),V(`
const style = {
  '.className': {
    '#id': {
      color: 'white',
    },
  },
}

await css.stringify(style)
// css string
\`.className #id { color: white; }\\n\`
`),A({id:"api-write"},"write to filesystem"),V(`
const style = {
  '.className': {
    '#id': {
      color: opts.textColor,
    },
  },
}

// writes styles to ./out.css
await css.write(style, { OUTFILE: './out.css' })
// writes styles to ./outfile.css
await css.write(style, { OUTFILE: './outfile.css' })`),F({id:"styles"},"styles"),R(["styles are a javascript object."," the keys are selectors and the values are nested objects of css rules,"," where the keys of the objects are assumed to be selectors"," unless the value associated with the key is not an object"]),V(`
const style = {
'.className': {
  color: 'green',
},
}
await css.stringify(style)
// .className { color:green; }`),A({id:"styles-pseudo-classes"},"pseudo classes: (:hover, :active)"),R("css pseudo classes in nested css get found if their object key starts with a &"),V(`
const style = {
'div': {
  color: 'red',
  '&:hover': {
    color: 'green',
  },
},
}

await css.stringify(style)
// div { color: red; }
// div:hover { color: green; }`),A({id:"styles-selector-nesting"},"selector nesting"),V(`
const style = {
'div': {
  'p, &:hover': {
    color: 'red',
  },
},
}
await css.stringify(style)
// div p, div:hover { color: red; }`),A({id:"styles-prefix-without-space"},"prefix without space"),R(["to prefix the parent of the selector using the child selectors,"," add a & at the end of any selectors but the last one."]),V(`
const style = {
  '.class': {
    'p&, :hover': {
      color: 'orange',
    },
  },
}

await css.stringify(style)

// p.class, .class :hover { color: orange; }
`),A({id:"styles-prefix-all-without-space"},"prefix all without space"),R(["if the & is at the end of a selector,"," the & will be applied to each of them."]),V(`
const style = {
  '.class': {
    'div, p&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div.class, p.class { color: orange; }
`),A({id:"styles-prefix-with-space"},"prefix with space"),R("to prefix the parent with a space, use a double && instead of a single &"),V(`
const style = {
  '#id': {
    '.class2&&, .class3': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// .class2 #id, #id .class3 { color: orange; }
`),A({id:"styles-prefix-all-with-space"},"prefix all with space"),R(["if the && is at the end of a selector,"," the && will be applied to each of them."]),V(`
const style = {
  '.class': {
    'div, p&&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div .class, p .class { color: orange; }
`),A({id:"styles-media-queries"},"media queries"),R("Mediaqueries can use the vars.widths object to determine appropriate breakpoint sizes."),R("Default widths:"),V(`
vars.widths = {
  tablet: '500px',
  laptop: '900px',
  desktop: '1200px',
  agency: '1600px',
}
`),R("Usage of the vars.widths in media queries:"),V(`
const style = {
  [\`@media screen and (min-width: $\{vars.widths?.tablet || '500px'})\`]: {
    '#id': {
      color: opts.textColor,
    },
  },
}

await css.stringify(style)
// css string
\`
@media screen and (min-width: 500px) {
  #id {
    color: green;
  }
}
\``),A({id:"styles-keyframes"},"keyframes for animations"),V(`
const style = {
'@keyframes anim-name': {
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
  }
}

await css.stringify(style)

// css string
\`
@keyframes anim-name {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
\``),A({id:"styles-webfonts"},"webfonts"),L("Font V2"),R("This approach allows definition of font-style, font-weight, and local font names."),T("Pseudocode"),V(`
@font-face: {
  family: 'name',
  url: '/fonts/',
  styles: {
    (normal|italic): {
      weight: ['LocalName', 'Local Name']
    }
  }
}
`),V(`
const style = {
    '@font-face': {
      family: 'font-name',
      url: '/fonts/',
      styles: {
        normal: {
          400: ['FontName', 'Font Name'],
          600: ['FontNameBold', 'Font Name Bold']
        },
        italic: {
          400: ['FontNameItalic', 'Font Name Italic'],
        },
      },
    },
  }

  const out = await css.stringify(style)

  // out.css string
  @font-face {
    font-family: 'font-name';
    font-style: normal;
    font-weight: 400;
    src:
      local('FontName'),
      local('Font Name'),
      url('/fonts/font-name-400-normal.woff2') format('woff2');
  }

  @font-face {
    font-family: 'font-name';
    font-style: normal;
    font-weight: 600;
    src:
      local('FontNameBold'),
      local('Font Name Bold'),
      url('/fonts/font-name-600-normal.woff2') format('woff2');
  }

  @font-face {
    font-family: 'font-name';
    font-style: italic;
    font-weight: 400;
    src:
      local('FontNameItalic'),
      local('Font Name Italic'),
      url('/fonts/font-name-400-italic.woff2') format('woff2');
  }
  `),L("Font V1 - DEPRECATED"),R("This approach does not allow definition of local fonts to load, and therefore is deprecated."),V(`
  const style = {
    '@font-face': {
      family: 'font-name',
      url: '/fonts/',
      styles: ['normal', 'italic'],
      weights: [400, 600],
    },
  }

  const out = await css.stringify(style)

  // out.css string

  @font-face {
    font-family: 'font-name';
    font-style: normal;
    font-weight: normal;
    src: url('/fonts/font-name-400-normal.eot');
    src: url('/fonts/font-name-400-normal.eot#iefix') format('embedded-opentype'),',
    url('/fonts/font-name-400-normal.ttf') format('truetype'),',
    url('/fonts/font-name-400-normal.woff') format('woff'),',
    url('/fonts/font-name-400-normal.woff2') format('woff2'),',
    url('/fonts/font-name-400-normal.svg#font-name') format('svg');',
  }

  // ... repeated for all styles and weights that were defined
  `),L({id:"styles-css-overload"},"css overload"),R("Css allows overloads for props, to provide fallback values for old browsers"),V(`
{
  body: {
    color: ['green', 'red'],
  },
}
  `),R("turns into"),V(`
body {
  color: green;
  color: red;
}
`),F({id:"source"},"source"),R(["the source for this page is in the ",G({to:"https://github.com/magic/css/tree/master/example"},"example directory")," and gets built and published to github using ",G({to:"https://github.com/magic/core"},"@magic/core")])],"/css/404/":()=>j("404 - not found.")};b({init:{...{description:"parse/stringify/write css in js",logotext:"@magic/css",menu:[{text:"installation",to:"/css/#installation"},{text:"cli",to:"/css/#cli"},{text:"import",to:"/css/#import"},{items:[{text:"css (full result)",to:"/css/#api-css"},{text:"parse",to:"/css/#api-parse"},{text:"stringify",to:"/css/#api-stringify"},{text:"write to filesystem",to:"/css/#api-write"}],text:"api",to:"/css/#api"},{items:[{text:":pseudo classes",to:"/css/#styles-pseudo-classes"},{text:"selector nesting",to:"/css/#styles-selector-nesting"},{text:"prefix w/ space",to:"/css/#styles-prefix-with-space"},{text:"prefix all w/ space",to:"/css/#styles-prefix-all-with-space"},{text:"prefix w/o space",to:"/css/#styles-prefix-without-space"},{text:"prefix all w/o space",to:"/css/#styles-prefix-all-without-space"},{text:"media queries",to:"/css/#styles-media-queries"},{text:"keyframes",to:"/css/#styles-keyframes"},{text:"webfonts",to:"/css/#styles-webfonts"},{text:"overloads",to:"/css/#styles-css-overload"}],text:"styles",to:"/css/#styles"},{text:"source",to:"/css/#source"}],nospy:{show:!1},pageClass:{},pages:{"/css/404/":{description:"404 - not found.",title:"404 - not found"}},root:"/css/",theme:"dark",title:"@magic/css",url:"/css/"},url:window.location.pathname,hash:window.location.hash.substr(1)},subscriptions:e=>[[Y,J.pop]],view:e=>{let t=K[e.url]?e.url:"/404/",s=K[t],o=e.pages&&e.pages[t];return o&&Object.keys(o).forEach(t=>{e[t]=o[t]}),e.url=t,(({page:e,state:t},s)=>W({id:"Magic",class:t.pageClass},j({class:{Wrapper:!0}},[((e={},t=[])=>{let{logo:s,menu:o,logotext:i,hash:l,url:r}=e;if(s||o||i)return E({class:"Header"},[G({to:"/",class:"Logo"},[q({viewBox:"0 0 512 444"},[z({d:"M512 444L256 0 0 444z",fill:"#663695"}),C({cx:"256",cy:"294",r:"130",fill:"#fff"}),C({cx:"256",cy:"281",r:"40",fill:"#663695"}),z({d:"M256 350v44m24-44l1 13c1 27 29 27 29-7m-160-72s46-47 106-47c59 0 106 47 106 47s-47 43-106 43c-60 0-106-43-106-43zm65-75a134 134 0 0189 2",class:"stroke"}),z({d:"M256 81v53m184 270l-43-29M72 404l43-29",class:"stroke white"})])]),i&&R(i),o&&((e={})=>{let{collapse:t=!0,menu:s,hash:o}=e,{class:i="",url:l}=e;return i.includes("Menu")||(i=`Menu ${i}`.trim()),o&&l&&!l.endsWith(o)&&(l+=`#${o}`),O({className:i},_((s??[]).map(e=>U({...e,url:l,collapse:t}))))})({url:r,hash:l,menu:o}),t])})(t),j({class:"Page",id:"page"},e(t)),((e=[])=>$({class:"Footer"},[j({class:"Container"},[j({class:"Credits"},["made with a few bits of ",G({to:"https://magic.github.io/",target:"_blank",rel:"noopener"},"magic")]),e])]))(),s])))({page:s,state:e},[(({nospy:e={},cookies:t=[]})=>{let{show:s,title:o="Privacy Notice",content:i="This app neither saves, collects, nor shares any data about you.",buttonText:l="Awesome!"}=e;return s?j({class:"NoSpy"},[j({class:"Background",onclick:J.nospy.toggle}),j({class:"Container"},[o&&A(o),i&&R(i),S({onclick:J.nospy.toggle,value:l,type:"button"})])]):j({class:"NoSpy"},q({class:"icon",onclick:J.nospy.toggle,width:"25",height:"25",viewBox:"0 0 512 512"},[M([z({d:`
M507,208c-1-7-7-12-14-13c-7-1-13,3-16,9
c-5,11-16,19-29,19c-14,0-26-10-30-23c-2-8-11-13-19-11
C393,191,389,192,384,192c-35-0-64-29-64-64c0-5,1-9,2-14
c2-8-3-16-11-19C297,90,288,78,288,64c-0-13,8-24,19-29
c6-3,10-9,9-16c-1-7-6-12-13-14C288,2,272,0,256,0
C115,0,0,115,0,256c0,141,115,256,256,256c141-0,256-115,256-256
C512,239,510,224,507,209z M414,414C374,455,318,480,256,480s-118-25-158-66
C57,374,32,318,32,256S57,138,98,98C138,57,194,32,256,32c3,0,6,0,9,0
C259,42,256,52,256,64c0,24,13,44,33,55C288,122,288,125,288,128
c0,53,43,96,96,96c3,0,6-0,8-0C403,242,424,256,448,256
c11-0,22-3,32-8c0,3,0,6,0,9C480,318,455,374,414,414z
`}),C({cx:"192",cy:"128",r:"32"}),C({cx:"128",cy:"256",r:"32"}),C({cx:"288",cy:"384",r:"32"}),C({cx:"272",cy:"272",r:"16"}),C({cx:"400",cy:"336",r:"16"}),C({cx:"176",cy:"368",r:"16"})])]))})(e),((e={})=>q({class:"LightSwitch icon",onclick:J.changeTheme,height:25,width:25,viewBox:"0 0 352 460"},[z({d:"M149 48C96 48 48 95 47 143c-1 13 19 17 20 0-1-35 48-75 83-75 15 0 12-22-1-20z"}),z({d:"M176 0C74 0 0 83 0 176c9 91 84 118 100 204h20c-16-92-97-138-100-204C22 70 105 21 176 20zM95 400c2 68 20 48 40 60h82c20-12 38 8 40-60z"}),z({d:"M175 0c102 0 177 83 177 176-9 91-86 118-102 204h-20c16-92 99-138 102-204-2-106-86-155-157-156z"})]))(e)])},node:document.getElementById("Magic")})};__MAGIC__();