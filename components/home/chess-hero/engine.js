/* eslint-disable */
/* Scroll-driven chess scene for the home hero, ported from the claripa_home.html prototype. */
export function mountChessHero(root){
const $=(s,r=root)=>r.querySelector(s),$$=(s,r=root)=>[...r.querySelectorAll(s)];
const hero=$('.hero'),stage=$('.stage'),cv=$('canvas');
const off=new AbortController(),signal=off.signal;
// height of the fixed site header above the pinned stage
const headerH=()=>parseFloat(getComputedStyle(stage).top)||0;
const beats=$$('.beat'),lines=$$('.b span'),tags=$$('.tag');
const calm=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- small maths ---------- */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t;
const ramp=(v,a,b)=>clamp((v-a)/(b-a)), ease=t=>t*t*t*(t*(t*6-15)+10), sm=(v,a,b)=>ease(ramp(v,a,b));
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)}, dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const look=(e,t)=>{const z=norm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x);
  return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};

/* ---------- models ----------
   Outline traced from the king on the live site (chess_queen.png), in its own pixels. */
const GEO={"prof":[[98.1,636],[76.1,654],[75.3,656],[83.0,659],[85.4,661],[89.0,670],[110.0,675],[121.8,680],[126.2,683],[132.4,689],[136.2,695],[138.3,701],[138.8,709],[136.2,719],[132.0,725],[125.4,731],[119.4,734],[112.0,736],[91.4,739],[87.7,746],[89.3,750],[89.2,755],[87.8,760],[83.4,765],[80.8,776],[78.6,792],[77.0,819],[79.3,864],[85.4,902],[93.4,936],[104.4,972],[116.8,1004],[129.6,1032],[147.2,1064],[161.0,1085],[175.0,1104],[187.3,1111],[192.5,1117],[195.7,1123],[196.9,1133],[194.3,1143],[188.5,1151],[176.7,1159],[177.0,1165],[184.1,1171],[188.7,1184],[197.8,1196],[232.6,1223],[245.0,1235],[254.8,1249],[261.4,1263],[265.9,1281],[266.5,1291],[265.1,1303],[262.9,1311],[257.2,1323],[251.3,1331],[243.1,1339],[247.3,1343],[248.8,1347],[261.0,1355],[267.9,1361],[271.7,1367],[274.6,1375],[275.9,1387],[276.0,1421],[273.2,1429],[266.7,1436]],"crown":[[0.0,69.4],[3.3,72.0],[10.0,82.3],[88.9,213.0],[88.3,217.0],[73.0,228.9],[68.0,234.0],[61.5,243.0],[56.5,254.0],[53.5,268.0],[53.5,276.0],[54.7,284.0],[59.2,296.0],[70.0,310.1],[83.0,319.1],[93.0,322.2],[100.0,323.0],[106.0,322.5],[115.0,319.3],[122.2,313.0],[125.2,308.0],[126.4,304.0],[126.5,296.0],[125.2,292.0],[122.5,288.0],[112.7,281.0],[111.8,278.0],[112.9,272.0],[118.6,259.0],[124.5,251.0],[133.1,242.0],[148.0,230.9],[160.0,224.5],[174.0,218.6],[193.0,212.8],[208.0,209.6],[224.0,207.5],[246.0,206.7],[261.0,207.6],[264.7,210.0],[264.4,213.0],[242.5,242.0],[230.7,260.0],[211.8,292.0],[195.7,323.0],[173.8,372.0],[155.6,419.0],[143.0,454.9],[142.0,455.3],[127.0,442.7],[111.0,431.7],[93.0,421.7],[75.0,413.8],[57.0,407.8],[40.0,403.8],[18.0,400.7],[0.0,400.0],[-18.0,400.7],[-40.0,403.8],[-57.0,407.8],[-75.0,413.8],[-91.0,420.7],[-108.0,429.8],[-127.0,442.7],[-142.0,455.3],[-142.9,455.0],[-167.7,387.0],[-179.7,358.0],[-195.7,323.0],[-211.8,292.0],[-230.7,260.0],[-242.5,242.0],[-264.4,213.0],[-264.7,210.0],[-263.0,208.3],[-255.0,207.0],[-234.0,206.9],[-213.0,208.8],[-194.0,212.5],[-179.0,216.9],[-162.0,223.5],[-152.0,228.6],[-138.0,237.9],[-128.9,246.0],[-118.6,259.0],[-112.9,272.0],[-111.8,278.0],[-112.7,281.0],[-122.5,288.0],[-125.2,292.0],[-126.5,296.0],[-126.4,304.0],[-125.2,308.0],[-122.2,313.0],[-115.0,319.3],[-106.0,322.5],[-100.0,323.0],[-93.0,322.2],[-83.0,319.1],[-70.0,310.1],[-59.2,296.0],[-54.7,284.0],[-53.5,276.0],[-53.5,268.0],[-56.5,254.0],[-61.5,243.0],[-68.0,234.0],[-73.0,228.9],[-88.3,217.0],[-88.9,213.0],[-10.0,82.3],[-3.3,72.0]]};
const PX=1/770, FOOT=1445;

