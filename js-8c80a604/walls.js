/* Overtake. Copyright 2026 the maker of Overtake. All rights reserved: do not copy, change or publish this code. The work of others in the game keeps its own licence, see the credits. */
import*as a from"three";import{each as f,pixels as p,PHONE as x}from"./load.js";import{RELIEF as w,heights as W}from"./relief.js";const m=r=>new URL("../scan/"+r,import.meta.url).href,c=(r,d,t,n,i)=>{const e=new a.DataArrayTexture(new Uint8Array(r*d*t*4),r,d,t);return e.format=a.RGBAFormat,e.type=a.UnsignedByteType,n&&(e.colorSpace=a.SRGBColorSpace),e.wrapS=e.wrapT=i?a.RepeatWrapping:a.ClampToEdgeWrapping,e.minFilter=a.LinearMipmapLinearFilter,e.magFilter=a.LinearFilter,e.generateMipmaps=!0,e.anisotropy=8,e},s={uWA:{value:null},uWN:{value:null},uRm:{value:null},uFine:{value:0}};let v=null;const b=(r,d=!0)=>v||(v=(async()=>{const t=d&&!x?1024:512,n=10,i=c(t,t,n,!0,!0),e=c(t,t,n,!1,!0),u=c(512,384,16,!0,!1);if(await Promise.all([...Array.from({length:n},(l,o)=>[[i,"a"],[e,"n"]].map(([h,y])=>f(m(`wl_${o}_${y}.jpg`),g=>h.image.data.set(p(g,t,t),o*t*t*4)))).flat(),f(m("rooms.jpg"),l=>{for(let o=0;o<16;o++)u.image.data.set(p(l,512,384,o%4*512,(o>>2)*384,512,384),o*512*384*4)})]),d)for(const l of[2,4,5,7])W(i.image.data,e.image.data,t,l),await new Promise(o=>setTimeout(o,0));for(const l of[i,e,u])l.needsUpdate=!0,r.initTexture(l),l.image.data=null;s.uWA.value=i,s.uWN.value=e,s.uRm.value=u})().catch(t=>{throw v=null,t})),A=(x?"":`
#define DEEP
`)+`
uniform sampler2DArray uWA,uWN,uRm;
${w}/* how much sun reaches the bottom of a joint: set by the two below */float relSh=1.;
/* scanned surface laid flat on a wall or roof; color is relative, so a tint gives the paint */
vec3 wall(vec3 p,vec3 t,vec3 b,float l,inout vec3 n,out float ro){float s=l<4.?3.:l<5.?1.7:l<6.?2.1:l<7.?2.6:l<8.?2.2:l<9.?3.6:2.4;vec2 uv=vec2(dot(p,t),-dot(p,b))/s;vec3 a=texture(uWA,vec3(uv,l)).rgb*2.5,q=texture(uWN,vec3(uv,l)).rgb;if(l<2.||l==3.)a*=mix(vec3(1.),texture(uWA,vec3(uv.yx*.23+.31,l)).rgb*2.5,.6);n=normalize(n+(t*(q.x-.5)+b*(q.y-.5))*1.7);ro=q.z;return a;}
/* how deep the joints are, in metres */
float deepOf(float l){return l>1.5&&l<2.5?.06:l>3.5&&l<4.5?.014:l>4.5&&l<5.5?.055:l>6.5&&l<7.5?.03:0.;}
float sizeOf(float l){return l<4.?3.:l<5.?1.7:l<6.?2.1:l<7.?2.6:l<8.?2.2:l<9.?3.6:2.4;}
/* the same surface with depth, close to the eye. V: to the eye, S: to the sun */
vec3 wallP(vec3 p,vec3 t,vec3 b,float l,inout vec3 n,out float ro,vec3 V,vec3 S,float dist){
#ifdef DEEP
float d=deepOf(l)*uFine*smoothstep(24.,15.,dist);if(d>.0005){float s=sizeOf(l),h;vec2 uv=vec2(dot(p,t),-dot(p,b))/s;float lod=log2(max(length(dFdx(uv)),length(dFdy(uv)))*float(textureSize(uWA,0).x)+1e-4);vec2 e=relief(uWA,uv,l,vec3(dot(V,t),-dot(V,b),dot(V,n)),d/s,max(lod,0.),h);relSh=mix(1.,dusk(uWA,uv+e,l,vec3(dot(S,t),-dot(S,b),dot(S,n)),d/s,max(lod,0.),h),smoothstep(24.,15.,dist));p+=(t*e.x-b*e.y)*s;}
#endif
return wall(p,t,b,l,n,ro);}
/* triplanar: laid on from three sides and joined stone by stone, for walls that bend with the road, where one flat picture would be dragged out of shape */
vec3 wall3(vec3 p,float l,inout vec3 n,out float ro,vec3 V,vec3 S,float dist){vec3 g=n,w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;float s=sizeOf(l);vec3 c=vec3(0.),m=vec3(0.);float W=0.;ro=0.;vec2 off=vec2(0.);vec3 dx=dFdx(p)/s,dy=dFdy(p)/s;
#ifdef DEEP
float near=uFine*smoothstep(24.,15.,dist),dp=deepOf(l)*near/s;int top=w.x>w.y?(w.x>w.z?0:2):(w.y>w.z?1:2);
#endif
for(int i=0;i<3;i++){float k=i==0?w.x:i==1?w.y:w.z;if(k<.06)continue;vec2 uv=(i==0?vec2(p.z,-p.y):i==1?p.xz:vec2(p.x,-p.y))/s,gx=i==0?vec2(dx.z,-dx.y):i==1?dx.xz:vec2(dx.x,-dx.y),gy=i==0?vec2(dy.z,-dy.y):i==1?dy.xz:vec2(dy.x,-dy.y);
#ifdef DEEP
if(dp>.0003&&i==top){float h,lod=max(log2(max(length(gx),length(gy))*float(textureSize(uWA,0).x)+1e-4),0.);vec2 v=i==0?vec2(V.z,-V.y):i==1?V.xz:vec2(V.x,-V.y),q=i==0?vec2(S.z,-S.y):i==1?S.xz:vec2(S.x,-S.y);uv+=relief(uWA,uv,l,vec3(v,dot(V,g)),dp,lod,h);relSh=mix(1.,dusk(uWA,uv,l,vec3(q,dot(S,g)),dp,lod,h),near);}
#endif
vec4 a=textureGrad(uWA,vec3(uv,l),gx,gy);vec3 q=textureGrad(uWN,vec3(uv,l),gx,gy).rgb;/* the taller stone wins where two sides meet */k=pow(k,2.)*(.15+a.a);c+=a.rgb*k;m+=(i==0?vec3(0.,q.y-.5,q.x-.5):i==1?vec3(q.x-.5,0.,.5-q.y):vec3(q.x-.5,q.y-.5,0.))*k;ro+=q.z*k;W+=k;}
n=normalize(g+m/W*1.7);ro/=W;return c/W*2.5;}
/* a photographed room seen through a window: the picture hangs deep inside, so it slides as you pass */
vec3 roomPic(vec2 f,vec3 rd,float i,float deep){vec2 q=f*(1.-deep*.55)+rd.xy/max(rd.z,.25)*deep*.34;return textureLod(uRm,vec3(clamp(vec2(q.x,-q.y)+.5,.01,.99),i),clamp(log2(max(length(dFdx(f)),length(dFdy(f)))*430.),0.,8.)).rgb;}
`;export{A as WALLS,s as WU,b as loadWalls};
