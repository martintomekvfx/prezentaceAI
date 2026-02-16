import{r as o,W as z,H as N,L as k,D as _,F as B,N as L,B as A,a as O,M as P,C as U,b as G,j as e,S as V,m as b,c as $}from"./index-DPG5tB4y.js";import{u as F,s as W,e as H,a as j,_ as X,C as K,O as Y,E as Z}from"./Environment-DavusrQC.js";function D(r,a,n){const t=F(s=>s.size),u=F(s=>s.viewport),c=typeof r=="number"?r:t.width*u.dpr,d=t.height*u.dpr,g=(typeof r=="number"?n:r)||{},{samples:p=0,depth:m,...y}=g,f=o.useMemo(()=>{const s=new z(c,d,{minFilter:k,magFilter:k,type:N,...y});return m&&(s.depthTexture=new _(c,d,B)),s.samples=p,s},[]);return o.useLayoutEffect(()=>{f.setSize(c,d),p&&(f.samples=p)},[p,f,c,d]),o.useEffect(()=>()=>f.dispose(),[]),f}const q=W({},"void main() { }","void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); discard;  }");class J extends P{constructor(a=6,n=!1){super(),this.uniforms={chromaticAberration:{value:.05},transmission:{value:0},_transmission:{value:1},transmissionMap:{value:null},roughness:{value:0},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:1/0},attenuationColor:{value:new U("white")},anisotropicBlur:{value:.1},time:{value:0},distortion:{value:0},distortionScale:{value:.5},temporalDistortion:{value:0},buffer:{value:null}},this.onBeforeCompile=t=>{t.uniforms={...t.uniforms,...this.uniforms},this.anisotropy>0&&(t.defines.USE_ANISOTROPY=""),n?t.defines.USE_SAMPLER="":t.defines.USE_TRANSMISSION="",t.fragmentShader=`
      uniform float chromaticAberration;         
      uniform float anisotropicBlur;      
      uniform float time;
      uniform float distortion;
      uniform float distortionScale;
      uniform float temporalDistortion;
      uniform sampler2D buffer;

      vec3 random3(vec3 c) {
        float j = 4096.0*sin(dot(c,vec3(17.0, 59.4, 15.0)));
        vec3 r;
        r.z = fract(512.0*j);
        j *= .125;
        r.x = fract(512.0*j);
        j *= .125;
        r.y = fract(512.0*j);
        return r-0.5;
      }

      uint hash( uint x ) {
        x += ( x << 10u );
        x ^= ( x >>  6u );
        x += ( x <<  3u );
        x ^= ( x >> 11u );
        x += ( x << 15u );
        return x;
      }

      // Compound versions of the hashing algorithm I whipped together.
      uint hash( uvec2 v ) { return hash( v.x ^ hash(v.y)                         ); }
      uint hash( uvec3 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z)             ); }
      uint hash( uvec4 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z) ^ hash(v.w) ); }

      // Construct a float with half-open range [0:1] using low 23 bits.
      // All zeroes yields 0.0, all ones yields the next smallest representable value below 1.0.
      float floatConstruct( uint m ) {
        const uint ieeeMantissa = 0x007FFFFFu; // binary32 mantissa bitmask
        const uint ieeeOne      = 0x3F800000u; // 1.0 in IEEE binary32
        m &= ieeeMantissa;                     // Keep only mantissa bits (fractional part)
        m |= ieeeOne;                          // Add fractional part to 1.0
        float  f = uintBitsToFloat( m );       // Range [1:2]
        return f - 1.0;                        // Range [0:1]
      }

      // Pseudo-random value in half-open range [0:1].
      float randomBase( float x ) { return floatConstruct(hash(floatBitsToUint(x))); }
      float randomBase( vec2  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec3  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec4  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float rand(float seed) {
        float result = randomBase(vec3(gl_FragCoord.xy, seed));
        return result;
      }

      const float F3 =  0.3333333;
      const float G3 =  0.1666667;

      float snoise(vec3 p) {
        vec3 s = floor(p + dot(p, vec3(F3)));
        vec3 x = p - s + dot(s, vec3(G3));
        vec3 e = step(vec3(0.0), x - x.yzx);
        vec3 i1 = e*(1.0 - e.zxy);
        vec3 i2 = 1.0 - e.zxy*(1.0 - e);
        vec3 x1 = x - i1 + G3;
        vec3 x2 = x - i2 + 2.0*G3;
        vec3 x3 = x - 1.0 + 3.0*G3;
        vec4 w, d;
        w.x = dot(x, x);
        w.y = dot(x1, x1);
        w.z = dot(x2, x2);
        w.w = dot(x3, x3);
        w = max(0.6 - w, 0.0);
        d.x = dot(random3(s), x);
        d.y = dot(random3(s + i1), x1);
        d.z = dot(random3(s + i2), x2);
        d.w = dot(random3(s + 1.0), x3);
        w *= w;
        w *= w;
        d *= w;
        return dot(d, vec4(52.0));
      }

      float snoiseFractal(vec3 m) {
        return 0.5333333* snoise(m)
              +0.2666667* snoise(2.0*m)
              +0.1333333* snoise(4.0*m)
              +0.0666667* snoise(8.0*m);
      }
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <transmission_pars_fragment>",`
        #ifdef USE_TRANSMISSION
          // Transmission code is based on glTF-Sampler-Viewer
          // https://github.com/KhronosGroup/glTF-Sample-Viewer
          uniform float _transmission;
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
          vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
            // Direction of refracted light.
            vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
            // Compute rotation-independant scaling of the model matrix.
            vec3 modelScale;
            modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
            modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
            modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
            // The thickness is specified in local space.
            return normalize( refractionVector ) * thickness * modelScale;
          }
          float applyIorToRoughness( const in float roughness, const in float ior ) {
            // Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
            // an IOR of 1.5 results in the default amount of microfacet refraction.
            return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
          }
          vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
            float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );            
            #ifdef USE_SAMPLER
              #ifdef texture2DLodEXT
                return texture2DLodEXT(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #else
                return texture2D(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #endif
            #else
              return texture2D(buffer, fragCoord.xy);
            #endif
          }
          vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
            if ( isinf( attenuationDistance ) ) {
              // Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
              return radiance;
            } else {
              // Compute light attenuation using Beer's law.
              vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
              vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
              return transmittance * radiance;
            }
          }
          vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
            const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
            const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
            const in vec3 attenuationColor, const in float attenuationDistance ) {
            vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
            vec3 refractedRayExit = position + transmissionRay;
            // Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
            vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
            vec2 refractionCoords = ndcPos.xy / ndcPos.w;
            refractionCoords += 1.0;
            refractionCoords /= 2.0;
            // Sample framebuffer to get pixel the refracted ray hits.
            vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
            vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
            // Get the specular component.
            vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
            return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
          }
        #endif