function lathe(P,n,capAO){           // P: [radius,height] from top to bottom
  const N=P.length,nr=[],ao=[];
  const sn=P.slice(1).map((p,i)=>{const dr=p[0]-P[i][0],dy=p[1]-P[i][1],l=Math.hypot(dr,dy)||1;return[-dy/l,dr/l]});
  const mid=(a,b)=>{const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
  for(let i=0;i<N;i++){
    const u=sn[Math.max(0,i-1)],d=sn[Math.min(N-2,i)],soft=u[0]*d[0]+u[1]*d[1]>.72,m=mid(u,d);
    nr.push(soft?[m,m]:[mid(m,u),mid(m,d)]);
    let up=0,dn=0;
    for(let j=0;j<N;j++){if(j==i)continue;const a=P[j][0]-P[i][0],b=P[j][1]-P[i][1],l=Math.hypot(a,b);if(l>.34||l<.002)continue;
      const e=(a*m[0]+b*m[1])/l*(1-l/.34);if(b>0)up=Math.max(up,e);else dn=Math.max(dn,e)}
    ao.push((1-.55*up)*(1-.55*dn)*(capAO?capAO(P[i][1]):1));
  }
  const v=[],ix=[];
  for(let i=0;i<N-1;i++){const b0=v.length/8;
    for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
      for(const [q,h] of [[i,1],[i+1,0]]){const m=nr[q][h];v.push(P[q][0]*c,P[q][1],P[q][0]*s,m[0]*c,m[1],m[0]*s,ao[q],0)}}
    for(let k=0;k<n;k++){const a=b0+k*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
  return{v,ix};
}

function crown(C,o){                  // chiselled plate with a slight curve, from the traced outline
  const st=3,X0=-270,Y0=63.6,W=181,H=133,D=new Float32Array(W*H),E=C.map((p,i)=>[p,C[(i+1)%C.length]]);
  const sd=(x,y)=>{let d=1e9,s=-1;for(const[a,b]of E){const ex=b[0]-a[0],ey=b[1]-a[1],wx=x-a[0],wy=y-a[1],t=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey));
    d=Math.min(d,(wx-ex*t)**2+(wy-ey*t)**2);if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=-s}return s*Math.sqrt(d)};
  for(let j=0;j<H;j++)for(let i=0;i<W;i++)D[j*W+i]=sd(X0+i*st,Y0+j*st);
  const smp=(x,y)=>{const u=clamp((x-X0)/st,0,W-1.001),w=clamp((y-Y0)/st,0,H-1.001),i=u|0,j=w|0,f=u-i,g=w-j,k=j*W+i;
    return mix(mix(D[k],D[k+1],f),mix(D[k+W],D[k+W+1],f),g)};
  const th=d=>{d=Math.max(d,0);return 30+26*Math.min(d/24,1)+16*(1-Math.exp(-Math.max(d-24,0)/30))};
  const bend=x=>-x*x*.00085, tip=(x,y)=>mix(.16,1,ramp(y,69,185))*mix(.22,1,ramp(265-Math.abs(x),0,95)), z=(x,y,s)=>s*th(smp(x,y))*tip(x,y)+bend(x);
  const {v,ix}=o;
  const put=(x,y,Z,n)=>{const l=Math.hypot(...n);v.push(x*PX,(FOOT-y)*PX,Z*PX,n[0]/l,n[1]/l,n[2]/l,mix(.3,1,ramp(FOOT-y,FOOT-455,FOOT-375)),1);return v.length/8-1};
  const face=(x,y,s)=>{const e=2.5,dx=(z(x+e,y,s)-z(x-e,y,s))/(2*e),dy=(z(x,y+e,s)-z(x,y-e,s))/(2*e);return put(x,y,z(x,y,s),[-s*dx,s*dy,s])};
  for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){
    const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[X0+a*st,Y0+b*st,D[b*W+a]]);if(c.every(p=>p[2]<=0))continue;
    const poly=[],cut=[];
    c.forEach((p,k)=>{const q=c[(k+1)%4];if(p[2]>0)poly.push(p);if((p[2]>0)!=(q[2]>0)){const t=p[2]/(p[2]-q[2]),r=[mix(p[0],q[0],t),mix(p[1],q[1],t)];poly.push(r);cut.push(r)}});
    for(const s of[1,-1]){const b=poly.map(p=>face(p[0],p[1],s));for(let k=1;k<b.length-1;k++)ix.push(b[0],b[k],b[k+1])}
    if(cut.length==2){const e=3,r=cut.map(([x,y])=>{const n=[-(smp(x+e,y)-smp(x-e,y)),smp(x,y+e)-smp(x,y-e),0];return[put(x,y,30*tip(x,y)+bend(x),n),put(x,y,-30*tip(x,y)+bend(x),n)]});
      ix.push(r[0][0],r[1][0],r[0][1],r[0][1],r[1][0],r[1][1])}
  }
}

