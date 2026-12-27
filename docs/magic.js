const __MAGIC__=()=>{let e,t,s,o,i,l,r,a,n,c,p,f,d,m,u,y,h,g,{h:w,app:v}=(e={},t=[],s=e=>e,o=t.map,i=Array.isArray,l=e=>"function"==typeof e,r=e=>{let t="";if("string"==typeof e)return e;if(i(e))for(let s=0,o;s<e.length;s++)(o=r(e[s]))&&(t+=(t&&" ")+o);else for(let s in e)e[s]&&(t+=(t&&" ")+s);return t},a=(e,t)=>{for(let s in{...e,...t})if(l(i(e[s])?e[s][0]:e[s]))t[s]=e[s];else if(e[s]!==t[s])return!0},n=e=>null==e?e:e.key,c=(e,t,s,o,i,l)=>{if("children"!==t&&"tag"!==t&&"props"!==t&&"node"!==t&&"memo"!==t)if("style"===t)for(let i in{...s,...o})s=null==o||null==o[i]?"":o[i],"-"===i[0]?e[t].setProperty(i,s):e[t][i]=s;else"o"===t[0]&&"n"===t[1]?((e.events||(e.events={}))[t=t.slice(2)]=o)?s||e.addEventListener(t,i):e.removeEventListener(t,i):!l&&"list"!==t&&"form"!==t&&t in e?e[t]=null==o?"":o:null==o||!1===o?e.removeAttribute(t):e.setAttribute(t,o)},p=(e,t,s)=>{s=s||"svg"===e.tag;let o=e.props,i=3===e.type?document.createTextNode(e.tag):s?document.createElementNS("http://www.w3.org/2000/svg",e.tag,o.is&&o):document.createElement(e.tag,o.is&&o);for(let e in o)c(i,e,null,o[e],t,s);for(let o=0;o<e.children.length;o++)i.appendChild(p(e.children[o]=d(e.children[o]),t,s));return e.node=i},f=(e,t,s,o,i,l)=>{if(s===o);else if(null!=s&&3===s.type&&3===o.type)s.tag!==o.tag&&(t.nodeValue=o.tag);else if(null==s||s.tag!==o.tag)t=e.insertBefore(p(o=d(o),i,l),t),null!=s&&e.removeChild(s.node);else{let e,r,a,m,u=s.props,y=o.props,h=s.children,g=o.children,w=0,v=0,b=h.length-1,x=g.length-1;for(let e in l=l||"svg"===o.tag,{...u,...y})("value"===e||"selected"===e||"checked"===e?t[e]:u[e])!==y[e]&&c(t,e,u[e],y[e],i,l);for(;v<=x&&w<=b&&null!=(a=n(h[w]))&&a===n(g[v]);)f(t,h[w].node,h[w],g[v]=d(g[v++],h[w++]),i,l);for(;v<=x&&w<=b&&null!=(a=n(h[b]))&&a===n(g[x]);)f(t,h[b].node,h[b],g[x]=d(g[x--],h[b--]),i,l);if(w>b)for(;v<=x;)t.insertBefore(p(g[v]=d(g[v++]),i,l),(r=h[w])&&r.node);else if(v>x)for(;w<=b;)t.removeChild(h[w++].node);else{let o={},c={};for(let e=w;e<=b;e++)null!=(a=h[e].key)&&(c[a]=h[e]);for(;v<=x;){if(a=n(r=h[w]),m=n(g[v]=d(g[v],r)),o[a]||null!=m&&m===n(h[w+1])){null==a&&t.removeChild(r.node),w++;continue}null==m||1===s.type?(null==a&&(f(t,r&&r.node,r,g[v],i,l),v++),w++):(a===m?(f(t,r.node,r,g[v],i,l),o[m]=!0,w++):null!=(e=c[m])?(f(t,t.insertBefore(e.node,r&&r.node),e,g[v],i,l),o[m]=!0):f(t,r&&r.node,null,g[v],i,l),v++)}for(;w<=b;)null==n(r=h[w++])&&t.removeChild(r.node);for(let e in c)null==o[e]&&t.removeChild(c[e].node)}}return o.node=t},d=(e,t)=>!0!==e&&!1!==e&&e?l(e.tag)?((!t||null==t.memo||((e,t)=>{for(let s in e)if(e[s]!==t[s])return!0;for(let s in t)if(e[s]!==t[s])return!0})(t.memo,e.memo))&&((t=e.tag(e.memo)).memo=e.memo),t):"string"==typeof e||"number"==typeof e?y(e):e:y({},""),m=t=>3===t.nodeType?y(t.nodeValue,t):u(t.nodeName.toLowerCase(),e,o.call(t.childNodes,m),1,t),u=(e,{key:t,...s},o,i,l)=>({tag:e,props:s,key:t,children:o,type:i,node:l}),y=(s,o)=>"string"==typeof o&&null!=s&&"object"==typeof s?u(o,e,t,3):u(s,e,t,3,o),h=e=>i(e)?e.flat(1/0).map(e=>h(e)):"string"==typeof e||"number"==typeof e?y(e):e,{h:(s,{class:o,...l},a=t)=>(a=i(a)?a:[a],u(s,{...l,...o?{class:r(o)}:e},h(a))),app:({node:o,view:r,subscriptions:n,dispatch:c=s,init:p=e})=>{let d,u,y=o&&m(o),h=[],g=e=>{d!==e&&(null==(d=e)&&(c=n=w=s),n&&(h=((e,s=t,o)=>{let i=[];for(let t=0,l,r;t<e.length||t<s.length;t++)l=e[t],i.push((r=s[t])&&!0!==r?!l||r[0]!==l[0]||a(r[1],l[1])?[r[0],r[1],(l&&l[2](),r[0](o,r[1]))]:l:l&&l[2]());return i})(h,n(d),c)),r&&!u&&requestAnimationFrame(w,u=!0))},w=()=>o=f(o.parentNode,o,y,y=r(d),v,u=!1),v=function(e){c(this.events[e.type],e)};return(c=c((e,t)=>l(e)?c(e(d,t)):i(e)?l(e[0])?c(e[0],e[1]):e.slice(1).map(e=>e&&!0!==e&&(e[0]||e)(c,e[1]),g(e[0])):g(e)))(p),c}}),b=e=>(t={},s)=>{if(H.is(s,"undefined")){if(t.props)return w(e,{},[t]);H.is(t,"string")||H.is.number(t)||H.is(t,"function")||H.is.array(t)?(s=t,t={}):H.is(t.View,"function")&&(s=t.View,t={})}return w(e,t,s)},x=b("a");b("b"),b("body");let k=b("button"),C=b("circle"),N=b("code");b("description");let j=b("div");b("filter");let $=b("footer"),A=b("g"),F=b("h2"),M=b("h3"),E=b("h4"),L=b("h5");b("head");let T=b("header");b("i"),b("image");let W=b("img"),B=b("input"),I=b("li");b("line"),b("link");let S=b("main");b("map"),b("menu"),b("meta");let R=b("nav"),z=b("p"),O=b("path"),_=b("pre");b("s"),b("script"),b("select");let q=b("span"),P=b("svg");b("text"),b("title");let D=b("ul");b("view");let U=({to:e,action:t=J.go,text:s,...o},i)=>{let{href:l,nofollow:r,noreferrer:a,...n}=o;return n.href=e=e||l||"",s&&i?s=[s,i]:s||(s=i||e),"/"===e[0]||"#"===e[0]?n.onclick=(e,s)=>s?(s.preventDefault(),t(e,s)):e:(n.target="_blank",n.rel="noopener",r&&(n.rel+=" nofollow"),a&&(n.rel=`${n.rel} noreferrer`)),x(n,s)},V=e=>{let{collapse:t,items:s=[],text:o,url:i,...l}=e,r={class:{}},{to:a}=l;a===i&&(r.class.active=!0);let n=[];return(!t||i.includes(a??"undefined"))&&s.length&&(n=D(s.map(e=>V({url:i,collapse:t,...e})))),I(r,[a?U(l,o):q(l,o),n])},G=(e,t)=>{"string"==typeof e?e={content:e}:t?e={content:t,...e}:Array.isArray(e)&&(e={content:e.join("")});let{content:s,lines:o=!0}=e;return j({class:{Pre:!0,lines:o&&"false"!==o}},[j({class:"menu"},[k({onclick:[J.pre.clip,e=>({e,content:s})]},"copy")]),_(s.trim().split("\n").map(G.Line))])};G.Comment=e=>q({class:"comment"},e),G.Line=e=>N({class:"line"},G.Words(e)),G.Word=e=>{if(!e)return"";let t=e.includes("://"),s=e.startsWith("mailto:")||e.includes("@")&&e.includes(".");if(t||s)return U({to:e,text:e});let o="";return("state"===e?o="state":"actions"===e?o="actions":"effects"===e?o="effects":"subscriptions"===e?o="subscriptions":H.pre.keywords.includes(e)?o="keyword":H.pre.builtins.includes(e)?o="builtin":H.pre.booleans.includes(e)&&(o="boolean"),o)?q({class:o},e):e},G.Words=e=>{let[t,...s]=e.split(H.pre.commentRegex);if(!t.endsWith(":")&&s.length)return[G.Words(t),G.Comment(s.join("").split(H.pre.wordRegex).map(G.Word))];let o=[],i=e;return(e.replace(H.pre.stringRegex,e=>{if(i){let[t,s]=i.split(e);t&&o.push(t.split(H.pre.wordRegex).map(G.Word).filter(e=>e)),i=s}o.push(q({class:"string"},e))}),i!==e)?(i&&o.push(i.split(H.pre.wordRegex).map(G.Word).filter(e=>e)),o):e.split(H.pre.wordRegex).filter(e=>e).map(G.Word)};let H={is:((g=(e,t)=>"function"==typeof g[t]?g[t](e):typeof e===t).number=e=>e===+e,g.integer=e=>e===+e&&e===(0|e),g.float=e=>e===+e,g.array=e=>Array.isArray(e),g.regexp=e=>e instanceof RegExp,g.date=e=>e instanceof Date,g.error=e=>e instanceof Error,g.nil=e=>null===e,g.null=e=>null===e,g.promise=e=>e instanceof Promise,g.objectNative=e=>"[object Object]"===Object.prototype.toString.call(e),g),pre:{booleans:["true","false"],builtins:["Array","Object","String","Number","RegExp","Null","Symbol","Set","WeakSet","Map","WeakMap","setInterval","setTimeout","Promise","JSON","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"],commentRegex:/(\/\/)/gim,keywords:["let","this","long","package","float","goto","private","class","if","short","while","protected","with","debugger","case","continue","volatile","interface","instanceof","super","synchronized","throw","extends","final","export","throws","try","import","double","enum","boolean","abstract","function","implements","typeof","transient","break","default","do","static","void","int","new","async","native","switch","else","delete","null","public","var","await","byte","finally","catch","in","return","for","get","const","char","module","exports","require","npm","install","=>"],stringRegex:/("|')(.*?)\1/gim,wordRegex:/( )/gim},preventDefault:e=>(e.preventDefault(),e)},J={changeTheme:e=>({...e,pageClass:{...e.pageClass,light:"dark"===e.theme},theme:"dark"===e.theme?"light":"dark"}),go:(e,t)=>{if(!t||!t.currentTarget)return e;let s=t.currentTarget.href.replace(window.location.origin,""),[o,i=""]=s.split("#");if(o===e.url&&i===e.hash)return i&&(window.location.hash=i),e;let l=e.pages,r=l&&l[o]&&l[o].title;r&&(document.title=e.title=r),o!==e.url?i||window.scrollTo({top:0}):window.location.hash=i;let{scrollY:a}=window;return window.history.pushState({url:o,hash:i,scrollY:a},String(e.title),s),{...e,url:o,hash:i,prev:e.url}},nospy:{toggle:e=>(e.nospy.show=!e.nospy.show,{...e})},pop:(e,t)=>{let{pathname:s,hash:o}=window.location;o=o.substring(1);let i=0;return t&&t.state&&(s=t.state.url,o=t.state.hash,i=t.state.scrollY||0),o?window.location.hash=o:window.scroll({top:i}),{...e,url:s,hash:o}},pre:{clip:(e,{content:t})=>{if("u">typeof document&&"function"==typeof document.execCommand){let e=document.createElement("textarea");e.id="copy",e.innerHTML=t,document.body.appendChild(e);let s=document.getElementById("copy");s.select(),document.execCommand("copy"),document.body.removeChild(s)}return e}}},Y=(e,t)=>{let s=s=>e(t,s);return addEventListener("popstate",s),()=>removeEventListener("popstate",s)},K={"/css/":e=>[F(e.title),z({},"parse/stringify/write css in js"),z({},"NO dynamic css, css gets output as css file. whenever possible, use dynamic classes instead."),z({},["if there is absolute need for dynamic css,"," feel free to use the style property of the"," html tag / webcomponent you want to dynamically change,"," unfortunately, this library will not help you with that."]),(e=>{if("string"==typeof e)e={project:e};else if(!e.project)return;let{branch:t="master",host:s="github"}=e,{project:o=!1}=e,i="",l=o;o.startsWith("@")?(i="@",o=o.substr(1)):l=o.split("/")[1];let r=[["npm",(e=o)=>e&&{to:`https://www.npmjs.com/package/${l}`,src:`https://img.shields.io/npm/v/${i}${e}?color=blue`}],["node",(e=o)=>e&&{src:`https://img.shields.io/node/v/${i}${e}?color=blue`}],["license",(e=o)=>e&&{src:`https://img.shields.io/npm/l/${i}${e}?color=blue`}],["travis",(e=o)=>e&&{to:`https://travis-ci.com/${e}`,src:`https://img.shields.io/travis/com/${e}/${t}`}],["appveyor",(e=o)=>{if(e){let[s,o]=e.split("/");return s=s.replace(/-/g,""),{to:`https://ci.appveyor.com/project/${s}/${o}/branch/${t}`,src:`https://img.shields.io/appveyor/ci/${s}/${o}/${t}.svg`}}}],["coveralls",(e=o)=>({to:`https://coveralls.io/${s}/${e}`,src:`https://img.shields.io/coveralls/${s}/${e}/${t}.svg`})],["snyk",(e=o)=>e&&{to:`https://snyk.io/test/${s}/${e}`,src:`https://img.shields.io/snyk/vulnerabilities/github/${e}.svg`}]].map(([t,s])=>s(e[t]));if(r.length)return D({class:"GitBadges"},r.map(({to:e,src:t})=>{if(!t)return;let s=(e=>{"string"==typeof e&&(e={src:e});let{loading:t="lazy"}=e;if(e.src)return Object.hasOwn(e,"alt")||(e.title?e.alt=e.title:e.alt=""),e.loading=t,W(e)})({src:t,height:"23"});return e?I({},U({to:e},s)):I(s)}))})("@magic/css"),F({id:"installation"},"installation"),G("npm install --save-exact @magic/css"),F({id:"usage"},"usage:"),E({id:"cli"},"cli:"),z({},"@magic/css includes a cli script that can handle most usecases the internal javascript api allows."),z({},["to use this cli from any directory, ",G("npm install -g @magic/css")," is a useful shortcut."," after the global install, you can just call `mcss` from anywhere in your terminal to see the help."]),G(`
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
`),M({id:"import"},"import"),G("import css from '@magic/css'"),F({id:"api"},"api"),M({id:"api-css"},"css (full result)"),G(`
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
}`),M({id:"api-parse"},"parse"),G(`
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
`),M({id:"api-stringify"},"stringify"),G(`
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
`),M({id:"api-write"},"write to filesystem"),G(`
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
await css.write(style, { OUTFILE: './outfile.css' })`),F({id:"styles"},"styles"),z({},["styles are a javascript object."," the keys are selectors and the values are nested objects of css rules,"," where the keys of the objects are assumed to be selectors"," unless the value associated with the key is not an object"]),G(`
const style = {
'.className': {
  color: 'green',
},
}
await css.stringify(style)
// .className { color:green; }`),M({id:"styles-pseudo-classes"},"pseudo classes: (:hover, :active)"),z({},"css pseudo classes in nested css get found if their object key starts with a &"),G(`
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
// div:hover { color: green; }`),M({id:"styles-selector-nesting"},"selector nesting"),G(`
const style = {
'div': {
  'p, &:hover': {
    color: 'red',
  },
},
}
await css.stringify(style)
// div p, div:hover { color: red; }`),M({id:"styles-prefix-without-space"},"prefix without space"),z({},["to prefix the parent of the selector using the child selectors,"," add a & at the end of any selectors but the last one."]),G(`
const style = {
  '.class': {
    'p&, :hover': {
      color: 'orange',
    },
  },
}

await css.stringify(style)

// p.class, .class :hover { color: orange; }
`),M({id:"styles-prefix-all-without-space"},"prefix all without space"),z({},["if the & is at the end of a selector,"," the & will be applied to each of them."]),G(`
const style = {
  '.class': {
    'div, p&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div.class, p.class { color: orange; }
`),M({id:"styles-prefix-with-space"},"prefix with space"),z({},"to prefix the parent with a space, use a double && instead of a single &"),G(`
const style = {
  '#id': {
    '.class2&&, .class3': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// .class2 #id, #id .class3 { color: orange; }
`),M({id:"styles-prefix-all-with-space"},"prefix all with space"),z({},["if the && is at the end of a selector,"," the && will be applied to each of them."]),G(`
const style = {
  '.class': {
    'div, p&&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div .class, p .class { color: orange; }
`),M({id:"styles-media-queries"},"media queries"),z({},"Mediaqueries can use the vars.widths object to determine appropriate breakpoint sizes."),z({},"Default widths:"),G(`
vars.widths = {
  tablet: '500px',
  laptop: '900px',
  desktop: '1200px',
  agency: '1600px',
}
`),z({},"Usage of the vars.widths in media queries:"),G(`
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
\``),M({id:"styles-keyframes"},"keyframes for animations"),G(`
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
\``),M({id:"styles-webfonts"},"webfonts"),E({},"Font V2"),z({},"This approach allows definition of font-style, font-weight, and local font names."),L({},"Pseudocode"),G(`
@font-face: {
  family: 'name',
  url: '/fonts/',
  styles: {
    (normal|italic): {
      weight: ['LocalName', 'Local Name']
    }
  }
}
`),G(`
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
  `),E({},"Font V1 - DEPRECATED"),z({},"This approach does not allow definition of local fonts to load, and therefore is deprecated."),G(`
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
  `),E({id:"styles-css-overload"},"css overload"),z({},"Css allows overloads for props, to provide fallback values for old browsers"),G(`
{
  body: {
    color: ['green', 'red'],
  },
}
  `),z({},"turns into"),G(`
body {
  color: green;
  color: red;
}
`),F({id:"source"},"source"),z({},["the source for this page is in the ",U({to:"https://github.com/magic/css/tree/master/example"},"example directory")," and gets built and published to github using ",U({to:"https://github.com/magic/core"},"@magic/core")])],"/css/404/":()=>j({},"404 - not found.")};v({init:{...{description:"parse/stringify/write css in js",logotext:"@magic/css",menu:[{text:"installation",to:"/css/#installation"},{text:"cli",to:"/css/#cli"},{text:"import",to:"/css/#import"},{items:[{text:"css (full result)",to:"/css/#api-css"},{text:"parse",to:"/css/#api-parse"},{text:"stringify",to:"/css/#api-stringify"},{text:"write to filesystem",to:"/css/#api-write"}],text:"api",to:"/css/#api"},{items:[{text:":pseudo classes",to:"/css/#styles-pseudo-classes"},{text:"selector nesting",to:"/css/#styles-selector-nesting"},{text:"prefix w/ space",to:"/css/#styles-prefix-with-space"},{text:"prefix all w/ space",to:"/css/#styles-prefix-all-with-space"},{text:"prefix w/o space",to:"/css/#styles-prefix-without-space"},{text:"prefix all w/o space",to:"/css/#styles-prefix-all-without-space"},{text:"media queries",to:"/css/#styles-media-queries"},{text:"keyframes",to:"/css/#styles-keyframes"},{text:"webfonts",to:"/css/#styles-webfonts"},{text:"overloads",to:"/css/#styles-css-overload"}],text:"styles",to:"/css/#styles"},{text:"source",to:"/css/#source"}],nospy:{show:!1},pageClass:{},pages:{"/css/404/":{description:"404 - not found.",title:"404 - not found"}},root:"/css/",theme:"dark",title:"@magic/css",url:"/css/"},url:window.location.pathname,hash:window.location.hash.substr(1)},subscriptions:e=>[[Y,J.pop]],view:e=>{let t=K[e.url]?e.url:"/css/404/",s=K[t],o=e.pages&&e.pages[t];return o&&Object.keys(o).forEach(t=>{e[t]=o[t]}),e.url=t,(({page:e,state:t},s)=>S({id:"Magic",class:t.pageClass},j({class:{Wrapper:!0}},[((e={},t=[])=>{let{logo:s,menu:o,logotext:i,hash:l,url:r}=e;if(s||o||i)return T({class:"Header"},[U({to:"/",class:"Logo"},[P({viewBox:"0 0 512 444"},[O({d:"M512 444L256 0 0 444z",fill:"#663695"}),C({cx:"256",cy:"294",r:"130",fill:"#fff"}),C({cx:"256",cy:"281",r:"40",fill:"#663695"}),O({d:"M256 350v44m24-44l1 13c1 27 29 27 29-7m-160-72s46-47 106-47c59 0 106 47 106 47s-47 43-106 43c-60 0-106-43-106-43zm65-75a134 134 0 0189 2",class:"stroke"}),O({d:"M256 81v53m184 270l-43-29M72 404l43-29",class:"stroke white"})])]),i&&z(i),o&&((e={})=>{let{collapse:t=!0,menu:s,hash:o}=e,{class:i="",url:l}=e;return i.includes("Menu")||(i=`Menu ${i}`.trim()),o&&l&&!l.endsWith(o)&&(l+=`#${o}`),R({className:i},D((s??[]).map(e=>V({...e,url:l,collapse:t}))))})({url:r,hash:l,menu:o}),t])})(t),j({class:"Page",id:"page"},e(t)),((e=[])=>$({class:"Footer"},[j({class:"Container"},[j({class:"Credits"},["made with a few bits of ",U({to:"https://magic.github.io/",target:"_blank",rel:"noopener"},"magic")]),e])]))(),s])))({page:s,state:e},[(({nospy:e={},cookies:t=[]})=>{let{show:s,title:o="Privacy Notice",content:i="This app neither saves, collects, nor shares any data about you.",buttonText:l="Awesome!"}=e;return s?j({class:"NoSpy"},[j({class:"Background",onclick:J.nospy.toggle}),j({class:"Container"},[o&&M(o),i&&z(i),B({onclick:J.nospy.toggle,value:l,type:"button"})])]):j({class:"NoSpy"},P({class:"icon",onclick:J.nospy.toggle,width:"25",height:"25",viewBox:"0 0 512 512"},[A({},[O({d:`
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
`}),C({cx:"192",cy:"128",r:"32"}),C({cx:"128",cy:"256",r:"32"}),C({cx:"288",cy:"384",r:"32"}),C({cx:"272",cy:"272",r:"16"}),C({cx:"400",cy:"336",r:"16"}),C({cx:"176",cy:"368",r:"16"})])]))})(e),((e={})=>P({class:"LightSwitch icon",onclick:J.changeTheme,height:25,width:25,viewBox:"0 0 352 460"},[O({d:"M149 48C96 48 48 95 47 143c-1 13 19 17 20 0-1-35 48-75 83-75 15 0 12-22-1-20z"}),O({d:"M176 0C74 0 0 83 0 176c9 91 84 118 100 204h20c-16-92-97-138-100-204C22 70 105 21 176 20zM95 400c2 68 20 48 40 60h82c20-12 38 8 40-60z"}),O({d:"M175 0c102 0 177 83 177 176-9 91-86 118-102 204h-20c16-92 99-138 102-204-2-106-86-155-157-156z"})]))(e)])},node:document.getElementById("Magic")})};__MAGIC__();