varying vec2 uv0;
uniform vec2 size, center, wave, pointer;
uniform float radius, tilt, opening, t, pulse, orbit;
uniform sampler2D noiseTex;

float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float n(vec2 p) {
  return texture2D(noiseTex,(p+.5)/512.).r;
}
float clouds(vec2 p) {
  float f=0., a=.52;
  for(int i=0;i<5;i++) {
    f+=a*n(p);
    p=mat2(1.71,1.21,-1.21,1.71)*p+7.1;
    a*=.51;
  }
  return f;
}
float stars(vec2 p,float k,float density) {
  vec2 grid=p*k;
  vec2 cell=floor(grid);
  float id=hash(cell);
  vec2 offset=vec2(hash(cell+2.3),hash(cell+7.9))*.76+.12;
  float d=length(fract(grid)-offset);
  float m=smoothstep(density,1.,id);
  return m*(.14+.86*m)*(exp(-d*39.)+ .12*exp(-d*9.));
}

// Stretch eddies along their orbit. The small inward drift is independent
// of the angular velocity, so ridges wind into the bright rim as they move.
float filaments(float azimuth, float radial, float drift) {
  vec2 uv=vec2(azimuth*3.7+orbit,radial*32.+drift);
  float warp=n(uv*vec2(.64,.19))-.5;
  uv.y+=.85*warp+.19*sin(uv.x*2.3+uv.y*.44);
  float bands=.43*n(uv)+.29*n(uv*vec2(2.4,2.8)+3.9)
             +.19*n(uv*vec2(4.7,6.4)+13.4)+.09*n(uv*vec2(9.,12.8));
  return pow(1.86*bands,3.4);
}