function kingMesh(){
  const P=[],cy=(FOOT-533)*PX,R=138*PX;
  for(let i=0;i<=30;i++){const a=i/30*2.38;P.push([Math.sin(a)*R,cy+Math.cos(a)*R])}
  const last=P[P.length-1][1];
  for(const[r,y]of GEO.prof){const h=(FOOT-y)*PX;if(h<last-.002)P.push([r*PX,h])}
  P.push([266*PX,0],[0,0]);
  const o=lathe(P,96,y=>mix(1,.5,ramp(y,cy+R*.35,cy+R*.8)));crown(GEO.crown,o);return o;
}
function pawnMesh(){
  const P=[],arc=(cx,cy,r,a,b,n)=>{for(let i=0;i<=n;i++){const t=mix(a,b,i/n);P.push([cx+Math.sin(t)*r,cy+Math.cos(t)*r])}};
  arc(0,.79,.15,0,2.45,22);                          // head
  arc(.135,.655,.026,.2,2.9,8);                      // collar
  for(let i=0;i<=16;i++){const t=i/16;P.push([.088+.105*t**2.6,mix(.625,.23,t)])}
  arc(.19,.2,.032,.3,2.8,8);                         // ring
  arc(.165,.115,.083,.75,2.2,10);                    // swell
  P.push([.262,.06]);arc(.255,.03,.022,.7,2.5,6);P.push([.25,0],[0,0]);
  return lathe(P,56);
}

/* ---------- the game ---------- */
// Order: three team pieces, then six people (two under each team)
const TEAM_X=[-3.2,0,3.2];
const TREE=[...TEAM_X.map(x=>[x,0]),...TEAM_X.flatMap(x=>[[x-.75,2.3],[x+.75,2.3]])];
const LOOSE=[[-3.3,-1.2],[2.3,-2.2],[1.7,.7],[-1.5,.6],[-4,.4],[3.4,-.5],[-1.1,-3.1],[1.1,-3.6],[-3,-2.9]];
const SIZE=LOOSE.map((_,i)=>i<3?1.3:1);
const HOME=[0,0],TOP=[0,-2.7],FRONT=[0,-1.9];
// The last formation: a symmetrical wedge closing ranks behind the king
const ARMY=[[-1.35,-3.7],[0,-6.2],[1.35,-3.7],[-4.6,-5.8],[-3.5,-5.1],[-2.4,-4.4],[2.4,-4.4],[3.5,-5.1],[4.6,-5.8]];
// Cascade lines on the board: priority to teams first, then teams to people
const LINES=[[0,-2.7,0,-1.3],[-3.2,-1.3,3.2,-1.3],...TEAM_X.map(x=>[x,-1.3,x,0]),
  ...TEAM_X.flatMap(x=>[[x,0,x,1.35],[x-.75,1.35,x+.75,1.35],[x-.75,1.35,x-.75,2.3],[x+.75,1.35,x+.75,2.3]])];
//           p     camera target | yaw pitch dist
const SHOTS=[[.00, [0,.90,0],   -18, 9,  8.9],
             [.09, [0,.90,0],   -18, 9,  8.9],
             [.27, [0,.60,-.7],  12,21, 12.0],
             [.42, [0,.55,-.8],  18,24, 12.4],
             [.62, [0,.60,.85],   0,29, 19.2],
             [.80, [0,.60,.85],   0,30, 18.8],
             [.95, [0,.95,-1.9],  0, 8,  7.6],
             [1.0, [0,.95,-1.9],  0, 8,  7.6]];
const hop=(p,a,b)=>{const t=ramp(p,a,b);return[sm(t,.12,.88),Math.sin(Math.PI*t)**1.3]};

