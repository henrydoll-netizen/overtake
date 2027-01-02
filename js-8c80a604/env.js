/* Overtake. Copyright 2026 the maker of Overtake. All rights reserved: do not copy, change or publish this code. The work of others in the game keeps its own licence, see the credits. */
import*as e from"three";import{SHAD as o}from"./load.js";const n={uDrip:{value:new e.Vector4},uLampOn:{value:0},uTime:{value:0},uBeat:{value:0},uBaseY:{value:0},uSkyOn:{value:0},uSkyT:{value:null},uSkyP:{value:new e.Vector4(1,0,.522,0)},uSkyC2:{value:new e.Vector3(1,1,1)},uSH:{value:Array.from({length:9},()=>new e.Vector3)},uLight:{value:null},uLB:{value:new e.Vector4(0,0,1,1)},uWet:{value:1},uFogC:{value:new e.Color("#0b1118")},uSkyC:{value:new e.Color("#0a1016")},uGlowC:{value:new e.Color("#2a2420")},uFogD:{value:.0035},uDen:{value:.006},uAmb:{value:new e.Color("#10161c")},uStudio:{value:0},uStu:{value:new e.Vector4(0,0,0,1)},uStuH:{value:new e.Vector3(2.2,0,0)},uDay:{value:0},uSunD:{value:new e.Vector3(.5,.6,.4).normalize()},uSunC:{value:new e.Color(2.6,2.4,2.1)},uGrd:{value:new e.Color("#3a4a28")},uTree:{value:new e.Color("#1c2a14")},uTreeH:{value:9},uCloud:{value:.5},uShad:{value:null},uShM:{value:new e.Matrix4},uShB:{value:null},uShR:{value:new e.Vector3(1e3,.4,4e-4)},uWarm:{value:0},uNse:{value:null}},t={uHead:{value:0},uRefl:{value:null},uReflM:{value:new e.Matrix4},uReflOn:{value:1},uRain:{value:0},uCars:{value:Array.from({length:6},()=>new e.Vector4)},uCarL:{value:Array.from({length:6},()=>new e.Vector4)},uGlo:{value:Array.from({length:6},()=>new e.Vector4)},uGloOn:{value:0}},s={uHead:t.uHead,uCars:t.uCars,uCarL:t.uCarL,uGlo:t.uGlo,uGloOn:t.uGloOn},i=`uniform vec4 uGlo[6];uniform float uGloOn;
const float GH=.15;/* how high the strips hang over the road */
/* light on level ground from a strip of half length b: d to its side, u along it */
float strip(float d,float u,float b){float r=d*d+GH*GH+.012;return GH/r*.5*((u+b)/sqrt((u+b)*(u+b)+r)-(u-b)/sqrt((u-b)*(u-b)+r));}
vec3 under(vec3 p){vec3 o=vec3(0.);if(uGloOn<.5)return o;for(int i=0;i<6;i++){vec4 g=uGlo[i];if(g.w<.1)continue;vec2 c=uCars[i].zw,d=p.xz-uCars[i].xy;float q=dot(d,d);if(q>36.)continue;vec2 l=abs(vec2(dot(d,vec2(c.y,-c.x)),dot(d,c)));float w=g.w*.42;
  float e=strip(l.x-w+.13,l.y,g.w*.41)+strip(l.x+w-.13,l.y,g.w*.41)+(strip(l.y-g.w+.30,l.x,w*.62)+strip(l.y+g.w-.30,l.x,w*.62))*.8;
  /* the tires stand in the way */vec2 t=(l-vec2(w-.10,g.w*.60))/vec2(.26,.42);e*=1.-.72*exp(-dot(t,t)*1.6);
  o+=g.rgb*e*exp(-max(p.y-uCarL[i].z,0.)*2.6)*smoothstep(36.,12.,q);}return o;}
/* the strips themselves mirrored in a wet road: R is the way the view bounces, w how blurred the mirror is */
vec3 mirrored(vec3 p,vec3 R,float w){vec3 o=vec3(0.);if(uGloOn<.5)return o;vec2 h=p.xz+R.xz*min(.05/max(R.y,.02),.6);for(int i=0;i<6;i++){vec4 g=uGlo[i];if(g.w<.1)continue;vec2 c=uCars[i].zw,d=h-uCars[i].xy;if(dot(d,d)>30.)continue;vec2 l=abs(vec2(dot(d,vec2(c.y,-c.x)),dot(d,c)));float W=g.w*.42;
  float a=(l.x-W+.13)/w,b=(l.y-g.w+.30)/w;o+=g.rgb*(exp(-a*a)*smoothstep(g.w*.41+w,g.w*.41-w,l.y)+exp(-b*b)*smoothstep(W*.62+w,W*.62-w,l.x))/(1.+w*9.);}return o;}
`,u=`/* worked out ahead: in most places nothing nearby is in the way, or everything is, and one look settles it */
  ivec2 B=clamp(b>>3,0,${o/8-1});vec4 k0=texelFetch(uShB,B,0);if(z<=dot(k0.rg,vec2(65280.,255.))/65535.)return 1.;if(z>dot(k0.ba,vec2(65280.,255.))/65535.)return 0.;`,r=`vec3 s=(uShM*vec4(p,1.)).xyz;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;vec2 u=s.xy*${o}.-.5;ivec2 b=ivec2(floor(u));float r=0.,z=s.z-.00012;${u}`,a=`{/* how the surface itself leans toward the sun, so that it is not taken for something in its own way */vec2 G=vec2(0.);{vec3 a=vec3(uShM[0].x,uShM[1].x,uShM[2].x),b=vec3(uShM[0].y,uShM[1].y,uShM[2].y),c=vec3(uShM[0].z,uShM[1].z,uShM[2].z);float m=dot(c,N)/dot(c,c);if(abs(m)>1e-6)G=-vec2(dot(a,N)/dot(a,a),dot(b,N)/dot(b,b))/m/${o}.;G*=min(1.,5./uShR.x/max(length(G),1e-9));}float n=0.;vec2 g=u/8.-.5,i=floor(g);g-=i;for(int y=0;y<2;y++)for(int x=0;x<2;x++){float a=dot(texelFetch(uShB,clamp(ivec2(i)+ivec2(x,y),0,${o/8-1}),0).rg,vec2(65280.,255.))/65535.;n+=max(z-a,0.)*(x<1?1.-g.x:g.x)*(y<1?1.-g.y:g.y);}
   float R=clamp(1.+n*uShR.x*.02/uShR.y,1.,2.);vec2 h=u*.5,e=floor(h);h-=e;ivec2 c=ivec2(e)*2;vec4 X=max(1.-abs(vec4(-1.,0.,1.,2.)-h.x)/R,0.),Y=max(1.-abs(vec4(-1.,0.,1.,2.)-h.y)/R,0.);X/=dot(X,vec4(1.));Y/=dot(Y,vec4(1.));for(int y=0;y<4;y++)for(int x=0;x<4;x++)r+=X[x]*Y[y]*step(z+dot(G,vec2(c+ivec2(x-1,y-1)*2)-u),texelFetch(uShad,clamp(c+ivec2(x-1,y-1)*2,0,${o-1}),0).r);return r;}`,c=`
uniform sampler2D uLight;uniform vec4 uLB;uniform float uTime,uBeat,uWet,uFogD,uStudio;uniform vec3 uFogC,uSkyC,uGlowC,uAmb;
uniform float uDay,uTreeH,uCloud,uBaseY;uniform vec3 uSunD,uSunC,uGrd,uTree;uniform highp sampler2D uShad;uniform mat4 uShM;uniform sampler2D uNse;uniform highp sampler2D uShB;uniform vec3 uShR;uniform float uWarm;
uniform vec4 uStu;uniform vec3 uStuH;
/* in the showroom: a direction or a distance as the car sees it, x across and z along */
vec3 stLoc(vec3 v){return vec3(v.x*uStu.w-v.z*uStu.z,v.y,v.x*uStu.z+v.z*uStu.w);}
float stBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
/* light reaching a surface there: the loop overhead, the tall lights on both sides, a little from the floor */
vec3 stLight(vec3 w){vec3 n=stLoc(w);float u=.5+.5*n.y;return vec3(1.,.975,.94)*(1.35*u*u*u+.11)+vec3(.80,.90,1.)*(.46*n.x*n.x+.12*max(n.z,0.))+vec3(.05,.055,.06)*(1.-u);}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h23(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
/* procedural noise: worked out from the position, so unlike a picture it never repeats along the road. Each finer layer fades out before it gets smaller than a pixel (w: pixel size), so it cannot turn into grain. About -.5 to .5 */
float vno(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y)-.5;}
float pno(vec2 p,float w){float r=0.,a=.56;for(int i=0;i<4;i++){float k=smoothstep(.55,.18,w);if(k<=0.)break;r+=a*k*vno(p);p=mat2(1.62,1.18,-1.18,1.62)*p+17.3;w*=2.;a*=.52;}return r;}
/* the city's baked glow at a point on the ground plan */
vec3 glow(vec2 xz){return uStudio>.5?vec3(.5):textureLod(uLight,(xz-uLB.xy)*uLB.zw,0.).rgb*6.;}
/* street lamps on a daylight-type circuit after dark */
uniform float uLampOn;vec3 lamps(vec3 p){return uLampOn>.01&&uStudio<.5?uLampOn*glow(p.xz)*exp(-max(p.y-5.,0.)*.13):vec3(0.);}
vec3 neon(float h){return h<.22?vec3(1.,.12,.05):h<.4?vec3(1.,.42,.06):h<.56?vec3(1.,.8,.55):h<.7?vec3(.62,1.,.1):h<.86?vec3(.1,.85,1.):vec3(1.,.1,.42);}
uniform float uSkyOn;uniform sampler2D uSkyT;uniform vec4 uSkyP;uniform vec3 uSkyC2,uSH[9];
/* the photographed sky, stored as logarithms of brightness */
vec3 skyPic(vec3 d,float lod){vec2 q=vec2(atan(d.x,d.z)/6.2831853+uSkyP.y,acos(clamp(d.y,-.06,1.))/3.14159265/uSkyP.z);vec3 c=(exp2(textureLod(uSkyT,q,lod).rgb*8.)-1.)/255.*uSkyP.x*uSkyC2;/* with a low sun: gold along the horizon, most of all around the sun, and a deeper blue overhead */if(uWarm>.01){float l=max(dot(d,uSunD),0.),h=exp(-max(d.y,0.)*3.6);c*=mix(vec3(1.),mix(vec3(.74,.88,1.10),mix(vec3(1.16,.90,.68),vec3(1.40,.90,.46),l*l),h),uWarm);l*=l;l*=l;c+=uSunC*uWarm*(.05*l+.16*l*l*l*l);}return c;}
/* sunlight reaching a point: the whole circuit's shadows are drawn once into one large map */
float sunShadow(vec3 p){vec3 s=(uShM*vec4(p,1.)).xyz;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;vec2 u=s.xy*${o}.-.5;ivec2 b=ivec2(floor(u));vec2 f=fract(u);float r=0.,z=s.z-${o<4096?".00024":".00012"};
  ${u}/* wholly lit or wholly shaded, as most places are: six looks are enough to tell */{float k=0.;for(int i=0;i<6;i++){ivec2 o=i<1?ivec2(-1):i<2?ivec2(2):i<3?ivec2(-1,2):i<4?ivec2(2,-1):ivec2(i-4);k+=step(z,texelFetch(uShad,clamp(b+o,0,${o-1}),0).r);}if(k<.5)return 0.;if(k>5.5)return 1.;}for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){float wx=x<0?1.-f.x:x>1?f.x:1.,wy=y<0?1.-f.y:y>1?f.y:1.;r+=step(z,texelFetch(uShad,clamp(b+ivec2(x,y),0,${o-1}),0).r)*wx*wy;}return r/9.;}
/* the same with soft edges, for what you look at: road, land, rock, walls and cars. Leaves and grass keep the quick one, and so does everything on a phone */
float sunSoft(vec3 p,vec3 N){${o<4096?"return sunShadow(p);":r+a}}
/* how much of the ground around a point lies in the sun, smooth over a few steps */
float sunAround(vec3 p){vec3 s=(uShM*vec4(p,1.)).xyz;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;vec2 u=s.xy*${o/4}.-.5,i=floor(u),f=u-i;f*=f*(3.-2.*f);float r=0.;for(int y=0;y<2;y++)for(int x=0;x<2;x++)r+=step(s.z-uShR.z*2.,texelFetch(uShad,clamp((ivec2(i)+ivec2(x,y))*4+2,0,${o-1}),0).r)*(x<1?1.-f.x:f.x)*(y<1?1.-f.y:f.y);return r;}
vec3 hemi(vec3 n){if(uStudio>.5)return stLight(n);if(uSkyOn>.5){float a=uSkyP.y*6.2831853,c=cos(a),s=sin(a);vec3 m=vec3(c*n.x+s*n.z,n.y,c*n.z-s*n.x);vec3 L=uSH[0]*.282095+uSH[1]*.488603*m.y+uSH[2]*.488603*m.z+uSH[3]*.488603*m.x+uSH[4]*1.092548*m.x*m.y+uSH[5]*1.092548*m.y*m.z+uSH[6]*.315392*(3.*m.y*m.y-1.)+uSH[7]*1.092548*m.x*m.z+uSH[8]*.546274*(m.x*m.x-m.z*m.z);vec3 up=uSunC*max(uSunD.y,0.)+uSH[0]*.282095;return max(L,vec3(0.))+uGrd*up*(.5-.5*n.y)*.8;}return mix(uGrd*(dot(uSunC,vec3(.10))+.05)*1.6,uSkyC*.55+uGlowC*.45,n.y*.5+.5)*1.15;}
vec3 light(vec3 p,vec3 n){return uSunC*max(dot(n,uSunD),0.)*sunShadow(p+n*.1)+hemi(n);}
vec3 daysky(vec3 rd,float clouds){if(uSkyOn>.5)return skyPic(rd,mix(6.5,1.2,clouds));float u=max(rd.y,0.),s=max(dot(rd,uSunD),0.);vec3 c=mix(uGlowC,uSkyC,1.-exp(-u*4.2));vec3 sun=uSunC/max(max(uSunC.r,uSunC.g),max(uSunC.b,.001));c+=sun*uGlowC*(.35*pow(s,6.)+.9*pow(s,60.));
  if(clouds>0.&&rd.y>.015){vec2 p=rd.xz/(rd.y+.12);float n=texture2D(uNse,p*.055+uTime*.0006).r*.62+texture2D(uNse,p*.17-uTime*.0009).g*.28+texture2D(uNse,p*.55).b*.10;float d=smoothstep(.72-uCloud*.5,.98-uCloud*.42,n);vec3 k=mix(uGlowC*1.05,uSkyC*.5+uGlowC*.45,smoothstep(.45,.95,n))+uSunC*.16*pow(s,3.);c=mix(c,k,d*smoothstep(.015,.16,rd.y)*clouds);}
  return c;}
vec3 sky(vec3 rd){if(uDay>.5)return daysky(rd,1.);float u=max(rd.y,0.);return mix(uGlowC,uSkyC,pow(u,.45));}
vec3 fogged(vec3 c,vec3 wp){vec3 d=wp-cameraPosition;float l=length(d);if(uDay>.5){float up=max(d.y,0.)/130.,q=1.-exp(-uFogD*l*(up>.01?(1.-exp(-up))/up:1.)*mix(.72,1.,smoothstep(.0012,.004,uFogD)));vec3 r=d/l;if(uSkyOn>.5){vec3 h=skyPic(normalize(vec3(r.x,.035,r.z)),5.);float e=dot(h,vec3(.3,.6,.1)),m=dot(uFogC,vec3(.3,.6,.1))*1.5;vec3 H=h*min(1.,m*(1.+.3*max(e-m,0.)/(e+m))/max(e,.001));if(uWarm>.01){/* a low sun lights up the air in front of it */float g=max(dot(r,uSunD),0.);g*=g;H+=uSunC*uWarm*(.09*g+.22*g*g*g*g);}return mix(c,H,q);}return mix(c,mix(uFogC,uSunC*.30,.45*pow(max(dot(r,uSunD),0.),5.)),q);}float k=1.-exp(-uFogD*l*exp(-max(wp.y-12.,0.)*.006));return mix(c,uFogC,k);}
`,v=c+`
uniform vec4 uRoad;uniform float uS; // road point nearest the car: x, z, sin and cos of its heading; distance along
/* the showroom. Walls: nearly black, with a soft glow low down behind the car */
vec3 stWall(vec3 rd){vec3 d=stLoc(rd);float y=max(d.y,0.),az=atan(d.x,d.z),e=abs(fract(az*11.459)-.5)*2.;/* upright panels, washed with light from below */float rib=mix(.62,1.,smoothstep(.04,.16,1.-e))*(.86+.14*cos(az*6.));
  return vec3(.006,.007,.009)+(vec3(.070,.082,.100)*exp(-y*9.)+vec3(.016,.019,.024)*exp(-y*2.5))*rib;}
/* floor: dark polished stone in a pool of light; o is the place as the car sees it */
vec3 stFloor(vec2 o){vec2 q=o*vec2(.27,.20);return vec3(.120,.122,.128)*exp(-dot(q,q)*.9)+vec3(.010,.011,.013);}
/* r: how rough the thing is that looks at it */
vec3 studio(vec3 ro,vec3 rd,float r){vec3 o=stLoc(ro-vec3(uStu.x,uBaseY,uStu.y)),d=stLoc(rd),c=stWall(rd);
  if(d.y<0.){float t=max(o.y,.02)/-d.y;vec2 q=o.xz+d.xz*min(t,60.);float s=stBox(q,vec2(.86,uStuH.x),.35);c=mix(stFloor(q)*(1.-.8*smoothstep(.55+r,-.35-r,s)),stWall(normalize(vec3(rd.x,.0,rd.z))),smoothstep(9.,30.,length(q)));return c;}
  if(d.y>.03){float t=(3.7-o.y)/d.y;vec2 q=o.xz+d.xz*t;float w=.015+t*r*.55,s=stBox(q,vec2(1.55,3.3),1.1);/* the loop, and a cloth of soft light inside it */
    c+=vec3(1.,.985,.95)*9.*smoothstep(w,-w,abs(s)-.15)*(.15/(.15+w*.7))+vec3(.20,.21,.225)*smoothstep(.1+w,-.5-w,s);}
  /* light from the rest of the hall, which only a dull thing gathers */c+=vec3(.95,1.,1.08)*min(r,.45)*(.6+.4*d.y);
  if(abs(d.x)>.05){/* three tall slim lights on each side */float t=(5.6-sign(d.x)*o.x)/abs(d.x),y=o.y+d.y*t,z=o.z+d.z*t,w=.02+t*r*.6,k=abs(mod(z+1.7,3.4)-1.7);float e=max(k-.20,abs(z)-5.2);
    c+=vec3(.82,.91,1.)*2.6*smoothstep(w,-w,e)*smoothstep(3.1+w,2.9-w,y)*smoothstep(.25-w,.45+w,y)*(.2/(.2+w*.7));}
  return c;}
/* the sunlit share of the road beside the car, set before the paint looks around */
float gLit=1.;
vec3 open(vec3 ro,vec3 rd,float r){vec3 c;if(rd.y<0.){vec2 g=ro.xz+rd.xz*min(ro.y/-rd.y,30.);float gl=abs(dot(g-uRoad.xy,vec2(uRoad.w,-uRoad.z)));vec3 a=mix(vec3(.085),mix(vec3(dot(uGrd,vec3(.33))),uGrd,.18)*.50,smoothstep(8.,11.,gl));c=a*(uSunC*uSunD.y*.75*gLit+uSkyC*.5);if(rd.y>-.03)c=mix(c,mix(vec3(dot(uTree,vec3(.33))),uTree,.2)*(mix(vec3(dot(uSunC,vec3(.33))),uSunC,.4)*.2+uSkyC*.6),smoothstep(-.03,0.,rd.y));}
  else{c=daysky(rd,1.-smoothstep(.2,.6,r));float az=atan(rd.x,rd.z)*7.,h=uTreeH*(.55+.45*texture2D(uNse,vec2(az*.031+ro.x*.002,ro.z*.0016)).r+.25*texture2D(uNse,vec2(az*.17+ro.z*.01,.3)).g)/26.;float w=.02+r*.5;c=mix(c,mix(vec3(dot(uTree,vec3(.33))),uTree,.2)*(mix(vec3(dot(uSunC,vec3(.33))),uSunC,.4)*.42+uSkyC*.8),smoothstep(h+w,h-w,rd.y));}
  return c;}
vec3 city(vec3 ro,vec3 rd,float r){if(uStudio>.5)return studio(ro,rd,r);if(uDay>.5)return open(ro,rd,r);
  vec2 f=uRoad.zw,q=ro.xz-uRoad.xy;float lx=dot(q,vec2(f.y,-f.x)),ls=uS+dot(q,f),dx=dot(rd.xz,vec2(f.y,-f.x)),dz=dot(rd.xz,f);
  vec3 c=sky(rd);
  if(rd.y<-.01){vec2 g=ro.xz+rd.xz*min(ro.y/-rd.y,40.);return glow(g)*.1+uFogC*.4;}
  float t=((dx>0.?15.:-15.)-lx)/(abs(dx)<.02?(dx<0.?-.02:.02):dx),y=ro.y+rd.y*t,s=ls+dz*t,sd=dx>0.?0.:57.;float far=exp(-t*.012);
  if(t<160.){float b=floor(s/19.),H=24.+60.*h11(b+sd);float w=.06+t*r*.8;
    if(y<H){vec3 k=vec3(.012,.014,.018);vec2 win=vec2(s/1.9,y/3.3),id=floor(win),fr=fract(win)-.5;vec3 hh=h23(id+sd);float ws=w/2.;
      float m=smoothstep(.36+ws,.36-ws,abs(fr.x))*smoothstep(.3+ws,.3-ws,abs(fr.y));k+=mix(vec3(1.,.72,.42),vec3(.6,.82,1.),step(.6,hh.y))*step(.62,hh.x)*m*1.1/(1.+ws*2.);
      float bs=(b+.2+.6*h11(b*3.1+sd))*19.;vec3 nc=neon(h11(b*7.7+sd));k+=nc*9.*smoothstep(.55+w,.55-w,abs(s-bs))*smoothstep(6.+w,6.-w,abs(y-12.))/(1.+w*1.2);
      k+=mix(nc,vec3(1.,.85,.65),.55)*2.2*smoothstep(3.6+w,3.6-w,y)*step(.3,h11(b*1.9+sd))/(1.+w*.4);c=mix(c,k,far);}}
  if(rd.y>.02){float tl=(9.2-ro.y)/rd.y;vec2 p=vec2(lx+dx*tl,ls+dz*tl);float w=.05+tl*r;float e=abs(mod(p.y,32.)-16.);float side=abs(abs(p.x)-5.5);c+=vec3(1.,.93,.82)*26.*smoothstep(1.5+w,1.5-w,side)*smoothstep(.22+w,.22-w,e)/(1.+w*w*14.);}
  return c;}
`;export{s as CARU,c as COMMON,v as ENV,i as GLO,t as ROADU,n as U};
