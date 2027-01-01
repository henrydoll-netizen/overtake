/* Overtake. Copyright 2026 the maker of Overtake. All rights reserved: do not copy, change or publish this code. The work of others in the game keeps its own licence, see the credits. */
import*as n from"three";const x=c=>{const e=new n.Color(c);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`},o=(c,e)=>`const vec3 ${c}[${e.length}]=vec3[${e.length}](${e.map(x).join(",")});`;function l(){const c=document.createElement("canvas");c.width=1024,c.height=512;const e=c.getContext("2d");e.textAlign="center",e.textBaseline="middle";const s=(t,i)=>{e.save(),e.translate(t%4*256+128,(t>>2)*256+128),i(),e.restore()};e.fillStyle=e.strokeStyle="#fff";const a=(t,i,f=0)=>{e.font=`400 ${i}px Anton,Impact,sans-serif`,e.fillText(t,0,f)};s(0,()=>{a("APEX",84,-20),a("RACING CLUB",40,44)}),s(1,()=>{e.lineWidth=12,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),a("GRIT",64)}),s(2,()=>a("7",210,6)),s(3,()=>{a("PIT LANE",62,-50),e.lineWidth=9;for(let t=0;t<4;t++)e.beginPath(),e.moveTo(-90,t*22),e.lineTo(0,22+t*22),e.lineTo(90,t*22),e.stroke()}),s(5,()=>a("FULL SEND",56)),s(6,()=>e.fillRect(-110,-16,220,30));const r=new n.CanvasTexture(c);return r.anisotropy=4,r}const p=`attribute vec4 aPart,aSeed;uniform float uRain;
float wears(){int c=int(aPart.y+.5);if(c==0)return 1.;float wet=step(.5,uRain),f=aPart.z,lng=max(wet*step(.12,aSeed.x),step(.78,fract(aSeed.x*17.))),tr=max(wet*step(.1,aSeed.z),step(f>.5?.42:.55,fract(aSeed.w*13.7))),h=fract(aSeed.y*31.),hat=fract(aSeed.z*19.);
  if(c==1||c==14)return 1.-lng;if(c==2)return lng;if(c==3)return 1.-tr;if(c==4)return tr;
  if(c==5)return step(.08,h)*step(h,.82);if(c==8)return f>.5?step(.86,h):step(.82,h);if(c==6)return step(h,.52);if(c==7)return step(.52,h)*step(h,.86);
  if(h>.82&&hat<.6)hat=.9;if(c==9)return step(hat,f>.5?.16:.34);if(c==10)return f>.5?0.:step(.34,hat)*step(hat,.44);if(c==11)return step(.44,hat)*step(hat,.54);
  if(c==12)return step(.7,fract(aSeed.w*29.))*(1.-wet);if(c==13)return step(.76,fract(aSeed.x*43.));return 1.;}
float hatted(){float h=fract(aSeed.y*31.),k=fract(aSeed.z*19.);if(h>.82&&k<.6)return 0.;return aPart.z>.5?max(step(k,.16),step(.44,k)*step(k,.54)):step(k,.54);}
vec3 person(vec3 p){if(wears()<.5)return vec3(0.,.9,0.);if(aPart.x>4.5&&aPart.x<5.5&&hatted()>.5)p-=normal*.017*smoothstep(.03,.055,aDec.y*.25);
  float t=uTime*(3.2+aSeed.w*2.6)+aSeed.x*40.,ex=smoothstep(.25,.8,sin(uTime*.35+aSeed.y*30.)*.5+.6);p.y+=max(0.,sin(t))*.045*ex*step(.55,aSeed.w);p.x+=sin(t*.5)*.02*p.y*ex;p.z+=sin(t*.37+2.)*.01*p.y;if(p.y>1.5&&aPart.x<.5)p.x+=sin(t)*.05*(p.y-1.5)*ex;return p;}
`,m=`varying vec4 vPt,vSd,vDec;varying float vNz;uniform sampler2D uPrint,uNoise;float wlRo;
${o("SKIN",["#edc3a4","#e2ad8a","#d0946e","#b07650","#80502f","#583621"])}${o("TOP",["#e6e6e0","#17191c","#7d8288","#a92a20","#234c8c","#c8642c","#33664a","#d9b640","#3c4657","#7d2b45","#c4b594","#5f9bb0"])}${o("BOT",["#33475f","#1d2025","#8c7a5c","#5b6a7e","#41453d","#a19c90"])}${o("HAIR",["#15100c","#2b1b11","#4f331c","#94713f","#77726c","#6e3216"])}${o("SHOE",["#dededa","#1c1d20","#6b4a2f","#8e2b23"])}${o("EYE",["#3b2414","#4b3420","#5b7484","#5d6b45"])}
float ln(float d){float w=max(fwidth(d),.00035);return smoothstep(w,-w,d);}
/* the face, painted in metres around the point between the eyes */
vec3 face(vec3 c,vec3 q,vec3 hairC){vec4 s=vSd;float fem=vPt.z,x=abs(q.x),y=q.y,front=smoothstep(.03,.055,q.z),n=texture2D(uNoise,q.xy*7.+s.xy).g;vec3 red=c*vec3(1.05,.62,.56);
  c=mix(c,c*vec3(1.08,.82,.76),front*(.55*exp(-pow(length(vec2((x-.043)/.02,(y+.03)/.017)),2.))+.5*exp(-pow(length(vec2(x/.013,(y+.036)/.013)),2.))));c=mix(c,c*vec3(1.05,.72,.66),.6*smoothstep(.074,.084,x)*step(q.z,.03));
  c*=1.-.26*front*exp(-pow(length(vec2((x-.031)/.02,(y-.002)/.0125)),2.));
  float jaw=smoothstep(-.03,-.06,y-(x-.03)*.55)*smoothstep(-.01,.03,q.z)*smoothstep(-.135,-.11,y);if(fem<.5)c=mix(c,mix(c*.72,hairC,.3),jaw*(.12+.5*fract(s.x*43.)));
  // scalp shows through at the hairline
  float hl=mix(mix(-.078,-.028,smoothstep(-.075,-.015,q.z)),.03,smoothstep(.004,.038,q.z));hl=mix(hl,.074-x*.12,smoothstep(.035,.075,q.z));if(fract(s.y*31.)>.08||fem>.5)c=mix(c,hairC,smoothstep(-.004,.012,y-hl+(n-.5)*.016)*smoothstep(.088,.08,x));
  // brows
  float bx=(x-.033)/.0185,by=y-.0205-.0035*(1.-bx*bx)+.0025*bx;c=mix(c,mix(hairC,vec3(.02,.014,.01),.45),front*.88*ln(abs(by)-(fem>.5?.0017:.0027)*sqrt(max(0.,1.-bx*bx))*(1.-.35*bx))*step(abs(bx),1.));
  // eyes
  vec2 e=vec2(x-.0315,y+.0004-(x-.0315)*.08);float ox=e.x/.0148,lid=1.-ox*ox,up=.0047*pow(max(lid,0.),.75),lo=.0037*max(lid,0.);float in_=max(e.y-up,-e.y-lo);if(q.z>.04&&abs(ox)<1.25){
    float gz=(fract(s.w*7.)-.5)*.003*sign(q.x);float r=length(e-vec2(gz,.0006));vec3 w=vec3(.43,.41,.39)*(1.-.45*smoothstep(.0,.0058,e.y))*(1.-.35*ox*ox);vec3 ir=EYE[int(s.x>.45?0.:fract(s.y*9.)*3.99)];w=mix(w,ir*(.55+.7*smoothstep(.0025,.0055,r)),ln(r-.0056));w=mix(w,vec3(.006),ln(r-.0025));w+=vec3(.8)*ln(length(e-vec2(gz+.0016*sign(q.x),.0026))-.0009);
    c=mix(c,w,step(abs(ox),1.)*ln(in_));c=mix(c,vec3(.022,.014,.01),(fem>.5?.95:.75)*step(abs(ox),1.08)*ln(abs(e.y-up-.0004)-(fem>.5?.0011:.0007)));c*=1.-.3*step(abs(ox),1.)*ln(abs(e.y-up-.0042)-.0005);c*=1.-.2*step(abs(ox),1.)*ln(abs(e.y+lo+.0004)-.0005);}
  // nostrils and mouth
  c*=1.-.75*front*exp(-pow(length(vec2((x-.0068)/.0036,(y+.0465)/.0028)),2.));float op=vPt.w,mx=x/.0255,ty=-.0605-.003*mx*mx+.0022*exp(-pow((x-.006)/.004,2.)),boy=-.0835-op*.012+.013*mx*mx;float lip=max(y-ty,boy-y);
  vec3 lc=mix(red*(fem>.5?.86:.95),vec3(.42,.05,.06),fem*step(.72,fract(s.z*41.))*.75);c=mix(c,lc,front*step(mx,1.)*ln(lip)*(fem>.5?.9:.62));
  if(op>.5){float m=length(vec2(x/.0205,(y+.0755)/.0082))-1.;c=mix(c,vec3(.055,.012,.011),front*ln(m*.008));c=mix(c,vec3(.68,.65,.59),front*ln(max(m*.008+.0008,-.0732-y)));}else c*=1.-.72*front*step(x,.024)*ln(abs(y+.0697+.02*x*x*20.)-.0008);
  return c;}
vec3 dressed(){vec3 res;{vec4 s=vSd;int id=int(vPt.x+.5);vec3 q=vDec.xyz*(id==1||id==5||id==6||id==7?.25:2.2);float wet=step(.5,uRain);vec3 sk=SKIN[int(fract(s.x*3.7+s.y)*5.99)],hc=HAIR[int((fract(s.x*3.7+s.y)>.6?.0:fract(s.x*23.))*5.99)],top=TOP[int(s.y*11.99)],bot=BOT[int(fract(s.z*7.3)*5.99)],c;if(fract(s.x*3.7+s.y)>.6)hc=HAIR[int(fract(s.x*23.)*1.99)];
    float n1=texture2D(uNoise,q.xy*5.+q.z*3.).g;wlRo=.8;
    if(id==0||id==1){sk*=.93+.14*n1;wlRo=.52;c=sk;if(id==1)c=face(sk,q,hc);else{if(q.y<.17&&q.y>.06)c=mix(vec3(.72),vec3(.03),step(.6,fract(s.z*5.)));else c=mix(c,c*vec3(1.06,.84,.8),.35*smoothstep(.45,.75,n1));}}
    else if(id==2){c=top;if(wet>.5)c=mix(top,TOP[int(fract(s.y*5.3)*11.99)],.8);float st=fract(s.w*37.);if(st>.86)c=mix(c,vec3(.75),step(.5,fract(q.y*17.))*step(abs(q.x),.25));
      vec2 u=vec2(q.x*sign(vNz),q.y-1.235)/.26+.5;float k=floor(fract(s.z*11.)*7.99);float a=textureLod(uPrint,(vec2(mod(k,4.),1.-floor(k/4.))+clamp(u,.01,.99))*vec2(.25,.5),log2(max(1.,length(fwidth(q.xy))*985.))).a;if(st<.72&&abs(q.x)<.13&&abs(q.y-1.235)<.13&&abs(vNz)>.3){c=mix(c,dot(top,vec3(.3,.6,.1))>.3?vec3(.03):vec3(.8),a*.88*(1.-wet));}
      c*=.9+.2*n1;wlRo=mix(.86,.5,wet);}
    else if(id==3){c=bot*(.84+.32*n1);c*=1.-.35*ln(abs(abs(q.x)-.165)-.0012)*step(.6,q.y);wlRo=.86;}
    else if(id==4){c=SHOE[int(fract(s.y*9.1)*3.99)];c=mix(c,vec3(.62,.6,.56),ln(q.y-.0225));c=mix(c,vec3(.24,.15,.085),.55*smoothstep(.075,.0,q.y)*n1*1.5);wlRo=.7;}
    else if(id==5){float an=atan(q.x,q.z+.012);float st=texture2D(uNoise,vec2(an*2.6+q.x*9.,q.y*.9+q.z*.4)).g;c=hc*(.55+.95*st);wlRo=.5;}
    else if(id==6){c=TOP[int(fract(s.z*3.7+.3)*11.99)]*(.92+.16*n1);if(q.y<.052)c*=.82;wlRo=.82;}
    else if(id==7){c=abs(q.x)<.064&&q.z>.05?vec3(.012,.014,.018):vec3(.03);wlRo=.14;}
    else if(id==8){c=vec3(.014);wlRo=.22;}
    else{c=mix(vec3(.75),TOP[3],step(.5,fract(s.x*5.)));wlRo=.4;}
    float ao=vDec.w;c*=mix(vec3(1.),mix(vec3(.42,.34,.32),vec3(1.),ao),.9);res=c;}return res;}`;export{m as PAINT,p as WEAR,l as prints};