function scene(p){
  const[t1,h1]=hop(p,.46,.58),[t2,h2]=hop(p,.83,.94);
  const x=0,z=mix(mix(HOME[1],TOP[1],t1),FRONT[1],t2),y=(h1+h2)*.55,tilt=0;
  let i=0;while(i<SHOTS.length-2&&p>SHOTS[i+1][0])i++;
  const A=SHOTS[i],B=SHOTS[i+1],t=sm(p,A[0],B[0]),q=k=>mix(A[k],B[k],t);
  return{p,king:{x,y,z,tilt,yaw:mix(.10,-.25,sm(p,.1,.36))+mix(0,.25,sm(p,.42,.6))},
    cam:{x:mix(A[1][0],B[1][0],t),y:mix(A[1][1],B[1][1],t)+y*.3,z:mix(A[1][2],B[1][2],t),yaw:q(2),pitch:q(3),dist:q(4)},
    wave:sm(p,.44,.66), night:sm(p,.555,.585), plan:ramp(p,.655,.765), trail:sm(p,.81,.87),
    pawns:LOOSE.map((a,k)=>{const s=ramp(p,.485+k*.009,.60+k*.009),t=ease(s),b=TREE[k],e=ease(ramp(p,.81,.94)),f=ARMY[k];
      // the middle team walks round the king, not through him
      return{x:mix(mix(a[0],b[0],t),f[0],e)+(k===1?Math.sin(Math.PI*e)*1.6:0),z:mix(mix(a[1],b[1],t),f[1],e),y:Math.sin(Math.PI*s)*.3,tilt:0,yaw:k*1.7,size:SIZE[k]}})};
}

/* ---------- shaders ---------- */
const LIB=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uShadow;uniform mat4 uSun;uniform vec3 uEye,uL,uKing;uniform float uWave,uNight;
const vec3 CREAM=vec3(.9686,.9647,.9529),TEAL=vec3(.118,.278,.341);
float inWave(vec2 p){float r=uWave*uWave*uWave*70.;return uWave<=0.?0.:uWave>.999?1.:smoothstep(0.,.22,r-length(p-uKing.xz));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shade(vec3 p,float wide,int n){
  vec3 q=(uSun*vec4(p,1.)).xyz*.5+.5;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
  float a0=ign(gl_FragCoord.xy)*6.283,s=0.,occ=0.,c=0.;
  for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*wide*7.,a=a0+float(i)*2.4;float d=texture(uShadow,q.xy+r*vec2(cos(a),sin(a))).r;if(d<q.z-.002){occ+=d;c++;}}
  if(c<.5)return 1.;
  float pen=clamp((q.z-occ/c)*34.,.55,7.)*wide;
  for(int i=0;i<n;i++){float r=sqrt((float(i)+.5)/float(n))*pen,a=a0+float(i)*2.4;s+=step(q.z-.002,texture(uShadow,q.xy+r*vec2(cos(a),sin(a))).r);}
  return s/float(n);}
