const __MAGIC__=()=>{var e,t,s,o,i,r,n,a,l,c,f,p,d,u,m,y,h,g,w,v;let{h:b,app:x}=(e={},s=(t=[]).map,o=Array.isArray,i="u">typeof requestAnimationFrame?requestAnimationFrame:setTimeout,r=function(e){var t="";if("string"==typeof e)return e;if(o(e)&&e.length>0)for(var s,i=0;i<e.length;i++)""!==(s=r(e[i]))&&(t+=(t&&" ")+s);else for(var i in e)e[i]&&(t+=(t&&" ")+i);return t},n=function(e,t){var s={};for(var o in e)s[o]=e[o];for(var o in t)s[o]=t[o];return s},a=function(e){return e.reduce(function(e,t){return e.concat(t&&!0!==t?"function"==typeof t[0]?[t]:a(t):0)},t)},l=function(e,t){if(e!==t)for(var s in n(e,t)){var i,r;if(e[s]!==t[s]&&(i=e[s],r=t[s],!(o(i)&&o(r))||i[0]!==r[0]||"function"!=typeof i[0]))return!0;t[s]=e[s]}},c=function(e,t,s){for(var o,i,r=0,n=[];r<e.length||r<t.length;r++)o=e[r],n.push((i=t[r])?!o||i[0]!==o[0]||l(i[1],o[1])?[i[0],i[1],i[0](s,i[1]),o&&o[2]()]:o:o&&o[2]());return n},f=function(e,t,s,o,i,a){if("key"===t);else if("style"===t)for(var l in n(s,o))s=null==o||null==o[l]?"":o[l],"-"===l[0]?e[t].setProperty(l,s):e[t][l]=s;else"o"===t[0]&&"n"===t[1]?((e.actions||(e.actions={}))[t=t.slice(2)]=o)?s||e.addEventListener(t,i):e.removeEventListener(t,i):!a&&"list"!==t&&"children"!==t&&t in e?e[t]=null==o?"":o:null!=o&&!1!==o&&("class"!==t||(o=r(o)))?"children"!==t&&e.setAttribute(t,o):e.removeAttribute(t)},p=function(e,t,s){var o=e.props,i=3===e.type?document.createTextNode(e.name):(s=s||"svg"===e.name)?document.createElementNS("http://www.w3.org/2000/svg",e.name,{is:o.is}):document.createElement(e.name,{is:o.is});for(var r in o)f(i,r,null,o[r],t,s);for(var n=0,a=e.children.length;n<a;n++)i.appendChild(p(e.children[n]=h(e.children[n]),t,s));return e.node=i},d=function(e){return null==e?null:e.key},u=function(e,t,s,o,i,r){if(s===o);else if(null!=s&&3===s.type&&3===o.type)s.name!==o.name&&(t.nodeValue=o.name);else if(null==s||s.name!==o.name)t=e.insertBefore(p(o=h(o),i,r),t),null!=s&&e.removeChild(s.node);else{var a,l,c,m,y=s.props,g=o.props,w=s.children,v=o.children,b=0,x=0,k=w.length-1,C=v.length-1;for(var N in r=r||"svg"===o.name,n(y,g))("value"===N||"selected"===N||"checked"===N?t[N]:y[N])!==g[N]&&f(t,N,y[N],g[N],i,r);for(;x<=C&&b<=k&&null!=(c=d(w[b]))&&c===d(v[x]);)u(t,w[b].node,w[b],v[x]=h(v[x++],w[b++]),i,r);for(;x<=C&&b<=k&&null!=(c=d(w[k]))&&c===d(v[C]);)u(t,w[k].node,w[k],v[C]=h(v[C--],w[k--]),i,r);if(b>k)for(;x<=C;)t.insertBefore(p(v[x]=h(v[x++]),i,r),(l=w[b])&&l.node);else if(x>C)for(;b<=k;)t.removeChild(w[b++].node);else{for(var N=b,$={},j={};N<=k;N++)null!=(c=w[N].key)&&($[c]=w[N]);for(;x<=C;){if(c=d(l=w[b]),m=d(v[x]=h(v[x],l)),j[c]||null!=m&&m===d(w[b+1])){null==c&&t.removeChild(l.node),b++;continue}null==m||1===s.type?(null==c&&(u(t,l&&l.node,l,v[x],i,r),x++),b++):(c===m?(u(t,l.node,l,v[x],i,r),j[m]=!0,b++):null!=(a=$[m])?(u(t,t.insertBefore(a.node,l&&l.node),a,v[x],i,r),j[m]=!0):u(t,l&&l.node,null,v[x],i,r),x++)}for(;b<=k;)null==d(l=w[b++])&&t.removeChild(l.node);for(var N in $)null==j[N]&&t.removeChild($[N].node)}}return o.node=t},m=function(e,t){for(var s in e)if(e[s]!==t[s])return!0;for(var s in t)if(e[s]!==t[s])return!0},y=function(e){return"object"==typeof e?e:w(e)},h=function(e,t){return 2===e.type?((!t||!t.lazy||m(t.lazy,e.lazy))&&((t=y(e.lazy.view(e.lazy))).lazy=e.lazy),t):e},g=function(e,t,s,o,i,r){return{name:e,props:t,children:s,node:o,type:r,key:i}},w=function(s,o){return g(s,e,t,o,void 0,3)},v=function(t){return 3===t.nodeType?w(t.nodeValue,t):g(t.nodeName.toLowerCase(),e,s.call(t.childNodes,v),t,void 0,1)},{h:function(t,s){for(var i,r=[],n=[],a=arguments.length;a-- >2;)r.push(arguments[a]);for(;r.length>0;)if(o(i=r.pop()))for(var a=i.length;a-- >0;)r.push(i[a]);else!1===i||!0===i||null==i||n.push(y(i));return s=s||e,"function"==typeof t?t(s,n):g(t,s,n,void 0,s.key)},app:function(e){var t={},s=!1,r=e.view,n=e.node,l=n&&v(n),f=e.subscriptions,p=[],d=function(e){g(this.actions[e.type],e)},m=function(e){return t!==e&&(t=e,f&&(p=c(p,a([f(t)]),g)),r&&!s&&i(w,s=!0)),t};let{middleware:h=e=>e}=e,g=h((e,s)=>"function"==typeof e?g(e(t,s)):o(e)?"function"==typeof e[0]||o(e[0])?g(e[0],"function"==typeof e[1]?e[1](s):e[1]):(a(e.slice(1)).map(function(e){e&&e[0](g,e[1])},m(e[0])),t):m(e));var w=function(){s=!1,n=u(n.parentNode,n,l,l=y(r(t)),d)};g(e.init)}}),k=e=>(t={},s)=>{let o=(e,...t)=>t.some(t=>t===typeof e);if(o(s,"undefined")){if(t.props)return b(e,{},[t]);o(t,"string","number","function")||Array.isArray(t)?(s=t,t={}):o(t.View,"function")&&(s=t.View,t={})}return b(e,t,s)},C=k("a"),N=k("button"),$=k("circle"),j=k("code");k("description");let A=k("div"),F=k("footer"),M=k("g"),z=k("h2"),E=k("h3"),T=k("h4"),L=k("h5"),W=k("header"),B=k("img"),I=k("input"),R=k("li");k("link");let S=k("main");k("meta");let _=k("nav"),q=k("p"),O=k("path"),P=k("pre");k("script");let U=k("span"),D=k("svg");k("title");let V=k("ul"),G=({to:e,action:t=K.go,text:s,...o},i)=>{let{href:r,nofollow:n,noreferrer:a,...l}=o;return l.href=e=e||r||"",s&&i?s=[s,i]:s||(s=i||e),"/"===e[0]||"#"===e[0]?l.onclick=[t,Y.preventDefault]:(l.target="_blank",l.rel="noopener",n&&(l.rel+=" nofollow"),a&&(l.rel+=" noreferrer")),C(l,s)},H=e=>{let{collapse:t,items:s=[],text:o,url:i,...r}=e,n={class:{}},{to:a}=r;a===i&&(n.class.active=!0);let l=[];return(!t||i.includes(a))&&s.length&&(l=V(s.map(e=>H({url:i,collapse:t,...e})))),R(n,[a?G(r,o):U(r,o),l])},J=(e,t)=>{"string"==typeof e?e={content:e}:t?e={content:t,...e}:Array.isArray(e)&&(e={content:e.join("")});let{content:s,lines:o=!0}=e;return A({class:{Pre:!0,lines:o&&"false"!==o}},[A({class:"menu"},[N({onclick:[K.pre.clip,e=>({e,content:s})]},"copy")]),P(s.trim().split("\n").map(J.Line))])};J.Comment=e=>U({class:"comment"},e),J.Line=e=>j({class:"line"},J.Words(e)),J.Word=e=>{if(!e)return"";let t=e.includes("://"),s=e.startsWith("mailto:")||e.includes("@")&&e.includes(".");if(t||s)return G({to:e,text:e});let o="";return("state"===e?o="state":"actions"===e?o="actions":"effects"===e?o="effects":"subscriptions"===e?o="subscriptions":Y.pre.keywords.includes(e)?o="keyword":Y.pre.builtins.includes(e)?o="builtin":Y.pre.booleans.includes(e)&&(o="boolean"),o)?U({class:o},e):e},J.Words=e=>{let[t,...s]=e.split(Y.pre.commentRegex);if(!t.endsWith(":")&&s.length)return[J.Words(t),J.Comment(s.join("").split(Y.pre.wordRegex).map(J.Word))];let o=[],i=e;return(e.replace(Y.pre.stringRegex,e=>{if(i){let[t,s]=i.split(e);t&&o.push(t.split(Y.pre.wordRegex).map(J.Word).filter(e=>e)),i=s}o.push(U({class:"string"},e))}),i!==e)?(i&&o.push(i.split(Y.pre.wordRegex).map(J.Word).filter(e=>e)),o):e.split(Y.pre.wordRegex).filter(e=>e).map(J.Word)};let Y={pre:{booleans:["true","false"],builtins:["Array","Object","String","Number","RegExp","Null","Symbol","Set","WeakSet","Map","WeakMap","setInterval","setTimeout","Promise","JSON","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"],commentRegex:/(\/\/)/gim,keywords:["let","this","long","package","float","goto","private","class","if","short","while","protected","with","debugger","case","continue","volatile","interface","instanceof","super","synchronized","throw","extends","final","export","throws","try","import","double","enum","boolean","abstract","function","implements","typeof","transient","break","default","do","static","void","int","new","async","native","switch","else","delete","null","public","var","await","byte","finally","catch","in","return","for","get","const","char","module","exports","require","npm","install","=>"],stringRegex:/("|')(.*?)\1/gim,wordRegex:/( )/gim},preventDefault:e=>(e.preventDefault(),e)},K={changeTheme:e=>({...e,pageClass:{...e.pageClass,light:"dark"===e.theme},theme:"dark"===e.theme?"light":"dark"}),go:(e,t)=>{if(!t||!t.currentTarget)return e;let s=t.currentTarget.href.replace(window.location.origin,""),[o,i=""]=s.split("#");if(o===e.url&&i===e.hash)return i&&(window.location.hash=i),e;let r=e.pages&&e.pages[o]&&e.pages[o].title;r&&(document.title=e.title=r),o!==e.url?i||window.scrollTo({top:0}):window.location.hash=i;let{scrollY:n}=window;return window.history.pushState({url:o,hash:i,scrollY:n},e.title,s),{...e,url:o,hash:i,prev:e.url}},nospy:{toggle:e=>(e.nospy.show=!e.nospy.show,{...e})},pop:(e,t)=>{let{pathname:s,hash:o}=window.location;o=o.substring(1);let i=0;return t.state&&(s=t.state.url,o=t.state.hash,i=t.state.scrollY||0),o?window.location.hash=o:window.scroll({top:i}),{...e,url:s,hash:o}},pre:{clip:(e,{content:t})=>{if("u">typeof document&&"function"==typeof document.execCommand){let e=document.createElement("textarea");e.id="copy",e.innerHTML=t,document.body.appendChild(e);let s=document.getElementById("copy");s.select(),document.execCommand("copy"),document.body.removeChild(s)}return e}}},Q=(e,t)=>{let s=s=>e(t,s);return addEventListener("popstate",s),()=>removeEventListener("popstate",s)},X={"/css/":e=>[z(e.title),q("parse/stringify/write css in js"),q("NO dynamic css, css gets output as css file. whenever possible, use dynamic classes instead."),q(["if there is absolute need for dynamic css,"," feel free to use the style property of the"," html tag / webcomponent you want to dynamically change,"," unfortunately, this library will not help you with that."]),(e=>{if("string"==typeof e)e={project:e};else if(!e.project)return;let{branch:t="master",host:s="github"}=e,{project:o=!1}=e,i="",r=o;o.startsWith("@")?(i="@",o=o.substr(1)):r=o.split("/")[1];let n=[["npm",(e=o)=>e&&{to:`https://www.npmjs.com/package/${r}`,src:`https://img.shields.io/npm/v/${i}${e}?color=blue`}],["node",(e=o)=>e&&{src:`https://img.shields.io/node/v/${i}${e}?color=blue`}],["license",(e=o)=>e&&{src:`https://img.shields.io/npm/l/${i}${e}?color=blue`}],["travis",(e=o)=>e&&{to:`https://travis-ci.com/${e}`,src:`https://img.shields.io/travis/com/${e}/${t}`}],["appveyor",(e=o)=>{if(e){let[s,o]=e.split("/");return s=s.replace(/-/g,""),{to:`https://ci.appveyor.com/project/${s}/${o}/branch/${t}`,src:`https://img.shields.io/appveyor/ci/${s}/${o}/${t}.svg`}}}],["coveralls",(e=o)=>({to:`https://coveralls.io/${s}/${e}`,src:`https://img.shields.io/coveralls/${s}/${e}/${t}.svg`})],["snyk",(e=o)=>e&&{to:`https://snyk.io/test/${s}/${e}`,src:`https://img.shields.io/snyk/vulnerabilities/github/${e}.svg`}]].map(([t,s])=>s(e[t]));if(n.length)return V({class:"GitBadges"},n.map(({to:e,src:t})=>{if(!t)return;let s=(e=>{"string"==typeof e&&(e={src:e});let{loading:t="lazy"}=e;if(e.src)return e.hasOwnProperty("alt")||(e.title?e.alt=e.title:e.alt=""),e.loading=t,B(e)})({src:t,height:"23"});return e?R(G({to:e},s)):R(s)}))})("@magic/css"),z({id:"installation"},"installation"),J("npm install --save-exact @magic/css"),z({id:"usage"},"usage:"),T({id:"cli"},"cli:"),q("@magic/css includes a cli script that can handle most usecases the internal javascript api allows."),q(["to use this cli from any directory, ",J("npm install -g @magic/css")," is a useful shortcut."," after the global install, you can just call `mcss` from anywhere in your terminal to see the help."]),J(`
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
`),E({id:"import"},"import"),J("import css from '@magic/css'"),z({id:"api"},"api"),E({id:"api-css"},"css (full result)"),J(`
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
}`),E({id:"api-parse"},"parse"),J(`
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
`),E({id:"api-stringify"},"stringify"),J(`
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
`),E({id:"api-write"},"write to filesystem"),J(`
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
await css.write(style, { OUTFILE: './outfile.css' })`),z({id:"styles"},"styles"),q(["styles are a javascript object."," the keys are selectors and the values are nested objects of css rules,"," where the keys of the objects are assumed to be selectors"," unless the value associated with the key is not an object"]),J(`
const style = {
'.className': {
  color: 'green',
},
}
await css.stringify(style)
// .className { color:green; }`),E({id:"styles-pseudo-classes"},"pseudo classes: (:hover, :active)"),q("css pseudo classes in nested css get found if their object key starts with a &"),J(`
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
// div:hover { color: green; }`),E({id:"styles-selector-nesting"},"selector nesting"),J(`
const style = {
'div': {
  'p, &:hover': {
    color: 'red',
  },
},
}
await css.stringify(style)
// div p, div:hover { color: red; }`),E({id:"styles-prefix-without-space"},"prefix without space"),q(["to prefix the parent of the selector using the child selectors,"," add a & at the end of any selectors but the last one."]),J(`
const style = {
  '.class': {
    'p&, :hover': {
      color: 'orange',
    },
  },
}

await css.stringify(style)

// p.class, .class :hover { color: orange; }
`),E({id:"styles-prefix-all-without-space"},"prefix all without space"),q(["if the & is at the end of a selector,"," the & will be applied to each of them."]),J(`
const style = {
  '.class': {
    'div, p&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div.class, p.class { color: orange; }
`),E({id:"styles-prefix-with-space"},"prefix with space"),q("to prefix the parent with a space, use a double && instead of a single &"),J(`
const style = {
  '#id': {
    '.class2&&, .class3': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// .class2 #id, #id .class3 { color: orange; }
`),E({id:"styles-prefix-all-with-space"},"prefix all with space"),q(["if the && is at the end of a selector,"," the && will be applied to each of them."]),J(`
const style = {
  '.class': {
    'div, p&&': {
      color: 'orange';
    },
  },
}

await css.stringify(style)

// div .class, p .class { color: orange; }
`),E({id:"styles-media-queries"},"media queries"),q("Mediaqueries can use the vars.widths object to determine appropriate breakpoint sizes."),q("Default widths:"),J(`
vars.widths = {
  tablet: '500px',
  laptop: '900px',
  desktop: '1200px',
  agency: '1600px',
}
`),q("Usage of the vars.widths in media queries:"),J(`
const style = {
  [\`@media screen and (min-width: \${vars.widths?.tablet || '500px'})\`]: {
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
\``),E({id:"styles-keyframes"},"keyframes for animations"),J(`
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
\``),E({id:"styles-webfonts"},"webfonts"),T("Font V2"),q("This approach allows definition of font-style, font-weight, and local font names."),L("Pseudocode"),J(`
@font-face: {
  family: 'name',
  url: '/fonts/',
  styles: {
    (normal|italic): {
      weight: ['LocalName', 'Local Name']
    }
  }
}
`),J(`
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
  `),T("Font V1 - DEPRECATED"),q("This approach does not allow definition of local fonts to load, and therefore is deprecated."),J(`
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
  `),T({id:"styles-css-overload"},"css overload"),q("Css allows overloads for props, to provide fallback values for old browsers"),J(`
{
  body: {
    color: ['green', 'red'],
  },
}
  `),q("turns into"),J(`
body {
  color: green;
  color: red;
}
`),z({id:"source"},"source"),q(["the source for this page is in the ",G({to:"https://github.com/magic/css/tree/master/example"},"example directory")," and gets built and published to github using ",G({to:"https://github.com/magic/core"},"@magic/core")])],"/css/404/":()=>A("404 - not found.")};x({init:{...{description:"parse/stringify/write css in js",logotext:"@magic/css",menu:[{text:"installation",to:"/css/#installation"},{text:"cli",to:"/css/#cli"},{text:"import",to:"/css/#import"},{items:[{text:"css (full result)",to:"/css/#api-css"},{text:"parse",to:"/css/#api-parse"},{text:"stringify",to:"/css/#api-stringify"},{text:"write to filesystem",to:"/css/#api-write"}],text:"api",to:"/css/#api"},{items:[{text:":pseudo classes",to:"/css/#styles-pseudo-classes"},{text:"selector nesting",to:"/css/#styles-selector-nesting"},{text:"prefix w/ space",to:"/css/#styles-prefix-with-space"},{text:"prefix all w/ space",to:"/css/#styles-prefix-all-with-space"},{text:"prefix w/o space",to:"/css/#styles-prefix-without-space"},{text:"prefix all w/o space",to:"/css/#styles-prefix-all-without-space"},{text:"media queries",to:"/css/#styles-media-queries"},{text:"keyframes",to:"/css/#styles-keyframes"},{text:"webfonts",to:"/css/#styles-webfonts"},{text:"overloads",to:"/css/#styles-css-overload"}],text:"styles",to:"/css/#styles"},{text:"source",to:"/css/#source"}],nospy:{show:!1},pageClass:{},pages:{"/css/404/":{description:"404 - not found.",title:"404 - not found"}},root:"/css/",theme:"dark",title:"@magic/css",url:"/css/"},url:window.location.pathname,hash:window.location.hash.substr(1)},subscriptions:e=>[[Q,K.pop]],view:e=>{let t=X[e.url]?e.url:"/404/",s=X[t],o=e.pages&&e.pages[t];return o&&Object.keys(o).forEach(t=>{e[t]=o[t]}),e.url=t,(({page:e,state:t},s)=>S({id:"Magic",class:t.pageClass},A({class:{Wrapper:!0}},[((e={},t=[])=>{let{logo:s,menu:o,logotext:i,hash:r,url:n}=e;if(s||o||i)return W({class:"Header"},[G({to:"/",class:"Logo"},[D({viewBox:"0 0 512 444"},[O({d:"M512 444L256 0 0 444z",fill:"#663695"}),$({cx:"256",cy:"294",r:"130",fill:"#fff"}),$({cx:"256",cy:"281",r:"40",fill:"#663695"}),O({d:"M256 350v44m24-44l1 13c1 27 29 27 29-7m-160-72s46-47 106-47c59 0 106 47 106 47s-47 43-106 43c-60 0-106-43-106-43zm65-75a134 134 0 0189 2",class:"stroke"}),O({d:"M256 81v53m184 270l-43-29M72 404l43-29",class:"stroke white"})])]),i&&q(i),o&&((e={})=>{let{collapse:t=!0,menu:s,hash:o}=e,{class:i="",url:r}=e;return i.includes("Menu")||(i=`Menu ${i}`.trim()),o&&!r.endsWith(o)&&(r+=`#${o}`),_({className:i},V(s.map(e=>H({...e,url:r,collapse:t}))))})({url:n,hash:r,menu:o}),t])})(t),A({class:"Page",id:"page"},e(t)),((e=[])=>F({class:"Footer"},[A({class:"Container"},[A({class:"Credits"},["made with a few bits of ",G({to:"https://magic.github.io/",target:"_blank",rel:"noopener"},"magic")]),e])]))(),s])))({page:s,state:e},[(({nospy:e={},cookies:t=[]})=>{let{show:s,title:o="Privacy Notice",content:i="This app neither saves, collects, nor shares any data about you.",buttonText:r="Awesome!"}=e;return s?A({class:"NoSpy"},[A({class:"Background",onclick:K.nospy.toggle}),A({class:"Container"},[o&&E(o),i&&q(i),I({onclick:K.nospy.toggle,value:r,type:"button"})])]):A({class:"NoSpy"},D({class:"icon",onclick:K.nospy.toggle,width:"25",height:"25",viewBox:"0 0 512 512"},[M([O({d:`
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
`}),$({cx:"192",cy:"128",r:"32"}),$({cx:"128",cy:"256",r:"32"}),$({cx:"288",cy:"384",r:"32"}),$({cx:"272",cy:"272",r:"16"}),$({cx:"400",cy:"336",r:"16"}),$({cx:"176",cy:"368",r:"16"})])]))})(e),((e={})=>D({class:"LightSwitch icon",onclick:K.changeTheme,height:25,width:25,viewBox:"0 0 352 460"},[O({d:"M149 48C96 48 48 95 47 143c-1 13 19 17 20 0-1-35 48-75 83-75 15 0 12-22-1-20z"}),O({d:"M176 0C74 0 0 83 0 176c9 91 84 118 100 204h20c-16-92-97-138-100-204C22 70 105 21 176 20zM95 400c2 68 20 48 40 60h82c20-12 38 8 40-60z"}),O({d:"M175 0c102 0 177 83 177 176-9 91-86 118-102 204h-20c16-92 99-138 102-204-2-106-86-155-157-156z"})]))(e)])},node:document.getElementById("Magic")})};__MAGIC__();