`),t.fragmentShader=t.fragmentShader.replace("#include <transmission_fragment>",`  
        // Improve the refraction to use the world pos
        material.transmission = _transmission;
        material.transmissionAlpha = 1.0;
        material.thickness = thickness;
        material.attenuationDistance = attenuationDistance;
        material.attenuationColor = attenuationColor;
        #ifdef USE_TRANSMISSIONMAP
          material.transmission *= texture2D( transmissionMap, vUv ).r;
        #endif
        #ifdef USE_THICKNESSMAP
          material.thickness *= texture2D( thicknessMap, vUv ).g;
        #endif
        
        vec3 pos = vWorldPosition;
        float runningSeed = 0.0;
        vec3 v = normalize( cameraPosition - pos );
        vec3 n = inverseTransformDirection( normal, viewMatrix );
        vec3 transmission = vec3(0.0);
        float transmissionR, transmissionB, transmissionG;
        float randomCoords = rand(runningSeed++);
        float thickness_smear = thickness * max(pow(roughnessFactor, 0.33), anisotropicBlur);
        vec3 distortionNormal = vec3(0.0);
        vec3 temporalOffset = vec3(time, -time, -time) * temporalDistortion;
        if (distortion > 0.0) {
          distortionNormal = distortion * vec3(snoiseFractal(vec3((pos * distortionScale + temporalOffset))), snoiseFractal(vec3(pos.zxy * distortionScale - temporalOffset)), snoiseFractal(vec3(pos.yxz * distortionScale + temporalOffset)));
        }
        for (float i = 0.0; i < ${a}.0; i ++) {
          vec3 sampleNorm = normalize(n + roughnessFactor * roughnessFactor * 2.0 * normalize(vec3(rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5)) * pow(rand(runningSeed++), 0.33) + distortionNormal);
          transmissionR = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness  + thickness_smear * (i + randomCoords) / float(${a}),
            material.attenuationColor, material.attenuationDistance
          ).r;
          transmissionG = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior  * (1.0 + chromaticAberration * (i + randomCoords) / float(${a})) , material.thickness + thickness_smear * (i + randomCoords) / float(${a}),
            material.attenuationColor, material.attenuationDistance
          ).g;
          transmissionB = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior * (1.0 + 2.0 * chromaticAberration * (i + randomCoords) / float(${a})), material.thickness + thickness_smear * (i + randomCoords) / float(${a}),
            material.attenuationColor, material.attenuationDistance
          ).b;
          transmission.r += transmissionR;
          transmission.g += transmissionG;
          transmission.b += transmissionB;
        }
        transmission /= ${a}.0;
        totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