`;
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 k;
uniform mat4 uVP,uM;uniform float uFlip;out vec3 W,Nn,O;out vec2 K;
void main(){vec4 w=uM*vec4(p,1.);W=w.xyz;Nn=mat3(uM)*n;O=p;K=k;w.y*=uFlip;gl_Position=uVP*w;}`;
const FS=LIB+`in vec3 W,Nn,O;in vec2 K;uniform float uWood,uFlip;out vec4 o;
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float box(vec3 r,vec3 d,vec3 u,vec2 s,float e){float t=dot(r,d);if(t<=0.)return 0.;vec3 x=normalize(cross(u,d)),y=cross(d,x);vec2 q=abs(vec2(dot(r,x),dot(r,y))/t);
  return smoothstep(s.x+e,s.x-e,q.x)*smoothstep(s.y+e,s.y-e,q.y);}
vec3 room(vec3 r,float e,vec3 fl){                       // a photo studio: one big window, one strip, one rim light
  vec3 sky=mix(vec3(.50,.53,.55),vec3(.80,.82,.83),smoothstep(-.1,.9,r.y));sky=mix(sky,sky*vec3(.30,.44,.50),uNight);
  vec3 c=mix(fl,sky,smoothstep(-.12-e*.5,.12+e*.5,r.y));vec3 u=vec3(0,1,0);
  c+=5.2*box(r,normalize(vec3(-.95,.42,.62)),u,vec2(.20,.75),.05+e);
  c+=3.4*box(r,normalize(vec3(1.,.30,.10)),u,vec2(.13,.95),.05+e);
  c+=1.5*box(r,normalize(vec3(-.1,1.,.35)),vec3(0,0,1),vec2(.6,.35),.12+e);
  return c;}
void main(){
  vec3 N=normalize(Nn),V=normalize(uEye-W);if(dot(N,V)<0.&&K.y>.5)N=-N;
  float wv=inWave(W.xz),sh=uFlip<0.?1.:shade(W+N*.012,.0011,10),nl=dot(N,uL);
  float dif=max(nl,0.)*sh,amb=K.x*(.62+.38*N.y);
  vec3 fl=lin(mix(CREAM*.93,TEAL*1.15,wv)),col;
  float nv=max(dot(N,V),0.),F=.04+.96*pow(1.-nv,5.);vec3 R=reflect(-V,N);
  float low=smoothstep(0.,.25,W.y);
  if(uWood>.5){
    float hgt=O.y/1.8;
    vec3 q=O*vec3(1.,.22,1.)+vec3(.31,0.,.12);q.xz+=.10*(vec2(ns(O*vec3(3.,1.3,3.)),ns(O*vec3(3.,1.3,3.)+7.))-.5);
    float ring=length(q.xz+vec2(O.y*.10,O.y*.05))*17.+ns(O*vec3(4.,.9,4.))*3.2,fr=fract(ring);
    float grain=smoothstep(.1,.8,fr)*smoothstep(1.,.82,fr)*(.35+.65*ns(O*vec3(7.,2.,7.)+3.));
    float fib=ns(vec3(O.x*95.,O.y*5.,O.z*95.))*.6+ns(vec3(O.x*210.,O.y*11.,O.z*210.))*.4;
    vec3 amber=lin(vec3(.84,.42,.05)),red=lin(vec3(.74,.215,.045));
    vec3 a=mix(amber,red,smoothstep(.46,.74,hgt));
    a*=mix(vec3(1.),vec3(.62,.46,.40),grain*.62);a*=mix(.84,1.08,fib);
    a=mix(a*a*vec3(.9,.6,.5),a,smoothstep(.3,.95,K.x));          // finish pools darker in the grooves
    col=a*(dif*vec3(1.80,1.62,1.40)+amb*mix(vec3(.40,.39,.38),vec3(.34,.37,.39),uNight)+fl*.30*max(-N.y*.5+.5,0.)*K.x);
    col+=a*vec3(1.,.55,.3)*.22*pow(1.-nv,2.)*K.x;        // warm glow at the edges
    vec3 rm=room(R,.03,fl*.7);col+=rm*F*mix(.3,1.,K.x)*(.45+.75*smoothstep(.9,2.4,rm.r));
    vec3 hv=normalize(uL+V);col+=sh*pow(max(dot(N,hv),0.),160.)*.9;
  }else{
    vec3 a=mix(lin(vec3(.165,.36,.43)),lin(vec3(.93,.95,.95)),wv);
    col=a*(dif*mix(1.7,.95,wv)+amb*mix(.72,.42,wv)+fl*.28*max(-N.y*.5+.5,0.)*K.x);
    col+=room(R,.16,fl*.7)*F*K.x*.8;
  }
  col*=mix(.72,1.,low);
  col=1.-exp(-col*(uWood>.5?.92:1.12));col=mix(col,col*col*(3.-2.*col),uWood>.5?.42:.28);
  o=vec4(pow(col,vec3(1./2.2)),1.);
}`;
const GVS=`#version 300 es
layout(location=0)in vec2 p;uniform mat4 uVP;uniform vec3 uKing;out vec3 W;void main(){W=vec3(p.x*90.+uKing.x,0.,p.y*90.+uKing.z);gl_Position=uVP*vec4(W,1.);}`;
const GFS=LIB+`in vec3 W;out vec4 o;uniform vec3 uFeet[10];uniform vec4 uTr[9];uniform float uPlan,uTrail;uniform vec4 uRun[17];
float seg(vec2 p,vec4 s,float g,out float t){vec2 a=s.xy,d=(s.zw-a);float L=max(length(d),1e-4);d/=L;t=clamp(dot(p-a,d),0.,L*g);float r=length(p-a-d*t);return g<=0.?9.:r;}
float ln(float d,float w,float px){return smoothstep(w+px,w-px*.4,d);}
void main(){
  vec2 p=W.xz,fw=max(fwidth(p),1e-4);float px=max(fw.x,fw.y),far=length(p-uKing.xz),t;
  vec2 c=p+.5,i=2.*(abs(fract((c-.5*fw)*.5)-.5)-abs(fract((c+.5*fw)*.5)-.5))/fw;float chk=.5-.5*i.x*i.y;
  vec2 e=abs(fract(c-.5)-.5);float edge=min(e.x,e.y),wv=inWave(p);
  vec3 board=mix(vec3(.995,.993,.986),vec3(.800,.846,.858),chk);
  board*=1.-.10*ln(edge,.006,px)*clamp(.04/px,0.,1.);
  vec3 plan=TEAL*mix(.99,1.035,chk);
  float fog=smoothstep(mix(3.6,5.5,wv),mix(11.,12.5,wv),far);
  vec3 fogC=mix(CREAM,TEAL,wv);
  vec3 g=mix(board,plan,wv);
  float pl=0.;for(int k=0;k<17;k++){float d=seg(p,uRun[k],k<5?clamp(uPlan*2.,0.,1.):clamp(uPlan*2.-1.,0.,1.),t);pl=max(pl,ln(d,.022,px));}
  g=mix(g,vec3(1.,.50,.13),pl*wv*(1.-uTrail));
  float rg=abs(far-.47);g=mix(g,vec3(1.,.50,.13),ln(rg,.014,px)*wv*smoothstep(.75,1.,uPlan)*(1.-uTrail));
  float ring=uWave*uWave*uWave*70.-far;g=mix(g,vec3(1.,.55,.2),smoothstep(.0,.03,ring)*smoothstep(.16,.05,ring)*step(uWave,.999)*smoothstep(9.,2.,far));
  // light
  float ao=1.;for(int k=0;k<10;k++){float d=length(p-uFeet[k].xy);ao*=1.-.55*smoothstep(uFeet[k].z*1.75,uFeet[k].z*.8,d)*step(.01,uFeet[k].z);}
  float sh=shade(W,.0015,18);
  g*=mix(mix(vec3(.60,.66,.70),vec3(.80,.83,.85),wv),vec3(1.),sh)*mix(vec3(1.),vec3(ao),.85);
  g+=wv*vec3(.055,.085,.095)*exp(-far*far*.10)*uNight;
  g=mix(g,fogC,fog);
  float nv=normalize(uEye-W).y,rf=mix(.26,.05,smoothstep(.05,.7,nv))*(1.-fog)*(1.-.75*wv);
  o=vec4(g,1.-rf);
}`;
const DFS=`#version 300 es
precision highp float;void main(){}`;

