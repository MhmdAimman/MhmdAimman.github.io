import{r as g,j as S}from"./index-BjSk17aH.js";import{u as re,C as ae,a as ce}from"./fiber-Yz11vdKP.js";import{U as q}from"./three-ChKPqduK.js";import{R as le,dJ as de,j as k,dK as N,dQ as z,fZ as fe,cF as G,fk as ee,a as _,au as ue,bG as $,o as te,m as pe,V as C,e6 as he,M as me,eq as ve,C as ge,bN as ye}from"./three-core-CJrBJsy1.js";import"./index-DPK3KFeZ.js";function T(){return T=Object.assign?Object.assign.bind():function(l){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var s in t)({}).hasOwnProperty.call(t,s)&&(l[s]=t[s])}return l},T.apply(null,arguments)}const ne=parseInt(le.replace(/\D+/g,"")),ie=ne>=125?"uv1":"uv2",J=new G,D=new _;class V extends de{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new k(e,3)),this.setAttribute("uv",new k(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,s=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),s.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const s=new N(t,6,1);return this.setAttribute("instanceStart",new z(s,3,0)),this.setAttribute("instanceEnd",new z(s,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let s;e instanceof Float32Array?s=e:Array.isArray(e)&&(s=new Float32Array(e));const n=new N(s,t*2,1);return this.setAttribute("instanceColorStart",new z(n,t,0)),this.setAttribute("instanceColorEnd",new z(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fe(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new G);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),J.setFromBufferAttribute(t),this.boundingBox.union(J))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ee),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let n=0;for(let i=0,o=e.count;i<o;i++)D.fromBufferAttribute(e,i),n=Math.max(n,s.distanceToSquared(D)),D.fromBufferAttribute(t,i),n=Math.max(n,s.distanceToSquared(D));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}class se extends V{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,s=new Float32Array(2*t);for(let n=0;n<t;n+=3)s[2*n]=e[n],s[2*n+1]=e[n+1],s[2*n+2]=e[n+2],s[2*n+3]=e[n+3],s[2*n+4]=e[n+4],s[2*n+5]=e[n+5];return super.setPositions(s),this}setColors(e,t=3){const s=e.length-t,n=new Float32Array(2*s);if(t===3)for(let i=0;i<s;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];else for(let i=0;i<s;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5],n[2*i+6]=e[i+6],n[2*i+7]=e[i+7];return super.setColors(n,t),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class F extends ue{constructor(e){super({type:"LineMaterial",uniforms:$.clone($.merge([q.common,q.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new te(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${ne>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const R=new C,X=new _,K=new _,h=new C,m=new C,A=new C,I=new _,H=new me,v=new he,Q=new _,j=new G,P=new ee,M=new C;let U,B;function Y(l,e,t){return M.set(0,0,-e,1).applyMatrix4(l.projectionMatrix),M.multiplyScalar(1/M.w),M.x=B/t.width,M.y=B/t.height,M.applyMatrix4(l.projectionMatrixInverse),M.multiplyScalar(1/M.w),Math.abs(Math.max(M.x,M.y))}function xe(l,e){const t=l.matrixWorld,s=l.geometry,n=s.attributes.instanceStart,i=s.attributes.instanceEnd,o=Math.min(s.instanceCount,n.count);for(let r=0,u=o;r<u;r++){v.start.fromBufferAttribute(n,r),v.end.fromBufferAttribute(i,r),v.applyMatrix4(t);const p=new _,f=new _;U.distanceSqToSegment(v.start,v.end,f,p),f.distanceTo(p)<B*.5&&e.push({point:f,pointOnLine:p,distance:U.origin.distanceTo(f),object:l,face:null,faceIndex:r,uv:null,[ie]:null})}}function Se(l,e,t){const s=e.projectionMatrix,i=l.material.resolution,o=l.matrixWorld,r=l.geometry,u=r.attributes.instanceStart,p=r.attributes.instanceEnd,f=Math.min(r.instanceCount,u.count),d=-e.near;U.at(1,A),A.w=1,A.applyMatrix4(e.matrixWorldInverse),A.applyMatrix4(s),A.multiplyScalar(1/A.w),A.x*=i.x/2,A.y*=i.y/2,A.z=0,I.copy(A),H.multiplyMatrices(e.matrixWorldInverse,o);for(let a=0,b=f;a<b;a++){if(h.fromBufferAttribute(u,a),m.fromBufferAttribute(p,a),h.w=1,m.w=1,h.applyMatrix4(H),m.applyMatrix4(H),h.z>d&&m.z>d)continue;if(h.z>d){const c=h.z-m.z,x=(h.z-d)/c;h.lerp(m,x)}else if(m.z>d){const c=m.z-h.z,x=(m.z-d)/c;m.lerp(h,x)}h.applyMatrix4(s),m.applyMatrix4(s),h.multiplyScalar(1/h.w),m.multiplyScalar(1/m.w),h.x*=i.x/2,h.y*=i.y/2,m.x*=i.x/2,m.y*=i.y/2,v.start.copy(h),v.start.z=0,v.end.copy(m),v.end.z=0;const E=v.closestPointToPointParameter(I,!0);v.at(E,Q);const L=ve.lerp(h.z,m.z,E),w=L>=-1&&L<=1,O=I.distanceTo(Q)<B*.5;if(w&&O){v.start.fromBufferAttribute(u,a),v.end.fromBufferAttribute(p,a),v.start.applyMatrix4(o),v.end.applyMatrix4(o);const c=new _,x=new _;U.distanceSqToSegment(v.start,v.end,x,c),t.push({point:x,pointOnLine:c,distance:U.origin.distanceTo(x),object:l,face:null,faceIndex:a,uv:null,[ie]:null})}}}class oe extends pe{constructor(e=new V,t=new F({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,s=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let o=0,r=0,u=t.count;o<u;o++,r+=2)X.fromBufferAttribute(t,o),K.fromBufferAttribute(s,o),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+X.distanceTo(K);const i=new N(n,2,1);return e.setAttribute("instanceDistanceStart",new z(i,1,0)),e.setAttribute("instanceDistanceEnd",new z(i,1,1)),this}raycast(e,t){const s=this.material.worldUnits,n=e.camera;n===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;U=e.ray;const o=this.matrixWorld,r=this.geometry,u=this.material;B=u.linewidth+i,r.boundingSphere===null&&r.computeBoundingSphere(),P.copy(r.boundingSphere).applyMatrix4(o);let p;if(s)p=B*.5;else{const d=Math.max(n.near,P.distanceToPoint(U.origin));p=Y(n,d,u.resolution)}if(P.radius+=p,U.intersectsSphere(P)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),j.copy(r.boundingBox).applyMatrix4(o);let f;if(s)f=B*.5;else{const d=Math.max(n.near,j.distanceToPoint(U.origin));f=Y(n,d,u.resolution)}j.expandByScalar(f),U.intersectsBox(j)!==!1&&(s?xe(this,t):Se(this,n,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(R),this.material.uniforms.resolution.value.set(R.z,R.w))}}class we extends oe{constructor(e=new se,t=new F({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const be=g.forwardRef(function({points:e,color:t=16777215,vertexColors:s,linewidth:n,lineWidth:i,segments:o,dashed:r,...u},p){var f,d;const a=re(w=>w.size),b=g.useMemo(()=>o?new oe:new we,[o]),[y]=g.useState(()=>new F),E=(s==null||(f=s[0])==null?void 0:f.length)===4?4:3,L=g.useMemo(()=>{const w=o?new V:new se,O=e.map(c=>{const x=Array.isArray(c);return c instanceof _||c instanceof C?[c.x,c.y,c.z]:c instanceof te?[c.x,c.y,0]:x&&c.length===3?[c[0],c[1],c[2]]:x&&c.length===2?[c[0],c[1],0]:c});if(w.setPositions(O.flat()),s){t=16777215;const c=s.map(x=>x instanceof ge?x.toArray():x);w.setColors(c.flat(),E)}return w},[e,o,s,E]);return g.useLayoutEffect(()=>{b.computeLineDistances()},[e,b]),g.useLayoutEffect(()=>{r?y.defines.USE_DASH="":delete y.defines.USE_DASH,y.needsUpdate=!0},[r,y]),g.useEffect(()=>()=>{L.dispose(),y.dispose()},[L]),g.createElement("primitive",T({object:b,ref:p},u),g.createElement("primitive",{object:L,attach:"geometry"}),g.createElement("primitive",T({object:y,attach:"material",color:t,vertexColors:!!s,resolution:[a.width,a.height],linewidth:(d=n??i)!==null&&d!==void 0?d:1,dashed:r,transparent:E===4},u)))}),W=Math.PI*2,Z=new ye(.58,.08,-.18);function _e({labels:l,paused:e}){const t=g.useRef(.16),s=g.useMemo(()=>new _,[]),n=g.useMemo(()=>Array.from({length:121},(i,o)=>[Math.cos(o*W/120)*3,Math.sin(o*W/120)*3,0]),[]);return ce(({camera:i,size:o},r)=>{e.current||(t.current+=Math.min(r,.04)*.047);const u=l.current?.children;if(!u)return;const p=Array.from(u,(f,d)=>{const a=f,b=d*W/u.length+t.current+Math.PI*.5;return s.set(3*Math.cos(b),3*Math.sin(b),0).applyEuler(Z).project(i),{node:a,x:s.x*o.width*.5,y:-s.y*o.height*.5,w:a.offsetWidth/2,h:a.offsetHeight/2}});for(let f=0;f<3;f++)for(let d=0;d<p.length;d++){const a=p[d];for(let b=0;b<d;b++){const y=p[b],E=a.w+y.w+5-Math.abs(a.x-y.x),L=a.h+y.h+5-Math.abs(a.y-y.y);if(E<=0||L<=0)continue;const w=E<L?"x":"y",O=(w==="x"?E:L)*.5*(a[w]<y[w]?-1:1);a[w]+=O,y[w]-=O}a.x=Math.max(a.w-o.width/2,Math.min(o.width/2-a.w,a.x))}for(const{node:f,x:d,y:a}of p)f.style.transform="translate(-50%, -50%) translate("+d+"px,"+a+"px)",f.style.visibility="visible"}),S.jsxs(S.Fragment,{children:[S.jsx("ambientLight",{intensity:.7}),S.jsx("pointLight",{position:[-3,4,2],intensity:120,color:"#ffffff"}),S.jsxs("mesh",{children:[S.jsx("sphereGeometry",{args:[.73,64,48]}),S.jsx("meshStandardMaterial",{color:"#4b4c50",roughness:.48})]}),[.54,.8,1,1.22].map((i,o)=>S.jsx(be,{points:n,scale:i,rotation:Z,color:o===2?"#bfc1c5":"#5d6064",transparent:!0,opacity:o===2?.8:.48},i))]})}function Be({active:l,low:e,items:t,selected:s,select:n}){const i=g.useRef(null),o=g.useRef(!1);return S.jsxs(S.Fragment,{children:[S.jsx(ae,{frameloop:l?"always":"never",dpr:e?1:[1,1.5],camera:{position:[0,0,13],fov:35},children:S.jsx(_e,{labels:i,paused:o})}),S.jsx("div",{ref:i,children:t.map(([r,,u],p)=>S.jsx("button",{className:"node","aria-label":r,"aria-pressed":s===p,onPointerEnter:()=>o.current=!0,onPointerLeave:()=>o.current=!1,onFocus:()=>o.current=!0,onBlur:()=>o.current=!1,onClick:()=>n(p),children:u||r},r))})]})}export{Be as default};
