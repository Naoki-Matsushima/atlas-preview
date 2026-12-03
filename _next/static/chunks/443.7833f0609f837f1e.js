"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[443],{258:(e,t,r)=>{r.d(t,{Hl:()=>u});var n=r(9037),i=r(2115),a=r(7548);function o(e,t){let r;return(...n)=>{window.clearTimeout(r),r=window.setTimeout(()=>e(...n),t)}}let s=["x","y","top","bottom","left","right","width","height"];var l=r(4735),c=r(5155);function d({ref:e,children:t,fallback:r,resize:l,style:d,gl:u,events:f=n.f,eventSource:h,eventPrefix:p,shadows:m,linear:g,flat:v,legacy:y,orthographic:w,frameloop:b,dpr:E,performance:x,raycaster:S,camera:_,scene:M,onPointerMissed:A,onCreated:O,...P}){i.useMemo(()=>(0,n.e)(a),[]);let U=(0,n.u)(),[C,R]=function({debounce:e,scroll:t,polyfill:r,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){var a,l,c;let d=r||("undefined"==typeof window?class{}:window.ResizeObserver);if(!d)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[u,f]=(0,i.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),h=(0,i.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:u,orientationHandler:null}),p=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,g=(0,i.useRef)(!1);(0,i.useEffect)(()=>(g.current=!0,()=>void(g.current=!1)));let[v,y,w]=(0,i.useMemo)(()=>{let e=()=>{let e,t;if(!h.current.element)return;let{left:r,top:i,width:a,height:o,bottom:l,right:c,x:d,y:u}=h.current.element.getBoundingClientRect(),p={left:r,top:i,width:a,height:o,bottom:l,right:c,x:d,y:u};h.current.element instanceof HTMLElement&&n&&(p.height=h.current.element.offsetHeight,p.width=h.current.element.offsetWidth),Object.freeze(p),g.current&&(e=h.current.lastBounds,t=p,!s.every(r=>e[r]===t[r]))&&f(h.current.lastBounds=p)};return[e,m?o(e,m):e,p?o(e,p):e]},[f,n,p,m]);function b(){h.current.scrollContainers&&(h.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",w,!0)),h.current.scrollContainers=null),h.current.resizeObserver&&(h.current.resizeObserver.disconnect(),h.current.resizeObserver=null),h.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",h.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",h.current.orientationHandler))}function E(){h.current.element&&(h.current.resizeObserver=new d(w),h.current.resizeObserver.observe(h.current.element),t&&h.current.scrollContainers&&h.current.scrollContainers.forEach(e=>e.addEventListener("scroll",w,{capture:!0,passive:!0})),h.current.orientationHandler=()=>{w()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",h.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",h.current.orientationHandler))}return a=w,l=!!t,(0,i.useEffect)(()=>{if(l)return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",a,!0)},[a,l]),c=y,(0,i.useEffect)(()=>(window.addEventListener("resize",c),()=>void window.removeEventListener("resize",c)),[c]),(0,i.useEffect)(()=>{b(),E()},[t,w,y]),(0,i.useEffect)(()=>b,[]),[e=>{e&&e!==h.current.element&&(b(),h.current.element=e,h.current.scrollContainers=function e(t){let r=[];if(!t||t===document.body)return r;let{overflow:n,overflowX:i,overflowY:a}=window.getComputedStyle(t);return[n,i,a].some(e=>"auto"===e||"scroll"===e)&&r.push(t),[...r,...e(t.parentElement)]}(e),E())},u,v]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),L=i.useRef(null),T=i.useRef(null);i.useImperativeHandle(e,()=>L.current);let I=(0,n.a)(A),[z,k]=i.useState(!1),[D,j]=i.useState(!1);if(z)throw z;if(D)throw D;let F=i.useRef(null);(0,n.b)(()=>{let e=L.current;R.width>0&&R.height>0&&e&&(F.current||(F.current=(0,n.c)(e)),async function(){await F.current.configure({gl:u,scene:M,events:f,shadows:m,linear:g,flat:v,legacy:y,orthographic:w,frameloop:b,dpr:E,performance:x,raycaster:S,camera:_,size:R,onPointerMissed:(...e)=>null==I.current?void 0:I.current(...e),onCreated:e=>{null==e.events.connect||e.events.connect(h?(0,n.i)(h)?h.current:h:T.current),p&&e.setEvents({compute:(e,t)=>{let r=e[p+"X"],n=e[p+"Y"];t.pointer.set(r/t.size.width*2-1,-(2*(n/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==O||O(e)}}),F.current.render((0,c.jsx)(U,{children:(0,c.jsx)(n.E,{set:j,children:(0,c.jsx)(i.Suspense,{fallback:(0,c.jsx)(n.B,{set:k}),children:null!=t?t:null})})}))}())}),i.useEffect(()=>{let e=L.current;if(e)return()=>(0,n.d)(e)},[]);let B=h?"none":"auto";return(0,c.jsx)("div",{ref:T,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:B,...d},...P,children:(0,c.jsx)("div",{ref:C,style:{width:"100%",height:"100%"},children:(0,c.jsx)("canvas",{ref:L,style:{display:"block"},children:r})})})}function u(e){return(0,c.jsx)(l.Af,{children:(0,c.jsx)(d,{...e})})}r(9914)},878:(e,t,r)=>{r.d(t,{l:()=>s});var n=r(8945),i=r(2115),a=r(5339),o=r(1288);let s=i.forwardRef(({threshold:e=15,geometry:t,...r},s)=>{let l=i.useRef(null);i.useImperativeHandle(s,()=>l.current,[]);let c=i.useMemo(()=>[0,0,0,1,0,0],[]),d=i.useRef(null),u=i.useRef(null);return i.useLayoutEffect(()=>{let r=l.current.parent,n=null!=t?t:null==r?void 0:r.geometry;if(!n||d.current===n&&u.current===e)return;d.current=n,u.current=e;let i=new a.TDQ(n,e).attributes.position.array;l.current.geometry.setPositions(i),l.current.geometry.attributes.instanceStart.needsUpdate=!0,l.current.geometry.attributes.instanceEnd.needsUpdate=!0,l.current.computeLineDistances()}),i.createElement(o.N,(0,n.A)({segments:!0,points:c,ref:l,raycast:()=>null},r))})},1288:(e,t,r)=>{let n,i;r.d(t,{N:()=>T});var a=r(8945),o=r(2115),s=r(5339),l=r(9037);let c=new s.NRn,d=new s.Pq0;class u extends s.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new s.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new s.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new s.LuO(t,6,1);return this.setAttribute("instanceStart",new s.eHs(r,3,0)),this.setAttribute("instanceEnd",new s.eHs(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));let n=new s.LuO(r,2*t,1);return this.setAttribute("instanceColorStart",new s.eHs(n,t,0)),this.setAttribute("instanceColorEnd",new s.eHs(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new s.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new s.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),c.setFromBufferAttribute(t),this.boundingBox.union(c))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new s.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let i=0,a=e.count;i<a;i++)d.fromBufferAttribute(e,i),n=Math.max(n,r.distanceToSquared(d)),d.fromBufferAttribute(t,i),n=Math.max(n,r.distanceToSquared(d));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var f=r(7548),h=r(4814);class p extends s.BKk{constructor(e){super({type:"LineMaterial",uniforms:s.LlO.clone(s.LlO.merge([f.UniformsLib.common,f.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new s.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${h.r>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=h.r>=125?"uv1":"uv2",g=new s.IUQ,v=new s.Pq0,y=new s.Pq0,w=new s.IUQ,b=new s.IUQ,E=new s.IUQ,x=new s.Pq0,S=new s.kn4,_=new s.cZY,M=new s.Pq0,A=new s.NRn,O=new s.iyt,P=new s.IUQ;function U(e,t,r){return P.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),P.multiplyScalar(1/P.w),P.x=i/r.width,P.y=i/r.height,P.applyMatrix4(e.projectionMatrixInverse),P.multiplyScalar(1/P.w),Math.abs(Math.max(P.x,P.y))}class C extends s.eaF{constructor(e=new u,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)v.fromBufferAttribute(t,e),y.fromBufferAttribute(r,e),n[i]=0===i?0:n[i-1],n[i+1]=n[i]+v.distanceTo(y);let i=new s.LuO(n,2,1);return e.setAttribute("instanceDistanceStart",new s.eHs(i,1,0)),e.setAttribute("instanceDistanceEnd",new s.eHs(i,1,1)),this}raycast(e,t){let r,a,o=this.material.worldUnits,l=e.camera;null!==l||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let c=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let d=this.matrixWorld,u=this.geometry,f=this.material;if(i=f.linewidth+c,null===u.boundingSphere&&u.computeBoundingSphere(),O.copy(u.boundingSphere).applyMatrix4(d),o)r=.5*i;else{let e=Math.max(l.near,O.distanceToPoint(n.origin));r=U(l,e,f.resolution)}if(O.radius+=r,!1!==n.intersectsSphere(O)){if(null===u.boundingBox&&u.computeBoundingBox(),A.copy(u.boundingBox).applyMatrix4(d),o)a=.5*i;else{let e=Math.max(l.near,A.distanceToPoint(n.origin));a=U(l,e,f.resolution)}A.expandByScalar(a),!1!==n.intersectsBox(A)&&(o?function(e,t){let r=e.matrixWorld,a=e.geometry,o=a.attributes.instanceStart,l=a.attributes.instanceEnd,c=Math.min(a.instanceCount,o.count);for(let a=0;a<c;a++){_.start.fromBufferAttribute(o,a),_.end.fromBufferAttribute(l,a),_.applyMatrix4(r);let c=new s.Pq0,d=new s.Pq0;n.distanceSqToSegment(_.start,_.end,d,c),d.distanceTo(c)<.5*i&&t.push({point:d,pointOnLine:c,distance:n.origin.distanceTo(d),object:e,face:null,faceIndex:a,uv:null,[m]:null})}}(this,t):function(e,t,r){let a=t.projectionMatrix,o=e.material.resolution,l=e.matrixWorld,c=e.geometry,d=c.attributes.instanceStart,u=c.attributes.instanceEnd,f=Math.min(c.instanceCount,d.count),h=-t.near;n.at(1,E),E.w=1,E.applyMatrix4(t.matrixWorldInverse),E.applyMatrix4(a),E.multiplyScalar(1/E.w),E.x*=o.x/2,E.y*=o.y/2,E.z=0,x.copy(E),S.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<f;t++){if(w.fromBufferAttribute(d,t),b.fromBufferAttribute(u,t),w.w=1,b.w=1,w.applyMatrix4(S),b.applyMatrix4(S),w.z>h&&b.z>h)continue;if(w.z>h){let e=w.z-b.z,t=(w.z-h)/e;w.lerp(b,t)}else if(b.z>h){let e=b.z-w.z,t=(b.z-h)/e;b.lerp(w,t)}w.applyMatrix4(a),b.applyMatrix4(a),w.multiplyScalar(1/w.w),b.multiplyScalar(1/b.w),w.x*=o.x/2,w.y*=o.y/2,b.x*=o.x/2,b.y*=o.y/2,_.start.copy(w),_.start.z=0,_.end.copy(b),_.end.z=0;let c=_.closestPointToPointParameter(x,!0);_.at(c,M);let f=s.cj9.lerp(w.z,b.z,c),p=f>=-1&&f<=1,g=x.distanceTo(M)<.5*i;if(p&&g){_.start.fromBufferAttribute(d,t),_.end.fromBufferAttribute(u,t),_.start.applyMatrix4(l),_.end.applyMatrix4(l);let i=new s.Pq0,a=new s.Pq0;n.distanceSqToSegment(_.start,_.end,a,i),r.push({point:a,pointOnLine:i,distance:n.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(g),this.material.uniforms.resolution.value.set(g.z,g.w))}}class R extends u{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){let r=e.length-t,n=new Float32Array(2*r);if(3===t)for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];else for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5],n[2*i+6]=e[i+6],n[2*i+7]=e[i+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class L extends C{constructor(e=new R,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let T=o.forwardRef(function({points:e,color:t=0xffffff,vertexColors:r,linewidth:n,lineWidth:i,segments:c,dashed:d,...f},h){var m,g;let v=(0,l.C)(e=>e.size),y=o.useMemo(()=>c?new C:new L,[c]),[w]=o.useState(()=>new p),b=(null==r||null==(m=r[0])?void 0:m.length)===4?4:3,E=o.useMemo(()=>{let n=c?new u:new R,i=e.map(e=>{let t=Array.isArray(e);return e instanceof s.Pq0||e instanceof s.IUQ?[e.x,e.y,e.z]:e instanceof s.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(i.flat()),r){t=0xffffff;let e=r.map(e=>e instanceof s.Q1f?e.toArray():e);n.setColors(e.flat(),b)}return n},[e,c,r,b]);return o.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),o.useLayoutEffect(()=>{d?w.defines.USE_DASH="":delete w.defines.USE_DASH,w.needsUpdate=!0},[d,w]),o.useEffect(()=>()=>{E.dispose(),w.dispose()},[E]),o.createElement("primitive",(0,a.A)({object:y,ref:h},f),o.createElement("primitive",{object:E,attach:"geometry"}),o.createElement("primitive",(0,a.A)({object:w,attach:"material",color:t,vertexColors:!!r,resolution:[v.width,v.height],linewidth:null!=(g=null!=n?n:i)?g:1,dashed:d,transparent:4===b},f)))})},4814:(e,t,r)=>{r.d(t,{r:()=>n});let n=parseInt(r(5339).sPf.replace(/\D+/g,""))},5661:(e,t,r)=>{r.d(t,{O:()=>s});var n=r(8945),i=r(9037),a=r(2115),o=r(5339);let s=a.forwardRef(({light:e,args:t,map:r,toneMapped:s=!1,color:l="white",form:c="rect",intensity:d=1,scale:u=1,target:f=[0,0,0],children:h,...p},m)=>{let g=a.useRef(null);return a.useImperativeHandle(m,()=>g.current,[]),a.useLayoutEffect(()=>{h||p.material||((0,i.s)(g.current.material,{color:l}),g.current.material.color.multiplyScalar(d))},[l,d,h,p.material]),a.useLayoutEffect(()=>{p.rotation||g.current.quaternion.identity(),f&&!p.rotation&&("boolean"==typeof f?g.current.lookAt(0,0,0):g.current.lookAt(Array.isArray(f)?new o.Pq0(...f):f))},[f,p.rotation]),u=Array.isArray(u)&&2===u.length?[u[0],u[1],1]:u,a.createElement("mesh",(0,n.A)({ref:g,scale:u},p),"circle"===c?a.createElement("ringGeometry",{args:t||[0,.5,64]}):"ring"===c?a.createElement("ringGeometry",{args:t||[.25,.5,64]}):"rect"===c||"plane"===c?a.createElement("planeGeometry",{args:t||[1,1]}):"box"===c?a.createElement("boxGeometry",{args:t||[1,1,1]}):a.createElement(c,{args:t}),h||a.createElement("meshBasicMaterial",{toneMapped:s,map:r,side:o.$EB}),e&&a.createElement("pointLight",(0,n.A)({castShadow:!0},e)))})},6750:(e,t,r)=>{r.d(t,{N:()=>g});var n=r(8945),i=r(9037),a=r(2115),o=r(5339),s=Object.defineProperty;class l{constructor(){((e,t,r)=>((e,t,r)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,void 0))(this,"_listeners")}addEventListener(e,t){void 0===this._listeners&&(this._listeners={});let r=this._listeners;void 0===r[e]&&(r[e]=[]),-1===r[e].indexOf(t)&&r[e].push(t)}hasEventListener(e,t){if(void 0===this._listeners)return!1;let r=this._listeners;return void 0!==r[e]&&-1!==r[e].indexOf(t)}removeEventListener(e,t){if(void 0===this._listeners)return;let r=this._listeners[e];if(void 0!==r){let e=r.indexOf(t);-1!==e&&r.splice(e,1)}}dispatchEvent(e){if(void 0===this._listeners)return;let t=this._listeners[e.type];if(void 0!==t){e.target=this;let r=t.slice(0);for(let t=0,n=r.length;t<n;t++)r[t].call(this,e);e.target=null}}}var c=Object.defineProperty,d=(e,t,r)=>(((e,t,r)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,r),r);let u=new o.RlV,f=new o.Zcv,h=Math.cos(Math.PI/180*70),p=(e,t)=>(e%t+t)%t;class m extends l{constructor(e,t){super(),d(this,"object"),d(this,"domElement"),d(this,"enabled",!0),d(this,"target",new o.Pq0),d(this,"minDistance",0),d(this,"maxDistance",1/0),d(this,"minZoom",0),d(this,"maxZoom",1/0),d(this,"minPolarAngle",0),d(this,"maxPolarAngle",Math.PI),d(this,"minAzimuthAngle",-1/0),d(this,"maxAzimuthAngle",1/0),d(this,"enableDamping",!1),d(this,"dampingFactor",.05),d(this,"enableZoom",!0),d(this,"zoomSpeed",1),d(this,"enableRotate",!0),d(this,"rotateSpeed",1),d(this,"enablePan",!0),d(this,"panSpeed",1),d(this,"screenSpacePanning",!0),d(this,"keyPanSpeed",7),d(this,"zoomToCursor",!1),d(this,"autoRotate",!1),d(this,"autoRotateSpeed",2),d(this,"reverseOrbit",!1),d(this,"reverseHorizontalOrbit",!1),d(this,"reverseVerticalOrbit",!1),d(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),d(this,"mouseButtons",{LEFT:o.kBv.ROTATE,MIDDLE:o.kBv.DOLLY,RIGHT:o.kBv.PAN}),d(this,"touches",{ONE:o.wtR.ROTATE,TWO:o.wtR.DOLLY_PAN}),d(this,"target0"),d(this,"position0"),d(this,"zoom0"),d(this,"_domElementKeyEvents",null),d(this,"getPolarAngle"),d(this,"getAzimuthalAngle"),d(this,"setPolarAngle"),d(this,"setAzimuthalAngle"),d(this,"getDistance"),d(this,"getZoomScale"),d(this,"listenToKeyEvents"),d(this,"stopListenToKeyEvents"),d(this,"saveState"),d(this,"reset"),d(this,"update"),d(this,"connect"),d(this,"dispose"),d(this,"dollyIn"),d(this,"dollyOut"),d(this,"getScale"),d(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>m.phi,this.getAzimuthalAngle=()=>m.theta,this.setPolarAngle=e=>{let t=p(e,2*Math.PI),n=m.phi;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-n);2*Math.PI-i<i&&(t<n?t+=2*Math.PI:n+=2*Math.PI),g.phi=t-n,r.update()},this.setAzimuthalAngle=e=>{let t=p(e,2*Math.PI),n=m.theta;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-n);2*Math.PI-i<i&&(t<n?t+=2*Math.PI:n+=2*Math.PI),g.theta=t-n,r.update()},this.getDistance=()=>r.object.position.distanceTo(r.target),this.listenToKeyEvents=e=>{e.addEventListener("keydown",ee),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=()=>{r.target0.copy(r.target),r.position0.copy(r.object.position),r.zoom0=r.object.zoom},this.reset=()=>{r.target.copy(r.target0),r.object.position.copy(r.position0),r.object.zoom=r.zoom0,r.object.updateProjectionMatrix(),r.dispatchEvent(n),r.update(),l=s.NONE},this.update=(()=>{let t=new o.Pq0,i=new o.Pq0(0,1,0),a=new o.PTz().setFromUnitVectors(e.up,i),d=a.clone().invert(),p=new o.Pq0,w=new o.PTz,b=2*Math.PI;return function(){let E=r.object.position;a.setFromUnitVectors(e.up,i),d.copy(a).invert(),t.copy(E).sub(r.target),t.applyQuaternion(a),m.setFromVector3(t),r.autoRotate&&l===s.NONE&&I(2*Math.PI/60/60*r.autoRotateSpeed),r.enableDamping?(m.theta+=g.theta*r.dampingFactor,m.phi+=g.phi*r.dampingFactor):(m.theta+=g.theta,m.phi+=g.phi);let x=r.minAzimuthAngle,S=r.maxAzimuthAngle;isFinite(x)&&isFinite(S)&&(x<-Math.PI?x+=b:x>Math.PI&&(x-=b),S<-Math.PI?S+=b:S>Math.PI&&(S-=b),x<=S?m.theta=Math.max(x,Math.min(S,m.theta)):m.theta=m.theta>(x+S)/2?Math.max(x,m.theta):Math.min(S,m.theta)),m.phi=Math.max(r.minPolarAngle,Math.min(r.maxPolarAngle,m.phi)),m.makeSafe(),!0===r.enableDamping?r.target.addScaledVector(y,r.dampingFactor):r.target.add(y),r.zoomToCursor&&C||r.object.isOrthographicCamera?m.radius=N(m.radius):m.radius=N(m.radius*v),t.setFromSpherical(m),t.applyQuaternion(d),E.copy(r.target).add(t),r.object.matrixAutoUpdate||r.object.updateMatrix(),r.object.lookAt(r.target),!0===r.enableDamping?(g.theta*=1-r.dampingFactor,g.phi*=1-r.dampingFactor,y.multiplyScalar(1-r.dampingFactor)):(g.set(0,0,0),y.set(0,0,0));let _=!1;if(r.zoomToCursor&&C){let n=null;if(r.object instanceof o.ubm&&r.object.isPerspectiveCamera){let e=t.length();n=N(e*v);let i=e-n;r.object.position.addScaledVector(P,i),r.object.updateMatrixWorld()}else if(r.object.isOrthographicCamera){let e=new o.Pq0(U.x,U.y,0);e.unproject(r.object),r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/v)),r.object.updateProjectionMatrix(),_=!0;let i=new o.Pq0(U.x,U.y,0);i.unproject(r.object),r.object.position.sub(i).add(e),r.object.updateMatrixWorld(),n=t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),r.zoomToCursor=!1;null!==n&&(r.screenSpacePanning?r.target.set(0,0,-1).transformDirection(r.object.matrix).multiplyScalar(n).add(r.object.position):(u.origin.copy(r.object.position),u.direction.set(0,0,-1).transformDirection(r.object.matrix),Math.abs(r.object.up.dot(u.direction))<h?e.lookAt(r.target):(f.setFromNormalAndCoplanarPoint(r.object.up,r.target),u.intersectPlane(f,r.target))))}else r.object instanceof o.qUd&&r.object.isOrthographicCamera&&(_=1!==v)&&(r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/v)),r.object.updateProjectionMatrix());return v=1,C=!1,!!(_||p.distanceToSquared(r.object.position)>c||8*(1-w.dot(r.object.quaternion))>c)&&(r.dispatchEvent(n),p.copy(r.object.position),w.copy(r.object.quaternion),_=!1,!0)}})(),this.connect=e=>{r.domElement=e,r.domElement.style.touchAction="none",r.domElement.addEventListener("contextmenu",et),r.domElement.addEventListener("pointerdown",Q),r.domElement.addEventListener("pointercancel",K),r.domElement.addEventListener("wheel",J)},this.dispose=()=>{var e,t,n,i,a,o;r.domElement&&(r.domElement.style.touchAction="auto"),null==(e=r.domElement)||e.removeEventListener("contextmenu",et),null==(t=r.domElement)||t.removeEventListener("pointerdown",Q),null==(n=r.domElement)||n.removeEventListener("pointercancel",K),null==(i=r.domElement)||i.removeEventListener("wheel",J),null==(a=r.domElement)||a.ownerDocument.removeEventListener("pointermove",$),null==(o=r.domElement)||o.ownerDocument.removeEventListener("pointerup",K),null!==r._domElementKeyEvents&&r._domElementKeyEvents.removeEventListener("keydown",ee)};let r=this,n={type:"change"},i={type:"start"},a={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},l=s.NONE,c=1e-6,m=new o.YHV,g=new o.YHV,v=1,y=new o.Pq0,w=new o.I9Y,b=new o.I9Y,E=new o.I9Y,x=new o.I9Y,S=new o.I9Y,_=new o.I9Y,M=new o.I9Y,A=new o.I9Y,O=new o.I9Y,P=new o.Pq0,U=new o.I9Y,C=!1,R=[],L={};function T(){return Math.pow(.95,r.zoomSpeed)}function I(e){r.reverseOrbit||r.reverseHorizontalOrbit?g.theta+=e:g.theta-=e}function z(e){r.reverseOrbit||r.reverseVerticalOrbit?g.phi+=e:g.phi-=e}let k=(()=>{let e=new o.Pq0;return function(t,r){e.setFromMatrixColumn(r,0),e.multiplyScalar(-t),y.add(e)}})(),D=(()=>{let e=new o.Pq0;return function(t,n){!0===r.screenSpacePanning?e.setFromMatrixColumn(n,1):(e.setFromMatrixColumn(n,0),e.crossVectors(r.object.up,e)),e.multiplyScalar(t),y.add(e)}})(),j=(()=>{let e=new o.Pq0;return function(t,n){let i=r.domElement;if(i&&r.object instanceof o.ubm&&r.object.isPerspectiveCamera){let a=r.object.position;e.copy(a).sub(r.target);let o=e.length();k(2*t*(o*=Math.tan(r.object.fov/2*Math.PI/180))/i.clientHeight,r.object.matrix),D(2*n*o/i.clientHeight,r.object.matrix)}else i&&r.object instanceof o.qUd&&r.object.isOrthographicCamera?(k(t*(r.object.right-r.object.left)/r.object.zoom/i.clientWidth,r.object.matrix),D(n*(r.object.top-r.object.bottom)/r.object.zoom/i.clientHeight,r.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),r.enablePan=!1)}})();function F(e){r.object instanceof o.ubm&&r.object.isPerspectiveCamera||r.object instanceof o.qUd&&r.object.isOrthographicCamera?v=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),r.enableZoom=!1)}function B(e){if(!r.zoomToCursor||!r.domElement)return;C=!0;let t=r.domElement.getBoundingClientRect(),n=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;U.x=n/a*2-1,U.y=-(i/o*2)+1,P.set(U.x,U.y,1).unproject(r.object).sub(r.object.position).normalize()}function N(e){return Math.max(r.minDistance,Math.min(r.maxDistance,e))}function H(e){w.set(e.clientX,e.clientY)}function Y(e){x.set(e.clientX,e.clientY)}function q(){if(1==R.length)w.set(R[0].pageX,R[0].pageY);else{let e=.5*(R[0].pageX+R[1].pageX),t=.5*(R[0].pageY+R[1].pageY);w.set(e,t)}}function W(){if(1==R.length)x.set(R[0].pageX,R[0].pageY);else{let e=.5*(R[0].pageX+R[1].pageX),t=.5*(R[0].pageY+R[1].pageY);x.set(e,t)}}function G(){let e=R[0].pageX-R[1].pageX,t=R[0].pageY-R[1].pageY,r=Math.sqrt(e*e+t*t);M.set(0,r)}function V(e){if(1==R.length)b.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);b.set(r,n)}E.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*E.x/t.clientHeight),z(2*Math.PI*E.y/t.clientHeight)),w.copy(b)}function X(e){if(1==R.length)S.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);S.set(r,n)}_.subVectors(S,x).multiplyScalar(r.panSpeed),j(_.x,_.y),x.copy(S)}function Z(e){var t;let n=en(e),i=e.pageX-n.x,a=e.pageY-n.y,o=Math.sqrt(i*i+a*a);A.set(0,o),O.set(0,Math.pow(A.y/M.y,r.zoomSpeed)),t=O.y,F(v/t),M.copy(A)}function Q(e){var t,n,a;!1!==r.enabled&&(0===R.length&&(null==(t=r.domElement)||t.ownerDocument.addEventListener("pointermove",$),null==(n=r.domElement)||n.ownerDocument.addEventListener("pointerup",K)),a=e,R.push(a),"touch"===e.pointerType?function(e){switch(er(e),R.length){case 1:switch(r.touches.ONE){case o.wtR.ROTATE:if(!1===r.enableRotate)return;q(),l=s.TOUCH_ROTATE;break;case o.wtR.PAN:if(!1===r.enablePan)return;W(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(r.touches.TWO){case o.wtR.DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&G(),r.enablePan&&W(),l=s.TOUCH_DOLLY_PAN;break;case o.wtR.DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&G(),r.enableRotate&&q(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(i)}(e):function(e){let t;switch(e.button){case 0:t=r.mouseButtons.LEFT;break;case 1:t=r.mouseButtons.MIDDLE;break;case 2:t=r.mouseButtons.RIGHT;break;default:t=-1}switch(t){case o.kBv.DOLLY:if(!1===r.enableZoom)return;B(e),M.set(e.clientX,e.clientY),l=s.DOLLY;break;case o.kBv.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enablePan)return;Y(e),l=s.PAN}else{if(!1===r.enableRotate)return;H(e),l=s.ROTATE}break;case o.kBv.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enableRotate)return;H(e),l=s.ROTATE}else{if(!1===r.enablePan)return;Y(e),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(i)}(e))}function $(e){!1!==r.enabled&&("touch"===e.pointerType?function(e){switch(er(e),l){case s.TOUCH_ROTATE:if(!1===r.enableRotate)return;V(e),r.update();break;case s.TOUCH_PAN:if(!1===r.enablePan)return;X(e),r.update();break;case s.TOUCH_DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&Z(e),r.enablePan&&X(e),r.update();break;case s.TOUCH_DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&Z(e),r.enableRotate&&V(e),r.update();break;default:l=s.NONE}}(e):function(e){if(!1!==r.enabled)switch(l){case s.ROTATE:if(!1===r.enableRotate)return;b.set(e.clientX,e.clientY),E.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*E.x/t.clientHeight),z(2*Math.PI*E.y/t.clientHeight)),w.copy(b),r.update();break;case s.DOLLY:var n,i;if(!1===r.enableZoom)return;(A.set(e.clientX,e.clientY),O.subVectors(A,M),O.y>0)?(n=T(),F(v/n)):O.y<0&&(i=T(),F(v*i)),M.copy(A),r.update();break;case s.PAN:if(!1===r.enablePan)return;S.set(e.clientX,e.clientY),_.subVectors(S,x).multiplyScalar(r.panSpeed),j(_.x,_.y),x.copy(S),r.update()}}(e))}function K(e){var t,n,i;(function(e){delete L[e.pointerId];for(let t=0;t<R.length;t++)if(R[t].pointerId==e.pointerId)return void R.splice(t,1)})(e),0===R.length&&(null==(t=r.domElement)||t.releasePointerCapture(e.pointerId),null==(n=r.domElement)||n.ownerDocument.removeEventListener("pointermove",$),null==(i=r.domElement)||i.ownerDocument.removeEventListener("pointerup",K)),r.dispatchEvent(a),l=s.NONE}function J(e){if(!1!==r.enabled&&!1!==r.enableZoom&&(l===s.NONE||l===s.ROTATE)){var t,n;e.preventDefault(),r.dispatchEvent(i),(B(e),e.deltaY<0)?(t=T(),F(v*t)):e.deltaY>0&&(n=T(),F(v/n)),r.update(),r.dispatchEvent(a)}}function ee(e){if(!1!==r.enabled&&!1!==r.enablePan){let t=!1;switch(e.code){case r.keys.UP:j(0,r.keyPanSpeed),t=!0;break;case r.keys.BOTTOM:j(0,-r.keyPanSpeed),t=!0;break;case r.keys.LEFT:j(r.keyPanSpeed,0),t=!0;break;case r.keys.RIGHT:j(-r.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),r.update())}}function et(e){!1!==r.enabled&&e.preventDefault()}function er(e){let t=L[e.pointerId];void 0===t&&(t=new o.I9Y,L[e.pointerId]=t),t.set(e.pageX,e.pageY)}function en(e){return L[(e.pointerId===R[0].pointerId?R[1]:R[0]).pointerId]}this.dollyIn=(e=T())=>{F(v*e),r.update()},this.dollyOut=(e=T())=>{F(v/e),r.update()},this.getScale=()=>v,this.setScale=e=>{F(e),r.update()},this.getZoomScale=()=>T(),void 0!==t&&this.connect(t),this.update()}}let g=a.forwardRef(({makeDefault:e,camera:t,regress:r,domElement:o,enableDamping:s=!0,keyEvents:l=!1,onChange:c,onStart:d,onEnd:u,...f},h)=>{let p=(0,i.C)(e=>e.invalidate),g=(0,i.C)(e=>e.camera),v=(0,i.C)(e=>e.gl),y=(0,i.C)(e=>e.events),w=(0,i.C)(e=>e.setEvents),b=(0,i.C)(e=>e.set),E=(0,i.C)(e=>e.get),x=(0,i.C)(e=>e.performance),S=t||g,_=o||y.connected||v.domElement,M=a.useMemo(()=>new m(S),[S]);return(0,i.D)(()=>{M.enabled&&M.update()},-1),a.useEffect(()=>(l&&M.connect(!0===l?_:l),M.connect(_),()=>void M.dispose()),[l,_,r,M,p]),a.useEffect(()=>{let e=e=>{p(),r&&x.regress(),c&&c(e)},t=e=>{d&&d(e)},n=e=>{u&&u(e)};return M.addEventListener("change",e),M.addEventListener("start",t),M.addEventListener("end",n),()=>{M.removeEventListener("start",t),M.removeEventListener("end",n),M.removeEventListener("change",e)}},[c,d,u,M,p,w]),a.useEffect(()=>{if(e){let e=E().controls;return b({controls:M}),()=>b({controls:e})}},[e,M]),a.createElement("primitive",(0,n.A)({ref:h,object:M,enableDamping:s},f))})},8014:(e,t,r)=>{let n;r.d(t,{OH:()=>ew});var i=r(8945),a=r(2115),o=r(9037),s=r(5339),l=r(7548),c=r(4814);class d extends s.eaF{constructor(e,t){var r,n;let i=(e=>e&&e.isCubeTexture)(e),a=Math.floor(Math.log2((null!=(n=i?null==(r=e.image[0])?void 0:r.width:e.image.width)?n:1024)/4)),o=Math.pow(2,a),l=3*Math.max(o,112),d=`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,u=[i?"#define ENVMAP_TYPE_CUBE":"",`#define CUBEUV_TEXEL_WIDTH ${1/l}`,`#define CUBEUV_TEXEL_HEIGHT ${1/(4*o)}`,`#define CUBEUV_MAX_MIP ${a}.0`].join("\n")+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${c.r>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `,f={map:{value:e},height:{value:(null==t?void 0:t.height)||15},radius:{value:(null==t?void 0:t.radius)||100}};super(new s.WBB(1,16),new s.BKk({uniforms:f,fragmentShader:u,vertexShader:d,side:s.$EB}))}set radius(e){this.material.uniforms.radius.value=e}get radius(){return this.material.uniforms.radius.value}set height(e){this.material.uniforms.height.value=e}get height(){return this.material.uniforms.height.value}}class u extends s.BRH{constructor(e){super(e),this.type=s.ix0}parse(e){let t,r,n,i=function(e,t){switch(e){case 1:throw Error("THREE.RGBELoader: Read Error: "+(t||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(t||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(t||""));default:throw Error("THREE.RGBELoader: Memory Error: "+(t||""))}},a=function(e,t,r){t=t||1024;let n=e.pos,i=-1,a=0,o="",s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));for(;0>(i=s.indexOf("\n"))&&a<t&&n<e.byteLength;)o+=s,a+=s.length,n+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));return -1<i&&(!1!==r&&(e.pos+=a+i+1),o+s.slice(0,i))},o=new Uint8Array(e);o.pos=0;let l=function(e){let t,r,n=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,s=/^\s*FORMAT=(\S+)\s*$/,l=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};for(!(e.pos>=e.byteLength)&&(t=a(e))||i(1,"no header found"),(r=t.match(/^#\?(\S+)/))||i(3,"bad initial token"),c.valid|=1,c.programtype=r[1],c.string+=t+"\n";!1!==(t=a(e));){if(c.string+=t+"\n","#"===t.charAt(0)){c.comments+=t+"\n";continue}if((r=t.match(n))&&(c.gamma=parseFloat(r[1])),(r=t.match(o))&&(c.exposure=parseFloat(r[1])),(r=t.match(s))&&(c.valid|=2,c.format=r[1]),(r=t.match(l))&&(c.valid|=4,c.height=parseInt(r[1],10),c.width=parseInt(r[2],10)),2&c.valid&&4&c.valid)break}return 2&c.valid||i(3,"missing format specifier"),4&c.valid||i(3,"missing image size specifier"),c}(o),c=l.width,d=l.height,u=function(e,t,r){if(t<8||t>32767||2!==e[0]||2!==e[1]||128&e[2])return new Uint8Array(e);t!==(e[2]<<8|e[3])&&i(3,"wrong scanline width");let n=new Uint8Array(4*t*r);n.length||i(4,"unable to allocate buffer space");let a=0,o=0,s=4*t,l=new Uint8Array(4),c=new Uint8Array(s),d=r;for(;d>0&&o<e.byteLength;){o+4>e.byteLength&&i(1),l[0]=e[o++],l[1]=e[o++],l[2]=e[o++],l[3]=e[o++],(2!=l[0]||2!=l[1]||(l[2]<<8|l[3])!=t)&&i(3,"bad rgbe scanline format");let r=0,u;for(;r<s&&o<e.byteLength;){let t=(u=e[o++])>128;if(t&&(u-=128),(0===u||r+u>s)&&i(3,"bad scanline data"),t){let t=e[o++];for(let e=0;e<u;e++)c[r++]=t}else c.set(e.subarray(o,o+u),r),r+=u,o+=u}for(let e=0;e<t;e++){let r=0;n[a]=c[e+r],r+=t,n[a+1]=c[e+r],r+=t,n[a+2]=c[e+r],r+=t,n[a+3]=c[e+r],a+=4}d--}return n}(o.subarray(o.pos),c,d);switch(this.type){case s.RQf:let f=new Float32Array(4*(n=u.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let i=Math.pow(2,e[t+3]-128)/255;r[n+0]=e[t+0]*i,r[n+1]=e[t+1]*i,r[n+2]=e[t+2]*i,r[n+3]=1}(u,4*e,f,4*e);t=f,r=s.RQf;break;case s.ix0:let h=new Uint16Array(4*(n=u.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let i=Math.pow(2,e[t+3]-128)/255;r[n+0]=s.GxU.toHalfFloat(Math.min(e[t+0]*i,65504)),r[n+1]=s.GxU.toHalfFloat(Math.min(e[t+1]*i,65504)),r[n+2]=s.GxU.toHalfFloat(Math.min(e[t+2]*i,65504)),r[n+3]=s.GxU.toHalfFloat(1)}(u,4*e,h,4*e);t=h,r=s.ix0;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:c,height:d,data:t,header:l.string,gamma:l.gamma,exposure:l.exposure,type:r}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){switch(e.type){case s.RQf:case s.ix0:"colorSpace"in e?e.colorSpace="srgb-linear":e.encoding=3e3,e.minFilter=s.k6q,e.magFilter=s.k6q,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,r)},r,n)}}var f=Uint8Array,h=Uint16Array,p=Uint32Array,m=new f([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),g=new f([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v=new f([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),y=function(e,t){for(var r=new h(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new p(r[30]),n=1;n<30;++n)for(var a=r[n];a<r[n+1];++a)i[a]=a-r[n]<<5|n;return[r,i]},w=y(m,2),b=w[0],E=w[1];b[28]=258,E[258]=28;var x=y(g,0),S=x[0];x[1];for(var _=new h(32768),M=0;M<32768;++M){var A=(43690&M)>>>1|(21845&M)<<1;A=(61680&(A=(52428&A)>>>2|(13107&A)<<2))>>>4|(3855&A)<<4,_[M]=((65280&A)>>>8|(255&A)<<8)>>>1}for(var O=function(e,t,r){for(var n,i=e.length,a=0,o=new h(t);a<i;++a)++o[e[a]-1];var s=new h(t);for(a=0;a<t;++a)s[a]=s[a-1]+o[a-1]<<1;if(r){n=new h(1<<t);var l=15-t;for(a=0;a<i;++a)if(e[a])for(var c=a<<4|e[a],d=t-e[a],u=s[e[a]-1]++<<d,f=u|(1<<d)-1;u<=f;++u)n[_[u]>>>l]=c}else for(a=0,n=new h(i);a<i;++a)e[a]&&(n[a]=_[s[e[a]-1]++]>>>15-e[a]);return n},P=new f(288),M=0;M<144;++M)P[M]=8;for(var M=144;M<256;++M)P[M]=9;for(var M=256;M<280;++M)P[M]=7;for(var M=280;M<288;++M)P[M]=8;for(var U=new f(32),M=0;M<32;++M)U[M]=5;var C=O(P,9,1),R=O(U,5,1),L=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},T=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(7&t)&r},I=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(7&t)},z=function(e,t,r){(null==t||t<0)&&(t=0),(null==r||r>e.length)&&(r=e.length);var n=new(e instanceof h?h:e instanceof p?p:f)(r-t);return n.set(e.subarray(t,r)),n},k=function(e,t,r){var n=e.length;if(!n||r&&!r.l&&n<5)return t||new f(0);var i=!t||r,a=!r||r.i;r||(r={}),t||(t=new f(3*n));var o=function(e){var r=t.length;if(e>r){var n=new f(Math.max(2*r,e));n.set(t),t=n}},s=r.f||0,l=r.p||0,c=r.b||0,d=r.l,u=r.d,h=r.m,p=r.n,y=8*n;do{if(!d){r.f=s=T(e,l,1);var w=T(e,l+1,3);if(l+=3,w)if(1==w)d=C,u=R,h=9,p=5;else if(2==w){var E=T(e,l,31)+257,x=T(e,l+10,15)+4,_=E+T(e,l+5,31)+1;l+=14;for(var M=new f(_),A=new f(19),P=0;P<x;++P)A[v[P]]=T(e,l+3*P,7);l+=3*x;for(var U=L(A),k=(1<<U)-1,D=O(A,U,1),P=0;P<_;){var j=D[T(e,l,k)];l+=15&j;var F=j>>>4;if(F<16)M[P++]=F;else{var B=0,N=0;for(16==F?(N=3+T(e,l,3),l+=2,B=M[P-1]):17==F?(N=3+T(e,l,7),l+=3):18==F&&(N=11+T(e,l,127),l+=7);N--;)M[P++]=B}}var H=M.subarray(0,E),Y=M.subarray(E);h=L(H),p=L(Y),d=O(H,h,1),u=O(Y,p,1)}else throw"invalid block type";else{var q,F=((q=l)/8|0)+(7&q&&1)+4,W=e[F-4]|e[F-3]<<8,G=F+W;if(G>n){if(a)throw"unexpected EOF";break}i&&o(c+W),t.set(e.subarray(F,G),c),r.b=c+=W,r.p=l=8*G;continue}if(l>y){if(a)throw"unexpected EOF";break}}i&&o(c+131072);for(var V=(1<<h)-1,X=(1<<p)-1,Z=l;;Z=l){var B=d[I(e,l)&V],Q=B>>>4;if((l+=15&B)>y){if(a)throw"unexpected EOF";break}if(!B)throw"invalid length/literal";if(Q<256)t[c++]=Q;else if(256==Q){Z=l,d=null;break}else{var $=Q-254;if(Q>264){var P=Q-257,K=m[P];$=T(e,l,(1<<K)-1)+b[P],l+=K}var J=u[I(e,l)&X],ee=J>>>4;if(!J)throw"invalid distance";l+=15&J;var Y=S[ee];if(ee>3){var K=g[ee];Y+=I(e,l)&(1<<K)-1,l+=K}if(l>y){if(a)throw"unexpected EOF";break}i&&o(c+131072);for(var et=c+$;c<et;c+=4)t[c]=t[c-Y],t[c+1]=t[c+1-Y],t[c+2]=t[c+2-Y],t[c+3]=t[c+3-Y];c=et}}r.l=d,r.p=Z,r.b=c,d&&(s=1,r.m=h,r.d=u,r.n=p)}while(!s);return c==t.length?t:z(t,0,c)},D=new f(0),j=function(e){if((15&e[0])!=8||e[0]>>>4>7||(e[0]<<8|e[1])%31)throw"invalid zlib data";if(32&e[1])throw"invalid zlib data: preset dictionaries not supported"};function F(e,t){return k((j(e),e.subarray(2,-4)),t)}var B="undefined"!=typeof TextDecoder&&new TextDecoder;try{B.decode(D,{stream:!0})}catch(e){}let N=c.r>=152;class H extends s.BRH{constructor(e){super(e),this.type=s.ix0}parse(e){let t={l:0,c:0,lc:0};function r(e,r,n,i,a){for(;n<e;)r=r<<8|A(i,a),n+=8;t.l=r>>(n-=e)&(1<<e)-1,t.c=r,t.lc=n}let n=Array(59),i={c:0,lc:0};function a(e,t,r,n){e=e<<8|A(r,n),t+=8,i.c=e,i.lc=t}let o={c:0,lc:0};function l(e,t,r,n,s,l,c,d,u,f){if(e==t){n<8&&(a(r,n,s,c),r=i.c,n=i.lc);var h=r>>(n-=8),h=new Uint8Array([h])[0];if(u.value+h>f)return!1;for(var p=d[u.value-1];h-- >0;)d[u.value++]=p}else{if(!(u.value<f))return!1;d[u.value++]=e}o.c=r,o.lc=n}function c(e){var t=65535&e;return t>32767?t-65536:t}let d={a:0,b:0};function u(e,t){var r=c(e),n=c(t),i=r+(1&n)+(n>>1),a=i-n;d.a=i,d.b=a}function f(e,t){var r=65535&t,n=(65535&e)-(r>>1)&65535;d.a=r+n-32768&65535,d.b=n}function h(e,s,c,d,u,f){var h=c.value,p=M(s,c),m=M(s,c);c.value+=4;var g=M(s,c);if(c.value+=4,p<0||p>=65537||m<0||m>=65537)throw"Something wrong with HUF_ENCSIZE";for(var v=Array(65537),y=Array(16384),w=0;w<16384;w++)y[w]={},y[w].len=0,y[w].lit=0,y[w].p=null;var b=d-(c.value-h);if(!function(e,i,a,o,s,l,c){for(var d=0,u=0;s<=l;s++){if(a.value-a.value>o)return!1;r(6,d,u,e,a);var f=t.l;if(d=t.c,u=t.lc,c[s]=f,63==f){if(a.value-a.value>o)throw"Something wrong with hufUnpackEncTable";r(8,d,u,e,a);var h=t.l+6;if(d=t.c,u=t.lc,s+h>l+1)throw"Something wrong with hufUnpackEncTable";for(;h--;)c[s++]=0;s--}else if(f>=59){var h=f-59+2;if(s+h>l+1)throw"Something wrong with hufUnpackEncTable";for(;h--;)c[s++]=0;s--}}!function(e){for(var t=0;t<=58;++t)n[t]=0;for(var t=0;t<65537;++t)n[e[t]]+=1;for(var r=0,t=58;t>0;--t){var i=r+n[t]>>1;n[t]=r,r=i}for(var t=0;t<65537;++t){var a=e[t];a>0&&(e[t]=a|n[a]++<<6)}}(c)}(e,0,c,b,p,m,v),g>8*(d-(c.value-h)))throw"Something wrong with hufUncompress";!function(e,t,r,n){for(;t<=r;t++){var i=e[t]>>6,a=63&e[t];if(i>>a)throw"Invalid table entry";if(a>14){var o=n[i>>a-14];if(o.len)throw"Invalid table entry";if(o.lit++,o.p){var s=o.p;o.p=Array(o.lit);for(var l=0;l<o.lit-1;++l)o.p[l]=s[l]}else o.p=[,];o.p[o.lit-1]=t}else if(a)for(var c=0,l=1<<14-a;l>0;l--){var o=n[(i<<14-a)+c];if(o.len||o.p)throw"Invalid table entry";o.len=a,o.lit=t,c++}}}(v,p,m,y),function(e,t,r,n,s,c,d,u,f,h){for(var p=0,m=0,g=Math.trunc(s.value+(c+7)/8);s.value<g;)for(a(p,m,r,s),p=i.c,m=i.lc;m>=14;){var v=t[p>>m-14&16383];if(v.len)m-=v.len,l(v.lit,d,p,m,r,n,s,f,h,u),p=o.c,m=o.lc;else{if(!v.p)throw"hufDecode issues";for(y=0;y<v.lit;y++){for(var y,w=63&e[v.p[y]];m<w&&s.value<g;)a(p,m,r,s),p=i.c,m=i.lc;if(m>=w&&e[v.p[y]]>>6==(p>>m-w&(1<<w)-1)){m-=w,l(v.p[y],d,p,m,r,n,s,f,h,u),p=o.c,m=o.lc;break}}if(y==v.lit)throw"hufDecode issues"}}var b=8-c&7;for(p>>=b,m-=b;m>0;){var v=t[p<<14-m&16383];if(v.len)m-=v.len,l(v.lit,d,p,m,r,n,s,f,h,u),p=o.c,m=o.lc;else throw"hufDecode issues"}}(v,y,e,s,c,g,m,f,u,{value:0})}function p(e){for(var t=1;t<e.length;t++){var r=e[t-1]+e[t]-128;e[t]=r}}function m(e,t){for(var r=0,n=Math.floor((e.length+1)/2),i=0,a=e.length-1;!(i>a)&&(t[i++]=e[r++],!(i>a));){;t[i++]=e[n++]}}function g(e){for(var t=e.byteLength,r=[],n=0,i=new DataView(e);t>0;){var a=i.getInt8(n++);if(a<0){var o=-a;t-=o+1;for(var s=0;s<o;s++)r.push(i.getUint8(n++))}else{var o=a;t-=2;for(var l=i.getUint8(n++),s=0;s<o+1;s++)r.push(l)}}return r}function v(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function y(e){var t=new Uint8Array(g(e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size))),r=new Uint8Array(t.length);return p(t),m(t,r),new DataView(r.buffer)}function w(e){var t=F(e.array.slice(e.offset.value,e.offset.value+e.size)),r=new Uint8Array(t.length);return p(t),m(t,r),new DataView(r.buffer)}function b(e){for(var t=e.viewer,r={value:e.offset.value},n=new Uint16Array(e.width*e.scanlineBlockSize*(e.channels*e.type)),i=new Uint8Array(8192),a=0,o=Array(e.channels),s=0;s<e.channels;s++)o[s]={},o[s].start=a,o[s].end=o[s].start,o[s].nx=e.width,o[s].ny=e.lines,o[s].size=e.type,a+=o[s].nx*o[s].ny*o[s].size;var l=L(t,r),c=L(t,r);if(c>=8192)throw"Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";if(l<=c)for(var s=0;s<c-l+1;s++)i[s+l]=O(t,r);var p=new Uint16Array(65536),m=function(e,t){for(var r=0,n=0;n<65536;++n)(0==n||e[n>>3]&1<<(7&n))&&(t[r++]=n);for(var i=r-1;r<65536;)t[r++]=0;return i}(i,p),g=M(t,r);h(e.array,t,r,g,n,a);for(var s=0;s<e.channels;++s)for(var v=o[s],y=0;y<o[s].size;++y)!function(e,t,r,n,i,a,o){for(var s=o<16384,l=r>i?i:r,c=1;c<=l;)c<<=1;for(c>>=1,h=c,c>>=1;c>=1;){for(var h,p,m,g,v,y=0,w=0+a*(i-h),b=a*c,E=a*h,x=n*c,S=n*h;y<=w;y+=E){for(var _=y,M=y+n*(r-h);_<=M;_+=S){var A=_+x,O=_+b,P=O+x;s?(u(e[_+t],e[O+t]),p=d.a,g=d.b,u(e[A+t],e[P+t]),m=d.a,v=d.b,u(p,m),e[_+t]=d.a,e[A+t]=d.b,u(g,v)):(f(e[_+t],e[O+t]),p=d.a,g=d.b,f(e[A+t],e[P+t]),m=d.a,v=d.b,f(p,m),e[_+t]=d.a,e[A+t]=d.b,f(g,v)),e[O+t]=d.a,e[P+t]=d.b}if(r&c){var O=_+b;s?u(e[_+t],e[O+t]):f(e[_+t],e[O+t]),p=d.a,e[O+t]=d.b,e[_+t]=p}}if(i&c)for(var _=y,M=y+n*(r-h);_<=M;_+=S){var A=_+x;s?u(e[_+t],e[A+t]):f(e[_+t],e[A+t]),p=d.a,e[A+t]=d.b,e[_+t]=p}h=c,c>>=1}}(n,v.start+y,v.nx,v.size,v.ny,v.nx*v.size,m);for(var w=a,b=0;b<w;++b)n[b]=p[n[b]];for(var E=0,x=new Uint8Array(n.buffer.byteLength),S=0;S<e.lines;S++)for(var _=0;_<e.channels;_++){var v=o[_],A=v.nx*v.size,P=new Uint8Array(n.buffer,2*v.end,2*A);x.set(P,E),E+=2*A,v.end+=A}return new DataView(x.buffer)}function E(e){var t=F(e.array.slice(e.offset.value,e.offset.value+e.size));let r=e.lines*e.channels*e.width,n=1==e.type?new Uint16Array(r):new Uint32Array(r),i=0,a=0,o=[,,,,];for(let r=0;r<e.lines;r++)for(let r=0;r<e.channels;r++){let r=0;switch(e.type){case 1:o[0]=i,o[1]=o[0]+e.width,i=o[1]+e.width;for(let i=0;i<e.width;++i)r+=t[o[0]++]<<8|t[o[1]++],n[a]=r,a++;break;case 2:o[0]=i,o[1]=o[0]+e.width,o[2]=o[1]+e.width,i=o[2]+e.width;for(let i=0;i<e.width;++i)r+=t[o[0]++]<<24|t[o[1]++]<<16|t[o[2]++]<<8,n[a]=r,a++}}return new DataView(n.buffer)}function x(e){var t=e.viewer,r={value:e.offset.value},n=new Uint8Array(e.width*e.lines*(e.channels*e.type*2)),i={version:P(t,r),unknownUncompressedSize:P(t,r),unknownCompressedSize:P(t,r),acCompressedSize:P(t,r),dcCompressedSize:P(t,r),rleCompressedSize:P(t,r),rleUncompressedSize:P(t,r),rleRawSize:P(t,r),totalAcUncompressedCount:P(t,r),totalDcUncompressedCount:P(t,r),acCompression:P(t,r)};if(i.version<2)throw"EXRLoader.parse: "+D.compression+" version "+i.version+" is unsupported";for(var a=[],o=L(t,r)-2;o>0;){var l=S(t.buffer,r),c=O(t,r),d=c>>2&3,u=new Int8Array([(c>>4)-1])[0],f=O(t,r);a.push({name:l,index:u,type:f,compression:d}),o-=l.length+3}for(var p=D.channels,m=Array(e.channels),v=0;v<e.channels;++v){var y=m[v]={},b=p[v];y.name=b.name,y.compression=0,y.decoded=!1,y.type=b.pixelType,y.pLinear=b.pLinear,y.width=e.width,y.height=e.lines}for(var E={idx:[,,,]},x=0;x<e.channels;++x)for(var y=m[x],v=0;v<a.length;++v){var _=a[v];y.name==_.name&&(y.compression=_.compression,_.index>=0&&(E.idx[_.index]=x),y.offset=x)}if(i.acCompressedSize>0)switch(i.acCompression){case 0:var M=new Uint16Array(i.totalAcUncompressedCount);h(e.array,t,r,i.acCompressedSize,M,i.totalAcUncompressedCount);break;case 1:var A=e.array.slice(r.value,r.value+i.totalAcUncompressedCount),U=F(A),M=new Uint16Array(U.buffer);r.value+=i.totalAcUncompressedCount}if(i.dcCompressedSize>0){var C=new Uint16Array(w({array:e.array,offset:r,size:i.dcCompressedSize}).buffer);r.value+=i.dcCompressedSize}if(i.rleRawSize>0){var A=e.array.slice(r.value,r.value+i.rleCompressedSize),U=F(A),T=g(U.buffer);r.value+=i.rleCompressedSize}for(var I=0,z=Array(m.length),v=0;v<z.length;++v)z[v]=[];for(var k=0;k<e.lines;++k)for(var j=0;j<m.length;++j)z[j].push(I),I+=m[j].width*e.type*2;!function(e,t,r,n,i,a){var o=new DataView(a.buffer),l=r[e.idx[0]].width,c=r[e.idx[0]].height,d=Math.floor(l/8),u=Math.ceil(l/8),f=Math.ceil(c/8),h=l-(u-1)*8,p=c-(f-1)*8,m={value:0},g=[,,,],v=[,,,],y=[,,,],w=[,,,],b=[,,,];for(let r=0;r<3;++r)b[r]=t[e.idx[r]],g[r]=r<1?0:g[r-1]+u*f,v[r]=new Float32Array(64),y[r]=new Uint16Array(64),w[r]=new Uint16Array(64*u);for(let t=0;t<f;++t){var E,x,S=8;t==f-1&&(S=p);var _=8;for(let e=0;e<u;++e){e==u-1&&(_=h);for(let e=0;e<3;++e){y[e].fill(0),y[e][0]=i[g[e]++],function(e,t,r){for(var n,i=1;i<64;)65280==(n=t[e.value])?i=64:n>>8==255?i+=255&n:(r[i]=n,i++),e.value++}(m,n,y[e]),E=y[e],(x=v[e])[0]=R(E[0]),x[1]=R(E[1]),x[2]=R(E[5]),x[3]=R(E[6]),x[4]=R(E[14]),x[5]=R(E[15]),x[6]=R(E[27]),x[7]=R(E[28]),x[8]=R(E[2]),x[9]=R(E[4]),x[10]=R(E[7]),x[11]=R(E[13]),x[12]=R(E[16]),x[13]=R(E[26]),x[14]=R(E[29]),x[15]=R(E[42]),x[16]=R(E[3]),x[17]=R(E[8]),x[18]=R(E[12]),x[19]=R(E[17]),x[20]=R(E[25]),x[21]=R(E[30]),x[22]=R(E[41]),x[23]=R(E[43]),x[24]=R(E[9]),x[25]=R(E[11]),x[26]=R(E[18]),x[27]=R(E[24]),x[28]=R(E[31]),x[29]=R(E[40]),x[30]=R(E[44]),x[31]=R(E[53]),x[32]=R(E[10]),x[33]=R(E[19]),x[34]=R(E[23]),x[35]=R(E[32]),x[36]=R(E[39]),x[37]=R(E[45]),x[38]=R(E[52]),x[39]=R(E[54]),x[40]=R(E[20]),x[41]=R(E[22]),x[42]=R(E[33]),x[43]=R(E[38]),x[44]=R(E[46]),x[45]=R(E[51]),x[46]=R(E[55]),x[47]=R(E[60]),x[48]=R(E[21]),x[49]=R(E[34]),x[50]=R(E[37]),x[51]=R(E[47]),x[52]=R(E[50]),x[53]=R(E[56]),x[54]=R(E[59]),x[55]=R(E[61]),x[56]=R(E[35]),x[57]=R(E[36]),x[58]=R(E[48]),x[59]=R(E[49]),x[60]=R(E[57]),x[61]=R(E[58]),x[62]=R(E[62]),x[63]=R(E[63]),function(e){let t=.5*Math.cos(3.14159/16),r=.5*Math.cos(3.14159/8),n=.5*Math.cos(3*3.14159/16),i=.5*Math.cos(3*3.14159/8);for(var a=[,,,,],o=[,,,,],s=[,,,,],l=[,,,,],c=0;c<8;++c){var d=8*c;a[0]=r*e[d+2],a[1]=i*e[d+2],a[2]=r*e[d+6],a[3]=i*e[d+6],o[0]=t*e[d+1]+n*e[d+3]+.2777854612564676*e[d+5]+.09754573032714427*e[d+7],o[1]=n*e[d+1]-.09754573032714427*e[d+3]-t*e[d+5]-.2777854612564676*e[d+7],o[2]=.2777854612564676*e[d+1]-t*e[d+3]+.09754573032714427*e[d+5]+n*e[d+7],o[3]=.09754573032714427*e[d+1]-.2777854612564676*e[d+3]+n*e[d+5]-t*e[d+7],s[0]=.35355362513961314*(e[d+0]+e[d+4]),s[3]=.35355362513961314*(e[d+0]-e[d+4]),s[1]=a[0]+a[3],s[2]=a[1]-a[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[d+0]=l[0]+o[0],e[d+1]=l[1]+o[1],e[d+2]=l[2]+o[2],e[d+3]=l[3]+o[3],e[d+4]=l[3]-o[3],e[d+5]=l[2]-o[2],e[d+6]=l[1]-o[1],e[d+7]=l[0]-o[0]}for(var u=0;u<8;++u)a[0]=r*e[16+u],a[1]=i*e[16+u],a[2]=r*e[48+u],a[3]=i*e[48+u],o[0]=t*e[8+u]+n*e[24+u]+.2777854612564676*e[40+u]+.09754573032714427*e[56+u],o[1]=n*e[8+u]-.09754573032714427*e[24+u]-t*e[40+u]-.2777854612564676*e[56+u],o[2]=.2777854612564676*e[8+u]-t*e[24+u]+.09754573032714427*e[40+u]+n*e[56+u],o[3]=.09754573032714427*e[8+u]-.2777854612564676*e[24+u]+n*e[40+u]-t*e[56+u],s[0]=.35355362513961314*(e[u]+e[32+u]),s[3]=.35355362513961314*(e[u]-e[32+u]),s[1]=a[0]+a[3],s[2]=a[1]-a[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[0+u]=l[0]+o[0],e[8+u]=l[1]+o[1],e[16+u]=l[2]+o[2],e[24+u]=l[3]+o[3],e[32+u]=l[3]-o[3],e[40+u]=l[2]-o[2],e[48+u]=l[1]-o[1],e[56+u]=l[0]-o[0]}(v[e])}for(var M=v,A=0;A<64;++A){var O=M[0][A],P=M[1][A],U=M[2][A];M[0][A]=O+1.5747*U,M[1][A]=O-.1873*P-.4682*U,M[2][A]=O+1.8556*P}for(let t=0;t<3;++t)!function(e,t,r){for(var n,i=0;i<64;++i){t[r+i]=s.GxU.toHalfFloat((n=e[i])<=1?Math.sign(n)*Math.pow(Math.abs(n),2.2):Math.sign(n)*Math.pow(9.025013291561939,Math.abs(n)-1))}}(v[t],w[t],64*e)}let a=0;for(let n=0;n<3;++n){let i=r[e.idx[n]].type;for(let e=8*t;e<8*t+S;++e){a=b[n][e];for(let t=0;t<d;++t){let r=64*t+(7&e)*8;o.setUint16(a+0*i,w[n][r+0],!0),o.setUint16(a+2*i,w[n][r+1],!0),o.setUint16(a+4*i,w[n][r+2],!0),o.setUint16(a+6*i,w[n][r+3],!0),o.setUint16(a+8*i,w[n][r+4],!0),o.setUint16(a+10*i,w[n][r+5],!0),o.setUint16(a+12*i,w[n][r+6],!0),o.setUint16(a+14*i,w[n][r+7],!0),a+=16*i}}if(d!=u)for(let e=8*t;e<8*t+S;++e){let t=b[n][e]+8*d*2*i,r=64*d+(7&e)*8;for(let e=0;e<_;++e)o.setUint16(t+2*e*i,w[n][r+e],!0)}}}for(var C=new Uint16Array(l),o=new DataView(a.buffer),L=0;L<3;++L){r[e.idx[L]].decoded=!0;var T=r[e.idx[L]].type;if(2==r[L].type)for(var I=0;I<c;++I){let e=b[L][I];for(var z=0;z<l;++z)C[z]=o.getUint16(e+2*z*T,!0);for(var z=0;z<l;++z)o.setFloat32(e+2*z*T,R(C[z]),!0)}}}(E,z,m,M,C,n);for(var v=0;v<m.length;++v){var y=m[v];if(!y.decoded)if(2===y.compression)for(var B=0,N=0,k=0;k<e.lines;++k){for(var H=z[v][B],Y=0;Y<y.width;++Y){for(var q=0;q<2*y.type;++q)n[H++]=T[N+q*y.width*y.height];N++}B++}else throw"EXRLoader.parse: unsupported channel compression"}return new DataView(n.buffer)}function S(e,t){for(var r=new Uint8Array(e),n=0;0!=r[t.value+n];)n+=1;var i=new TextDecoder().decode(r.slice(t.value,t.value+n));return t.value=t.value+n+1,i}function _(e,t){var r=e.getInt32(t.value,!0);return t.value=t.value+4,r}function M(e,t){var r=e.getUint32(t.value,!0);return t.value=t.value+4,r}function A(e,t){var r=e[t.value];return t.value=t.value+1,r}function O(e,t){var r=e.getUint8(t.value);return t.value=t.value+1,r}let P=function(e,t){let r;return r="getBigInt64"in DataView.prototype?Number(e.getBigInt64(t.value,!0)):e.getUint32(t.value+4,!0)+Number(e.getUint32(t.value,!0)<<32),t.value+=8,r};function U(e,t){var r=e.getFloat32(t.value,!0);return t.value+=4,r}function C(e,t){return s.GxU.toHalfFloat(U(e,t))}function R(e){var t=(31744&e)>>10,r=1023&e;return(e>>15?-1:1)*(t?31===t?r?NaN:1/0:Math.pow(2,t-15)*(1+r/1024):r/1024*6103515625e-14)}function L(e,t){var r=e.getUint16(t.value,!0);return t.value+=2,r}function T(e,t){return R(L(e,t))}let I=new DataView(e),z=new Uint8Array(e),k={value:0},D=function(e,t,r){let n={};if(0x1312f76!=e.getUint32(0,!0))throw"THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";n.version=e.getUint8(4);let i=e.getUint8(5);n.spec={singleTile:!!(2&i),longName:!!(4&i),deepFormat:!!(8&i),multiPart:!!(16&i)},r.value=8;for(var a=!0;a;){var o=S(t,r);if(0==o)a=!1;else{var s=S(t,r),l=M(e,r),c=function(e,t,r,n,i){var a,o,s,l,c,d,u;if("string"===n||"stringvector"===n||"iccProfile"===n)return a=new TextDecoder().decode(new Uint8Array(t).slice(r.value,r.value+i)),r.value=r.value+i,a;if("chlist"===n)return function(e,t,r,n){for(var i=r.value,a=[];r.value<i+n-1;){var o=S(t,r),s=_(e,r),l=O(e,r);r.value+=3;var c=_(e,r),d=_(e,r);a.push({name:o,pixelType:s,pLinear:l,xSampling:c,ySampling:d})}return r.value+=1,a}(e,t,r,i);if("chromaticities"===n)return o=U(e,r),s=U(e,r),l=U(e,r),c=U(e,r),d=U(e,r),{redX:o,redY:s,greenX:l,greenY:c,blueX:d,blueY:U(e,r),whiteX:U(e,r),whiteY:U(e,r)};if("compression"===n)return["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"][O(e,r)];if("box2i"===n)return u=M(e,r),{xMin:u,yMin:M(e,r),xMax:M(e,r),yMax:M(e,r)};else if("lineOrder"===n)return["INCREASING_Y"][O(e,r)];else if("float"===n)return U(e,r);else if("v2f"===n)return[U(e,r),U(e,r)];else if("v3f"===n)return[U(e,r),U(e,r),U(e,r)];else if("int"===n)return _(e,r);else if("rational"===n)return[_(e,r),M(e,r)];else if("timecode"===n)return[M(e,r),M(e,r)];else return"preview"===n?(r.value+=i,"skipped"):(r.value+=i,void 0)}(e,t,r,s,l);void 0===c?console.warn(`EXRLoader.parse: skipped unknown header attribute type '${s}'.`):n[o]=c}}if((-5&i)!=0)throw console.error("EXRHeader:",n),"THREE.EXRLoader: provided file is currently unsupported.";return n}(I,e,k),j=function(e,t,r,n,i){let a={size:0,viewer:t,array:r,offset:n,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,channels:e.channels.length,bytesPerLine:null,lines:null,inputSize:null,type:e.channels[0].pixelType,uncompress:null,getter:null,format:null,[N?"colorSpace":"encoding"]:null};switch(e.compression){case"NO_COMPRESSION":a.lines=1,a.uncompress=v;break;case"RLE_COMPRESSION":a.lines=1,a.uncompress=y;break;case"ZIPS_COMPRESSION":a.lines=1,a.uncompress=w;break;case"ZIP_COMPRESSION":a.lines=16,a.uncompress=w;break;case"PIZ_COMPRESSION":a.lines=32,a.uncompress=b;break;case"PXR24_COMPRESSION":a.lines=16,a.uncompress=E;break;case"DWAA_COMPRESSION":a.lines=32,a.uncompress=x;break;case"DWAB_COMPRESSION":a.lines=256,a.uncompress=x;break;default:throw"EXRLoader.parse: "+e.compression+" is unsupported"}if(a.scanlineBlockSize=a.lines,1==a.type)switch(i){case s.RQf:a.getter=T,a.inputSize=2;break;case s.ix0:a.getter=L,a.inputSize=2}else if(2==a.type)switch(i){case s.RQf:a.getter=U,a.inputSize=4;break;case s.ix0:a.getter=C,a.inputSize=4}else throw"EXRLoader.parse: unsupported pixelType "+a.type+" for "+e.compression+".";a.blockCount=(e.dataWindow.yMax+1)/a.scanlineBlockSize;for(var o=0;o<a.blockCount;o++)P(t,n);a.outputChannels=3==a.channels?4:a.channels;let l=a.width*a.height*a.outputChannels;switch(i){case s.RQf:a.byteArray=new Float32Array(l),a.channels<a.outputChannels&&a.byteArray.fill(1,0,l);break;case s.ix0:a.byteArray=new Uint16Array(l),a.channels<a.outputChannels&&a.byteArray.fill(15360,0,l);break;default:console.error("THREE.EXRLoader: unsupported type: ",i)}return a.bytesPerLine=a.width*a.inputSize*a.channels,4==a.outputChannels?a.format=s.GWd:a.format=s.VT0,N?a.colorSpace="srgb-linear":a.encoding=3e3,a}(D,I,z,k,this.type),B={value:0},H={R:0,G:1,B:2,A:3,Y:0};for(let e=0;e<j.height/j.scanlineBlockSize;e++){let t=M(I,k);j.size=M(I,k),j.lines=t+j.scanlineBlockSize>j.height?j.height-t:j.scanlineBlockSize;let r=j.size<j.lines*j.bytesPerLine?j.uncompress(j):v(j);k.value+=j.size;for(let t=0;t<j.scanlineBlockSize;t++){let n=t+e*j.scanlineBlockSize;if(n>=j.height)break;for(let e=0;e<j.channels;e++){let i=H[D.channels[e].name];for(let a=0;a<j.width;a++){B.value=(t*(j.channels*j.width)+e*j.width+a)*j.inputSize;let o=(j.height-1-n)*(j.width*j.outputChannels)+a*j.outputChannels+i;j.byteArray[o]=j.getter(r,B)}}}}return{header:D,width:j.width,height:j.height,data:j.byteArray,format:j.format,[N?"colorSpace":"encoding"]:j[N?"colorSpace":"encoding"],type:this.type}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){N?e.colorSpace=r.colorSpace:e.encoding=r.encoding,e.minFilter=s.k6q,e.magFilter=s.k6q,e.generateMipmaps=!1,e.flipY=!1,t&&t(e,r)},r,n)}}let Y=(e,t,r)=>{let n;switch(e){case s.OUM:n=new Uint8ClampedArray(t*r*4);break;case s.ix0:n=new Uint16Array(t*r*4);break;case s.bkx:n=new Uint32Array(t*r*4);break;case s.tJf:n=new Int8Array(t*r*4);break;case s.fBL:n=new Int16Array(t*r*4);break;case s.Yuy:n=new Int32Array(t*r*4);break;case s.RQf:n=new Float32Array(t*r*4);break;default:throw Error("Unsupported data type")}return n};class q{_renderer;_rendererIsDisposable=!1;_material;_scene;_camera;_quad;_renderTarget;_width;_height;_type;_colorSpace;_supportsReadPixels=!0;constructor(e){this._width=e.width,this._height=e.height,this._type=e.type,this._colorSpace=e.colorSpace;let t={format:s.GWd,depthBuffer:!1,stencilBuffer:!1,type:this._type,colorSpace:this._colorSpace,anisotropy:e.renderTargetOptions?.anisotropy!==void 0?e.renderTargetOptions?.anisotropy:1,generateMipmaps:e.renderTargetOptions?.generateMipmaps!==void 0&&e.renderTargetOptions?.generateMipmaps,magFilter:e.renderTargetOptions?.magFilter!==void 0?e.renderTargetOptions?.magFilter:s.k6q,minFilter:e.renderTargetOptions?.minFilter!==void 0?e.renderTargetOptions?.minFilter:s.k6q,samples:e.renderTargetOptions?.samples!==void 0?e.renderTargetOptions?.samples:void 0,wrapS:e.renderTargetOptions?.wrapS!==void 0?e.renderTargetOptions?.wrapS:s.ghU,wrapT:e.renderTargetOptions?.wrapT!==void 0?e.renderTargetOptions?.wrapT:s.ghU};if(this._material=e.material,e.renderer?this._renderer=e.renderer:(this._renderer=q.instantiateRenderer(),this._rendererIsDisposable=!0),this._scene=new s.Z58,this._camera=new s.qUd,this._camera.position.set(0,0,10),this._camera.left=-.5,this._camera.right=.5,this._camera.top=.5,this._camera.bottom=-.5,this._camera.updateProjectionMatrix(),!((e,t,r,i)=>{if(void 0!==n)return n;let a=new s.nWS(1,1,i);t.setRenderTarget(a);let o=new s.eaF(new s.bdM,new s.V9B({color:0xffffff}));t.render(o,r),t.setRenderTarget(null);let l=Y(e,a.width,a.height);return t.readRenderTargetPixels(a,0,0,a.width,a.height,l),a.dispose(),o.geometry.dispose(),o.material.dispose(),n=0!==l[0]})(this._type,this._renderer,this._camera,t)){let e;this._type===s.ix0&&(e=this._renderer.extensions.has("EXT_color_buffer_float")?s.RQf:void 0),void 0!==e?(console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${s.RQf}`),this._type=e):(this._supportsReadPixels=!1,console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown"))}this._quad=new s.eaF(new s.bdM,this._material),this._quad.geometry.computeBoundingBox(),this._scene.add(this._quad),this._renderTarget=new s.nWS(this.width,this.height,t),this._renderTarget.texture.mapping=e.renderTargetOptions?.mapping!==void 0?e.renderTargetOptions?.mapping:s.UTZ}static instantiateRenderer(){let e=new l.WebGLRenderer;return e.setSize(128,128),e}render=()=>{this._renderer.setRenderTarget(this._renderTarget);try{this._renderer.render(this._scene,this._camera)}catch(e){throw this._renderer.setRenderTarget(null),e}this._renderer.setRenderTarget(null)};toArray(){if(!this._supportsReadPixels)throw Error("Can't read pixels in this browser");let e=Y(this._type,this._width,this._height);return this._renderer.readRenderTargetPixels(this._renderTarget,0,0,this._width,this._height,e),e}toDataTexture(e){let t=new s.GYF(this.toArray(),this.width,this.height,s.GWd,this._type,e?.mapping||s.UTZ,e?.wrapS||s.ghU,e?.wrapT||s.ghU,e?.magFilter||s.k6q,e?.minFilter||s.k6q,e?.anisotropy||1,s.Zr2);return t.generateMipmaps=e?.generateMipmaps!==void 0&&e?.generateMipmaps,t}disposeOnDemandRenderer(){this._renderer.setRenderTarget(null),this._rendererIsDisposable&&(this._renderer.dispose(),this._renderer.forceContextLoss())}dispose(e){this.disposeOnDemandRenderer(),e&&this.renderTarget.dispose(),this.material instanceof s.BKk&&Object.values(this.material.uniforms).forEach(e=>{e.value instanceof s.gPd&&e.value.dispose()}),Object.values(this.material).forEach(e=>{e instanceof s.gPd&&e.dispose()}),this.material.dispose(),this._quad.geometry.dispose()}get width(){return this._width}set width(e){this._width=e,this._renderTarget.setSize(this._width,this._height)}get height(){return this._height}set height(e){this._height=e,this._renderTarget.setSize(this._width,this._height)}get renderer(){return this._renderer}get renderTarget(){return this._renderTarget}set renderTarget(e){this._renderTarget=e,this._width=e.width,this._height=e.height}get material(){return this._material}get type(){return this._type}get colorSpace(){return this._colorSpace}}class W extends Error{}class G extends Error{}let V=(e,t,r)=>{let n=RegExp(`${t}="([^"]*)"`,"i").exec(e);if(n)return n[1];let i=RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`,"i").exec(e);if(i){let e=i[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);return e&&3===e.length?e.map(e=>e.replace(/<\/?rdf:li>/g,"")):i[1].trim()}if(void 0!==r)return r;throw Error(`Can't find ${t} in gainmap metadata`)};class X{options;constructor(e){this.options={debug:!!e&&void 0!==e.debug&&e.debug,extractFII:!e||void 0===e.extractFII||e.extractFII,extractNonFII:!e||void 0===e.extractNonFII||e.extractNonFII}}extract(e){return new Promise((t,r)=>{let n,i=this.options.debug,a=new DataView(e.buffer);if(65496!==a.getUint16(0))return void r(Error("Not a valid jpeg"));let o=a.byteLength,s=2,l=0;for(;s<o;){if(++l>250)return void r(Error(`Found no marker after ${l} loops 😵`));if(255!==a.getUint8(s))return void r(Error(`Not a valid marker at offset 0x${s.toString(16)}, found: 0x${a.getUint8(s).toString(16)}`));if(n=a.getUint8(s+1),i&&console.log(`Marker: ${n.toString(16)}`),226===n){i&&console.log("Found APP2 marker (0xffe2)");let e=s+4;if(0x4d504600===a.getUint32(e)){let n,i=e+4;if(18761===a.getUint16(i))n=!1;else{if(19789!==a.getUint16(i))return void r(Error("No valid endianness marker found in TIFF header"));n=!0}if(42!==a.getUint16(i+2,!n))return void r(Error("Not valid TIFF data! (no 0x002A marker)"));let o=a.getUint32(i+4,!n);if(o<8)return void r(Error("Not valid TIFF data! (First offset less than 8)"));let s=i+o,l=a.getUint16(s,!n),c=s+2,d=0;for(let e=c;e<c+12*l;e+=12)45057===a.getUint16(e,!n)&&(d=a.getUint32(e+8,!n));let u=s+2+12*l+4,f=[];for(let e=u;e<u+16*d;e+=16){let t={MPType:a.getUint32(e,!n),size:a.getUint32(e+4,!n),dataOffset:a.getUint32(e+8,!n),dependantImages:a.getUint32(e+12,!n),start:-1,end:-1,isFII:!1};t.dataOffset?(t.start=i+t.dataOffset,t.isFII=!1):(t.start=0,t.isFII=!0),t.end=t.start+t.size,f.push(t)}if(this.options.extractNonFII&&f.length){let e=new Blob([a]),r=[];for(let t of f){if(t.isFII&&!this.options.extractFII)continue;let n=e.slice(t.start,t.end+1,"image/jpeg");r.push(n)}t(r)}}}s+=2+a.getUint16(s+2)}})}}let Z=async e=>{let t=(e=>{let t,r=(t="undefined"!=typeof TextDecoder?new TextDecoder().decode(e):e.toString()).indexOf("<x:xmpmeta");for(;-1!==r;){let e=t.indexOf("x:xmpmeta>",r),n=t.slice(r,e+10);try{let e=V(n,"hdrgm:GainMapMin","0"),t=V(n,"hdrgm:GainMapMax"),r=V(n,"hdrgm:Gamma","1"),i=V(n,"hdrgm:OffsetSDR","0.015625"),a=V(n,"hdrgm:OffsetHDR","0.015625"),o=/hdrgm:HDRCapacityMin="([^"]*)"/.exec(n),s=o?o[1]:"0",l=/hdrgm:HDRCapacityMax="([^"]*)"/.exec(n);if(!l)throw Error("Incomplete gainmap metadata");let c=l[1];return{gainMapMin:Array.isArray(e)?e.map(e=>parseFloat(e)):[parseFloat(e),parseFloat(e),parseFloat(e)],gainMapMax:Array.isArray(t)?t.map(e=>parseFloat(e)):[parseFloat(t),parseFloat(t),parseFloat(t)],gamma:Array.isArray(r)?r.map(e=>parseFloat(e)):[parseFloat(r),parseFloat(r),parseFloat(r)],offsetSdr:Array.isArray(i)?i.map(e=>parseFloat(e)):[parseFloat(i),parseFloat(i),parseFloat(i)],offsetHdr:Array.isArray(a)?a.map(e=>parseFloat(e)):[parseFloat(a),parseFloat(a),parseFloat(a)],hdrCapacityMin:parseFloat(s),hdrCapacityMax:parseFloat(c)}}catch(e){}r=t.indexOf("<x:xmpmeta",e)}})(e);if(!t)throw new G("Gain map XMP metadata not found");let r=new X({extractFII:!0,extractNonFII:!0}),n=await r.extract(e);if(2!==n.length)throw new W("Gain map recovery image not found");return{sdr:new Uint8Array(await n[0].arrayBuffer()),gainMap:new Uint8Array(await n[1].arrayBuffer()),metadata:t}},Q=e=>new Promise((t,r)=>{let n=document.createElement("img");n.onload=()=>{t(n)},n.onerror=e=>{r(e)},n.src=URL.createObjectURL(e)});class $ extends s.aHM{_renderer;_renderTargetOptions;_internalLoadingManager;_config;constructor(e,t){super(t),this._config=e,e.renderer&&(this._renderer=e.renderer),this._internalLoadingManager=new s.KPJ}setRenderer(e){return this._renderer=e,this}setRenderTargetOptions(e){return this._renderTargetOptions=e,this}prepareQuadRenderer(){this._renderer||console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");let e=this._config.createMaterial({gainMapMax:[1,1,1],gainMapMin:[0,0,0],gamma:[1,1,1],offsetHdr:[1,1,1],offsetSdr:[1,1,1],hdrCapacityMax:1,hdrCapacityMin:0,maxDisplayBoost:1,gainMap:new s.gPd,sdr:new s.gPd});return this._config.createQuadRenderer({width:16,height:16,type:s.ix0,colorSpace:s.Zr2,material:e,renderer:this._renderer,renderTargetOptions:this._renderTargetOptions})}async processImages(e,t,r){let n,i,a=t?new Blob([t],{type:"image/jpeg"}):void 0,o=new Blob([e],{type:"image/jpeg"}),s=!1;if("undefined"==typeof createImageBitmap){let e=await Promise.all([a?Q(a):Promise.resolve(void 0),Q(o)]);i=e[0],n=e[1],s="flipY"===r}else{let e=await Promise.all([a?createImageBitmap(a,{imageOrientation:r||"flipY"}):Promise.resolve(void 0),createImageBitmap(o,{imageOrientation:r||"flipY"})]);i=e[0],n=e[1]}return{sdrImage:n,gainMapImage:i,needsFlip:s}}createTextures(e,t,r){let n=new s.gPd(t||new ImageData(2,2),s.UTZ,s.ghU,s.ghU,s.k6q,s.NZq,s.GWd,s.OUM,1,s.Zr2);n.flipY=r,n.needsUpdate=!0;let i=new s.gPd(e,s.UTZ,s.ghU,s.ghU,s.k6q,s.NZq,s.GWd,s.OUM,1,s.er$);return i.flipY=r,i.needsUpdate=!0,{gainMap:n,sdr:i}}updateQuadRenderer(e,t,r,n,i){e.width=t.width,e.height=t.height,e.material.gainMap=r,e.material.sdr=n,e.material.gainMapMin=i.gainMapMin,e.material.gainMapMax=i.gainMapMax,e.material.offsetHdr=i.offsetHdr,e.material.offsetSdr=i.offsetSdr,e.material.gamma=i.gamma,e.material.hdrCapacityMin=i.hdrCapacityMin,e.material.hdrCapacityMax=i.hdrCapacityMax,e.material.maxDisplayBoost=Math.pow(2,i.hdrCapacityMax),e.material.needsUpdate=!0}}let K=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,J=`
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;class ee extends s.BKk{_maxDisplayBoost;_hdrCapacityMin;_hdrCapacityMax;constructor({gamma:e,offsetHdr:t,offsetSdr:r,gainMapMin:n,gainMapMax:i,maxDisplayBoost:a,hdrCapacityMin:o,hdrCapacityMax:l,sdr:c,gainMap:d}){super({name:"GainMapDecoderMaterial",vertexShader:K,fragmentShader:J,uniforms:{sdr:{value:c},gainMap:{value:d},gamma:{value:new s.Pq0(1/e[0],1/e[1],1/e[2])},offsetHdr:{value:new s.Pq0().fromArray(t)},offsetSdr:{value:new s.Pq0().fromArray(r)},gainMapMin:{value:new s.Pq0().fromArray(n)},gainMapMax:{value:new s.Pq0().fromArray(i)},weightFactor:{value:(Math.log2(a)-o)/(l-o)}},blending:s.XIg,depthTest:!1,depthWrite:!1}),this._maxDisplayBoost=a,this._hdrCapacityMin=o,this._hdrCapacityMax=l,this.needsUpdate=!0,this.uniformsNeedUpdate=!0}get sdr(){return this.uniforms.sdr.value}set sdr(e){this.uniforms.sdr.value=e}get gainMap(){return this.uniforms.gainMap.value}set gainMap(e){this.uniforms.gainMap.value=e}get offsetHdr(){return this.uniforms.offsetHdr.value.toArray()}set offsetHdr(e){this.uniforms.offsetHdr.value.fromArray(e)}get offsetSdr(){return this.uniforms.offsetSdr.value.toArray()}set offsetSdr(e){this.uniforms.offsetSdr.value.fromArray(e)}get gainMapMin(){return this.uniforms.gainMapMin.value.toArray()}set gainMapMin(e){this.uniforms.gainMapMin.value.fromArray(e)}get gainMapMax(){return this.uniforms.gainMapMax.value.toArray()}set gainMapMax(e){this.uniforms.gainMapMax.value.fromArray(e)}get gamma(){let e=this.uniforms.gamma.value;return[1/e.x,1/e.y,1/e.z]}set gamma(e){let t=this.uniforms.gamma.value;t.x=1/e[0],t.y=1/e[1],t.z=1/e[2]}get hdrCapacityMin(){return this._hdrCapacityMin}set hdrCapacityMin(e){this._hdrCapacityMin=e,this.calculateWeight()}get hdrCapacityMax(){return this._hdrCapacityMax}set hdrCapacityMax(e){this._hdrCapacityMax=e,this.calculateWeight()}get maxDisplayBoost(){return this._maxDisplayBoost}set maxDisplayBoost(e){this._maxDisplayBoost=Math.max(1,Math.min(65504,e)),this.calculateWeight()}calculateWeight(){let e=(Math.log2(this._maxDisplayBoost)-this._hdrCapacityMin)/(this._hdrCapacityMax-this._hdrCapacityMin);this.uniforms.weightFactor.value=Math.max(0,Math.min(1,e))}}!l.WebGLRenderer;class et extends ${constructor(e,t){super({renderer:e,createMaterial:e=>new ee(e),createQuadRenderer:e=>new q(e)},t)}async render(e,t,r,n){let{sdrImage:i,gainMapImage:a,needsFlip:o}=await this.processImages(r,n,"flipY"),{gainMap:s,sdr:l}=this.createTextures(i,a,o);this.updateQuadRenderer(e,i,s,l,t),e.render()}}class er extends et{load([e,t,r],n,i,a){let o,l,c,d=this.prepareQuadRenderer(),u=async()=>{if(o&&l&&c){try{await this.render(d,c,o,l)}catch(n){this.manager.itemError(e),this.manager.itemError(t),this.manager.itemError(r),"function"==typeof a&&a(n),d.disposeOnDemandRenderer();return}"function"==typeof n&&n(d),this.manager.itemEnd(e),this.manager.itemEnd(t),this.manager.itemEnd(r),d.disposeOnDemandRenderer()}},f=!0,h=0,p=0,m=!0,g=0,v=0,y=!0,w=0,b=0,E=()=>{"function"==typeof i&&i(new ProgressEvent("progress",{lengthComputable:f&&m&&y,loaded:p+v+b,total:h+g+w}))};this.manager.itemStart(e),this.manager.itemStart(t),this.manager.itemStart(r);let x=new s.Y9S(this._internalLoadingManager);x.setResponseType("arraybuffer"),x.setRequestHeader(this.requestHeader),x.setPath(this.path),x.setWithCredentials(this.withCredentials),x.load(e,async e=>{if("string"==typeof e)throw Error("Invalid sdr buffer");o=e,await u()},e=>{f=e.lengthComputable,p=e.loaded,h=e.total,E()},t=>{this.manager.itemError(e),"function"==typeof a&&a(t)});let S=new s.Y9S(this._internalLoadingManager);S.setResponseType("arraybuffer"),S.setRequestHeader(this.requestHeader),S.setPath(this.path),S.setWithCredentials(this.withCredentials),S.load(t,async e=>{if("string"==typeof e)throw Error("Invalid gainmap buffer");l=e,await u()},e=>{m=e.lengthComputable,v=e.loaded,g=e.total,E()},e=>{this.manager.itemError(t),"function"==typeof a&&a(e)});let _=new s.Y9S(this._internalLoadingManager);return _.setRequestHeader(this.requestHeader),_.setPath(this.path),_.setWithCredentials(this.withCredentials),_.load(r,async e=>{if("string"!=typeof e)throw Error("Invalid metadata string");c=JSON.parse(e),await u()},e=>{y=e.lengthComputable,b=e.loaded,w=e.total,E()},e=>{this.manager.itemError(r),"function"==typeof a&&a(e)}),d}}class en extends et{load(e,t,r,n){let i=this.prepareQuadRenderer(),a=new s.Y9S(this._internalLoadingManager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),this.manager.itemStart(e),a.load(e,async r=>{let a,o,s;if("string"==typeof r)throw Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");let l=new Uint8Array(r);try{let e=await Z(l);a=e.sdr,o=e.gainMap,s=e.metadata}catch(t){if(t instanceof G||t instanceof W)console.warn(`Failure to reconstruct an HDR image from ${e}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`),s={gainMapMin:[0,0,0],gainMapMax:[1,1,1],gamma:[1,1,1],hdrCapacityMin:0,hdrCapacityMax:1,offsetHdr:[0,0,0],offsetSdr:[0,0,0]},a=l;else throw t}try{await this.render(i,s,a.buffer,o?.buffer)}catch(t){this.manager.itemError(e),"function"==typeof n&&n(t),i.disposeOnDemandRenderer();return}"function"==typeof t&&t(i),this.manager.itemEnd(e),i.disposeOnDemandRenderer()},r,t=>{this.manager.itemError(e),"function"==typeof n&&n(t)}),i}}let ei={apartment:"lebombo_1k.hdr",city:"potsdamer_platz_1k.hdr",dawn:"kiara_1_dawn_1k.hdr",forest:"forest_slope_1k.hdr",lobby:"st_fagans_interior_1k.hdr",night:"dikhololo_night_1k.hdr",park:"rooitou_park_1k.hdr",studio:"studio_small_03_1k.hdr",sunset:"venice_sunset_1k.hdr",warehouse:"empty_warehouse_01_1k.hdr"},ea="https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/",eo=e=>Array.isArray(e),es=["/px.png","/nx.png","/py.png","/ny.png","/pz.png","/nz.png"];function el({files:e=es,path:t="",preset:r,colorSpace:n,extensions:i}={}){r&&(eu(r),e=ei[r],t=ea);let l=eo(e),{extension:c,isCubemap:d}=ef(e),u=eh(c);if(!u)throw Error("useEnvironment: Unrecognized file extension: "+e);let f=(0,o.C)(e=>e.gl);(0,a.useLayoutEffect)(()=>{("webp"===c||"jpg"===c||"jpeg"===c)&&f.domElement.addEventListener("webglcontextlost",function(){o.G.clear(u,l?[e]:e)},{once:!0})},[e,f.domElement]);let h=(0,o.G)(u,l?[e]:e,e=>{("webp"===c||"jpg"===c||"jpeg"===c)&&e.setRenderer(f),null==e.setPath||e.setPath(t),i&&i(e)}),p=l?h[0]:h;if("jpg"===c||"jpeg"===c||"webp"===c){var m;p=null==(m=p.renderTarget)?void 0:m.texture}return p.mapping=d?s.hy7:s.wfO,p.colorSpace=null!=n?n:d?"srgb":"srgb-linear",p}let ec={files:es,path:"",preset:void 0,extensions:void 0};el.preload=e=>{let t={...ec,...e},{files:r,path:n=""}=t,{preset:i,extensions:a}=t;i&&(eu(i),r=ei[i],n=ea);let{extension:s}=ef(r);if("webp"===s||"jpg"===s||"jpeg"===s)throw Error("useEnvironment: Preloading gainmaps is not supported");let l=eh(s);if(!l)throw Error("useEnvironment: Unrecognized file extension: "+r);o.G.preload(l,eo(r)?[r]:r,e=>{null==e.setPath||e.setPath(n),a&&a(e)})};let ed={files:es,preset:void 0};function eu(e){if(!(e in ei))throw Error("Preset must be one of: "+Object.keys(ei).join(", "))}function ef(e){var t;let r=eo(e)&&6===e.length,n=eo(e)&&3===e.length&&e.some(e=>e.endsWith("json")),i=eo(e)?e[0]:e;return{extension:r?"cube":n?"webp":i.startsWith("data:application/exr")?"exr":i.startsWith("data:application/hdr")?"hdr":i.startsWith("data:image/jpeg")?"jpg":null==(t=i.split(".").pop())||null==(t=t.split("?"))||null==(t=t.shift())?void 0:t.toLowerCase(),isCubemap:r,isGainmap:n}}function eh(e){return"cube"===e?s.ScU:"hdr"===e?u:"exr"===e?H:"jpg"===e||"jpeg"===e?en:"webp"===e?er:null}function ep(e,t,r,n,i={}){var a,s,l,c;let d,u;i={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...i};let f=(u=d=t||r).current&&u.current.isScene?d.current:d,h=f.background,p=f.environment,m={backgroundBlurriness:f.backgroundBlurriness,backgroundIntensity:f.backgroundIntensity,backgroundRotation:null!=(a=null==(s=f.backgroundRotation)||null==s.clone?void 0:s.clone())?a:[0,0,0],environmentIntensity:f.environmentIntensity,environmentRotation:null!=(l=null==(c=f.environmentRotation)||null==c.clone?void 0:c.clone())?l:[0,0,0]};return"only"!==e&&(f.environment=n),e&&(f.background=n),(0,o.s)(f,i),()=>{"only"!==e&&(f.environment=p),e&&(f.background=h),(0,o.s)(f,m)}}function em({scene:e,background:t=!1,map:r,...n}){let i=(0,o.C)(e=>e.scene);return a.useLayoutEffect(()=>{if(r)return ep(t,e,i,r,n)}),null}function eg({background:e=!1,scene:t,blur:r,backgroundBlurriness:n,backgroundIntensity:i,backgroundRotation:s,environmentIntensity:l,environmentRotation:c,...d}){let u=el(d),f=(0,o.C)(e=>e.scene);return a.useLayoutEffect(()=>ep(e,t,f,u,{backgroundBlurriness:null!=r?r:n,backgroundIntensity:i,backgroundRotation:s,environmentIntensity:l,environmentRotation:c})),a.useEffect(()=>()=>{u.dispose()},[u]),null}function ev({children:e,near:t=.1,far:r=1e3,resolution:n=256,frames:i=1,map:c,background:d=!1,blur:u,backgroundBlurriness:f,backgroundIntensity:h,backgroundRotation:p,environmentIntensity:m,environmentRotation:g,scene:v,files:y,path:w,preset:b,extensions:E}){let x=(0,o.C)(e=>e.gl),S=(0,o.C)(e=>e.scene),_=a.useRef(null),[M]=a.useState(()=>new s.Z58),A=a.useMemo(()=>{let e=new l.WebGLCubeRenderTarget(n);return e.texture.type=s.ix0,e},[n]);a.useEffect(()=>()=>{A.dispose()},[A]),a.useLayoutEffect(()=>{if(1===i){let e=x.autoClear;x.autoClear=!0,_.current.update(x,M),x.autoClear=e}return ep(d,v,S,A.texture,{backgroundBlurriness:null!=u?u:f,backgroundIntensity:h,backgroundRotation:p,environmentIntensity:m,environmentRotation:g})},[e,M,A.texture,v,S,d,i,x]);let O=1;return(0,o.D)(()=>{if(i===1/0||O<i){let e=x.autoClear;x.autoClear=!0,_.current.update(x,M),x.autoClear=e,O++}}),a.createElement(a.Fragment,null,(0,o.o)(a.createElement(a.Fragment,null,e,a.createElement("cubeCamera",{ref:_,args:[t,r,A]}),y||b?a.createElement(eg,{background:!0,files:y,preset:b,path:w,extensions:E}):c?a.createElement(em,{background:!0,map:c,extensions:E}):null),M))}function ey(e){var t,r,n,s;let l=el(e),c=e.map||l;a.useMemo(()=>(0,o.e)({GroundProjectedEnvImpl:d}),[]),a.useEffect(()=>()=>{l.dispose()},[l]);let u=a.useMemo(()=>[c],[c]),f=null==(t=e.ground)?void 0:t.height,h=null==(r=e.ground)?void 0:r.radius,p=null!=(n=null==(s=e.ground)?void 0:s.scale)?n:1e3;return a.createElement(a.Fragment,null,a.createElement(em,(0,i.A)({},e,{map:c})),a.createElement("groundProjectedEnvImpl",{args:u,scale:p,height:f,radius:h}))}function ew(e){return e.ground?a.createElement(ey,e):e.map?a.createElement(em,e):e.children?a.createElement(ev,e):a.createElement(eg,e)}el.clear=e=>{let t={...ed,...e},{files:r}=t,{preset:n}=t;n&&(eu(n),r=ei[n]);let{extension:i}=ef(r),a=eh(i);if(!a)throw Error("useEnvironment: Unrecognized file extension: "+r);o.G.clear(a,eo(r)?[r]:r)}}}]);