/* ---------- renderer ---------- */
let gl,R3;
function boot(){
  gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  if(!gl)return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const prog=(v,f)=>{const o=gl.createProgram(),a=sh(gl.VERTEX_SHADER,v),b=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(o,a);gl.attachShader(o,b);gl.linkProgram(o);
    if(!gl.getProgramParameter(o,gl.LINK_STATUS)){if(!gl.isContextLost())console.error(gl.getShaderInfoLog(a),gl.getShaderInfoLog(b),gl.getProgramInfoLog(o));return null}
    const u={};for(let i=0,n=gl.getProgramParameter(o,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(o,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(o,k)}return{o,u}};
  const body=prog(VS,FS),depth=prog(VS,DFS),floor=prog(GVS,GFS);if(!body||!depth||!floor)return false;
  const mesh=({v,ix})=>{const a=gl.createVertexArray();gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);
    [[3,0],[3,12],[2,24]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});return{a,n:ix.length}};
  const king=mesh(R3.k),pawn=mesh(R3.p),quad=gl.createVertexArray();
  gl.bindVertexArray(quad);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const S=2048,tex=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,S,S);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);gl.drawBuffers([gl.NONE]);
  gl.enable(gl.DEPTH_TEST);

  const L=norm([-.62,.62,.52]);
  const place=(o,r)=>{const c=Math.cos(o.yaw),s=Math.sin(o.yaw),a=Math.cos(o.tilt),b=Math.sin(o.tilt),y=o.y+Math.abs(b)*r;
    // turn about the upright axis, then lean in the screen plane
    const z=o.size||1;return new Float32Array([a*c*z,b*c*z,-s*z,0,-b*z,a*z,0,0,a*s*z,b*s*z,c*z,0,o.x,y,o.z,1])};
  let vp;
  return{
    project(x,y,z){const m=vp,w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5,.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5]},
    draw(s,w,h,sway=0,intro=1,textBottom=null){
      const asp=w/h,tall=asp<1,wide=clamp((asp-1)/.75);
      const c=s.cam,up=sm(c.pitch,17,55),yaw=(c.yaw+sway*(1-up))*Math.PI/180,pi=c.pitch*Math.PI/180;
      const f=1/Math.tan(13*Math.PI/180),n=.5,F=120;
      let dist=c.dist*(tall?mix(1.35,mix(1.5,1,ramp(asp,.46,.9)),up):mix(1.12,1,wide)),sy=tall?mix(-.47,-.40,up):mix(-.40,-.47,up);
      const build=()=>{const T=[c.x,c.y,c.z],eye=[T[0]+dist*Math.sin(yaw)*Math.cos(pi),T[1]+dist*Math.sin(pi),T[2]+dist*Math.cos(yaw)*Math.cos(pi)];
        const P=new Float32Array([f/asp,0,0,0,0,f,0,0,0,-sy,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]);
        vp=mul(P,look(eye,T));return eye};
      let eye=build();
      if(textBottom!=null){
        // never let a piece or its label sit under the text: shrink the view if needed, then slide it down
        const g=s.king,tree=sm(s.p,.5,.62)*(1-sm(s.p,.8,.88)),labels=Math.max(sm(s.p,.17,.23)*(1-sm(s.p,.43,.48)),sm(s.p,.66,.72)*(1-sm(s.p,.79,.82)));
        const minTop=textBottom+16+labels*60,maxBottom=h-mix(mix(10,34,tree),44,sm(s.p,.83,.94));
        const edges=()=>[this.project(g.x,1.95,g.z)[1]*h,Math.max(this.project(g.x,0,g.z+.36)[1]*h,tree*this.project(0,0,2.6)[1]*h)];
        for(let pass=0;pass<3;pass++){
          const[a,b]=edges(),room=Math.max(120,maxBottom-minTop);
          if(b-a>room){dist*=(b-a)/room;eye=build()}
          const[a2,b2]=edges(),down=Math.max(minTop-a2,Math.min(0,maxBottom-b2));
          sy-=2*down/h;eye=build();
        }
      }
      const k={...s.king};k.yaw-=(1-intro)*.9;
      const list=[[king,place(k,.36),1]];s.pawns.forEach(o=>list.push([pawn,place(o,.262*o.size),0]));
      const E=5.6,fx=0,fz=sm(s.p,.83,.94)*1.2,sun=mul(new Float32Array([1/E,0,0,0,0,1/E,0,0,0,0,-1/9,0,0,0,-1,1]),look([fx+L[0]*9,L[1]*9,fz+L[2]*9],[fx,0,fz]));
      const pass=(q,flip)=>{for(const[m,M,wood]of list){gl.uniformMatrix4fv(q.u.uM,false,M);if(q.u.uWood)gl.uniform1f(q.u.uWood,wood);gl.uniform1f(q.u.uFlip,flip);gl.bindVertexArray(m.a);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)}};
      gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,S,S);gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(depth.o);gl.uniformMatrix4fv(depth.u.uVP,false,sun);pass(depth,1);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
      const A=[.9686,.9647,.9529],B=[.118,.278,.341];gl.clearColor(...A.map((v,i)=>mix(v,B[i],s.night)),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const common=q=>{gl.useProgram(q.o);gl.uniformMatrix4fv(q.u.uVP,false,vp);gl.uniformMatrix4fv(q.u.uSun,false,sun);gl.uniform3fv(q.u.uEye,eye);if(q.u.uL)gl.uniform3fv(q.u.uL,L);
        gl.uniform3f(q.u.uKing,k.x,0,k.z);gl.uniform1f(q.u.uWave,s.wave);gl.uniform1f(q.u.uNight,s.night)};
      common(body);pass(body,-1);gl.clear(gl.DEPTH_BUFFER_BIT);
      common(floor);
      gl.uniform3fv(floor.u.uFeet,[k.x,k.z,.36*(1-ramp(k.y,0,.2)),...s.pawns.flatMap(o=>[o.x,o.z,.255*o.size*(1-ramp(o.y,0,.1))])]);
      gl.uniform4fv(floor.u.uTr,LOOSE.flatMap((a,i)=>[a[0],a[1],s.pawns[i].x,s.pawns[i].z]));gl.uniform1f(floor.u.uTrail,s.trail);
      gl.uniform4fv(floor.u.uRun,LINES.flat());gl.uniform1f(floor.u.uPlan,s.plan);
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);
      common(body);pass(body,1);
    }};
}

