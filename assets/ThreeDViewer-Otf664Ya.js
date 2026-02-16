import{R as _,r as e,P as D,V as s,B as F,C as d,j as o,c as T}from"./index-DPG5tB4y.js";import{e as E,a as V,_ as f,s as N,C as R,O as I,E as O}from"./Environment-DavusrQC.js";const B=()=>parseInt(_.replace(/\D+/g,"")),L=B(),W=N({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new d,sectionColor:new d,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new s,worldPlanePosition:new s},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${L>=154?"colorspace_fragment":"encodings_fragment"}>
    }
  `),$=e.forwardRef(({args:i,cellColor:t="#000000",sectionColor:a="#2080ff",cellSize:r=.5,sectionSize:m=1,followCamera:u=!1,infiniteGrid:g=!1,fadeDistance:x=100,fadeStrength:P=1,fadeFrom:w=1,cellThickness:p=.5,sectionThickness:h=1,side:v=F,...C},j)=>{E({GridMaterial:W});const n=e.useRef(null);e.useImperativeHandle(j,()=>n.current,[]);const l=new D,b=new s(0,1,0),y=new s(0,0,0);V(z=>{l.setFromNormalAndCoplanarPoint(b,y).applyMatrix4(n.current.matrixWorld);const c=n.current.material,M=c.uniforms.worldCamProjPosition,G=c.uniforms.worldPlanePosition;l.projectPoint(z.camera.position,M.value),G.value.set(0,0,0).applyMatrix4(n.current.matrixWorld)});const k={cellSize:r,sectionSize:m,cellColor:t,sectionColor:a,cellThickness:p,sectionThickness:h},S={fadeDistance:x,fadeStrength:P,fadeFrom:w,infiniteGrid:g,followCamera:u};return e.createElement("mesh",f({ref:n,frustumCulled:!1},C),e.createElement("gridMaterial",f({transparent:!0,"extensions-derivatives":!0,side:v},k,S)),e.createElement("planeGeometry",{args:i}))});function A({mode:i}){const t={wireframe:i==="wireframe",color:i==="clay"?"#cccccc":"#ffffff"};return o.jsx("group",{children:o.jsxs("mesh",{position:[0,1,0],castShadow:!0,children:[o.jsx("torusKnotGeometry",{args:[.8,.3,128,32]}),o.jsx("meshStandardMaterial",{...t,side:T})]})})}function q(){const[i,t]=e.useState("solid"),a=["solid","wireframe","clay"];return o.jsxs("div",{className:"w-full border border-current",children:[o.jsx("div",{className:"flex gap-0 border-b border-current",children:a.map(r=>o.jsx("button",{onClick:()=>t(r),className:`flex-1 py-2 text-xs font-mono tracking-widest uppercase border-r border-current last:border-r-0 transition-colors ${i===r?"bg-black text-white":"bg-white text-black hover:bg-black hover:text-white"}`,children:r},r))}),o.jsx("div",{style:{height:"400px"},className:"bg-black",children:o.jsx(R,{camera:{position:[3,3,3],fov:50},children:o.jsxs(e.Suspense,{fallback:null,children:[o.jsx("ambientLight",{intensity:.3}),o.jsx("directionalLight",{position:[5,5,5],intensity:1}),o.jsx(A,{mode:i}),o.jsx($,{args:[10,10],position:[0,0,0],cellSize:.5,cellThickness:.5,cellColor:"#333333",sectionSize:2,sectionThickness:1,sectionColor:"#555555",fadeDistance:10}),o.jsx(I,{enablePan:!1}),o.jsx(O,{preset:"studio"})]})})})]})}export{q as ThreeDViewer};