void main(){
  vec2 p=(uv0*size-center)/radius;
  float dt=length(p-wave)-pulse*1.9;
  p+=normalize(p-wave+1e-5)*.042*exp(-dt*dt*38.-pulse*1.7)*sin(dt*24.);
  float c=cos(tilt),s=sin(tilt);
  vec2 q=mat2(c,-s,s,c)*p;
  float r=max(.0001,length(q));
  float x=q.x, y=q.y, sx=abs(x), sy=abs(y);
  float a=r-1.;
  float px=max(fwidth(r),.001);
  float grain=hash(gl_FragCoord.xy)-.5;

  // Bent background rays and scattered light outside the shadow.
  vec2 sky=p*(1.-.82/(r*r+.06))+.017*pointer/(.45+r);
  float st=stars(sky,5.7,.87)+stars(sky,16.,.963)*.62+stars(sky,35.,.987)*.36;
  float dust=clouds(q*vec2(1.7,2.9)+vec2(.022*t,0.));
  float veil=clouds(q*vec2(.62,1.5)+dust*1.8);
  float fog=pow(max(0.,veil*.7+dust*.58-.25),2.4);
  float skyLight=st*.89+fog*(.073+.52*exp(-.4*sy-.27*r));
  // Far outside the disk, skip the high-frequency flow samples. Fade
  // continuously at that boundary, including during zoom and rotation.
  float reach=1.-smoothstep(3.5,4.85,r);
  if (r>=4.85) {
    gl_FragColor=vec4(vec3(pow(1.075*(1.-exp(-skyLight*1.2)),2.2)),1.);
    #include <colorspace_fragment>
    return;
  }
  float mu=x/r, side=abs(y/r);
  float back=smoothstep(-.11,.11,y/r);

  // Trace both lensed images of the far face. Each arc is a reflected view
  // of the same gas, with a shorter path to the camera above the midplane.
  float u=acos(clamp(mu,-1.,1.));
  float az=u;
  float bend=side*(.038+opening*mix(.19,.44,back));
  float wing=max(0.,sx-.74);
  float l=a-bend-wing*wing*.26*exp(-sy*1.55)/(1.+wing*.64);
  l+=.009*(dust-.5);
  float fast=az-t*1.19 + .27*(1.-back);
  float slow=az-t*.49 + .11*(1.-back);
  float outer=smoothstep(.042,.34,l);
  float eddy=n(vec2(fast*3.1,l*10.5+t*.29));
  float curl=l+.011*(eddy-.5)+.004*sin(fast*6.+l*23.);
  float arcGas=mix(filaments(fast,curl,.52*t),filaments(slow,curl,.24*t),outer);
  float knots=pow(n(vec2(fast*2.4,1.7+l*5.)),2.);
  float arcPower=mix(.51,1.,back)*(.56+.44*side);
  float beaming=1.08+mu*.75;
  float glowWidth=.07+side*.145;
  float lens=arcPower*beaming*(
    (.32+arcGas*(.91+knots*1.6))*exp(-abs(l)/glowWidth)
    +(.72+1.55*eddy)*exp(-abs(l-.026)*33.)
    +.19*exp(-abs(l)*3.7));
  lens*=smoothstep(-.07,.014,l);
  // Secondary light paths and the thin, antialiased photon ring.
  lens+=.13*arcGas*exp(-abs(a)*3.8);
  float ring=1.-smoothstep(.001,.005+px,abs(a));
  lens+=(.9+.28*eddy)*(2.9*ring+.67*exp(-abs(a)*56.)+.15*exp(-abs(a)*6.));
  float halo=(.094+.044*mu)*exp(-abs(a)*1.36);
  float light=(skyLight+lens+halo)*smoothstep(.99-px,.999,r);

  // Foreshortened foreground. Near the inner edge the projected angular
  // speed is highest. Slower outer streams carry the turbulent surface.
  float span=1.43-x*x;
  float extent=sqrt(.5*(span+sqrt(span*span+.065)));
  float h=(y+opening*(.25+.67*extent)+.02/(sx+.52))/(1.+sx*.18);
  float depth=max(0.,-h);
  float phi=atan(x,1.15+depth*2.85);
  float nearPhase=phi-.99*t;
  float farPhase=phi-.40*t;
  float trail=smoothstep(.01,.39,depth);
  float billow=clouds(vec2(nearPhase*5.,h*18.-t*.7));
  float lane=h+.035*(billow-.48)*(.28+trail)+.004*sin(nearPhase*13.+h*11.);
  float web=mix(filaments(nearPhase*2.4,-lane*2.15,.8*t),
                filaments(farPhase*3.,-lane*1.58,.42*t),trail);
  // The finer grain travels with the outer flow. Attenuate it at small
  // scales to avoid sparkling at the subpixel edges of the disk.
  float fine=1.-smoothstep(.005,.015,px);
  float flecks=mix(.5,n(vec2(farPhase*49.,lane*99.-t*1.5)),fine);
  float ripples=pow(.27+billow*1.56,2.4)*(.47+flecks*1.09);
  float tail=exp(-max(sx-1.36,0.)*.98);
  float front=1.-smoothstep(-.012,.042,lane);
  float bevel=exp(-abs(lane)*7.4);
  float flares=exp(-abs(sx-1.09)*3.6);
  float doppler=1.+.22*mu;
  float surface=web*ripples*(.08+front*.94)*bevel;
  float lip=exp(-abs(lane)*69.)*(.51+.81*billow+.41*web);
  // Individual bright streams wind inward along the near rim.
  float hotSpot=pow(.5+.5*cos(nearPhase*6.+lane*17.+1.3*sin(nearPhase*3.)),5.);
  lip+=hotSpot*exp(-abs(lane+.044)*23.)*(.47+.86*web);
  float disk=(surface+lip+.2*exp(-abs(h)*16.))*tail*doppler;
  disk+=flares*(.17+1.65*bevel)*exp(-abs(h)*2.1)*(.82+.43*billow);
  disk+=stars(vec2(farPhase*1.5,lane*1.35),60.,.76)*tail*front*bevel*2.;
  // Dust occludes the lower part of the arc. Compress highlights only once
  // so detail survives the overlap between the two bright images.
  light*=1.-.99*front*exp(-depth*depth*5.4)*tail;
  light+=disk;
  light*=1.-(1.-smoothstep(.93,1.,r))*smoothstep(.032,.172,h);
  light=mix(skyLight,light,reach);
  float value=1.075*(1.-exp(-max(0.,light)*1.2));
  value+=grain*(.014+.068*bevel*front*tail)*smoothstep(.015,.19,value)*reach;
  // A small, backlit satellite crosses the scattered light on a wider
  // orbit. Hide it behind the horizon and the far side of the disk.
  float phase=.53+.145*t+orbit*.08;
  vec2 body=vec2(1.78*cos(phase),1.10*sin(phase));
  vec2 delta=q-body;
  float dist=length(delta);
  float limb=.043;
  float visibility=smoothstep(1.24,1.53,length(body))*smoothstep(.12,.43,body.y);
  float crescent=pow(max(0.,dot(normalize(-body),delta/max(dist,.0001))),3.);
  float sphere=.015+.48*crescent*smoothstep(limb-.014,limb,dist);
  value=mix(value,sphere,visibility*(1.-smoothstep(limb-px,limb+px,dist)));
  gl_FragColor=vec4(vec3(pow(max(0.,value),2.2)),1.);
  #include <colorspace_fragment>
}