/* ---------- scroll ---------- */
let view=null,W=0,H=0,cur=-1,goal=0,raf=0,born=0,sway=0,swayTo=0,last=0;
const top=()=>hero.getBoundingClientRect().top+scrollY-headerH(), run=()=>Math.max(1,hero.offsetHeight-stage.offsetHeight);
const show=(el,o,y)=>{el.style.opacity=o.toFixed(3);el.style.transform=`translate3d(0,${y.toFixed(1)}px,0)`;};
const lift=(p,a,b,c,d)=>{const i=a<0?1:sm(p,a,b),o=c>1?0:sm(p,c,d);return[i*(1-o),(1-i)*34-o*34]};

function text(p,s){
  const b=[lift(p,-1,0,.07,.13),[1,0],lift(p,.585,.645,.79,.835),lift(p,.895,.96,2,3)];
  b.forEach(([o,y],i)=>{const e=beats[i];show(e,i==1?(p>.12&&p<.48?1:0):o,y);e.inert=i==1?false:o<.5;e.style.pointerEvents=o<.5||i==1?'none':''});
  const l1=lift(p,.135,.185,.415,.46),l2=lift(p,.28,.33,.425,.47);show(lines[0],...l1);show(lines[1],...l2);
  stage.classList.toggle('is-dark',s.wave>.43);
  const scattered=sm(p,.17,.23)*(1-sm(p,.43,.48)),aligned=sm(p,.66,.72)*(1-sm(p,.79,.82));
  const pieces=[{...s.king,h:1.95},...s.pawns.map(o=>({...o,h:o.size*.98+.08}))];
  tags.forEach((e,i)=>{const o=i<4?Math.max(scattered,aligned):aligned;e.style.opacity=o.toFixed(3);
    if(o>0&&view){const c=pieces[i],q=!i?view.project(c.x,c.y+c.h,c.z):i<4?view.project(c.x+.42,c.y+.65,c.z):view.project(c.x,0,c.z+.3);e.style.transform=`translate(${(q[0]*W).toFixed(1)}px,${(q[1]*H).toFixed(1)}px)`}});
}
function paint(now){
  const s=scene(cur),t=clamp((now-born)/1300);
  // bottom edge of the message on screen, blended as one message gives way to the next
  const[m0,m1,m2,m3]=beats.map(b=>b.offsetTop+b.firstElementChild.offsetHeight);
  const textBottom=mix(mix(mix(m0,m1,sm(cur,.08,.18)),m2,sm(cur,.44,.56)),m3,sm(cur,.8,.9));
  if(view)view.draw(s,W,H,sway,1-(1-t)**4,textBottom);
  text(cur,s);return t<1;
}
function tick(now){
  raf=0;const dt=Math.min(400,now-last||16);last=now;
  goal=clamp((scrollY-top())/run());
  cur=cur<0?goal:mix(cur,goal,1-Math.exp(-dt/85));if(Math.abs(goal-cur)<2e-5)cur=goal;
  sway=mix(sway,swayTo,1-Math.exp(-dt/220));if(Math.abs(swayTo-sway)<.004)sway=swayTo;
  const more=paint(now);
  if(more||cur!=goal||sway!=swayTo)wake();
}
const wake=()=>{if(!raf&&!calm.matches)raf=requestAnimationFrame(tick)};
function size(){
  W=stage.clientWidth;H=calm.matches?innerHeight-headerH():stage.clientHeight;
  const d=Math.min(devicePixelRatio||1,2,Math.sqrt(5.2e6/(W*H)));      // cap the pixel count on very large screens
  cv.width=Math.round(W*d);cv.height=Math.round(H*d);
}
function stills(){
  $$('.beat canvas').forEach(e=>e.remove());stage.classList.remove('is-dark');
  [...beats,...lines].forEach(e=>{e.style.cssText='';e.inert=false});
  if(!view)return;
  [[0,0],[2,.775],[3,1]].forEach(([i,p])=>{const b=beats[i];H=b.clientHeight;W=b.clientWidth;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;
    view.draw(scene(p),W,H);const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.setAttribute('aria-hidden','true');c.getContext('2d').drawImage(cv,0,0);b.prepend(c)});
}
function layout(){
  root.classList.toggle('still',calm.matches);
  if(calm.matches){cancelAnimationFrame(raf);raf=0;stills()}else{$$('.beat canvas').forEach(e=>e.remove());size();cur=cur<0?-1:cur;last=0;if(born)tick(performance.now())}
}

try{R3={k:kingMesh(),p:pawnMesh()};view=boot()||null}catch(e){console.error(e)}
root.classList.toggle('nogl',!view);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();view=null;root.classList.add('nogl')},{signal});
cv.addEventListener('webglcontextrestored',()=>{view=boot()||null;root.classList.toggle('nogl',!view);layout()},{signal});
born=performance.now();layout();
addEventListener('scroll',wake,{passive:true,signal});
const resize=new ResizeObserver(()=>{if(calm.matches?innerWidth!=W:(stage.clientWidth!=W||stage.clientHeight!=H))layout()});resize.observe(stage);
calm.addEventListener('change',layout,{signal});
if(matchMedia('(hover:hover)').matches)stage.addEventListener('pointermove',e=>{swayTo=(e.clientX/innerWidth-.5)*-5;wake()},{signal});
return()=>{off.abort();resize.disconnect();cancelAnimationFrame(raf);raf=-1;$$('.beat canvas').forEach(e=>e.remove())};
}