`)},Object.keys(this.uniforms).forEach(t=>Object.defineProperty(this,t,{get:()=>this.uniforms[t].value,set:u=>this.uniforms[t].value=u}))}}const Q=o.forwardRef(({buffer:r,transmissionSampler:a=!1,backside:n=!1,side:t=O,transmission:u=1,thickness:c=0,backsideThickness:d=0,backsideEnvMapIntensity:g=1,samples:p=10,resolution:m,backsideResolution:y,background:f,anisotropy:s,anisotropicBlur:v,...x},M)=>{H({MeshTransmissionMaterial:J});const h=o.useRef(null),[E]=o.useState(()=>new q),w=D(y||m),S=D(m);let R,T,I,l;return j(i=>{h.current.time=i.clock.elapsedTime,h.current.buffer===S.texture&&!a&&(l=h.current.__r3f.parent,l&&(I=i.gl.toneMapping,R=i.scene.background,T=h.current.envMapIntensity,i.gl.toneMapping=L,f&&(i.scene.background=f),l.material=E,n&&(i.gl.setRenderTarget(w),i.gl.render(i.scene,i.camera),l.material=h.current,l.material.buffer=w.texture,l.material.thickness=d,l.material.side=A,l.material.envMapIntensity=g),i.gl.setRenderTarget(S),i.gl.render(i.scene,i.camera),l.material=h.current,l.material.thickness=c,l.material.side=t,l.material.buffer=S.texture,l.material.envMapIntensity=T,i.scene.background=R,i.gl.setRenderTarget(null),i.gl.toneMapping=I))}),o.useImperativeHandle(M,()=>h.current,[]),o.createElement("meshTransmissionMaterial",X({args:[p,a],ref:h},x,{buffer:r||S.texture,_transmission:u,anisotropicBlur:v??s,transmission:a?u:0,thickness:c,side:t}))}),C=o.forwardRef(({children:r,enabled:a=!0,speed:n=1,rotationIntensity:t=1,floatIntensity:u=1,floatingRange:c=[-.1,.1],autoInvalidate:d=!1,...g},p)=>{const m=o.useRef(null);o.useImperativeHandle(p,()=>m.current,[]);const y=o.useRef(Math.random()*1e4);return j(f=>{var s,v;if(!a||n===0)return;d&&f.invalidate();const x=y.current+f.clock.elapsedTime;m.current.rotation.x=Math.cos(x/4*n)/8*t,m.current.rotation.y=Math.sin(x/4*n)/8*t,m.current.rotation.z=Math.sin(x/4*n)/20*t;let M=Math.sin(x/4*n)/10;M=G.mapLinear(M,-.1,.1,(s=c==null?void 0:c[0])!==null&&s!==void 0?s:-.1,(v=c==null?void 0:c[1])!==null&&v!==void 0?v:.1),m.current.position.y=M*u,m.current.updateMatrix()}),o.createElement("group",g,o.createElement("group",{ref:m,matrixAutoUpdate:!1},r))});function ee(){const r=o.useRef(null);return j(a=>{r.current&&(r.current.rotation.y=a.clock.elapsedTime*.1)}),e.jsxs("group",{ref:r,children:[e.jsx(C,{speed:2,rotationIntensity:.5,floatIntensity:1,children:e.jsxs("mesh",{position:[0,0,0],children:[e.jsx("torusGeometry",{args:[1.5,.4,64,128]}),e.jsx(Q,{backside:!0,thickness:.5,chromaticAberration:.5,anisotropy:.3,roughness:0,distortion:.5,distortionScale:.5,temporalDistortion:.1,color:"#ffffff"})]})}),[0,1,2,3,4].map(a=>{const n=a/5*Math.PI*2,t=3;return e.jsx(C,{speed:1.5+a*.3,floatIntensity:.5,children:e.jsxs("mesh",{position:[Math.cos(n)*t,Math.sin(n*2)*.5,Math.sin(n)*t],children:[e.jsx("icosahedronGeometry",{args:[.3,1]}),e.jsx("meshStandardMaterial",{wireframe:!0,color:"#ffffff"})]})},a)}),[0,1,2].map(a=>{const n=a/3*Math.PI*2+.5;return e.jsx(C,{speed:1,floatIntensity:.8,children:e.jsxs("mesh",{position:[Math.cos(n)*2,.5+a*.3,Math.sin(n)*2],rotation:[0,n,0],children:[e.jsx("planeGeometry",{args:[.8,1.2]}),e.jsx("meshStandardMaterial",{color:"#ffffff",side:$,transparent:!0,opacity:.15})]})},`plane-${a}`)})]})}function ne(){return e.jsx(V,{variant:"dark",className:"!p-0",children:e.jsxs("div",{className:"relative w-full h-full",children:[e.jsx("div",{className:"absolute inset-0",children:e.jsx(K,{camera:{position:[0,0,6],fov:45},children:e.jsxs(o.Suspense,{fallback:null,children:[e.jsx("ambientLight",{intensity:.2}),e.jsx("directionalLight",{position:[5,5,5],intensity:.8}),e.jsx("pointLight",{position:[-3,2,-3],intensity:.5,color:"#ffffff"}),e.jsx(ee,{}),e.jsx(Y,{enableZoom:!1,enablePan:!1,autoRotate:!0,autoRotateSpeed:.5}),e.jsx(Z,{preset:"night"})]})})}),e.jsxs("div",{className:"absolute inset-0 flex flex-col justify-end p-[5vw] pb-[8vh] pointer-events-none",children:[e.jsx(b.h2,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.4},className:"font-bold tracking-[-0.03em] leading-[0.95] mb-6",style:{fontSize:"clamp(36px, 6vw, 90px)"},children:"WEBXR"}),e.jsxs(b.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.15,duration:.3},className:"max-w-2xl space-y-4",children:[e.jsx("p",{className:"text-lg",children:"Stejne technologie, ktere pouzivame na portfolio, fungují i ve virtualni realite."}),e.jsx("p",{className:"text-sm opacity-50",children:"Three.js + WebXR = vase prace v prohlizeci, na mobilu, i v headsetu. Bez instalace. Staci odkaz."})]}),e.jsx(b.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.4,duration:.3},className:"mt-8 flex gap-0 border border-white border-opacity-30 w-fit",children:["3D PORTFOLIO","VIRTUALNI GALERIE","IMMERSIVNI SHOWREEL"].map((r,a)=>e.jsx("div",{className:"px-5 py-3 border-r border-white border-opacity-30 last:border-r-0 font-mono text-xs tracking-widest",children:r},a))}),e.jsx(b.p,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.6,duration:.3},className:"mt-4 font-mono text-xs opacity-30",children:"Interagujte s pozadim — tahni mysi"})]})]})})}export{ne as WebXRSlide};
