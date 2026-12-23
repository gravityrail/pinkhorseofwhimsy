(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const{hypot:gn,max:Dt,min:Kn,sin:$u,cos:Ju,abs:us,sqrt:bp}=Math,vp=(i,e,t,n,s,a)=>{const r=us(i)-n,o=us(e)-s,l=us(t)-a;return gn(Dt(r,0),Dt(o,0),Dt(l,0))+Kn(Dt(r,o,l),0)},Ko=(i,e,t,n,s)=>{if(e-=i.x,t-=i.y,n-=i.z,i.yaw){const a=i._c,r=i._s,o=e*a-n*r;n=e*r+n*a,e=o}if(i.pitch){const a=i._pc,r=i._ps,o=t*a+n*r;n=-t*r+n*a,t=o}s[0]=e,s[1]=t,s[2]=n},jt=[0,0,0],xp={box:(i,e,t,n)=>{Ko(i,e,t,n,jt);const s=i.r||0;return vp(jt[0],jt[1],jt[2],i.w-s,i.h-s,i.d-s)-s},drum:(i,e,t,n)=>{Ko(i,e,t,n,jt);const s=Kn(1,Dt(0,(jt[1]+i.h)/(2*i.h))),a=i.r2?i.r2+(i.r-i.r2)*s:i.r,r=gn(jt[0],jt[2])-a,o=us(jt[1])-i.h;return Kn(Dt(r,o),0)+gn(Dt(r,0),Dt(o,0))},rod:(i,e,t,n)=>{const{a:s,b:a}=i,r=a[0]-s[0],o=a[1]-s[1],l=a[2]-s[2],c=Kn(1,Dt(0,((e-s[0])*r+(t-s[1])*o+(n-s[2])*l)/(r*r+o*o+l*l)));return gn(e-s[0]-r*c,t-s[1]-o*c,n-s[2]-l*c)-(i.r+((i.r2??i.r)-i.r)*c)},ball:(i,e,t,n)=>{const s=i.sy||1;return(gn(e-i.x,(t-i.y)/s,n-i.z)-i.r)*Kn(1,s)},pipe:(i,e,t,n)=>{Ko(i,e,t,n,jt);const s=gn(jt[0],jt[1]),a=(jt[2]+i.d)/(2*i.d),r=i.r2?i.r2+(i.r-i.r2)*Kn(1,Dt(0,a)):i.r,o=us(s-r-i.w/2)-i.w/2,l=us(jt[2])-i.d,c=Kn(Dt(o,l),0)+gn(Dt(o,0),Dt(l,0));if(!i.back)return c;const h=s-r-i.w,u=us(jt[2]+i.d)-i.w,f=Kn(Dt(h,u),0)+gn(Dt(h,0),Dt(u,0));return Kn(c,f)}};function Bd(i){return i.yaw&&(i._c=Ju(i.yaw),i._s=$u(i.yaw)),i.pitch&&(i._pc=Ju(i.pitch),i._ps=$u(i.pitch)),i.k==="rod"?(i.x=(i.a[0]+i.b[0])/2,i.y=(i.a[1]+i.b[1])/2,i.z=(i.a[2]+i.b[2])/2,i.R=gn(i.b[0]-i.a[0],i.b[1]-i.a[1],i.b[2]-i.a[2])/2+Dt(i.r,i.r2||0)):i.R=i.k==="box"?gn(i.w,i.h,i.d):i.k==="drum"?gn(Dt(i.r,i.r2||0),i.h):i.k==="pipe"?gn(Dt(i.r,i.r2||0)+i.w,i.d):i.r*Dt(1,i.sy||1),i.dist=xp[i.k],i}function wi(i,e,t,n,s=[]){const r=i.dist;let o=r(i,e+.02,t,n)-r(i,e-.02,t,n),l=r(i,e,t+.02,n)-r(i,e,t-.02,n),c=r(i,e,t,n+.02)-r(i,e,t,n-.02);const h=bp(o*o+l*l+c*c)||1;return s[0]=o/h,s[1]=l/h,s[2]=c/h,s}function _p(i,e,t,n,s=3){let a=s;for(const r of i){if(r.off)continue;gn(e-r.x,t-r.y,n-r.z)-r.R<a&&(a=Kn(a,r.dist(r,e,t,n)))}return a}const ma=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295};function cn(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,a=e-n,r=s*s*(3-2*s),o=a*a*(3-2*a),l=ma(t,n),c=ma(t+1,n),h=ma(t,n+1),u=ma(t+1,n+1);return(l+(c-l)*r+(h-l)*o+(l-c-h+u)*r*o)*2-1}const Mi=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},{hypot:rt,sin:Kt,cos:Ii,min:Fn,max:Sn,abs:Mr,atan2:Ni}=Math,sn=(i,e=0,t=1)=>Sn(e,Fn(t,i)),_n=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),$o=i=>Ni(Kt(i),Ii(i)),Hd={radius:.5,eye:1.15,crouchEye:.72,walk:5,run:9,stalk:2.1,climb:4.6,gravity:24,hop:7.5,highJump:13.5,chargeTime:.75,holdForPounce:.18,pounceOut:[8.5,15.5],pounceUp:[6.2,10.6],action:.55,sight:7,sightBack:11,swipeTime:.42,swipeReach:2.7,lives:9,owlStare:3.4,owlWarn:1.7,owlDive:1.5,owlWindow:.55};function Gd(i,e=7){const t=Hd,n=Mi(e),s=[],a=(b,K={})=>s.push({type:b,...K}),r={x:i.start.x,y:i.start.y,z:i.start.z,vx:0,vy:0,vz:0,yaw:i.start.yaw,pitch:0,eye:t.eye,grounded:!0,floor:null,climbing:null,charge:0,holding:!1,pouncing:0,stalking:!1,air:0,stride:0,speed:0,lives:t.lives,hurt:0,swipe:0,paw:1,noise:0,grass:0,hidden:!1},o={time:0,freed:0,vine:0,dusk:0,won:!1,sight:t.sight,sighting:!1,caught:0,moths:0,exposed:0,repelled:0,finale:!1,safe:0,seen:{}},l=new Set,c=(b,K)=>Math.round(b)+","+Math.round(K),h=(b,K)=>l.has(c(b,K))?.1:i.grassAt(b,K),u=i.brush.map(b=>({...b,y:i.ground(b.x,b.z)>b.y-.5?i.ground(b.x,b.z)+b.r*.6:b.y,hp:b.hp,max:b.hp,shake:0})),f=i.jars.map(b=>({...b,vx:0,vy:0,vz:0,spin:0,free:!1,shake:0,here:b.how!=="thief"})),d=[0,0,0],g=[];let _=0,m=1e9,p=0;const y=(b,K,D,ve,ue=[])=>{ue.length=0;for(const se of i.solids)rt(b-se.x,K-se.y,D-se.z)-se.R<ve&&ue.push(se);return ue},x=i.squirrels.map(([b,K],D)=>({id:"s"+D,kind:"squirrel",x:b,y:i.ground(b,K),z:K,yaw:n()*6,speed:0,state:"rest",t:1+n()*3,nut:!1,goal:null,up:0,gone:!1,solid:[],look:0})),v={id:"thief",kind:"squirrel",x:i.hides[0].x,y:i.hides[0].y,z:i.hides[0].z,yaw:0,speed:0,state:"hide",at:0,found:0,t:4,jar:!0,inside:!0,gone:!1,solid:[]},A=i.moths.map(([b,K,D],ve)=>({id:"m"+ve,kind:"moth",hx:b,hy:Math.max(K,i.ground(b,D)+1),hz:D,x:b,y:K,z:D,a:n()*6,gone:!1})),S={id:"owl",kind:"owl",x:i.owl.x,y:i.owl.high,z:i.owl.z-i.owl.ring,yaw:0,pitch:0,bank:0,flap:1,state:"circle",a:0,t:6,from:[0,0,0],to:[0,0,0],awake:!1,gone:!1},E=[...x,v,A,S].flat(),P=()=>[-Kt(r.yaw),-Ii(r.yaw)],M=()=>{for(let b=1.6;b<7;b+=.7)for(const K of g)if(!K.off&&K.dist(K,r.x,r.y+b,r.z)<.1)return!0;return!1};function w(b){if(r.hurt>0||o.won)return;r.lives--,r.hurt=1.6,a("hurt",{why:b,lives:r.lives});const[K,D]=P();r.vx=-K*6,r.vz=-D*6,r.vy=5,r.climbing=null,r.lives<=0&&(r.lives=t.lives,L("sleep"))}function L(b){const K=i.safe[o.safe];r.x=K[0],r.z=K[2],r.y=Math.max(K[1],i.ground(K[0],K[2]))+.3,r.vx=r.vy=r.vz=0,r.climbing=null,r.hurt=2,o.exposed=0,S.state!=="circle"&&(S.state="circle",S.t=10),a(b)}function I(b,K){const[D,ve]=P(),ue=t.pounceOut[0]+(t.pounceOut[1]-t.pounceOut[0])*b,se=t.pounceUp[0]+(t.pounceUp[1]-t.pounceUp[0])*b,B=sn(r.pitch,-.5,.7);r.climbing?(r.vx=r.climbing.n[0]*7+D*5,r.vz=r.climbing.n[2]*7+ve*5,r.vy=7+4*b,r.climbing=null):(r.vx=D*ue,r.vz=ve*ue,r.vy=se+B*3),r.from=r.floorOf,r.grounded=!1,r.pouncing=1,r.air=0,r.charge=0,r.holding=!1,r.noClimb=.25,a("pounce",{charge:b,action:K})}function F(){r.swipe>0||(r.swipe=t.swipeTime,r.paw=-r.paw,r.struck=!1,a("swipe",{paw:r.paw}))}const G=(b,K,D)=>{for(let ve=.15;ve<.8;ve+=.08){const ue=r.x+(b-r.x)*ve,se=r.y+.8+(K-r.y-.8)*ve,B=r.z+(D-r.z)*ve;for(const ye of g)if(!ye.off&&ye.dist(ye,ue,se,B)<0)return!1}return!0};function H(){const[b,K]=P(),D=r.y+.8,ve=(B,ye,ce,Le=0)=>{const De=B-r.x,ke=ce-r.z,C=rt(De,ke);return C<t.swipeReach+Le&&Mr(ye-D)<2+Le&&(C<1+Le*.7||(De*b+ke*K)/C>.35)};let ue=!1;for(const B of u)B.hp>0&&ve(B.x,B.y,B.z,B.r)&&(B.hp--,B.shake=1,ue=!0,a(B.hp?"tear":"cleared",{x:B.x,y:B.y,z:B.z,id:B.id,r:B.r}));for(const B of f)if(!B.free&&B.here&&ve(B.x,B.y,B.z,.7)&&G(B.x,B.y,B.z))if(ue=!0,B.shake=1,B.how==="fall"){const ye=rt(B.x-r.x,B.z-r.z)||1;B.vx+=(b*.6+(B.x-r.x)/ye*.4)*6,B.vz+=(K*.6+(B.z-r.z)/ye*.4)*6,B.spin+=5,a("clink",B)}else B.how==="queen"&&o.repelled<3?a("sealed",B):--B.hp<=0?j(B):a("clink",B);for(const B of E)!B.gone&&B.kind!=="owl"&&!B.inside&&ve(B.x,B.y+.4,B.z,.5)&&(ue=!0,B.kind==="moth"?V(B):ee(B));if(v.inside&&v.state==="hide"&&o.freed>=0){const B=i.hides.findIndex(ye=>rt(ye.x-r.x,ye.z-r.z)<7.2&&ve(ye.x,i.ground(ye.x,ye.z)+ye.y*.5,ye.z,3.6));B>=0&&(ue=!0,B===v.at?Re():a("empty",{x:i.hides[B].x,y:i.ground(i.hides[B].x,i.hides[B].z)+i.hides[B].y,z:i.hides[B].z,tx:v.x,tz:v.z}))}let se=0;for(let B=.7;B<=2.7;B+=.7)for(let ye=-.7;ye<=.71;ye+=.35){const ce=Ii(ye),Le=Kt(ye),De=r.x+(b*ce-K*Le)*B,ke=r.z+(K*ce+b*Le)*B;i.grassAt(De,ke)>.5&&!l.has(c(De,ke))&&r.y<i.ground(De,ke)+1.2&&(l.add(c(De,ke)),se++)}if(se&&a("mow",{x:r.x+b*1.7,y:r.y,z:r.z+K*1.7,cut:se}),!ue){for(const B of g)if(!B.off&&B.dist(B,r.x+b*1.4,D,r.z+K*1.4)<.25){a("scratch",{tag:B.tag,x:r.x+b*1.3,y:D,z:r.z+K*1.3});break}}}function V(b){b.gone=!0,o.moths++,o.sight=Fn(t.sight,o.sight+2),a("moth",{x:b.x,y:b.y,z:b.z,count:o.moths,of:A.length})}function ee(b){if(b===v){b.state==="run"&&Ge();return}if(b.state==="dazed")return;b.state="dazed",b.t=2.6,b.speed=0,o.caught++;const K=b.nut;b.nut=!1,o.sight=Fn(t.sight,o.sight+(K?7:3)),a("caught",{x:b.x,y:b.y,z:b.z,count:o.caught,nut:K})}function j(b){if(!b.free){if(b.free=!0,b.how==="queen"){o.won=!0,a("win",b);return}o.freed++,a("freed",{...b,count:o.freed}),o.freed===1&&(S.awake=!0,S.t=9),o.freed===3&&a("vine")}}function he(b,K){if(b.shake=Sn(0,b.shake-K*3),b.free||!b.here||b.how!=="fall")return;b.vy-=t.gravity*K;const D=Math.exp(-K*(b.vy<-2?.1:2.6));b.vx*=D,b.vz*=D;const ve=-b.vy;b.x+=b.vx*K,b.y+=b.vy*K,b.z+=b.vz*K,b.tilt=sn((b.tilt||0)+(b.vy<-3?K*5:-K*4),0,3);const ue=i.ground(b.x,b.z)+.55;let se=!1;b.y<ue&&(b.y=ue,se=!0);for(const B of i.solids)if(rt(b.x-B.x,b.y-B.y,b.z-B.z)-B.R<.6){const ye=B.dist(B,b.x,b.y,b.z);if(ye<.55)if(wi(B,b.x,b.y,b.z,d),b.x+=d[0]*(.55-ye),b.y+=d[1]*(.55-ye),b.z+=d[2]*(.55-ye),d[1]>.5)se=!0;else{const ce=b.vx*d[0]+b.vz*d[2];ce<0&&(b.vx-=ce*d[0],b.vz-=ce*d[2])}}se&&(ve>7&&j(b),b.vy=Sn(0,b.vy))}const pe=b=>i.ground(b.x,b.z)+b.y;function Re(){v.found++,v.inside=!1,v.state="run",v.t=0;const b=i.hides.length;let K;do K=Math.floor(n()*b);while(K===v.at);const D=i.hides[v.at],ve=Ni(r.x-D.x,r.z-D.z)+(n()<.5?1.7:-1.7);v.x=D.x+Kt(ve)*5,v.z=D.z+Ii(ve)*5,v.y=i.ground(v.x,v.z),v.next=K,a("flush",{count:v.found,x:v.x,y:v.y,z:v.z}),v.found>=3&&Ge()}function Ge(){if(!v.jar)return;v.jar=!1;const b=f.find(D=>D.how==="thief");b.here=!0;const K=Ni(v.x-r.x,v.z-r.z);for(let D=0;D<24;D++){const ve=K+(D%2?1:-1)*D*.13,ue=2.6+(D>>3)*.8;if(b.x=r.x+Kt(ve)*ue,b.z=r.z+Ii(ve)*ue,b.y=i.ground(b.x,b.z)+.6,!i.solids.some(se=>se.dist(se,b.x,b.y,b.z)<.8||se.dist(se,(b.x+r.x)/2,b.y+.2,(b.z+r.z)/2)<.2))break}v.inside=!1,v.state="flee",v.goal=null,a("dropped",{x:b.x,y:b.y,z:b.z})}function st(b,K){if(b.state==="hide"){const D=i.hides[b.at];b.x=D.x,b.z=D.z,b.y=pe(D),b.speed=0,(b.t-=K)<0&&(b.t=4+n()*3,rt(r.x-b.x,r.z-b.z)<22&&a("rustle",{x:b.x,y:b.y,z:b.z}));return}if(b.state==="run"){const D=i.hides[b.next];dt(b,D.x,D.z,11.5,K)<5.5&&(b.at=b.next,b.state="hide",b.inside=!0,b.t=3,a("hid"));return}et(b,K)}function dt(b,K,D,ve,ue){const se=K-b.x,B=D-b.z,ye=rt(se,B)||1,ce=Ni(-se,-B)+Kt(o.time*3+b.x)*.12*Fn(1,ye/6);b.yaw+=sn($o(ce-b.yaw),-9*ue,9*ue),b.speed=_n(b.speed,ve,6,ue),b.x-=Kt(b.yaw)*b.speed*ue,b.z-=Ii(b.yaw)*b.speed*ue,(b.look=(b.look||0)-ue)<=0&&(b.look=.4,y(b.x,i.ground(b.x,b.z)+.5,b.z,6,b.solid));const Le=i.ground(b.x,b.z)+.5;if(b.want=(b.want||0)+ve*ue,b.want>5&&(b.over=rt(b.x-(b.ox??1e9),b.z-(b.oz??1e9))<2?1.6:0,b.want=0,b.ox=b.x,b.oz=b.z),b.over>0){b.over-=ue;let De=0;for(;De<9&&b.solid.some(ke=>ke.dist(ke,b.x,Le-.3+De,b.z)<.1);)De+=.4;return De>0&&b.over<.3&&(b.over=.3),b.y+=sn(i.ground(b.x,b.z)+De-b.y,-14*ue,14*ue),ye}for(const De of b.solid){const ke=De.dist(De,b.x,Le,b.z);if(ke<.55){wi(De,b.x,Le,b.z,d);const C=rt(d[0],d[2]);if(C>.2){b.x+=d[0]/C*(.55-ke),b.z+=d[2]/C*(.55-ke);const T=d[0]*B-d[2]*se>0?1:-1;b.x+=d[2]/C*T*ve*.5*ue,b.z-=d[0]/C*T*ve*.5*ue}}}return b.y=i.ground(b.x,b.z),ye}function et(b,K){const D=rt(r.x-b.x,r.z-b.z),ve=Mr(r.y-b.y),ue=r.noise*(b.state==="watch"?1.2:1),se=!b.gone&&ve<9&&(D<ue*.55||r.pouncing&&D<3);if(b.t-=K,b.state==="dazed"){b.t<0&&(b.state="flee",b.goal=null);return}if(b.state==="flee"){if(!b.goal){let ye=1e9;for(const ce of i.bolts){const Le=rt(ce.x-b.x,ce.z-b.z)-ce.r*2+(rt(ce.x-r.x,ce.z-r.z)<9?25:0);Le<ye&&(ye=Le,b.goal=ce)}}const B=b.goal;dt(b,B.x,B.z,12.5,K)<B.r+1.1&&(b.state="climb",b.up=0,a("scurry",{x:b.x,y:b.y,z:b.z}));return}if(b.state==="climb"){b.up+=9*K,b.y=i.ground(b.x,b.z)+b.up,b.speed=9,b.up>16&&(b.gone=!0,b.state="away",b.t=14+n()*8);return}if(b.state==="away"){b.t<0&&b!==v&&rt(r.x-b.x,r.z-b.z)>12&&(b.gone=!1,b.state="down");return}if(b.state==="down"){b.up-=6*K,b.speed=6,b.y=i.ground(b.x,b.z)+Sn(0,b.up),b.up<=0&&(b.state="rest",b.t=1);return}if(se){b.state="flee",b.goal=null,b.nut=b.nut&&n()<.5,a("alarm",{x:b.x,y:b.y,z:b.z});return}if(D<ue&&b.state!=="watch"&&ve<9&&(b.state="watch",b.t=1.6,a("notice",{x:b.x,y:b.y,z:b.z})),b.state==="watch"){b.speed=_n(b.speed,0,10,K),b.t<0&&(b.state="rest");return}if(b.state==="rest"||b.state==="gather"){if(b.speed=_n(b.speed,0,9,K),b.t<0){b.state==="gather"&&(b.nut=!0);let B;b.nut?(B=i.bolts[Math.floor(n()*2)],b.goal=[B.x,B.z,B.r+1.6]):(B=i.nuts[Math.floor(n()*i.nuts.length)],b.goal=[B[0]+n()*3,B[1]+n()*3,1]),b.state="go",b.t=14}return}b.state==="go"&&(dt(b,b.goal[0],b.goal[1],b.nut?5.4:4.4,K)<b.goal[2]||b.t<0)&&(b.nut?(b.nut=!1,b.state="rest",a("stash",{x:b.x,y:b.y,z:b.z})):b.state="gather",b.t=2.2+n()*3)}function J(b,K){const D=b.x,ve=b.y,ue=b.z;b.t-=K;const se=o.finale&&!o.won,B=se?i.crown.y+15:i.owl.high,ye=se?17:i.owl.ring,ce=se?i.crown.x:i.owl.x,Le=se?i.crown.z:i.owl.z;if(b.state==="circle"){b.a+=K*.32*(se?1.6:1);const De=ce+Kt(b.a)*ye,ke=Le+Ii(b.a)*ye,C=1-Math.exp(-K*.9);b.x+=(De-b.x)*C,b.y+=(B+Kt(o.time*.5)*2-b.y)*C,b.z+=(ke-b.z)*C,b.flap=_n(b.flap,Kt(o.time*.7)>.2?1:.1,2,K);const T=se||i.owl.inLawn(r.x,r.z)<1&&r.y<14,k=b.awake&&T&&!r.hidden&&r.hurt<=0;o.exposed=k&&b.t<0?o.exposed+K:Sn(0,o.exposed-K*2),o.exposed>(se?1.6:t.owlStare)&&(b.state="warn",b.t=t.owlWarn,o.exposed=0,a("screech",{x:b.x,y:b.y,z:b.z}))}else if(b.state==="warn"){if(b.flap=1,b.y+=K*1.5,!se&&r.hidden&&b.t<.3){b.state="circle",b.t=5,a("lost");return}b.t<0&&(b.state="dive",b.t=0,b.from=[b.x,b.y,b.z],b.to=[r.x,r.y+.9,r.z],a("dive",{x:b.x,y:b.y,z:b.z}))}else if(b.state==="dive"){b.t+=K*2;const De=sn(b.t/t.owlDive),ke=1-Math.exp(-K*7);De<.72&&(se||!r.hidden)&&(b.to[0]+=(r.x-b.to[0])*ke,b.to[1]+=(r.y+.9-b.to[1])*ke,b.to[2]+=(r.z-b.to[2])*ke);const C=De*De*(2-De);b.x=b.from[0]+(b.to[0]-b.from[0])*C,b.z=b.from[2]+(b.to[2]-b.from[2])*C,b.y=b.from[1]+(b.to[1]-b.from[1])*(1-(1-De)*(1-De*.6)),b.flap=De>.8?1:0;const T=t.owlDive-b.t,k=rt(b.x-r.x,b.z-r.z);if(T<t.owlWindow&&k<7&&r.swipe>t.swipeTime*.3){const[W,Q]=P();if((b.x-r.x)*W+(b.z-r.z)*Q>-1.2){b.state="away",b.t=3,b.vx=(b.x-r.x)/(k||1)*9,b.vz=(b.z-r.z)/(k||1)*9,se&&o.repelled++,a("repelled",{x:b.x,y:b.y,z:b.z,count:o.repelled}),o.repelled===3&&se&&(b.t=30,a("beaten"));return}}De>=1&&(k<1.9&&Mr(b.y-r.y)<2.4&&(se||!r.hidden)&&r.hurt<=0?w("owl"):a("missed"),b.state="away",b.t=2.6,b.vx=(b.to[0]-b.from[0])*.4,b.vz=(b.to[2]-b.from[2])*.4)}else if(b.state==="away"){b.flap=1;const De=rt(b.vx,b.vz)||1,ke=Fn(1,11/De);b.x+=b.vx*ke*K,b.z+=b.vz*ke*K,b.y+=8.5*K,b.y=Fn(b.y,B+14),b.t<0&&(b.state="circle",b.t=se?1.6:11,b.a=Ni(b.x-ce,b.z-Le),(o.won||o.repelled>=3)&&(b.gone=!0))}if(K){const De=(b.x-D)/K,ke=(b.y-ve)/K,C=(b.z-ue)/K,T=rt(De,C);if(b.state==="warn"){const k=Ni(-(r.x-b.x),-(r.z-b.z)),W=$o(k-b.yaw);b.yaw+=W*Fn(1,K*4)}else if(T>.5){const k=$o(Ni(-De,-C)-b.yaw);b.yaw+=k*Fn(1,K*5),b.bank=_n(b.bank,sn(k*2,-.7,.7),4,K)}b.pitch=_n(b.pitch,sn(Ni(ke,Sn(T,4)),-1,.7),6,K)}}function ne(b,K){b.a+=K;const D=b.a;b.x=b.hx+Kt(D*.7)*1+Kt(D*2.3)*.3,b.z=b.hz+Ii(D*.55)*1+Kt(D*1.9)*.3,b.y=b.hy+Kt(D*1.3)*.35+Kt(D*3.1)*.12}function Te(b,K){var ke;o.time+=b,r.yaw=K.yaw,r.pitch=K.pitch,r.hurt=Sn(0,r.hurt-b),r.noClimb=Sn(0,(r.noClimb||0)-b),_-=b,(_<=0||rt(r.x-m,r.z-p)>2)&&(y(r.x,r.y,r.z,8,g),_=.25,m=r.x,p=r.z);const[D,ve]=P(),ue=-ve,se=D,B=Sn(1,rt(K.mx,K.my)),ye=K.mx/B,ce=K.my/B;if(r.stalking=!!K.stalk,K.sight&&(o.sighting=!o.sighting&&o.sight>.6,a(o.sighting?"sight":"sightEnd")),o.sighting?(o.sight-=b,o.sight<=0&&(o.sight=0,o.sighting=!1,a("sightEnd"))):o.sight=Fn(t.sight,o.sight+b*t.sight/t.sightBack),K.jump&&(r.grounded||r.climbing||r.holding))r.holding=!0,r.held=(r.held||0)+b,r.charge=sn((r.held-.08)/t.chargeTime);else if(r.holding){const C=r.charge,T=r.held;r.holding=!1,r.held=0,r.charge=0,(r.grounded||r.climbing||r.air<.15)&&(ce>.3||r.climbing?T>=t.holdForPounce||r.climbing?I(C,!1):(r.vy=t.hop,r.vx=D*7,r.vz=ve*7,r.grounded=!1,r.air=0,a("jump",{charge:0})):(r.vy=t.hop+(t.highJump-t.hop)*C,r.grounded=!1,r.air=0,a("jump",{charge:C})))}else r.held=0;K.pounce&&(r.grounded||r.climbing||r.air<.12)&&!r.pouncing&&I(t.action,!0),K.swipe&&F(),r.swipe>0&&(r.swipe-=b,!r.struck&&r.swipe<t.swipeTime*.62&&(r.struck=!0,H()));const Le=h(r.x,r.z),De=r.y<i.ground(r.x,r.z)+.6?Le:0;if(r.grass=De,r.climbing){const C=r.climbing.s,T=C.dist(C,r.x,r.y+.55,r.z);wi(C,r.x,r.y+.55,r.z,d);const k=rt(d[0],d[2])||1;r.climbing.n=[d[0]/k,0,d[2]/k];const W=ce>0&&!Ne(C,r.x-d[0]*.5,r.y+.75,r.z-d[2]*.5)&&C.dist(C,r.x-d[0]*.6,r.y+1.05,r.z-d[2]*.6)<.35,Q=W?0:ce*t.climb,Y=(W&&!ye?((ke=i.edge)==null?void 0:ke.call(i,r))||0:ye)*t.climb*.7,me=-d[2]/k,re=d[0]/k,we=me*ue+re*se>0?1:-1;r.vx=me*Y*we,r.vz=re*Y*we,r.vy=Q;const Ee=r.x,$=r.y,te=r.z;r.x+=r.vx*b-d[0]/k*(T-.5),r.z+=r.vz*b-d[2]/k*(T-.5),r.y+=Q*b,r.stride+=rt(Q,Y)*b,r.speed=rt(Q,Y),r.noise=3;const xe=C.dist(C,r.x-d[0]*.6,r.y+1.05,r.z-d[2]*.6)>.35;Q>0&&xe?(r.climbing=null,r.vy=8.2,r.vx=-d[0]/k*4.6,r.vz=-d[2]/k*4.6,r.mantle=.5,r.noClimb=.4,r.grounded=!1,r.air=0,a("mantle")):Ne(C,r.x-d[0]*.5,r.y+.55,r.z-d[2]*.5)||(Q>0&&!Ne(C,r.x-d[0]*.5,r.y+.3,r.z-d[2]*.5)&&(r.y=$),r.x=Ee,r.z=te,Ne(C,r.x-d[0]*.5,r.y+.55,r.z-d[2]*.5)||(r.y=$,(ce<0||!Ne(C,r.x-d[0]*.5,r.y+.55,r.z-d[2]*.5))&&(r.climbing=null)));const fe=i.ground(r.x,r.z);r.climbing&&ce<0&&r.y<=fe+.02&&(r.y=fe,r.climbing=null);for(const ie of g)if(ie!==C&&!ie.off&&r.climbing){if(W&&ie.dist(ie,r.x,r.y,r.z)<.3&&wi(ie,r.x,r.y,r.z,d)!==0&&d[1]>.5){r.climbing=null,r.noClimb=.6,r.vy=0;const U=rt(r.vx,r.vz)||1;r.vx=r.vx/U*3,r.vz=r.vz/U*3,a("mantle");break}const Ae=ie.dist(ie,r.x,r.y+.55,r.z);Ae<.42&&(wi(ie,r.x,r.y+.55,r.z,d),r.x+=d[0]*(.42-Ae),r.y+=d[1]*(.42-Ae),r.z+=d[2]*(.42-Ae),d[1]>.55&&(ce<0||W||r.y>ie.y)&&(r.climbing=null,r.noClimb=.5,r.vy=2))}r.grounded=!1}else{const C=r.holding?1.6:r.stalking?t.stalk:K.run?t.run:t.walk,T=1-sn(De-1.2,0,1.2)*.16,k=(D*ce+ue*ye)*C*T,W=(ve*ce+se*ye)*C*T;if(r.grounded)r.vx=_n(r.vx,k,11,b),r.vz=_n(r.vz,W,11,b);else{const $=r.pouncing||r.mantle>0?.7:3.2;r.vx=_n(r.vx,rt(k,W)>.5?k*(r.pouncing?1.4:1):r.vx,$,b),r.vz=_n(r.vz,rt(k,W)>.5?W*(r.pouncing?1.4:1):r.vz,$,b)}r.mantle=Sn(0,(r.mantle||0)-b);const Q=r.grounded,Y=r.vy;r.vy-=t.gravity*b,r.vy<-26&&(r.vy=-26),r.x+=r.vx*b,r.y+=r.vy*b,r.z+=r.vz*b,r.x=sn(r.x,-i.limit,i.limit),r.z=sn(r.z,-i.limit,i.limit);let me=null,re=null,we=1;const Ee=i.ground(r.x,r.z);(r.y<=Ee||Q&&r.vy<=0&&r.y<Ee+.28)&&(r.y=Ee,r.vy=0,me={tag:De>.9?"grass":"soil"});for(let $=0;$<2;$++)for(const te of g)if(!te.off){for(const xe of[t.radius,t.radius+.5]){const fe=te.dist(te,r.x,r.y+xe,r.z),ie=xe>t.radius?.42:t.radius;if(fe<ie){wi(te,r.x,r.y+xe,r.z,d);const Ae=ie-fe;if(d[1]>.62&&xe===t.radius)r.y+=Ae/d[1],r.vy<0&&(r.vy=0),me=te;else{r.x+=d[0]*Ae,r.y+=d[1]*Ae,r.z+=d[2]*Ae;const U=r.vx*d[0]+r.vy*d[1]+r.vz*d[2];U<0&&(r.vx-=d[0]*U,r.vy-=d[1]*U,r.vz-=d[2]*U)}}fe<ie+.16&&te.climb&&(wi(te,r.x,r.y+xe,r.z,d),Mr(d[1])<.55&&d[0]*D+d[2]*ve<-.45&&fe<we&&(re=te,we=fe))}if(Q&&!me&&r.vy<=0&&te.dist(te,r.x,r.y+t.radius-.22,r.z)<t.radius){const xe=te.dist(te,r.x,r.y+t.radius,r.z);wi(te,r.x,r.y+t.radius,r.z,d),d[1]>.62&&(r.y-=(xe-t.radius)/d[1],r.vy=0,me=te)}}for(const $ of u)if($.hp>0){const te=r.x-$.x,xe=r.y+.5-$.y,fe=r.z-$.z,ie=rt(te,xe,fe)||1,Ae=$.r+.4;if(ie<Ae){const U=rt(te,fe)||1;r.x+=te/U*(Ae-ie),r.z+=fe/U*(Ae-ie),o.seen[$.id]||(o.seen[$.id]=1,a("blocked",{id:$.id}))}}if(me&&(r.floorOf=me),!me&&r.pouncing&&r.air>.2){for(const $ of g)if($.prop==="limb"&&$!==r.from){const[te,xe,fe]=$.a,ie=$.b[0]-te,Ae=$.b[2]-fe,U=((r.x-te)*ie+(r.z-fe)*Ae)/(ie*ie+Ae*Ae);if(U<0||U>1)continue;const oe=te+ie*U,de=fe+Ae*U,Me=xe+($.b[1]-xe)*U+$.r+($.r2-$.r)*U;if(rt(oe-r.x,de-r.z)<2.4&&r.y>Me-.3&&r.y<Me+6){const Z=Math.exp(-b*14);r.vx=r.vx*Z+(oe-r.x)*5*(1-Z),r.vz=r.vz*Z+(de-r.z)*5*(1-Z);break}}}if((me==null?void 0:me.prop)==="limb"&&r.vy<=0){const[$,,te]=me.a,xe=me.b[0]-$,fe=me.b[2]-te,ie=sn(((r.x-$)*xe+(r.z-te)*fe)/(xe*xe+fe*fe),0,.97),Ae=1-Math.exp(-b*10);r.x+=($+xe*ie-r.x)*Ae,r.z+=(te+fe*ie-r.z)*Ae}me?(Q||(a("land",{tag:me.tag,hard:sn(-Y/18),pounce:!!r.pouncing}),r.landed=sn(-Y/14),r.pouncing=0),r.grounded=!0,r.air=0,r.floor=me.tag):(r.grounded=!1,r.air+=b),re&&ce>.35&&!r.noClimb&&!r.holding&&Ne(re,r.x,r.y+.8,r.z)&&(r.climbing={s:re,n:[0,0,0]},r.vx=r.vy=r.vz=0,r.pouncing=0,a("climb",{tag:re.tag})),r.canClimb=!!re&&Ne(re,r.x,r.y+.8,r.z),r.speed=rt(r.vx,r.vz),r.grounded&&(r.stride+=r.speed*b),r.noise=r.grounded?r.speed<.4?2.4:r.stalking?3.6:r.speed<6?8:13:6,De>1.2&&r.noise<9&&(r.noise*=.72)}if(r.climbing&&(r.canClimb=!0),r.landed&&(r.landed=Sn(0,r.landed-b*4)),r.eye=_n(r.eye,r.holding?t.crouchEye-r.charge*.12:r.stalking?t.crouchEye:t.eye,12,b),r.y<i.ground(r.x,r.z)-3&&L("rescue"),r.hidden=De>1.25&&!r.pouncing||M(),r.pouncing||r.landed>.3){const C=r.x+D*.9,T=r.y+.6,k=r.z+ve*.9;for(const W of E)!W.gone&&!W.inside&&W.kind!=="owl"&&rt(W.x-C,(W.y+.3-T)*.7,W.z-k)<1.75&&(W.kind==="moth"?V(W):ee(W))}for(const C of u)C.shake=Sn(0,C.shake-b*3);for(const C of f)he(C,b);for(const C of x)et(C,b);v.gone||st(v,b);for(const C of A)C.gone||ne(C,b);S.gone||J(S,b),o.freed>=3&&o.vine<1&&(o.vine=Fn(1,o.vine+b/7)),o.dusk=_n(o.dusk,o.won?1:Fn(.9,o.freed*.27+(o.finale?.15:0)),.12,b);for(let C=0;C<i.safe.length;C++){const T=i.safe[C];rt(r.x-T[0],r.z-T[2])<T[3]&&Mr(r.y-T[1])<3&&C!==o.safe&&r.grounded&&(o.safe=C)}!o.finale&&r.y>i.crown.y-.5&&rt(r.x-i.crown.x,r.z-i.crown.z)<i.crown.r&&(o.finale=!0,S.awake=!0,S.gone=!1,S.state="circle",S.t=2.5,a("finale"))}const Ne=(b,K,D,ve)=>typeof b.climb=="function"?b.climb(K,D,ve,o):!!b.climb;return{L:i,p:r,st:o,brush:u,jars:f,squirrels:x,thief:v,moths:A,owl:S,creatures:E,events:s,step:Te,objective:()=>o.won?"done":o.finale?o.repelled<3?"owl":"queen":o.freed>=3?"oak":"jars",cleared:l,grassAt:h,hurt:w,free:j,near:g}}const{hypot:Yr,min:el,max:Lo,atan2:yp,PI:Zu}=Math,Vn=(i,e,t)=>{const n=el(1,Lo(0,(t-i)/(e-i)));return n*n*(3-2*n)},Vd=60,_t={x:12,z:-42,r:6.2,foot:6.8,crown:33},Ja=[[0,36],[-4,30],[-13,25],[-20,19],[-26,9],[-30,-4],[-26,-14],[-14,-20],[0,-26],[9,-33]],hs={x:6,z:-8,rx:23,rz:16},Wd=[[-12,-15,3.6],[-6,-5,3.4],[2,-14,3.4],[4,2,3.6],[11,-9,3.2],[13,-21,3.6],[19,-2,3.8],[4,-24,3.2],[22,-14,3.4]],Mp=(i,e)=>{let t=1e9;for(let n=1;n<Ja.length;n++){const[s,a]=Ja[n-1],[r,o]=Ja[n],l=r-s,c=o-a,h=el(1,Lo(0,((i-s)*l+(e-a)*c)/(l*l+c*c)));t=el(t,Yr(i-s-l*h,e-a-c*h))}return t},eu=(i,e)=>Vn(33.5,35.5,e+cn(i/3,7)*.6)*Vn(-19,-17,i)*Vn(37,35,i),Do=(i,e)=>Yr((i-hs.x)/hs.rx,(e-hs.z)/hs.rz);function Io(i,e){const t=eu(i,e)*.9+Vn(46,52,e),n=cn(i/15,e/15)*1.1+cn(i/5.5+9,e/5.5)*.32,s=Yr(i-_t.x,e-_t.z);return n*Lo(0,1-t)*(1-.55*Vn(1.1,.8,Do(i,e)))+2.2*Vn(19,5,s)*Vn(19,5,s)}const Sp=[[-22.5,21.5,2.2,3.2,5],[-27,-19.5,.9,1.9,5.6]];function qd(i,e){for(const[l,c,h,u,f]of Sp){const d=Math.cos(h),g=Math.sin(h),_=i-l,m=e-c;if(Math.abs(_*d-m*g)<u&&Math.abs(_*g+m*d)<f)return 0}if(eu(i,e)>.3||e>49.5||Math.abs(i)>56.8||e<-56.8)return 0;const t=cn(i/7+3,e/7)*.5+.5,n=cn(i/2.6,e/2.6+5)*.5+.5;let s=1.15+t*1.5+n*.55;const a=Mp(i,e);s*=.16+.84*Vn(1.1,3.4,a+n*.8);const r=Vn(1.08,.9,Do(i,e));if(r){let l=0;for(const[c,h,u]of Wd)l=Lo(l,Vn(u,u*.55,Yr(i-c,e-h)+n*.5));s=s*(1-r)+r*(.3+n*.16+l*2.2)}const o=Yr(i-_t.x,e-_t.z);return s*=.22+.78*Vn(9,17,o+n*3),s}const yn=(i,e,t,n,s,a,r=[],o={})=>({id:i,model:e,x:t,z:n,yaw:s,size:a,parts:r,...o}),kr=[yn("chair","chair",13.5,41.5,-Zu/2,11.5,[{k:"box",x:0,y:5,z:.5,w:3.4,h:1.15,d:3.8,r:.3,climb:1},{k:"box",x:0,y:8.7,z:-2.75,w:3.3,h:2.75,d:.95,r:.35,climb:1},{k:"box",x:0,y:3.1,z:4.75,w:1.9,h:3.1,d:.25,r:.1,climb:1},{k:"box",x:-3.95,y:7.45,z:.3,w:.45,h:.22,d:4.1},{k:"box",x:3.95,y:7.45,z:.3,w:.45,h:.22,d:4.1},...[[-1,3.5],[1,3.5],[-1,-3],[1,-3]].map(([i,e])=>({k:"box",x:i*3.9,y:3.6,z:e,w:.36,h:3.6,d:.42,climb:1}))]),yn("table","table",27.8,41.5,0,8.4,[{k:"drum",x:0,y:8.02,z:0,r:6.2,h:.38},...[0,1,2,3].map(i=>i*Zu/2).map(i=>({k:"rod",a:[Math.cos(i)*5.6,0,Math.sin(i)*5.6],b:[Math.cos(i)*4.2,7.4,Math.sin(i)*4.2],r:.4}))]),yn("pot","pot",-22.5,21.5,2.2,8.2,[{k:"pipe",x:0,y:3.95,z:0,r:2.95,r2:3.3,w:.6,d:4.7,back:1}],{sink:.8}),yn("rabbit","rabbit",-13.5,17,.6,9.5,[{k:"box",x:0,y:.4,z:0,w:1.9,h:.42,d:2.15},{k:"drum",x:0,y:3.4,z:-.2,r:1.45,h:2.6},{k:"drum",x:0,y:7.2,z:.6,r:.85,h:1.7}]),yn("robot","robot",-40.5,-9,1.25,11,[{k:"box",x:0,y:3.4,z:-2.2,w:2.55,h:3.35,d:1.75,r:.3},{k:"box",x:0,y:8.9,z:-1.5,w:1.8,h:1.9,d:1.75,r:.3},{k:"box",x:0,y:.9,z:1.8,w:2.4,h:.9,d:2.4,r:.3}]),yn("log","log",-27,-19.5,.9,6,[{k:"pipe",x:0,y:2.85,z:0,r:1.8,w:.85,d:5.5,climb:1}]),yn("boot","boot",-36.5,4.5,2.4,5.6,[{k:"box",x:0,y:1.1,z:1.3,w:1.4,h:1.1,d:2.6,r:.5},{k:"drum",x:0,y:2.8,z:-1.8,r:1.55,h:2.8}]),yn("can","can",-20.5,1,-1.9,7.5,[{k:"drum",x:0,y:2.6,z:-1.42,r:2.15,h:2.6},{k:"rod",a:[0,1.2,.6],b:[0,5.9,4.2],r:.4}]),yn("stump","stump",-44,-26,.7,6.8,[{k:"drum",x:0,y:3.1,z:0,r:3.3,r2:4.6,h:3.3,climb:1}]),yn("bath","bath",33,12,.3,10,[{k:"drum",x:0,y:8.7,z:0,r:5.3,r2:4,h:.95},{k:"drum",x:0,y:4,z:0,r:1.7,h:4},{k:"box",x:0,y:.6,z:0,w:3,h:.6,d:3}]),...[[-6,14.5,3.1,.4],[29,27,3.6,2],[-47,13,4.4,1],[41,-8,4,3.3],[-8,-37,3.4,5],[33,-38,4.6,.2],[-33,27,2.8,2.6],[24,18,2.4,4]].map(([i,e,t,n],s)=>yn("stone"+s,"stone",i,e,n,t,[{k:"ball",x:0,y:t*.34,z:0,r:t*.67,sy:.78}])),...[[-24.5,14.5,2.6,0],[-33,-14,3,2],[3,-36.5,3.2,1],[22.5,-36,2.4,4],[-48,-22,3.6,3],[20,9,2.2,5],[45,24,3.4,1.4],[-17,28.5,2,2.2],[38.5,-30,3,.5]].map(([i,e,t,n],s)=>yn("shroom"+s,"shrooms",i,e,n,t,[{k:"drum",x:0,y:t*.3,z:0,r:t*.16,h:t*.3}]))],Qu=15,Jo=(i,e,t,n,s)=>({k:"box",x:i,y:Qu/2-1,z:e,w:t,h:Qu/2+1,d:n,tag:"wood",...s}),Xd=[[-57.4,2,4,"x"],[57.4,6,4,"x"],[-22,-57.4,4,"z"],[57.4,-34,4,"x"]],Zo=(i,e)=>Xd.some(([t,n,s,a])=>a==="x"?Math.abs(i-t)<2.5&&Math.abs(e-n)<s:Math.abs(e-n)<2.5&&Math.abs(i-t)<s),Fi={x:0,z:55,w:9,d:5,y:2.4},jd=[{a:[15.5,12.6,-37.5],b:[32,16.4,-27],r:2,r2:.95},{a:[13,25.2,-41],b:[35,14.4,-33.6],r:2.1,r2:.95},{a:[8,20,-40],b:[-18,31,-30],r:2.4,r2:.5},{a:[12,28,-46],b:[18,44,-72],r:2.6,r2:.6},{a:[8,30,-45],b:[-14,47,-58],r:2.6,r2:.5},{a:[16.5,32,-45.5],b:[40,52,-54],r:2.8,r2:.6},{a:[7.5,32,-39.5],b:[-10,52,-28],r:2.2,r2:.4},{a:[15.5,31,-37],b:[30,50,-14],r:1.9,r2:.4}],Yd=[[.5,11],[1.35,8.5],[2.2,11],[3,8],[3.9,10],[4.8,9],[5.6,10]];function wp(i,e,t,n){const s=yp(i-_t.x,t-_t.z);return Math.abs(s-.15)<.5?e>(n.vine>.95?-9:9)&&e<15.5:Math.abs(s-1.75)<.75&&e>21&&e<40}const Tp=i=>i.y>12&&i.y<18?1:0,ha=[];for(const i of kr)for(const e of i.parts){const t=Math.cos(i.yaw),n=Math.sin(i.yaw),s=Io(i.x,i.z)-(i.sink||0),a=(o,l,c)=>[i.x+o*t+c*n,s+l,i.z-o*n+c*t],r={...e,prop:i.id,tag:{log:"wood",stump:"wood",table:"wood",chair:"cloth"}[i.id]||"stone"};e.k==="rod"?(r.a=a(...e.a),r.b=a(...e.b)):([r.x,r.y,r.z]=a(e.x,e.y,e.z),e.k!=="ball"&&e.k!=="drum"&&(r.yaw=i.yaw)),ha.push(Bd(r))}for(const i of[Jo(-58.4,0,1,60,{climb:(e,t,n)=>Zo(e,n)}),Jo(58.4,0,1,60,{climb:(e,t,n)=>Zo(e,n)}),Jo(0,-58.4,60,1,{climb:(e,t,n)=>Zo(e,n)}),{k:"box",x:0,y:15,z:63,w:62,h:18,d:3,tag:"stone"},{k:"box",x:Fi.x,y:Fi.y/2-.5,z:Fi.z,w:Fi.w,h:Fi.y/2+.5,d:Fi.d,tag:"wood"},{k:"box",x:0,y:.3,z:48.9,w:5,h:.9,d:1.3,tag:"stone"},{k:"drum",x:_t.x,y:_t.crown/2-1,z:_t.z,r:_t.r,r2:_t.foot,h:_t.crown/2+1,tag:"wood",prop:"oak",climb:wp},...jd.map(e=>({k:"rod",...e,tag:"wood",prop:"limb"})),...Yd.map(([e,t])=>{const n=Math.sin(e),s=Math.cos(e),a=(r,o)=>[_t.x+n*r,Io(_t.x+n*r,_t.z+s*r)+o,_t.z+s*r];return{k:"rod",a:a(_t.foot-1.5,1.4),b:a(_t.foot+t,-.5),r:1.7,r2:.5,tag:"wood"}})])ha.push(Bd(i));const vo={name:"The Back Yard Jungle",size:Vd,start:{x:0,y:Fi.y,z:53.5,yaw:0},solids:ha,ground:Io,grassAt:qd,edge:Tp,limit:57.9,safe:[[0,2.4,53.5,6],[-4,0,31,5],[-20,0,18,6],[-31,0,-4,7],[2,0,-29,6],[31,17.6,-27.6,4],[20,23.4,-38.7,3.5],[14,33,-38,6]],brush:[{id:"pot1",x:-19.7,y:1.9,z:17.7,r:2.3,hp:3},{id:"pot2",x:-21.4,y:3.3,z:18.9,r:1.5,hp:1},{id:"trail",x:-7.6,y:1.2,z:28,r:2.1,hp:2},{id:"trail2",x:-28.6,y:1.4,z:1.5,r:2.3,hp:2},{id:"limb",x:25,y:20.6,z:-37,r:1.9,hp:3}],jars:[{id:"pot",x:-24.2,y:1.6,z:23.7,how:"swipe",hp:2},{id:"table",x:28.6,y:9,z:41,how:"fall"},{id:"thief",x:0,y:-50,z:0,how:"thief",hp:1},{id:"queen",x:10.5,y:33.1,z:-44,how:"queen",hp:3}],hides:[{prop:"log",x:-27,z:-19.5,y:1.4},{prop:"boot",x:-36.5,z:4.5,y:3.4},{prop:"can",x:-20.5,z:1,y:2.6},{prop:"stump",x:-44,z:-26,y:2.2},{prop:"robot",x:-40.5,z:-9,y:2.6}],flowers:[[4.6,-32.4],[13.4,-31],[21.6,-33.6]],squirrels:[[-8,20],[16,24],[-34,-2],[26,4],[0,-30],[18,-30],[40,20],[-44,20]],nuts:[[-10,22],[14,27],[-31,1],[24,7],[-2,-28],[20,-28],[-20,-10],[36,24],[8,14],[-40,16],[30,-20],[-12,9],[-46,-14],[44,4],[6,-33]],bolts:[{x:_t.x,z:_t.z,r:7},{x:-44,z:-26,r:4.2},{x:-57.4,z:14,r:.4},{x:57.4,z:16,r:.4},{x:-57.4,z:-10,r:.4},{x:57.4,z:-12,r:.4},{x:28,z:-57.4,r:.4}],moths:[[-15,1.8,14.5],[-3,1.6,22],[33,11.4,12],[23,1.4,43],[-41,12.4,-9.5],[-27,6.8,-19.5],[-44,8,-26],[19,1.6,-2],[28,17.8,-29],[-57.4,15.6,8],[40,1.6,-9],[-18,21,-32.5]],owl:{x:hs.x,z:hs.z,inLawn:Do,high:25,ring:24},crown:{x:_t.x,y:_t.crown,z:_t.z,r:_t.r}},Za=(i,e,t,n)=>_p(ha,i,e,t,n),Ts=Object.freeze(Object.defineProperty({__proto__:null,ISLANDS:Wd,LAWN:hs,LIMBS:jd,OAK:_t,PORCH:Fi,PROPS:kr,ROOTS:Yd,SIZE:Vd,SOLIDS:ha,TRAIL:Ja,TRELLIS:Xd,clearOf:Za,default:vo,grassAt:qd,ground:Io,inLawn:Do,onPatio:eu},Symbol.toStringTag,{value:"Module"}));const tu="180",Ep=0,eh=1,Ap=2,Kd=1,Rp=2,gi=3,si=0,en=1,At=2,Wi=0,$s=1,Kr=2,th=3,nh=4,Cp=5,cs=100,Pp=101,Lp=102,Dp=103,Ip=104,Np=200,Up=201,Fp=202,kp=203,tl=204,nl=205,zp=206,Op=207,Bp=208,Hp=209,Gp=210,Vp=211,Wp=212,qp=213,Xp=214,il=0,sl=1,rl=2,ir=3,al=4,ol=5,cl=6,ll=7,$d=0,jp=1,Yp=2,qi=0,Kp=1,$p=2,Jp=3,Zp=4,Qp=5,em=6,tm=7,ih="attached",nm="detached",Jd=300,sr=301,rr=302,ul=303,hl=304,No=306,vs=1e3,En=1001,xo=1002,tn=1003,Zd=1004,Nr=1005,Ct=1006,Qa=1007,xi=1008,ri=1009,Qd=1010,ef=1011,$r=1012,nu=1013,Xi=1014,Wn=1015,ji=1016,iu=1017,su=1018,Jr=1020,tf=35902,nf=35899,sf=1021,rf=1022,An=1023,Zr=1026,Qr=1027,ru=1028,au=1029,af=1030,ou=1031,cu=1033,eo=33776,to=33777,no=33778,io=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,bl=37492,vl=37496,xl=37808,_l=37809,yl=37810,Ml=37811,Sl=37812,wl=37813,Tl=37814,El=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Ll=37820,Dl=37821,Il=36492,Nl=36494,Ul=36495,Fl=36283,kl=36284,zl=36285,Ol=36286,ea=2300,ta=2301,Qo=2302,sh=2400,rh=2401,ah=2402,im=2500,sm=0,of=1,Bl=2,rm=3200,am=3201,cf=0,om=1,ti="",Ht="srgb",Wt="srgb-linear",_o="linear",pt="srgb",Es=7680,oh=519,cm=512,lm=513,um=514,lu=515,hm=516,dm=517,fm=518,pm=519,Hl=35044,Yi="300 es",ni=2e3,yo=2001;class pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const zr=Math.PI/180,ar=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gm(i,e,t){return i!==e?(t-i)/(e-i):0}function Or(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return Or(i,e,1-Math.exp(-t*n))}function vm(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mm(i,e){return i+Math.random()*(e-i)}function Sm(i){return i*(.5-Math.random())}function wm(i){i!==void 0&&(ch=i);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(i){return i*zr}function Em(i){return i*ar}function Am(i){return(i&i-1)===0&&i!==0}function Rm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pm(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),f=r((e-n)/2),d=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Lm={DEG2RAD:zr,RAD2DEG:ar,generateUUID:qn,clamp:Ke,euclideanModulo:uu,mapLinear:mm,inverseLerp:gm,lerp:Or,damp:bm,pingpong:vm,smoothstep:xm,smootherstep:_m,randInt:ym,randFloat:Mm,randFloatSpread:Sm,seededRandom:wm,degToRad:Tm,radToDeg:Em,isPowerOfTwo:Am,ceilPowerOfTwo:Rm,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Pm,normalize:ct,denormalize:Bn};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=a[r+0],d=a[r+1],g=a[r+2],_=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),S=Math.atan2(A,p*y);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A}const v=o*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),f=l(n/2),d=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ec=new N,lh=new Cn;class Xe{constructor(e,t,n,s,a,r,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],A=s[2],S=s[5],E=s[8];return a[0]=r*_+o*y+l*A,a[3]=r*m+o*x+l*S,a[6]=r*p+o*v+l*E,a[1]=c*_+h*y+u*A,a[4]=c*m+h*x+u*S,a[7]=c*p+h*v+u*E,a[2]=f*_+d*y+g*A,a[5]=f*m+d*x+g*S,a[8]=f*p+d*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*r)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new Xe;function lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dm(){const i=na("canvas");return i.style.display="block",i}const uh={};function ia(i){i in uh||(uh[i]=!0,console.warn(i))}function Im(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const hh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){const i={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wt]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const Ze=Nm();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let As;class Um{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=na("canvas")),As.width=e.width,As.height=e.height;const s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=na("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=yi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fm=0;class hu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(nc(s[r].image)):a.push(nc(s[r]))}else a=nc(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Um.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let km=0;const ic=new N;class Bt extends pr{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=En,s=En,a=Ct,r=xi,o=An,l=ri,c=Bt.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=qn(),this.name="",this.source=new hu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Jd;Bt.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,s=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(d+1)/2,A=(p+1)/2,S=(h+f)/4,E=(u+_)/4,P=(g+m)/4;return x>v&&x>A?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=S/n,a=E/n):v>A?v<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),n=S/s,a=P/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=E/a,s=P/a),this.set(n,s,a,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zm extends pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const s={width:e,height:t,depth:n.depth},a=new Bt(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zt extends zm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class uf extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Om extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Dn):Dn.fromBufferAttribute(a,r),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),ba.subVectors(this.max,Sr),Rs.subVectors(e.a,Sr),Cs.subVectors(e.b,Sr),Ps.subVectors(e.c,Sr),Ti.subVectors(Cs,Rs),Ei.subVectors(Ps,Cs),Ji.subVectors(Rs,Ps);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Ji.z,Ji.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Ji.z,0,-Ji.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Ji.y,Ji.x,0];return!sc(t,Rs,Cs,Ps,ba)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,Rs,Cs,Ps,ba))?!1:(va.crossVectors(Ti,Ei),t=[va.x,va.y,va.z],sc(t,Rs,Cs,Ps,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new N,new N,new N,new N,new N,new N,new N,new N],Dn=new N,ga=new oi,Rs=new N,Cs=new N,Ps=new N,Ti=new N,Ei=new N,Ji=new N,Sr=new N,ba=new N,va=new N,Zi=new N;function sc(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Zi.fromArray(i,a);const o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bm=new oi,wr=new N,rc=new N;class Pn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bm.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);const t=wr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(rc)),this.expandByPoint(wr.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new N,ac=new N,xa=new N,Ai=new N,oc=new N,_a=new N,cc=new N;class Uo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ac.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(ac);const a=e.distanceTo(t)*.5,r=-this.direction.dot(xa),o=Ai.dot(this.direction),l=-Ai.dot(xa),c=Ai.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-o,f=r*o-l,g=a*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ac).addScaledVector(xa,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,a){oc.subVectors(t,e),_a.subVectors(n,e),cc.crossVectors(oc,_a);let r=this.direction.dot(cc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ai.subVectors(this.origin,e);const l=o*this.direction.dot(_a.crossVectors(Ai,_a));if(l<0)return null;const c=o*this.direction.dot(oc.cross(Ai));if(c<0||l+c>r)return null;const h=-o*Ai.dot(cc);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,n,s,a,r,o,l,c,h,u,f,d,g,_,m){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,a,r,o,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),a=1/Ls.setFromMatrixColumn(e,1).length(),r=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=r*h,d=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-r*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=r*h,t[9]=_-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,d=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,d=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=r*l,d=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=r*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Gm)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ri.crossVectors(n,dn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ri.crossVectors(n,dn)),Ri.normalize(),ya.crossVectors(dn,Ri),s[0]=Ri.x,s[4]=ya.x,s[8]=dn.x,s[1]=Ri.y,s[5]=ya.y,s[9]=dn.y,s[2]=Ri.z,s[6]=ya.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],A=n[15],S=s[0],E=s[4],P=s[8],M=s[12],w=s[1],L=s[5],I=s[9],F=s[13],G=s[2],H=s[6],V=s[10],ee=s[14],j=s[3],he=s[7],pe=s[11],Re=s[15];return a[0]=r*S+o*w+l*G+c*j,a[4]=r*E+o*L+l*H+c*he,a[8]=r*P+o*I+l*V+c*pe,a[12]=r*M+o*F+l*ee+c*Re,a[1]=h*S+u*w+f*G+d*j,a[5]=h*E+u*L+f*H+d*he,a[9]=h*P+u*I+f*V+d*pe,a[13]=h*M+u*F+f*ee+d*Re,a[2]=g*S+_*w+m*G+p*j,a[6]=g*E+_*L+m*H+p*he,a[10]=g*P+_*I+m*V+p*pe,a[14]=g*M+_*F+m*ee+p*Re,a[3]=y*S+x*w+v*G+A*j,a[7]=y*E+x*L+v*H+A*he,a[11]=y*P+x*I+v*V+A*pe,a[15]=y*M+x*F+v*ee+A*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+a*l*u-s*c*u-a*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+a*r*f-s*r*d+s*c*h-a*l*h)+m*(+t*c*u-t*o*d-a*r*u+n*r*d+a*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*r*u-n*r*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+r*m*d+h*l*p-r*f*p,v=h*_*c-g*u*c+g*o*d-r*_*d-h*o*p+r*u*p,A=g*u*l-h*_*l-g*o*f+r*_*f+h*o*m-r*u*m,S=t*y+n*x+s*v+a*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=y*E,e[1]=(_*f*a-u*m*a-_*s*d+n*m*d+u*s*p-n*f*p)*E,e[2]=(o*m*a-_*l*a+_*s*c-n*m*c-o*s*p+n*l*p)*E,e[3]=(u*l*a-o*f*a-u*s*c+n*f*c+o*s*d-n*l*d)*E,e[4]=x*E,e[5]=(h*m*a-g*f*a+g*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(g*l*a-r*m*a-g*s*c+t*m*c+r*s*p-t*l*p)*E,e[7]=(r*f*a-h*l*a+h*s*c-t*f*c-r*s*d+t*l*d)*E,e[8]=v*E,e[9]=(g*u*a-h*_*a-g*n*d+t*_*d+h*n*p-t*u*p)*E,e[10]=(r*_*a-g*o*a+g*n*c-t*_*c-r*n*p+t*o*p)*E,e[11]=(h*o*a-r*u*a-h*n*c+t*u*c+r*n*d-t*o*d)*E,e[12]=A*E,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*E,e[14]=(g*o*s-r*_*s-g*n*l+t*_*l+r*n*m-t*o*m)*E,e[15]=(r*u*s-h*o*s+h*n*l-t*u*l-r*n*f+t*o*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,g=a*u,_=r*h,m=r*u,p=o*u,y=l*c,x=l*h,v=l*u,A=n.x,S=n.y,E=n.z;return s[0]=(1-(_+p))*A,s[1]=(d+v)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-y)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=Ls.set(s[0],s[1],s[2]).length();const r=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);const c=1/a,h=1/r,u=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=ni,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let g,_;if(l)g=a/(r-a),_=r*a/(r-a);else if(o===ni)g=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===yo)g=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=ni,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,_;if(l)g=1/(r-a),_=r/(r-a);else if(o===ni)g=-2/(r-a),_=-(r+a)/(r-a);else if(o===yo)g=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new N,In=new qe,Hm=new N(0,0,0),Gm=new N(1,1,1),Ri=new N,ya=new N,dn=new N,fh=new qe,ph=new Cn;class ai{constructor(e=0,t=0,n=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vm=0;const mh=new N,Ds=new Cn,di=new qe,Ma=new N,Tr=new N,Wm=new N,qm=new Cn,gh=new N(1,0,0),bh=new N(0,1,0),vh=new N(0,0,1),xh={type:"added"},Xm={type:"removed"},Is={type:"childadded",child:null},lc={type:"childremoved",child:null};class vt extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new N,t=new ai,n=new Cn,s=new N(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Xe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Tr,Ma,this.up):di.lookAt(Ma,Tr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(di),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Is.child=e,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new N(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new N,fi=new N,uc=new N,pi=new N,Ns=new N,Us=new N,_h=new N,hc=new N,dc=new N,fc=new N,pc=new Qe,mc=new Qe,gc=new Qe;class Hn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Nn.subVectors(s,t),fi.subVectors(n,t),uc.subVectors(e,t);const r=Nn.dot(Nn),o=Nn.dot(fi),l=Nn.dot(uc),c=fi.dot(fi),h=fi.dot(uc),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,pi.x),l.addScaledVector(r,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(pc,a.x),r.addScaledVector(mc,a.y),r.addScaledVector(gc,a.z),r}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),fi.subVectors(e,t),Nn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Nn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ns.subVectors(s,n),Us.subVectors(a,n),hc.subVectors(e,n);const l=Ns.dot(hc),c=Us.dot(hc);if(l<=0&&c<=0)return t.copy(n);dc.subVectors(e,s);const h=Ns.dot(dc),u=Us.dot(dc);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ns,r);fc.subVectors(e,a);const d=Ns.dot(fc),g=Us.dot(fc);if(g>=0&&d<=g)return t.copy(a);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Us,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return _h.subVectors(a,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(_h,o);const p=1/(m+_+f);return r=_*p,o=f*p,t.copy(n).addScaledVector(Ns,r).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=uu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=bc(r,a,e+1/3),this.g=bc(r,a,e),this.b=bc(r,a,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ze.workingToColorSpace(Vt.copy(this),e),Math.round(Ke(Vt.r*255,0,255))*65536+Math.round(Ke(Vt.g*255,0,255))*256+Math.round(Ke(Vt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,a=Vt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ht){Ze.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Sa);const n=Or(Ci.h,Sa.h,t),s=Or(Ci.s,Sa.s,t),a=Or(Ci.l,Sa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new We;We.NAMES=df;let jm=0;class ii extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=$s,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gi extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new N,wa=new _e;let Ym=0;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),a=ct(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}}class ff extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class pf extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Km=0;const Mn=new qe,vc=new vt,Fs=new N,fn=new oi,Er=new oi,Ot=new N;class Rt extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?pf:ff)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(fn.min,Er.min),fn.expandByPoint(Ot),Ot.addVectors(fn.max,Er.max),fn.expandByPoint(Ot)):(fn.expandByPoint(Er.min),fn.expandByPoint(Er.max))}fn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ot.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Ot.add(Fs)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new N,l[P]=new N;const c=new N,h=new N,u=new N,f=new _e,d=new _e,g=new _e,_=new N,m=new N;function p(P,M,w){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(a,P),d.fromBufferAttribute(a,M),g.fromBufferAttribute(a,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[M].add(_),o[w].add(_),l[P].add(m),l[M].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,M=y.length;P<M;++P){const w=y[P],L=w.start,I=w.count;for(let F=L,G=L+I;F<G;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new N,v=new N,A=new N,S=new N;function E(P){A.fromBufferAttribute(s,P),S.copy(A);const M=o[P];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(S,M);const L=v.dot(l[P])<0?-1:1;r.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,M=y.length;P<M;++P){const w=y[P],L=w.start,I=w.count;for(let F=L,G=L+I;F<G;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new qe,Qi=new Uo,Ta=new Pn,Mh=new N,Ea=new N,Aa=new N,Ra=new N,xc=new N,Ca=new N,Sh=new N,Pa=new N;class ht extends vt{constructor(e=new Rt,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Ca.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(xc.fromBufferAttribute(u,e),r?Ca.addScaledVector(xc,h):Ca.addScaledVector(xc.sub(t),h))}t.add(Ca)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(a),Qi.copy(e.ray).recast(e.near),!(Ta.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Ta,Mh)===null||Qi.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(yh.copy(a).invert(),Qi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=r[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=x;v<A;v+=3){const S=o.getX(v),E=o.getX(v+1),P=o.getX(v+2);s=La(this,p,e,n,c,h,u,S,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=La(this,r,e,n,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=r[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=x;v<A;v+=3){const S=v,E=v+1,P=v+2;s=La(this,p,e,n,c,h,u,S,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,v=m+2;s=La(this,r,e,n,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function $m(i,e,t,n,s,a,r,o){let l;if(e.side===en?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===si,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Ea),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);const h=$m(i,e,t,n,Ea,Aa,Ra,Sh);if(h){const u=new N;Hn.getBarycoord(Sh,Ea,Aa,Ra,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,u,new _e)),a&&(h.uv1=Hn.getInterpolatedAttribute(a,o,l,c,u,new _e)),r&&(h.normal=Hn.getInterpolatedAttribute(r,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};Hn.getNormal(Ea,Aa,Ra,f.normal),h.face=f,h.barycoord=u}return h}class mr extends Rt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(_,m,p,y,x,v,A,S,E,P,M){const w=v/E,L=A/P,I=v/2,F=A/2,G=S/2,H=E+1,V=P+1;let ee=0,j=0;const he=new N;for(let pe=0;pe<V;pe++){const Re=pe*L-F;for(let Ge=0;Ge<H;Ge++){const st=Ge*w-I;he[_]=st*y,he[m]=Re*x,he[p]=G,c.push(he.x,he.y,he.z),he[_]=0,he[m]=0,he[p]=S>0?1:-1,h.push(he.x,he.y,he.z),u.push(Ge/E),u.push(1-pe/P),ee+=1}}for(let pe=0;pe<P;pe++)for(let Re=0;Re<E;Re++){const Ge=f+Re+H*pe,st=f+Re+H*(pe+1),dt=f+(Re+1)+H*(pe+1),et=f+(Re+1)+H*pe;l.push(Ge,st,et),l.push(st,dt,et),j+=6}o.addGroup(d,j,M),d+=j,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function or(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=or(i[t]);for(const s in n)e[s]=n[s]}return e}function Jm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Zm={clone:or,merge:$t};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Fo extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new N,wh=new _e,Th=new _e;class Qt extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Th),t.subVectors(Th,wh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,zs=1;class tg extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(ks,zs,e,t);s.layers=this.layers,this.add(s);const a=new Qt(ks,zs,e,t);a.layers=this.layers,this.add(a);const r=new Qt(ks,zs,e,t);r.layers=this.layers,this.add(r);const o=new Qt(ks,zs,e,t);o.layers=this.layers,this.add(o);const l=new Qt(ks,zs,e,t);l.layers=this.layers,this.add(l);const c=new Qt(ks,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gf extends Bt{constructor(e=[],t=sr,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ng extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mr(5,5,5),a=new ln({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Wi});a.uniforms.tEquirect.value=t;const r=new ht(s,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=Ct),new tg(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class Ut extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class so extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yt=new N;class du{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),a=ct(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new du(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Eh=new N,Ah=new Qe,Rh=new Qe,rg=new N,Ch=new qe,Da=new N,yc=new Pn,Ph=new qe,Mc=new Uo;class bf extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingBox.expandByPoint(Da)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingSphere.expandByPoint(Da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(s),e.ray.intersectsSphere(yc)!==!1&&(Ph.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(Ph),!(this.boundingBox!==null&&Mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ah.fromBufferAttribute(s.attributes.skinIndex,e),Rh.fromBufferAttribute(s.attributes.skinWeight,e),Eh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=Rh.getComponent(a);if(r!==0){const o=Ah.getComponent(a);Ch.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(rg.copy(Eh).applyMatrix4(Ch),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class fu extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vf extends Bt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=tn,h=tn,u,f){super(null,r,o,l,c,h,s,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lh=new qe,ag=new qe;class ko{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:ag;Lh.multiplyMatrices(o,t[a]),Lh.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ko(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new vf(t,e,e,An,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new fu),this.bones.push(r),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Xn extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Os=new qe,Dh=new qe,Ia=[],Ih=new oi,og=new qe,Ar=new ht,Rr=new Pn;class pu extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Ih.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Ih)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Rr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Os),Dh.multiplyMatrices(n,Os),Ar.matrixWorld=Dh,Ar.raycast(e,Ia);for(let r=0,o=Ia.length;r<o;r++){const l=Ia[r];l.instanceId=a,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vf(new Float32Array(s*this.count),s,this.count,ru,Wn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sc=new N,cg=new N,lg=new Xe;class rs{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Sc.subVectors(n,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lg.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Pn,ug=new _e(.5,.5),Na=new N;class mu{constructor(e=new rs,t=new rs,n=new rs,s=new rs,a=new rs,r=new rs){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],_=a[9],m=a[10],p=a[11],y=a[12],x=a[13],v=a[14],A=a[15];if(s[0].setComponents(c-r,d-h,p-g,A-y).normalize(),s[1].setComponents(c+r,d+h,p+g,A+y).normalize(),s[2].setComponents(c+o,d+u,p+_,A+x).normalize(),s[3].setComponents(c-o,d-u,p-_,A-x).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,A-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-v).normalize(),t===ni)s[5].setComponents(c+l,d+f,p+m,A+v).normalize();else if(t===yo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=ug.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xf extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new N,So=new N,Nh=new qe,Cr=new Uo,Ua=new Pn,wc=new N,Uh=new N;class gu extends vt{constructor(e=new Rt,t=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Mo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mo.distanceTo(So);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=a,e.ray.intersectsSphere(Ua)===!1)return;Nh.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Nh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),y=h.getX(_+1),x=Fa(this,e,Cr,l,p,y,_);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Fa(this,e,Cr,l,_,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let _=d,m=g-1;_<m;_+=c){const p=Fa(this,e,Cr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Fa(this,e,Cr,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Fa(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,a),t.distanceSqToSegment(Mo,So,wc,Uh)>n)return;wc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:Uh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Fh=new N,kh=new N;class hg extends gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Fh.fromBufferAttribute(t,s),kh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(kh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dg extends gu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class _f extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zh=new qe,Gl=new Uo,ka=new Pn,za=new N;class yf extends vt{constructor(e=new Rt,t=new _f){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=a,e.ray.intersectsSphere(ka)===!1)return;zh.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(zh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);za.fromBufferAttribute(u,m),Oh(za,m,l,s,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,_=d;g<_;g++)za.fromBufferAttribute(u,g),Oh(za,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Oh(i,e,t,n,s,a,r){const o=Gl.distanceSqToPoint(i);if(o<t){const l=new N;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class bu extends Bt{constructor(e,t,n=Xi,s,a,r,o=tn,l=tn,c,h=Zr,u=1){if(h!==Zr&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mf extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vu extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new N,h=new _e;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xu extends Rt{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;y(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function y(){const v=new N,A=new N;let S=0;const E=(t-e)/n;for(let P=0;P<=a;P++){const M=[],w=P/a,L=w*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,G=F*l+o,H=Math.sin(G),V=Math.cos(G);A.x=L*H,A.y=-w*n+m,A.z=L*V,u.push(A.x,A.y,A.z),v.set(H,E,V).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-w),M.push(g++)}_.push(M)}for(let P=0;P<s;P++)for(let M=0;M<a;M++){const w=_[M][P],L=_[M+1][P],I=_[M+1][P+1],F=_[M][P+1];(e>0||M!==0)&&(h.push(w,L,F),S+=3),(t>0||M!==a-1)&&(h.push(L,I,F),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){const A=g,S=new _e,E=new N;let P=0;const M=v===!0?e:t,w=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const G=I/s*l+o,H=Math.cos(G),V=Math.sin(G);E.x=M*V,E.y=m*w,E.z=M*H,u.push(E.x,E.y,E.z),f.push(0,w,0),S.x=H*.5+.5,S.y=V*.5*w+.5,d.push(S.x,S.y),g++}for(let I=0;I<s;I++){const F=A+I,G=L+I;v===!0?h.push(G,G+1,F):h.push(G+1,G,F),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zo extends xu{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new zo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],f=n[s+1]-h,d=(r-h)/f;return(s+d)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new _e:new N);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],a=[],r=[],o=new N,l=new qe;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new N)}a[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(s[d],a[d])}if(t===!0){let d=Math.acos(Ke(a[0].dot(a[e]),-1,1));d/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sf extends Si{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fg extends Sf{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _u(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+u)+(l-o)/u;f*=h,d*=h,s(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const Oa=new N,Tc=new _u,Ec=new _u,Ac=new _u;class yu extends Si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Oa.subVectors(s[0],s[1]).add(s[0]),c=Oa);const u=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Oa.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Tc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Ac.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tc.calc(l),Ec.calc(l),Ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bh(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function pg(i,e){const t=1-i;return t*t*e}function mg(i,e){return 2*(1-i)*i*e}function gg(i,e){return i*i*e}function Br(i,e,t,n){return pg(i,e)+mg(i,t)+gg(i,n)}function bg(i,e){const t=1-i;return t*t*t*e}function vg(i,e){const t=1-i;return 3*t*t*i*e}function xg(i,e){return 3*(1-i)*i*i*e}function _g(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return bg(i,e)+vg(i,t)+xg(i,n)+_g(i,s)}class yg extends Si{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Hr(e,s.x,a.x,r.x,o.x),Hr(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mg extends Si{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Hr(e,s.x,a.x,r.x,o.x),Hr(e,s.y,a.y,r.y,o.y),Hr(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sg extends Si{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wg extends Si{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tg extends Si{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends Si{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y),Br(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Bh(o,l.x,c.x,h.x,u.x),Bh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var Ag=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:yu,CubicBezierCurve:yg,CubicBezierCurve3:Mg,EllipseCurve:Sf,LineCurve:Sg,LineCurve3:wg,QuadraticBezierCurve:Tg,QuadraticBezierCurve3:wf,SplineCurve:Eg});class wo extends Rt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,u=new N,f=new _e,d=new N,g=new N,_=new N;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){const x=n+y*h*s,v=Math.sin(x),A=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*A,r.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);const E=l[3*S+0]*v,P=l[3*S+1],M=l[3*S+0]*A;c.push(E,P,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,A=v,S=v+e.length,E=v+e.length+1,P=v+1;a.push(A,S,P),a.push(E,P,S)}this.setIndex(a),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.points,e.segments,e.phiStart,e.phiLength)}}class Ln extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*f-r;for(let x=0;x<c;x++){const v=x*u-a;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,v=y+c*(p+1),A=y+1+c*(p+1),S=y+1+c*p;d.push(x,v,S),d.push(v,A,S)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mu extends Rt{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new N,g=new _e;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=a+m/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,v=y+n+1,A=y+n+2,S=y+1;o.push(x,v,S),o.push(v,A,S)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Oo extends Rt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new N,f=new N,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&r===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const S=A/t;u.x=-e*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=e*Math.cos(r+x*o),u.z=e*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=h[p][y+1],v=h[p][y],A=h[p+1][y],S=h[p+1][y+1];(p!==0||r>0)&&d.push(x,v,S),(p!==n-1||l<Math.PI)&&d.push(v,A,S)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Su extends Rt{constructor(e=new wf(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new N,l=new N,c=new _e;let h=new N;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function _(){for(let x=0;x<t;x++)m(x);m(a===!1?t:0),y(),p()}function m(x){h=e.getPointAt(x/t,h);const v=r.normals[x],A=r.binormals[x];for(let S=0;S<=s;S++){const E=S/s*Math.PI*2,P=Math.sin(E),M=-Math.cos(E);l.x=M*v.x+P*A.x,l.y=M*v.y+P*A.y,l.z=M*v.z+P*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){const A=(s+1)*(x-1)+(v-1),S=(s+1)*x+(v-1),E=(s+1)*x+v,P=(s+1)*(x-1)+v;g.push(A,S,P),g.push(S,E,P)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)c.x=x/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Su(new Ag[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class wu extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ci extends wu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rg extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cg extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lg(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hh(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=i[o+l]}return s}function Tf(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class da{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Dg extends da{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case rh:a=e,o=2*t-n;break;case ah:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:r=e,l=2*n-t;break;case ah:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let A=0;A!==o;++A)a[A]=p*r[h+A]+y*r[c+A]+x*r[l+A]+v*r[u+A];return a}}class Ig extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*u+r[l+f]*h;return a}}class Ng extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class jn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ig(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Pg(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*n,f=r*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=ta;class gr extends jn{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ea;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ef extends jn{constructor(e,t,n,s){super(e,t,n,s)}}Ef.prototype.ValueTypeName="color";class cr extends jn{constructor(e,t,n,s){super(e,t,n,s)}}cr.prototype.ValueTypeName="number";class Ug extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(a,0,r,c-o,r,c,l);return a}}class lr extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ug(this.times,this.values,this.getValueSize(),e)}}lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends jn{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=ea;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends jn{constructor(e,t,n,s){super(e,t,n,s)}}ur.prototype.ValueTypeName="vector";class Fg{constructor(e="",t=-1,n=[],s=im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(zg(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(jn.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=Lg(l);l=Hh(l,1,h),c=Hh(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new cr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,_){if(d.length!==0){const m=[],p=[];Tf(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(const _ in d){const m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new cr(".morphTargetInfluence["+_+"]",m,p))}l=d.length*r}else{const d=".bones["+t[u].name+"]";n(ur,d+".position",f,"pos",s),n(lr,d+".quaternion",f,"rot",s),n(ur,d+".scale",f,"scl",s)}}return s.length===0?null:new this(a,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function kg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cr;case"vector":case"vector2":case"vector3":case"vector4":return ur;case"color":return Ef;case"quaternion":return lr;case"bool":case"boolean":return gr;case"string":return br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kg(i.type);if(i.times===void 0){const t=[],n=[];Tf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Og{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Bg=new Og;class vr{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class Hg extends Error{constructor(e,t){super(e),this.response=t}}class Af extends vr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=_i.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=mi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let S=0,E=h.length;S<E;S++){const P=h[S];P.onProgress&&P.onProgress(A)}p.enqueue(v),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Hg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{_i.add(`file:${e}`,c);const h=mi[e];delete mi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Bs=new WeakMap;class Gg extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=_i.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=Bs.get(r);u===void 0&&(u=[],Bs.set(r,u)),u.push({onLoad:t,onError:s})}return r}const o=na("img");function l(){h(),t&&t(this);const u=Bs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Bs.delete(this),a.manager.itemEnd(e)}function c(u){h(),s&&s(u),_i.remove(`image:${e}`);const f=Bs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Bs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class Rf extends vr{constructor(e){super(e)}load(e,t,n,s){const a=new Bt,r=new Gg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Tu extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Rc=new qe,Gh=new N,Vh=new N;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mu,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Vg extends Eu{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Wg extends Tu{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Vg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wh=new qe,Pr=new N,Cc=new N;class qg extends Eu{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pr),Cc.copy(n.position),Cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cc),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,n.coordinateSystem,n.reversedDepth)}}class Xg extends Tu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sa extends Fo{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jg extends Eu{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yg extends Tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new jg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Gr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Cf extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Pc=new WeakMap;class Kg extends vr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=_i.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{if(Pc.has(r)===!0)s&&s(Pc.get(r)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(c),a.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pc.set(l,c),_i.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class $g extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Au="\\[\\]\\.:\\/",Jg=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",Zg="[^"+Au.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Ru),e0=/(WCOD+)?/.source.replace("WCOD",Zg),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),i0=new RegExp("^"+Qg+e0+t0+n0+"$"),s0=["material","materials","bones","map"];class r0{constructor(e,t,n){const s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,n):new lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){const t=i0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);s0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=r0;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function qh(i,e,t,n){const s=a0(n);switch(t){case sf:return i*e;case ru:return i*e/s.components*s.byteLength;case au:return i*e/s.components*s.byteLength;case af:return i*e*2/s.components*s.byteLength;case ou:return i*e*2/s.components*s.byteLength;case rf:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case cu:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(i){switch(i){case ri:case Qd:return{byteLength:1,components:1};case $r:case ef:case ji:return{byteLength:2,components:1};case iu:case su:return{byteLength:2,components:4};case Xi:case nu:case Wn:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tu);function Pf(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function o0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,y0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,M0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,I0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,eb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ab=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ob=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_b=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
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
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:u0,alphamap_pars_fragment:h0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:b0,begin_vertex:v0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:I0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:k0,colorspace_fragment:z0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:H0,envmap_pars_fragment:G0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:eb,envmap_vertex:W0,fog_vertex:q0,fog_pars_vertex:X0,fog_fragment:j0,fog_pars_fragment:Y0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Z0,lights_pars_begin:Q0,lights_toon_fragment:tb,lights_toon_pars_fragment:nb,lights_phong_fragment:ib,lights_phong_pars_fragment:sb,lights_physical_fragment:rb,lights_physical_pars_fragment:ab,lights_fragment_begin:ob,lights_fragment_maps:cb,lights_fragment_end:lb,logdepthbuf_fragment:ub,logdepthbuf_pars_fragment:hb,logdepthbuf_pars_vertex:db,logdepthbuf_vertex:fb,map_fragment:pb,map_pars_fragment:mb,map_particle_fragment:gb,map_particle_pars_fragment:bb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:xb,morphinstance_vertex:_b,morphcolor_vertex:yb,morphnormal_vertex:Mb,morphtarget_pars_vertex:Sb,morphtarget_vertex:wb,normal_fragment_begin:Tb,normal_fragment_maps:Eb,normal_pars_fragment:Ab,normal_pars_vertex:Rb,normal_vertex:Cb,normalmap_pars_fragment:Pb,clearcoat_normal_fragment_begin:Lb,clearcoat_normal_fragment_maps:Db,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Nb,opaque_fragment:Ub,packing:Fb,premultiplied_alpha_fragment:kb,project_vertex:zb,dithering_fragment:Ob,dithering_pars_fragment:Bb,roughnessmap_fragment:Hb,roughnessmap_pars_fragment:Gb,shadowmap_pars_fragment:Vb,shadowmap_pars_vertex:Wb,shadowmap_vertex:qb,shadowmask_pars_fragment:Xb,skinbase_vertex:jb,skinning_pars_vertex:Yb,skinning_vertex:Kb,skinnormal_vertex:$b,specularmap_fragment:Jb,specularmap_pars_fragment:Zb,tonemapping_fragment:Qb,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:av,background_vert:ov,background_frag:cv,backgroundCube_vert:lv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:bv,equirect_frag:vv,linedashed_vert:xv,linedashed_frag:_v,meshbasic_vert:yv,meshbasic_frag:Mv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Tv,meshmatcap_frag:Ev,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Iv,meshtoon_frag:Nv,points_vert:Uv,points_frag:Fv,shadow_vert:kv,shadow_frag:zv,sprite_vert:Ov,sprite_frag:Bv},ge={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Zn={basic:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:$t([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:$t([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new We(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:$t([ge.points,ge.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:$t([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:$t([ge.common,ge.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:$t([ge.sprite,ge.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:$t([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:$t([ge.lights,ge.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Zn.physical={uniforms:$t([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ha={r:0,b:0,g:0},ts=new ai,Hv=new qe;function Gv(i,e,t,n,s,a,r){const o=new We(0);let l=a===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const A=g(x);A===null?p(o,l):A&&A.isColor&&(p(A,1),v=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===No)?(h===void 0&&(h=new ht(new mr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:or(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(ts)),h.material.toneMapped=Ze.getTransfer(A.colorSpace)!==pt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ht(new Ln(2,2),new ln({name:"BackgroundMaterial",uniforms:or(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Ha,mf(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,v,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m,dispose:y}}function Vv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(w,L,I,F,G){let H=!1;const V=u(F,I,L);a!==V&&(a=V,c(a.object)),H=d(w,F,I,G),H&&g(w,F,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,v(w,L,I,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,L,I){const F=I.wireframe===!0;let G=n[w.id];G===void 0&&(G={},n[w.id]=G);let H=G[L.id];H===void 0&&(H={},G[L.id]=H);let V=H[F];return V===void 0&&(V=f(l()),H[F]=V),V}function f(w){const L=[],I=[],F=[];for(let G=0;G<t;G++)L[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:F,object:w,attributes:{},index:null}}function d(w,L,I,F){const G=a.attributes,H=L.attributes;let V=0;const ee=I.getAttributes();for(const j in ee)if(ee[j].location>=0){const pe=G[j];let Re=H[j];if(Re===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor)),pe===void 0||pe.attribute!==Re||Re&&pe.data!==Re.data)return!0;V++}return a.attributesNum!==V||a.index!==F}function g(w,L,I,F){const G={},H=L.attributes;let V=0;const ee=I.getAttributes();for(const j in ee)if(ee[j].location>=0){let pe=H[j];pe===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor));const Re={};Re.attribute=pe,pe&&pe.data&&(Re.data=pe.data),G[j]=Re,V++}a.attributes=G,a.attributesNum=V,a.index=F}function _(){const w=a.newAttributes;for(let L=0,I=w.length;L<I;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){const I=a.newAttributes,F=a.enabledAttributes,G=a.attributeDivisors;I[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),G[w]!==L&&(i.vertexAttribDivisor(w,L),G[w]=L)}function y(){const w=a.newAttributes,L=a.enabledAttributes;for(let I=0,F=L.length;I<F;I++)L[I]!==w[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function x(w,L,I,F,G,H,V){V===!0?i.vertexAttribIPointer(w,L,I,G,H):i.vertexAttribPointer(w,L,I,F,G,H)}function v(w,L,I,F){_();const G=F.attributes,H=I.getAttributes(),V=L.defaultAttributeValues;for(const ee in H){const j=H[ee];if(j.location>=0){let he=G[ee];if(he===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),he!==void 0){const pe=he.normalized,Re=he.itemSize,Ge=e.get(he);if(Ge===void 0)continue;const st=Ge.buffer,dt=Ge.type,et=Ge.bytesPerElement,J=dt===i.INT||dt===i.UNSIGNED_INT||he.gpuType===nu;if(he.isInterleavedBufferAttribute){const ne=he.data,Te=ne.stride,Ne=he.offset;if(ne.isInstancedInterleavedBuffer){for(let Ie=0;Ie<j.locationSize;Ie++)p(j.location+Ie,ne.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<j.locationSize;Ie++)m(j.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Ie=0;Ie<j.locationSize;Ie++)x(j.location+Ie,Re/j.locationSize,dt,pe,Te*et,(Ne+Re/j.locationSize*Ie)*et,J)}else{if(he.isInstancedBufferAttribute){for(let ne=0;ne<j.locationSize;ne++)p(j.location+ne,he.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ne=0;ne<j.locationSize;ne++)m(j.location+ne);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ne=0;ne<j.locationSize;ne++)x(j.location+ne,Re/j.locationSize,dt,pe,Re*et,Re/j.locationSize*ne*et,J)}}else if(V!==void 0){const pe=V[ee];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(j.location,pe);break;case 3:i.vertexAttrib3fv(j.location,pe);break;case 4:i.vertexAttrib4fv(j.location,pe);break;default:i.vertexAttrib1fv(j.location,pe)}}}}y()}function A(){P();for(const w in n){const L=n[w];for(const I in L){const F=L[I];for(const G in F)h(F[G].object),delete F[G];delete L[I]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const I in L){const F=L[I];for(const G in F)h(F[G].object),delete F[G];delete L[I]}delete n[w.id]}function E(w){for(const L in n){const I=n[L];if(I[w.id]===void 0)continue;const F=I[w.id];for(const G in F)h(F[G].object),delete F[G];delete I[w.id]}}function P(){M(),r=!0,a!==s&&(a=s,c(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Wv(i,e,t){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qv(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const P=E===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function Xv(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new rs,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const y=a?0:n,x=y*4;let v=p.clippingState||null;l.value=v,v=h(g,f,x,d);for(let A=0;A!==x;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)r.copy(u[x]).applyMatrix4(y,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function jv(i){let e=new WeakMap;function t(r,o){return o===ul?r.mapping=sr:o===hl&&(r.mapping=rr),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ul||o===hl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new ng(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const js=4,Xh=[.125,.215,.35,.446,.526,.582],ls=20,Lc=new sa,jh=new We;let Dc=null,Ic=0,Nc=0,Uc=!1;const as=(1+Math.sqrt(5))/2,Hs=1/as,Yh=[new N(-as,Hs,0),new N(as,Hs,0),new N(-Hs,0,as),new N(Hs,0,as),new N(0,as,-Hs),new N(0,as,Hs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Yv=new N;class Kh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=Yv}=a;Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Ic,Nc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:ji,format:An,colorSpace:Wt,depthBuffer:!1},s=$h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(a)),this._blurMaterial=$v(a,e,t)}return s}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,s,a){const l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jh),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Gi({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new ht(new mr,_);let p=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(jh),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[x],a.y,a.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[x]));const A=this._cubeSize;Ga(s,v*A,x>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new ht(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Ga(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Lc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Yh[(s-a-1)%Yh.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ht(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ls-1),_=a/g,m=isFinite(a)?1+Math.floor(h*_):ls;m>ls&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);const p=[];let y=0;for(let E=0;E<ls;++E){const P=E/_,M=Math.exp(-P*P/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const v=this._sizeLods[s],A=3*v*(s>x-js?s-x+js:0),S=4*(this._cubeSize-v);Ga(t,A,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Lc)}}function Kv(i){const e=[],t=[],n=[];let s=i;const a=i-js+1+Xh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-js?l=Xh[r-i+js-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,P=S>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(M,_*g*S),x.set(f,m*g*S);const w=[S,S,S,S,S,S];v.set(w,p*g*S)}const A=new Rt;A.setAttribute("position",new Ft(y,_)),A.setAttribute("uv",new Ft(x,m)),A.setAttribute("faceIndex",new Ft(v,p)),e.push(A),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $h(i,e,t){const n=new Zt(i,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ga(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $v(i,e,t){const n=new Float32Array(ls),s=new N(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Jh(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Zh(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ul||l===hl,h=l===sr||l===rr;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Kh(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Kh(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Zv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,e,t,n){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=a.get(f);d&&(e.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const A=y[x+0],S=y[x+1],E=y[x+2];f.push(A,S,S,E,E,A)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const A=x+0,S=x+1,E=x+2;f.push(A,S,S,E,E,A)}}else return;const m=new(lf(f)?pf:ff)(f,1);m.version=_;const p=a.get(u);p&&e.remove(p),a.set(u,m)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ex(i,e,t){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,a,f*r),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,a,f*r,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,e,t){const n=new WeakMap,s=new Qe;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=o.attributes.position.count*v,S=1;A>e.maxTextureSize&&(S=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const E=new Float32Array(A*S*4*u),P=new uf(E,A,S,u);P.type=Wn,P.needsUpdate=!0;const M=v*4;for(let L=0;L<u;L++){const I=p[L],F=y[L],G=x[L],H=A*S*4*L;for(let V=0;V<I.count;V++){const ee=V*M;g===!0&&(s.fromBufferAttribute(I,V),E[H+ee+0]=s.x,E[H+ee+1]=s.y,E[H+ee+2]=s.z,E[H+ee+3]=0),_===!0&&(s.fromBufferAttribute(F,V),E[H+ee+4]=s.x,E[H+ee+5]=s.y,E[H+ee+6]=s.z,E[H+ee+7]=0),m===!0&&(s.fromBufferAttribute(G,V),E[H+ee+8]=s.x,E[H+ee+9]=s.y,E[H+ee+10]=s.z,E[H+ee+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new _e(A,S)},n.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function ix(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const Lf=new Bt,Qh=new bu(1,1),Df=new uf,If=new Om,Nf=new gf,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function xr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=ed[s];if(a===void 0&&(a=new Float32Array(s),ed[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),zt(t,n)}}function lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),zt(t,n)}}function ux(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),zt(t,n)}}function hx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function mx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=lu,a=Qh):a=Lf,t.setTexture2D(e||a,s)}function _x(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function yx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nf,s)}function Mx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return cx;case 35675:return lx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return bx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Tx(i,e){const t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ex(i,e){const t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ax(i,e){const t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Rx(i,e){const t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cx(i,e){const t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Px(i,e){const t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Dx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Nx(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Fx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function zx(i,e){i.uniform4uiv(this.addr,e)}function Ox(i,e,t){const n=this.cache,s=e.length,a=Bo(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Lf,a[r])}function Bx(i,e,t){const n=this.cache,s=e.length,a=Bo(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||If,a[r])}function Hx(i,e,t){const n=this.cache,s=e.length,a=Bo(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Nf,a[r])}function Gx(i,e,t){const n=this.cache,s=e.length,a=Bo(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Df,a[r])}function Vx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ex;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ix;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class Xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Fc=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){const n=i.name,s=n.length;for(Fc.lastIndex=0;;){const a=Fc.exec(n),r=Fc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){rd(t,c===void 0?new Wx(o,i,e):new qx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Xx(o),rd(t,u)),t=u}}}class ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);jx(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function ad(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Yx=37297;let Kx=0;function $x(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const od=new Xe;function Jx(i){Ze._getMatrix(od,Ze.workingColorSpace,i);const e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case _o:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+$x(i.getShaderSource(e),o)}else return a}function Zx(i,e){const t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qx(i,e){let t;switch(e){case Kp:t="Linear";break;case $p:t="Reinhard";break;case Jp:t="Cineon";break;case Zp:t="ACESFilmic";break;case em:t="AgX";break;case tm:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Va=new N;function e_(){Ze.getLuminanceCoefficients(Va);const i=Va.x.toFixed(4),e=Va.y.toFixed(4),t=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function n_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Ur(i){return i!==""}function ld(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(s_,a_)}const r_=new Map;function a_(i,e){let t=Ye[e];if(t===void 0){const n=r_.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(o_,c_)}function c_(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function dd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function l_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function u_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function d_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $d:e="ENVMAP_BLENDING_MULTIPLY";break;case jp:e="ENVMAP_BLENDING_MIX";break;case Yp:e="ENVMAP_BLENDING_ADD";break}return e}function f_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p_(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=l_(t),c=u_(t),h=h_(t),u=d_(t),f=f_(t),d=t_(t),g=n_(a),_=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==qi?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),r=Vl(r),r=ld(r,t),r=ud(r,t),o=Vl(o),o=ld(o,t),o=ud(o,t),r=hd(r),o=hd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+r,v=y+p+o,A=ad(s,s.VERTEX_SHADER,x),S=ad(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(S)||"",H=I.trim(),V=F.trim(),ee=G.trim();let j=!0,he=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,S);else{const pe=cd(s,A,"vertex"),Re=cd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+pe+`
`+Re)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||ee==="")&&(he=!1);he&&(L.diagnostics={runnable:j,programLog:H,vertexShader:{log:V,prefix:m},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(A),s.deleteShader(S),P=new ro(s,_),M=i_(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Yx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=S,this}let m_=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new b_(e),t.set(e,n)),n}}class b_{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}}function v_(i,e,t,n,s,a,r){const o=new hf,l=new g_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,L,I,F){const G=I.fog,H=F.geometry,V=M.isMeshStandardMaterial?I.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),j=ee&&ee.mapping===No?ee.image.height:null,he=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Re=pe!==void 0?pe.length:0;let Ge=0;H.morphAttributes.position!==void 0&&(Ge=1),H.morphAttributes.normal!==void 0&&(Ge=2),H.morphAttributes.color!==void 0&&(Ge=3);let st,dt,et,J;if(he){const at=Zn[he];st=at.vertexShader,dt=at.fragmentShader}else st=M.vertexShader,dt=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),J=l.getFragmentShaderID(M);const ne=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ne=F.isInstancedMesh===!0,Ie=F.isBatchedMesh===!0,b=!!M.map,K=!!M.matcap,D=!!ee,ve=!!M.aoMap,ue=!!M.lightMap,se=!!M.bumpMap,B=!!M.normalMap,ye=!!M.displacementMap,ce=!!M.emissiveMap,Le=!!M.metalnessMap,De=!!M.roughnessMap,ke=M.anisotropy>0,C=M.clearcoat>0,T=M.dispersion>0,k=M.iridescence>0,W=M.sheen>0,Q=M.transmission>0,Y=ke&&!!M.anisotropyMap,me=C&&!!M.clearcoatMap,re=C&&!!M.clearcoatNormalMap,we=C&&!!M.clearcoatRoughnessMap,Ee=k&&!!M.iridescenceMap,$=k&&!!M.iridescenceThicknessMap,te=W&&!!M.sheenColorMap,xe=W&&!!M.sheenRoughnessMap,fe=!!M.specularMap,ie=!!M.specularColorMap,Ae=!!M.specularIntensityMap,U=Q&&!!M.transmissionMap,oe=Q&&!!M.thicknessMap,de=!!M.gradientMap,Me=!!M.alphaMap,ae=M.alphaTest>0,Z=!!M.alphaHash,Pe=!!M.extensions;let Ve=qi;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const gt={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:st,fragmentShader:dt,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&F._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&F.instanceColor!==null,instancingMorph:Ne&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Wt,alphaToCoverage:!!M.alphaToCoverage,map:b,matcap:K,envMap:D,envMapMode:D&&ee.mapping,envMapCubeUVHeight:j,aoMap:ve,lightMap:ue,bumpMap:se,normalMap:B,displacementMap:f&&ye,emissiveMap:ce,normalMapObjectSpace:B&&M.normalMapType===om,normalMapTangentSpace:B&&M.normalMapType===cf,metalnessMap:Le,roughnessMap:De,anisotropy:ke,anisotropyMap:Y,clearcoat:C,clearcoatMap:me,clearcoatNormalMap:re,clearcoatRoughnessMap:we,dispersion:T,iridescence:k,iridescenceMap:Ee,iridescenceThicknessMap:$,sheen:W,sheenColorMap:te,sheenRoughnessMap:xe,specularMap:fe,specularColorMap:ie,specularIntensityMap:Ae,transmission:Q,transmissionMap:U,thicknessMap:oe,gradientMap:de,opaque:M.transparent===!1&&M.blending===$s&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:ae,alphaHash:Z,combine:M.combine,mapUv:b&&_(M.map.channel),aoMapUv:ve&&_(M.aoMap.channel),lightMapUv:ue&&_(M.lightMap.channel),bumpMapUv:se&&_(M.bumpMap.channel),normalMapUv:B&&_(M.normalMap.channel),displacementMapUv:ye&&_(M.displacementMap.channel),emissiveMapUv:ce&&_(M.emissiveMap.channel),metalnessMapUv:Le&&_(M.metalnessMap.channel),roughnessMapUv:De&&_(M.roughnessMap.channel),anisotropyMapUv:Y&&_(M.anisotropyMap.channel),clearcoatMapUv:me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:te&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(M.sheenRoughnessMap.channel),specularMapUv:fe&&_(M.specularMap.channel),specularColorMapUv:ie&&_(M.specularColorMap.channel),specularIntensityMapUv:Ae&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:oe&&_(M.thicknessMap.channel),alphaMapUv:Me&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(B||ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(b||Me),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:b&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===At,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function p(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(w,M),x(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const w=g[M.type];let L;if(w){const I=Zn[w];L=Zm.clone(I.uniforms)}else L=M.uniforms;return L}function A(M,w){let L;for(let I=0,F=h.length;I<F;I++){const G=h[I];if(G.cacheKey===w){L=G,++L.usedTimes;break}}return L===void 0&&(L=new p_(i,w,M,a),h.push(L)),L}function S(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:P}}function x_(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function __(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,g,_,m){const p=r(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){const p=r(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||__),n.length>1&&n.sort(f||fd),s.length>1&&s.sort(f||fd)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function y_(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new pd,i.set(n,[r])):s>=a.length?(r=new pd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function M_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new We};break;case"SpotLight":t={position:new N,direction:new N,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function S_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E_(i){const e=new M_,t=S_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,a=new qe,r=new qe;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,x=0,v=0,A=0,S=0,E=0;c.sort(T_);for(let M=0,w=c.length;M<w;M++){const L=c[M],I=L.color,F=L.intensity,G=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*F,u+=I.g*F,f+=I.b*F;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],F);E++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ee=L.shadow,j=t.get(L);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=V,d++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(I).multiplyScalar(F),V.distance=G,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;const ee=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,ee.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[_]=ee.matrix,L.castShadow){const j=t.get(L);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=H,v++}_++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(I).multiplyScalar(F),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=V,m++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const ee=L.shadow,j=t.get(L);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,j.shadowCameraNear=ee.camera.near,j.shadowCameraFar=ee.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=V,g++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(F),V.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=E,n.version=w_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function md(i){const e=new E_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function A_(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new md(i),e.set(s,[o])):a>=r.length?(o=new md(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function P_(i,e,t){let n=new mu;const s=new _e,a=new _e,r=new Qe,o=new Rg({depthPacking:am}),l=new Cg,c={},h=t.maxTextureSize,u={[si]:en,[en]:si,[At]:At},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let p=this.type;this.render=function(S,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==gi&&this.type===gi,G=p===gi&&this.type!==gi;for(let H=0,V=S.length;H<V;H++){const ee=S[H],j=ee.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const he=j.getFrameExtents();if(s.multiply(he),a.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/he.x),s.x=a.x*he.x,j.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/he.y),s.y=a.y*he.y,j.mapSize.y=a.y)),j.map===null||F===!0||G===!0){const Re=this.type!==gi?{minFilter:tn,magFilter:tn}:{};j.map!==null&&j.map.dispose(),j.map=new Zt(s.x,s.y,Re),j.map.texture.name=ee.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const pe=j.getViewportCount();for(let Re=0;Re<pe;Re++){const Ge=j.getViewport(Re);r.set(a.x*Ge.x,a.y*Ge.y,a.x*Ge.z,a.y*Ge.w),I.viewport(r),j.updateMatrices(ee,Re),n=j.getFrustum(),v(E,P,j.camera,ee,this.type)}j.isPointLightShadow!==!0&&this.type===gi&&y(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,L)};function y(S,E){const P=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zt(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,P,d,_,null)}function x(S,E,P,M){let w=null;const L=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=w.uuid,F=E.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let H=G[F];H===void 0&&(H=w.clone(),G[F]=H,E.addEventListener("dispose",A)),w=H}if(w.visible=E.visible,w.wireframe=E.wireframe,M===gi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=i.properties.get(w);I.light=P}return w}function v(S,E,P,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===gi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const F=e.update(S),G=S.material;if(Array.isArray(G)){const H=F.groups;for(let V=0,ee=H.length;V<ee;V++){const j=H[V],he=G[j.materialIndex];if(he&&he.visible){const pe=x(S,he,M,w);S.onBeforeShadow(i,S,E,P,F,pe,j),i.renderBufferDirect(P,null,F,pe,S,j),S.onAfterShadow(i,S,E,P,F,pe,j)}}}else if(G.visible){const H=x(S,G,M,w);S.onBeforeShadow(i,S,E,P,F,H,null),i.renderBufferDirect(P,null,F,H,S,null),S.onAfterShadow(i,S,E,P,F,H,null)}}const I=S.children;for(let F=0,G=I.length;F<G;F++)v(I[F],E,P,M,w)}function A(S){S.target.removeEventListener("dispose",A);for(const P in c){const M=c[P],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const L_={[il]:sl,[rl]:cl,[al]:ll,[ir]:ol,[sl]:il,[cl]:rl,[ll]:al,[ol]:ir};function D_(i,e){function t(){let U=!1;const oe=new Qe;let de=null;const Me=new Qe(0,0,0,0);return{setMask:function(ae){de!==ae&&!U&&(i.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Z,Pe,Ve,gt){gt===!0&&(ae*=Ve,Z*=Ve,Pe*=Ve),oe.set(ae,Z,Pe,Ve),Me.equals(oe)===!1&&(i.clearColor(ae,Z,Pe,Ve),Me.copy(oe))},reset:function(){U=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,de=null,Me=null,ae=null;return{setReversed:function(Z){if(oe!==Z){const Pe=e.get("EXT_clip_control");Z?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),oe=Z;const Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return oe},setTest:function(Z){Z?ne(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Z){de!==Z&&!U&&(i.depthMask(Z),de=Z)},setFunc:function(Z){if(oe&&(Z=L_[Z]),Me!==Z){switch(Z){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Z}},setLocked:function(Z){U=Z},setClear:function(Z){ae!==Z&&(oe&&(Z=1-Z),i.clearDepth(Z),ae=Z)},reset:function(){U=!1,de=null,Me=null,ae=null,oe=!1}}}function s(){let U=!1,oe=null,de=null,Me=null,ae=null,Z=null,Pe=null,Ve=null,gt=null;return{setTest:function(at){U||(at?ne(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(at){oe!==at&&!U&&(i.stencilMask(at),oe=at)},setFunc:function(at,li,Yn){(de!==at||Me!==li||ae!==Yn)&&(i.stencilFunc(at,li,Yn),de=at,Me=li,ae=Yn)},setOp:function(at,li,Yn){(Z!==at||Pe!==li||Ve!==Yn)&&(i.stencilOp(at,li,Yn),Z=at,Pe=li,Ve=Yn)},setLocked:function(at){U=at},setClear:function(at){gt!==at&&(i.clearStencil(at),gt=at)},reset:function(){U=!1,oe=null,de=null,Me=null,ae=null,Z=null,Pe=null,Ve=null,gt=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,A=null,S=null,E=new We(0,0,0),P=0,M=!1,w=null,L=null,I=null,F=null,G=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ee=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=ee>=1):j.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=ee>=2);let he=null,pe={};const Re=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),st=new Qe().fromArray(Re),dt=new Qe().fromArray(Ge);function et(U,oe,de,Me){const ae=new Uint8Array(4),Z=i.createTexture();i.bindTexture(U,Z),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<de;Pe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(oe+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Z}const J={};J[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),r.setFunc(ir),se(!1),B(eh),ne(i.CULL_FACE),ve(Wi);function ne(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Te(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ne(U,oe){return u[U]!==oe?(i.bindFramebuffer(U,oe),u[U]=oe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ie(U,oe){let de=d,Me=!1;if(U){de=f.get(oe),de===void 0&&(de=[],f.set(oe,de));const ae=U.textures;if(de.length!==ae.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Pe=ae.length;Z<Pe;Z++)de[Z]=i.COLOR_ATTACHMENT0+Z;de.length=ae.length,Me=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Me=!0);Me&&i.drawBuffers(de)}function b(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const K={[cs]:i.FUNC_ADD,[Pp]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};K[Dp]=i.MIN,K[Ip]=i.MAX;const D={[Np]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[kp]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(U,oe,de,Me,ae,Z,Pe,Ve,gt,at){if(U===Wi){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),U!==Cp){if(U!==m||at!==M){if((p!==cs||v!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,v=cs),at)switch(U){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,A=null,S=null,E.set(0,0,0),P=0,m=U,M=at}return}ae=ae||oe,Z=Z||de,Pe=Pe||Me,(oe!==p||ae!==v)&&(i.blendEquationSeparate(K[oe],K[ae]),p=oe,v=ae),(de!==y||Me!==x||Z!==A||Pe!==S)&&(i.blendFuncSeparate(D[de],D[Me],D[Z],D[Pe]),y=de,x=Me,A=Z,S=Pe),(Ve.equals(E)===!1||gt!==P)&&(i.blendColor(Ve.r,Ve.g,Ve.b,gt),E.copy(Ve),P=gt),m=U,M=!1}function ue(U,oe){U.side===At?Te(i.CULL_FACE):ne(i.CULL_FACE);let de=U.side===en;oe&&(de=!de),se(de),U.blending===$s&&U.transparent===!1?ve(Wi):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const Me=U.stencilWrite;o.setTest(Me),Me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){w!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),w=U)}function B(U){U!==Ep?(ne(i.CULL_FACE),U!==L&&(U===eh?i.cullFace(i.BACK):U===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),L=U}function ye(U){U!==I&&(V&&i.lineWidth(U),I=U)}function ce(U,oe,de){U?(ne(i.POLYGON_OFFSET_FILL),(F!==oe||G!==de)&&(i.polygonOffset(oe,de),F=oe,G=de)):Te(i.POLYGON_OFFSET_FILL)}function Le(U){U?ne(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function De(U){U===void 0&&(U=i.TEXTURE0+H-1),he!==U&&(i.activeTexture(U),he=U)}function ke(U,oe,de){de===void 0&&(he===null?de=i.TEXTURE0+H-1:de=he);let Me=pe[de];Me===void 0&&(Me={type:void 0,texture:void 0},pe[de]=Me),(Me.type!==U||Me.texture!==oe)&&(he!==de&&(i.activeTexture(de),he=de),i.bindTexture(U,oe||J[U]),Me.type=U,Me.texture=oe)}function C(){const U=pe[he];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(U){st.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function xe(U){dt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),dt.copy(U))}function fe(U,oe){let de=c.get(oe);de===void 0&&(de=new WeakMap,c.set(oe,de));let Me=de.get(U);Me===void 0&&(Me=i.getUniformBlockIndex(oe,U.name),de.set(U,Me))}function ie(U,oe){const Me=c.get(oe).get(U);l.get(oe)!==Me&&(i.uniformBlockBinding(oe,Me,U.__bindingPointIndex),l.set(oe,Me))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,pe={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,A=null,S=null,E=new We(0,0,0),P=0,M=!1,w=null,L=null,I=null,F=null,G=null,st.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ne,disable:Te,bindFramebuffer:Ne,drawBuffers:Ie,useProgram:b,setBlending:ve,setMaterial:ue,setFlipSided:se,setCullFace:B,setLineWidth:ye,setPolygonOffset:ce,setScissorTest:Le,activeTexture:De,bindTexture:ke,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:Ee,texImage3D:$,updateUBOMapping:fe,uniformBlockBinding:ie,texStorage2D:re,texStorage3D:we,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:me,scissor:te,viewport:xe,reset:Ae}}function I_(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return d?new OffscreenCanvas(C,T):na("canvas")}function _(C,T,k){let W=1;const Q=ke(C);if((Q.width>k||Q.height>k)&&(W=k/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(W*Q.width),me=Math.floor(W*Q.height);u===void 0&&(u=g(Y,me));const re=T?g(Y,me):u;return re.width=Y,re.height=me,re.getContext("2d").drawImage(C,0,0,Y,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+me+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,T,k,W,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=T;if(T===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),T===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){const me=Q?_o:Ze.getTransfer(W);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=me===pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(C,T){let k;return C?T===null||T===Xi||T===Jr?k=i.DEPTH24_STENCIL8:T===Wn?k=i.DEPTH32F_STENCIL8:T===$r&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===Jr?k=i.DEPTH_COMPONENT24:T===Wn?k=i.DEPTH_COMPONENT32F:T===$r&&(k=i.DEPTH_COMPONENT16),k}function A(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==Ct?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function S(C){const T=C.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),w(T)}function P(C){const T=n.get(C);if(T.__webglInit===void 0)return;const k=C.source,W=f.get(k);if(W){const Q=W[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys(W).length===0&&f.delete(k)}n.remove(C)}function M(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const k=C.source,W=f.get(k);delete W[T.__cacheKey],r.memory.textures--}function w(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let Q=0;Q<T.__webglFramebuffer[W].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[W][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)i.deleteFramebuffer(T.__webglFramebuffer[W]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=C.textures;for(let W=0,Q=k.length;W<Q;W++){const Y=n.get(k[W]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(k[W])}n.remove(C)}let L=0;function I(){L=0}function F(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function G(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function H(C,T){const k=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const W=C.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function V(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){J(k,C,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function ee(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){J(k,C,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function j(C,T){const k=n.get(C);if(C.version>0&&k.__version!==C.version){ne(k,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const he={[vs]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},pe={[tn]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Re={[cm]:i.NEVER,[pm]:i.ALWAYS,[lm]:i.LESS,[lu]:i.LEQUAL,[um]:i.EQUAL,[fm]:i.GEQUAL,[hm]:i.GREATER,[dm]:i.NOTEQUAL};function Ge(C,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ct||T.magFilter===Qa||T.magFilter===Nr||T.magFilter===xi||T.minFilter===Ct||T.minFilter===Qa||T.minFilter===Nr||T.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,he[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,he[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,he[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Nr&&T.minFilter!==xi||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",S));const W=T.source;let Q=f.get(W);Q===void 0&&(Q={},f.set(W,Q));const Y=G(T);if(Y!==C.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Q[Y].usedTimes++;const me=Q[C.__cacheKey];me!==void 0&&(Q[C.__cacheKey].usedTimes--,me.usedTimes===0&&M(T)),C.__cacheKey=Y,C.__webglTexture=Q[Y].texture}return k}function dt(C,T,k){return Math.floor(Math.floor(C/k)/T)}function et(C,T,k,W){const Y=C.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,W,T.data);else{Y.sort(($,te)=>$.start-te.start);let me=0;for(let $=1;$<Y.length;$++){const te=Y[me],xe=Y[$],fe=te.start+te.count,ie=dt(xe.start,T.width,4),Ae=dt(te.start,T.width,4);xe.start<=fe+1&&ie===Ae&&dt(xe.start+xe.count-1,T.width,4)===ie?te.count=Math.max(te.count,xe.start+xe.count-te.start):(++me,Y[me]=xe)}Y.length=me+1;const re=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let $=0,te=Y.length;$<te;$++){const xe=Y[$],fe=Math.floor(xe.start/4),ie=Math.ceil(xe.count/4),Ae=fe%T.width,U=Math.floor(fe/T.width),oe=ie,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ae,U,oe,de,k,W,T.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function J(C,T,k){let W=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=i.TEXTURE_3D);const Q=st(C,T),Y=T.source;t.bindTexture(W,C.__webglTexture,i.TEXTURE0+k);const me=n.get(Y);if(Y.version!==me.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);const re=Ze.getPrimaries(Ze.workingColorSpace),we=T.colorSpace===ti?null:Ze.getPrimaries(T.colorSpace),Ee=T.colorSpace===ti||re===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let $=_(T.image,!1,s.maxTextureSize);$=De(T,$);const te=a.convert(T.format,T.colorSpace),xe=a.convert(T.type);let fe=x(T.internalFormat,te,xe,T.colorSpace,T.isVideoTexture);Ge(W,T);let ie;const Ae=T.mipmaps,U=T.isVideoTexture!==!0,oe=me.__version===void 0||Q===!0,de=Y.dataReady,Me=A(T,$);if(T.isDepthTexture)fe=v(T.format===Qr,T.type),oe&&(U?t.texStorage2D(i.TEXTURE_2D,1,fe,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,fe,$.width,$.height,0,te,xe,null));else if(T.isDataTexture)if(Ae.length>0){U&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,fe,Ae[0].width,Ae[0].height);for(let ae=0,Z=Ae.length;ae<Z;ae++)ie=Ae[ae],U?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,te,xe,ie.data):t.texImage2D(i.TEXTURE_2D,ae,fe,ie.width,ie.height,0,te,xe,ie.data);T.generateMipmaps=!1}else U?(oe&&t.texStorage2D(i.TEXTURE_2D,Me,fe,$.width,$.height),de&&et(T,$,te,xe)):t.texImage2D(i.TEXTURE_2D,0,fe,$.width,$.height,0,te,xe,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,fe,Ae[0].width,Ae[0].height,$.depth);for(let ae=0,Z=Ae.length;ae<Z;ae++)if(ie=Ae[ae],T.format!==An)if(te!==null)if(U){if(de)if(T.layerUpdates.size>0){const Pe=qh(ie.width,ie.height,T.format,T.type);for(const Ve of T.layerUpdates){const gt=ie.data.subarray(Ve*Pe/ie.data.BYTES_PER_ELEMENT,(Ve+1)*Pe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ve,ie.width,ie.height,1,te,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ie.width,ie.height,$.depth,te,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,fe,ie.width,ie.height,$.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ie.width,ie.height,$.depth,te,xe,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,fe,ie.width,ie.height,$.depth,0,te,xe,ie.data)}else{U&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,fe,Ae[0].width,Ae[0].height);for(let ae=0,Z=Ae.length;ae<Z;ae++)ie=Ae[ae],T.format!==An?te!==null?U?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,te,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,fe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ie.width,ie.height,te,xe,ie.data):t.texImage2D(i.TEXTURE_2D,ae,fe,ie.width,ie.height,0,te,xe,ie.data)}else if(T.isDataArrayTexture)if(U){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,fe,$.width,$.height,$.depth),de)if(T.layerUpdates.size>0){const ae=qh($.width,$.height,T.format,T.type);for(const Z of T.layerUpdates){const Pe=$.data.subarray(Z*ae/$.data.BYTES_PER_ELEMENT,(Z+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,$.width,$.height,1,te,xe,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,te,xe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,$.width,$.height,$.depth,0,te,xe,$.data);else if(T.isData3DTexture)U?(oe&&t.texStorage3D(i.TEXTURE_3D,Me,fe,$.width,$.height,$.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,te,xe,$.data)):t.texImage3D(i.TEXTURE_3D,0,fe,$.width,$.height,$.depth,0,te,xe,$.data);else if(T.isFramebufferTexture){if(oe)if(U)t.texStorage2D(i.TEXTURE_2D,Me,fe,$.width,$.height);else{let ae=$.width,Z=$.height;for(let Pe=0;Pe<Me;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,fe,ae,Z,0,te,xe,null),ae>>=1,Z>>=1}}else if(Ae.length>0){if(U&&oe){const ae=ke(Ae[0]);t.texStorage2D(i.TEXTURE_2D,Me,fe,ae.width,ae.height)}for(let ae=0,Z=Ae.length;ae<Z;ae++)ie=Ae[ae],U?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,te,xe,ie):t.texImage2D(i.TEXTURE_2D,ae,fe,te,xe,ie);T.generateMipmaps=!1}else if(U){if(oe){const ae=ke($);t.texStorage2D(i.TEXTURE_2D,Me,fe,ae.width,ae.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,xe,$)}else t.texImage2D(i.TEXTURE_2D,0,fe,te,xe,$);m(T)&&p(W),me.__version=Y.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ne(C,T,k){if(T.image.length!==6)return;const W=st(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const Y=n.get(Q);if(Q.version!==Y.__version||W===!0){t.activeTexture(i.TEXTURE0+k);const me=Ze.getPrimaries(Ze.workingColorSpace),re=T.colorSpace===ti?null:Ze.getPrimaries(T.colorSpace),we=T.colorSpace===ti||me===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,$=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Z=0;Z<6;Z++)!Ee&&!$?te[Z]=_(T.image[Z],!0,s.maxCubemapSize):te[Z]=$?T.image[Z].image:T.image[Z],te[Z]=De(T,te[Z]);const xe=te[0],fe=a.convert(T.format,T.colorSpace),ie=a.convert(T.type),Ae=x(T.internalFormat,fe,ie,T.colorSpace),U=T.isVideoTexture!==!0,oe=Y.__version===void 0||W===!0,de=Q.dataReady;let Me=A(T,xe);Ge(i.TEXTURE_CUBE_MAP,T);let ae;if(Ee){U&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ae,xe.width,xe.height);for(let Z=0;Z<6;Z++){ae=te[Z].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){const Ve=ae[Pe];T.format!==An?fe!==null?U?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe,0,0,Ve.width,Ve.height,fe,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe,Ae,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe,0,0,Ve.width,Ve.height,fe,ie,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe,Ae,Ve.width,Ve.height,0,fe,ie,Ve.data)}}}else{if(ae=T.mipmaps,U&&oe){ae.length>0&&Me++;const Z=ke(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ae,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if($){U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,te[Z].width,te[Z].height,fe,ie,te[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ae,te[Z].width,te[Z].height,0,fe,ie,te[Z].data);for(let Pe=0;Pe<ae.length;Pe++){const gt=ae[Pe].image[Z].image;U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe+1,0,0,gt.width,gt.height,fe,ie,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe+1,Ae,gt.width,gt.height,0,fe,ie,gt.data)}}else{U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe,ie,te[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ae,fe,ie,te[Z]);for(let Pe=0;Pe<ae.length;Pe++){const Ve=ae[Pe];U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe+1,0,0,fe,ie,Ve.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe+1,Ae,fe,ie,Ve.image[Z])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Te(C,T,k,W,Q,Y){const me=a.convert(k.format,k.colorSpace),re=a.convert(k.type),we=x(k.internalFormat,me,re,k.colorSpace),Ee=n.get(T),$=n.get(k);if($.__renderTarget=T,!Ee.__hasExternalTextures){const te=Math.max(1,T.width>>Y),xe=Math.max(1,T.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,we,te,xe,T.depth,0,me,re,null):t.texImage2D(Q,Y,we,te,xe,0,me,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,$.__webglTexture,0,ye(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,$.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const W=T.depthTexture,Q=W&&W.isDepthTexture?W.type:null,Y=v(T.stencilBuffer,Q),me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=ye(T);ce(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Y,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,C)}else{const W=T.textures;for(let Q=0;Q<W.length;Q++){const Y=W[Q],me=a.convert(Y.format,Y.colorSpace),re=a.convert(Y.type),we=x(Y.internalFormat,me,re,Y.colorSpace),Ee=ye(T);k&&ce(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,T.width,T.height):ce(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(T.depthTexture);W.__renderTarget=T,(!W.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const Q=W.__webglTexture,Y=ye(T);if(T.depthTexture.format===Zr)ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Qr)ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function b(C){const T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const W=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=W}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const W=C.texture.mipmaps;W&&W.length>0?Ie(T.__webglFramebuffer[0],C):Ie(T.__webglFramebuffer,C)}else if(k){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=i.createRenderbuffer(),Ne(T.__webglDepthbuffer[W],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{const W=C.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ne(T.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(C,T,k){const W=n.get(C);T!==void 0&&Te(W.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&b(C)}function D(C){const T=C.texture,k=n.get(C),W=n.get(T);C.addEventListener("dispose",E);const Q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=T.version,r.memory.textures++),Y){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let we=0;we<T.mipmaps.length;we++)k.__webglFramebuffer[re][we]=i.createFramebuffer()}else k.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)k.__webglFramebuffer[re]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(me)for(let re=0,we=Q.length;re<we;re++){const Ee=n.get(Q[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&ce(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){const we=Q[re];k.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[re]);const Ee=a.convert(we.format,we.colorSpace),$=a.convert(we.type),te=x(we.internalFormat,Ee,$,we.colorSpace,C.isXRRenderTarget===!0),xe=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,k.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)Te(k.__webglFramebuffer[re][we],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,we);else Te(k.__webglFramebuffer[re],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let re=0,we=Q.length;re<we;re++){const Ee=Q[re],$=n.get(Ee);let te=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,$.__webglTexture),Ge(te,Ee),Te(k.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+re,te,0),m(Ee)&&p(te)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,W.__webglTexture),Ge(re,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)Te(k.__webglFramebuffer[we],C,T,i.COLOR_ATTACHMENT0,re,we);else Te(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,re,0);m(T)&&p(re),t.unbindTexture()}C.depthBuffer&&b(C)}function ve(C){const T=C.textures;for(let k=0,W=T.length;k<W;k++){const Q=T[k];if(m(Q)){const Y=y(C),me=n.get(Q).__webglTexture;t.bindTexture(Y,me),p(Y),t.unbindTexture()}}}const ue=[],se=[];function B(C){if(C.samples>0){if(ce(C)===!1){const T=C.textures,k=C.width,W=C.height;let Q=i.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),re=T.length>1;if(re)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);const $=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,k,W,0,0,k,W,Q,i.NEAREST),l===!0&&(ue.length=0,se.length=0,ue.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ue.push(Y),se.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);const $=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function ce(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(C){const T=r.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function De(C,T){const k=C.colorSpace,W=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Wt&&k!==ti&&(Ze.getTransfer(k)===pt?(W!==An||Q!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=j,this.rebindTextures=K,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=b,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ce}function N_(i,e){function t(n,s=ti){let a;const r=Ze.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===su)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qd)return i.BYTE;if(n===ef)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===nu)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===rf)return i.RGB;if(n===An)return i.RGBA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===ru)return i.RED;if(n===au)return i.RED_INTEGER;if(n===af)return i.RG;if(n===ou)return i.RG_INTEGER;if(n===cu)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===eo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===eo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===bl||n===vl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===gl||n===bl)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===_l||n===yl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Dl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===xl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Nl||n===Ul)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Il)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===kl||n===zl||n===Ol)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Fl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class k_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ln({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z_ extends pr{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new k_,p={},y=t.getContextAttributes();let x=null,v=null;const A=[],S=[],E=new _e;let P=null;const M=new Qt;M.viewport=new Qe;const w=new Qt;w.viewport=new Qe;const L=[M,w],I=new $g;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=A[J];return ne===void 0&&(ne=new _c,A[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=A[J];return ne===void 0&&(ne=new _c,A[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=A[J];return ne===void 0&&(ne=new _c,A[J]=ne),ne.getHandSpace()};function H(J){const ne=S.indexOf(J.inputSource);if(ne===-1)return;const Te=A[ne];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||r),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<A.length;J++){const ne=S[J];ne!==null&&(S[J]=null,A[J].disconnect(ne))}F=null,G=null,m.reset();for(const J in p)delete p[J];e.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,Ie=null;y.depth&&(Ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Qr:Zr,Ne=y.stencil?Jr:Xi);const b={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(b),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Zt(f.textureWidth,f.textureHeight,{format:An,type:ri,depthTexture:new bu(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zt(d.framebufferWidth,d.framebufferHeight,{format:An,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(J){for(let ne=0;ne<J.removed.length;ne++){const Te=J.removed[ne],Ne=S.indexOf(Te);Ne>=0&&(S[Ne]=null,A[Ne].disconnect(Te))}for(let ne=0;ne<J.added.length;ne++){const Te=J.added[ne];let Ne=S.indexOf(Te);if(Ne===-1){for(let b=0;b<A.length;b++)if(b>=S.length){S.push(Te),Ne=b;break}else if(S[b]===null){S[b]=Te,Ne=b;break}if(Ne===-1)break}const Ie=A[Ne];Ie&&Ie.connect(Te)}}const j=new N,he=new N;function pe(J,ne,Te){j.setFromMatrixPosition(ne.matrixWorld),he.setFromMatrixPosition(Te.matrixWorld);const Ne=j.distanceTo(he),Ie=ne.projectionMatrix.elements,b=Te.projectionMatrix.elements,K=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),ve=(Ie[9]+1)/Ie[5],ue=(Ie[9]-1)/Ie[5],se=(Ie[8]-1)/Ie[0],B=(b[8]+1)/b[0],ye=K*se,ce=K*B,Le=Ne/(-se+B),De=Le*-se;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(De),J.translateZ(Le),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ie[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ke=K+Le,C=D+Le,T=ye-De,k=ce+(Ne-De),W=ve*D/C*ke,Q=ue*D/C*ke;J.projectionMatrix.makePerspective(T,k,W,Q,ke,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Re(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ne=J.near,Te=J.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),I.near=w.near=M.near=ne,I.far=w.far=M.far=Te,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=J.layers.mask|6,M.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;const Ne=J.parent,Ie=I.cameras;Re(I,Ne);for(let b=0;b<Ie.length;b++)Re(Ie[b],Ne);Ie.length===2?pe(I,M,w):I.projectionMatrix.copy(M.projectionMatrix),Ge(J,I,Ne)};function Ge(J,ne,Te){Te===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return p[J]};let st=null;function dt(J,ne){if(h=ne.getViewerPose(c||r),g=ne,h!==null){const Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ne=!1;Te.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let D=0;D<Te.length;D++){const ve=Te[D];let ue=null;if(d!==null)ue=d.getViewport(ve);else{const B=u.getViewSubImage(f,ve);ue=B.viewport,D===0&&(e.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(v))}let se=L[D];se===void 0&&(se=new Qt,se.layers.enable(D),se.viewport=new Qe,L[D]=se),se.matrix.fromArray(ve.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ve.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ue.x,ue.y,ue.width,ue.height),D===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(se)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const D=u.getDepthInformation(Te[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Te.length;D++){const ve=Te[D].camera;if(ve){let ue=p[ve];ue||(ue=new Mf,p[ve]=ue);const se=u.getCameraImage(ve);ue.sourceTexture=se}}}}for(let Te=0;Te<A.length;Te++){const Ne=S[Te],Ie=A[Te];Ne!==null&&Ie!==void 0&&Ie.update(Ne,ne,c||r)}st&&st(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const et=new Pf;et.setAnimationLoop(dt),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}}const ns=new ai,O_=new qe;function B_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),_(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,ns.copy(v),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(ns)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(y,A);const S=e.render.frame;a[y.id]!==S&&(f(y),a[y.id]=S)}function h(y){const x=u();y.__bindingPointIndex=x;const v=i.createBuffer(),A=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=v.length;S<E;S++){const P=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=P.length;M<w;M++){const L=P[M];if(d(L,S,M,A)===!0){const I=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let H=0;H<F.length;H++){const V=F[H],ee=_(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+G,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,G),G+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,A){const S=y.value,E=x+"_"+v;if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:A[E]=S.clone(),!0;{const P=A[E];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return A[E]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(y){const x=y.uniforms;let v=0;const A=16;for(let E=0,P=x.length;E<P;E++){const M=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,L=M.length;w<L;w++){const I=M[w],F=Array.isArray(I.value)?I.value:[I.value];for(let G=0,H=F.length;G<H;G++){const V=F[G],ee=_(V),j=v%A,he=j%ee.boundary,pe=j+he;v+=he,pe!==0&&A-pe<ee.storage&&(v+=A-pe),I.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=ee.storage}}}const S=v%A;return S>0&&(v+=A-S),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class G_{constructor(e={}){const{canvas:t=Dm(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ht;let S=0,E=0,P=null,M=-1,w=null;const L=new Qe,I=new Qe;let F=null;const G=new We(0);let H=0,V=t.width,ee=t.height,j=1,he=null,pe=null;const Re=new Qe(0,0,V,ee),Ge=new Qe(0,0,V,ee);let st=!1;const dt=new mu;let et=!1,J=!1;const ne=new qe,Te=new N,Ne=new Qe,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let b=!1;function K(){return P===null?j:1}let D=n;function ve(R,z){return t.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){const z="webgl2";if(D=ve(z,R),D===null)throw ve(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,se,B,ye,ce,Le,De,ke,C,T,k,W,Q,Y,me,re,we,Ee,$,te,xe,fe,ie,Ae;function U(){ue=new Zv(D),ue.init(),fe=new N_(D,ue),se=new qv(D,ue,e,fe),B=new D_(D,ue),se.reversedDepthBuffer&&f&&B.buffers.depth.setReversed(!0),ye=new tx(D),ce=new x_,Le=new I_(D,ue,B,ce,se,fe,ye),De=new jv(v),ke=new Jv(v),C=new o0(D),ie=new Vv(D,C),T=new Qv(D,C,ye,ie),k=new ix(D,T,C,ye),$=new nx(D,se,Le),re=new Xv(ce),W=new v_(v,De,ke,ue,se,ie,re),Q=new B_(v,ce),Y=new y_,me=new A_(ue),Ee=new Gv(v,De,ke,B,k,d,l),we=new P_(v,k,se),Ae=new H_(D,ye,se,B),te=new Wv(D,ue,ye),xe=new ex(D,ue,ye),ye.programs=W.programs,v.capabilities=se,v.extensions=ue,v.properties=ce,v.renderLists=Y,v.shadowMap=we,v.state=B,v.info=ye}U();const oe=new z_(v,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(V,ee,!1))},this.getSize=function(R){return R.set(V,ee)},this.setSize=function(R,z,q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,ee=z,t.width=Math.floor(R*j),t.height=Math.floor(z*j),q===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(V*j,ee*j).floor()},this.setDrawingBufferSize=function(R,z,q){V=R,ee=z,j=q,t.width=Math.floor(R*q),t.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Re)},this.setViewport=function(R,z,q,X){R.isVector4?Re.set(R.x,R.y,R.z,R.w):Re.set(R,z,q,X),B.viewport(L.copy(Re).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(Ge)},this.setScissor=function(R,z,q,X){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,z,q,X),B.scissor(I.copy(Ge).multiplyScalar(j).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){B.setScissorTest(st=R)},this.setOpaqueSort=function(R){he=R},this.setTransparentSort=function(R){pe=R},this.getClearColor=function(R){return R.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,q=!0){let X=0;if(R){let O=!1;if(P!==null){const le=P.texture.format;O=le===cu||le===ou||le===au}if(O){const le=P.texture.type,be=le===ri||le===Xi||le===$r||le===Jr||le===iu||le===su,Ce=Ee.getClearColor(),Se=Ee.getClearAlpha(),ze=Ce.r,Oe=Ce.g,Ue=Ce.b;be?(g[0]=ze,g[1]=Oe,g[2]=Ue,g[3]=Se,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ze,_[1]=Oe,_[2]=Ue,_[3]=Se,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}z&&(X|=D.DEPTH_BUFFER_BIT),q&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ee.dispose(),Y.dispose(),me.dispose(),ce.dispose(),De.dispose(),ke.dispose(),k.dispose(),ie.dispose(),Ae.dispose(),W.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Yn),oe.removeEventListener("sessionend",Wu),Ki.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=ye.autoReset,z=we.enabled,q=we.autoUpdate,X=we.needsUpdate,O=we.type;U(),ye.autoReset=R,we.enabled=z,we.autoUpdate=q,we.needsUpdate=X,we.type=O}function ae(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Z(R){const z=R.target;z.removeEventListener("dispose",Z),Pe(z)}function Pe(R){Ve(R),ce.remove(R)}function Ve(R){const z=ce.get(R).programs;z!==void 0&&(z.forEach(function(q){W.releaseProgram(q)}),R.isShaderMaterial&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,X,O,le){z===null&&(z=Ie);const be=O.isMesh&&O.matrixWorld.determinant()<0,Ce=hp(R,z,q,X,O);B.setMaterial(X,be);let Se=q.index,ze=1;if(X.wireframe===!0){if(Se=T.getWireframeAttribute(q),Se===void 0)return;ze=2}const Oe=q.drawRange,Ue=q.attributes.position;let Je=Oe.start*ze,ft=(Oe.start+Oe.count)*ze;le!==null&&(Je=Math.max(Je,le.start*ze),ft=Math.min(ft,(le.start+le.count)*ze)),Se!==null?(Je=Math.max(Je,0),ft=Math.min(ft,Se.count)):Ue!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,Ue.count));const Tt=ft-Je;if(Tt<0||Tt===1/0)return;ie.setup(O,X,Ce,q,Se);let xt,mt=te;if(Se!==null&&(xt=C.get(Se),mt=xe,mt.setIndex(xt)),O.isMesh)X.wireframe===!0?(B.setLineWidth(X.wireframeLinewidth*K()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(O.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),B.setLineWidth(Fe*K()),O.isLineSegments?mt.setMode(D.LINES):O.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else O.isPoints?mt.setMode(D.POINTS):O.isSprite&&mt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,St=O._multiDrawCounts,tt=O._multiDrawCount,un=Se?C.get(Se).bytesPerElement:1,ws=ce.get(X).currentProgram.getUniforms();for(let hn=0;hn<tt;hn++)ws.setValue(D,"_gl_DrawID",hn),mt.render(Fe[hn]/un,St[hn])}else if(O.isInstancedMesh)mt.renderInstances(Je,Tt,O.count);else if(q.isInstancedBufferGeometry){const Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,Fe);mt.renderInstances(Je,Tt,St)}else mt.render(Je,Tt)};function gt(R,z,q){R.transparent===!0&&R.side===At&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,pa(R,z,q),R.side=si,R.needsUpdate=!0,pa(R,z,q),R.side=At):pa(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),p=me.get(q),p.init(z),x.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==q&&R.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const le=O.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){const Ce=le[be];gt(Ce,q,O),X.add(Ce)}else gt(le,q,O),X.add(le)}),p=x.pop(),X},this.compileAsync=function(R,z,q=null){const X=this.compile(R,z,q);return new Promise(O=>{function le(){if(X.forEach(function(be){ce.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){O(R);return}setTimeout(le,10)}ue.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let at=null;function li(R){at&&at(R)}function Yn(){Ki.stop()}function Wu(){Ki.start()}const Ki=new Pf;Ki.setAnimationLoop(li),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(R){at=R,oe.setAnimationLoop(R),R===null?Ki.stop():Ki.start()},oe.addEventListener("sessionstart",Yn),oe.addEventListener("sessionend",Wu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,P),p=me.get(R,x.length),p.init(z),x.push(p),ne.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),dt.setFromProjectionMatrix(ne,ni,z.reversedDepth),J=this.localClippingEnabled,et=re.init(this.clippingPlanes,J),m=Y.get(R,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){const le=v.xr.getDepthSensingMesh();le!==null&&jo(le,z,-1/0,v.sortObjects)}jo(R,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(he,pe),b=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,b&&Ee.addToRenderList(m,R),this.info.render.frame++,et===!0&&re.beginShadows();const q=p.state.shadowsArray;we.render(q,R,z),et===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){const le=z.cameras;if(O.length>0)for(let be=0,Ce=le.length;be<Ce;be++){const Se=le[be];Xu(X,O,R,Se)}b&&Ee.render(R);for(let be=0,Ce=le.length;be<Ce;be++){const Se=le[be];qu(m,R,Se,Se.viewport)}}else O.length>0&&Xu(X,O,R,z),b&&Ee.render(R),qu(m,R,z);P!==null&&E===0&&(Le.updateMultisampleRenderTarget(P),Le.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,z),ie.resetDefaultState(),M=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jo(R,z,q,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||dt.intersectsSprite(R)){X&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const be=k.update(R),Ce=R.material;Ce.visible&&m.push(R,be,Ce,q,Ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||dt.intersectsObject(R))){const be=k.update(R),Ce=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ne.copy(be.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){const Se=be.groups;for(let ze=0,Oe=Se.length;ze<Oe;ze++){const Ue=Se[ze],Je=Ce[Ue.materialIndex];Je&&Je.visible&&m.push(R,be,Je,q,Ne.z,Ue)}}else Ce.visible&&m.push(R,be,Ce,q,Ne.z,null)}}const le=R.children;for(let be=0,Ce=le.length;be<Ce;be++)jo(le[be],z,q,X)}function qu(R,z,q,X){const O=R.opaque,le=R.transmissive,be=R.transparent;p.setupLightsView(q),et===!0&&re.setGlobalState(v.clippingPlanes,q),X&&B.viewport(L.copy(X)),O.length>0&&fa(O,z,q),le.length>0&&fa(le,z,q),be.length>0&&fa(be,z,q),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Xu(R,z,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Zt(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?ji:ri,minFilter:xi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const le=p.state.transmissionRenderTarget[X.id],be=X.viewport||L;le.setSize(be.z*v.transmissionResolutionScale,be.w*v.transmissionResolutionScale);const Ce=v.getRenderTarget(),Se=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(G),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),b&&Ee.render(q);const Oe=v.toneMapping;v.toneMapping=qi;const Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),et===!0&&re.setGlobalState(v.clippingPlanes,X),fa(R,q,X),Le.updateMultisampleRenderTarget(le),Le.updateRenderTargetMipmap(le),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ft=0,Tt=z.length;ft<Tt;ft++){const xt=z[ft],mt=xt.object,Fe=xt.geometry,St=xt.material,tt=xt.group;if(St.side===At&&mt.layers.test(X.layers)){const un=St.side;St.side=en,St.needsUpdate=!0,ju(mt,q,X,Fe,St,tt),St.side=un,St.needsUpdate=!0,Je=!0}}Je===!0&&(Le.updateMultisampleRenderTarget(le),Le.updateRenderTargetMipmap(le))}v.setRenderTarget(Ce,Se,ze),v.setClearColor(G,H),Ue!==void 0&&(X.viewport=Ue),v.toneMapping=Oe}function fa(R,z,q){const X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,le=R.length;O<le;O++){const be=R[O],Ce=be.object,Se=be.geometry,ze=be.group;let Oe=be.material;Oe.allowOverride===!0&&X!==null&&(Oe=X),Ce.layers.test(q.layers)&&ju(Ce,z,q,Se,Oe,ze)}}function ju(R,z,q,X,O,le){R.onBeforeRender(v,z,q,X,O,le),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(v,z,q,X,R,le),O.transparent===!0&&O.side===At&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,v.renderBufferDirect(q,z,X,O,R,le),O.side=si,O.needsUpdate=!0,v.renderBufferDirect(q,z,X,O,R,le),O.side=At):v.renderBufferDirect(q,z,X,O,R,le),R.onAfterRender(v,z,q,X,O,le)}function pa(R,z,q){z.isScene!==!0&&(z=Ie);const X=ce.get(R),O=p.state.lights,le=p.state.shadowsArray,be=O.state.version,Ce=W.getParameters(R,O.state,le,z,q),Se=W.getProgramCacheKey(Ce);let ze=X.programs;X.environment=R.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(R.isMeshStandardMaterial?ke:De).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",Z),ze=new Map,X.programs=ze);let Oe=ze.get(Se);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===be)return Ku(R,Ce),Oe}else Ce.uniforms=W.getUniforms(R),R.onBeforeCompile(Ce,v),Oe=W.acquireProgram(Ce,Se),ze.set(Se,Oe),X.uniforms=Ce.uniforms;const Ue=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=re.uniform),Ku(R,Ce),X.needsLights=fp(R),X.lightsStateVersion=be,X.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function Yu(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=ro.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Ku(R,z){const q=ce.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function hp(R,z,q,X,O){z.isScene!==!0&&(z=Ie),Le.resetTextureUnits();const le=z.fog,be=X.isMeshStandardMaterial?z.environment:null,Ce=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wt,Se=(X.isMeshStandardMaterial?ke:De).get(X.envMap||be),ze=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Oe=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color;let Tt=qi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=v.toneMapping);const xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=xt!==void 0?xt.length:0,Fe=ce.get(X),St=p.state.lights;if(et===!0&&(J===!0||R!==w)){const Xt=R===w&&X.id===M;re.setState(X,R,Xt)}let tt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==St.state.version||Fe.outputColorSpace!==Ce||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Se||X.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==ze||Fe.vertexTangents!==Oe||Fe.morphTargets!==Ue||Fe.morphNormals!==Je||Fe.morphColors!==ft||Fe.toneMapping!==Tt||Fe.morphTargetsCount!==mt)&&(tt=!0):(tt=!0,Fe.__version=X.version);let un=Fe.currentProgram;tt===!0&&(un=pa(X,z,O));let ws=!1,hn=!1,yr=!1;const wt=un.getUniforms(),vn=Fe.uniforms;if(B.useProgram(un.program)&&(ws=!0,hn=!0,yr=!0),X.id!==M&&(M=X.id,hn=!0),ws||w!==R){B.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(D,"projectionMatrix",R.projectionMatrix),wt.setValue(D,"viewMatrix",R.matrixWorldInverse);const nn=wt.map.cameraPosition;nn!==void 0&&nn.setValue(D,Te.setFromMatrixPosition(R.matrixWorld)),se.logarithmicDepthBuffer&&wt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&wt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,hn=!0,yr=!0)}if(O.isSkinnedMesh){wt.setOptional(D,O,"bindMatrix"),wt.setOptional(D,O,"bindMatrixInverse");const Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(D,"boneTexture",Xt.boneTexture,Le))}O.isBatchedMesh&&(wt.setOptional(D,O,"batchingTexture"),wt.setValue(D,"batchingTexture",O._matricesTexture,Le),wt.setOptional(D,O,"batchingIdTexture"),wt.setValue(D,"batchingIdTexture",O._indirectTexture,Le),wt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&wt.setValue(D,"batchingColorTexture",O._colorsTexture,Le));const xn=q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&$.update(O,q,un),(hn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,wt.setValue(D,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=Se,vn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),hn&&(wt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&dp(vn,yr),le&&X.fog===!0&&Q.refreshFogUniforms(vn,le),Q.refreshMaterialUniforms(vn,X,j,ee,p.state.transmissionRenderTarget[R.id]),ro.upload(D,Yu(Fe),vn,Le)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ro.upload(D,Yu(Fe),vn,Le),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&wt.setValue(D,"center",O.center),wt.setValue(D,"modelViewMatrix",O.modelViewMatrix),wt.setValue(D,"normalMatrix",O.normalMatrix),wt.setValue(D,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Xt=X.uniformsGroups;for(let nn=0,Yo=Xt.length;nn<Yo;nn++){const $i=Xt[nn];Ae.update($i,un),Ae.bind($i,un)}}return un}function dp(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function fp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,z,q){const X=ce.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=z,ce.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){const q=ce.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};const pp=D.createFramebuffer();this.setRenderTarget=function(R,z=0,q=0){P=R,S=z,E=q;let X=!0,O=null,le=!1,be=!1;if(R){const Se=ce.get(R);if(Se.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)Le.setupRenderTarget(R);else if(Se.__hasExternalTextures)Le.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ue=R.depthTexture;if(Se.__boundDepthTexture!==Ue){if(Ue!==null&&ce.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(R)}}const ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);const Oe=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?O=Oe[z][q]:O=Oe[z],le=!0):R.samples>0&&Le.useMultisampledRTT(R)===!1?O=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?O=Oe[q]:O=Oe,L.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else L.copy(Re).multiplyScalar(j).floor(),I.copy(Ge).multiplyScalar(j).floor(),F=st;if(q!==0&&(O=pp),B.bindFramebuffer(D.FRAMEBUFFER,O)&&X&&B.drawBuffers(R,O),B.viewport(L),B.scissor(I),B.setScissorTest(F),le){const Se=ce.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,q)}else if(be){const Se=z;for(let ze=0;ze<R.textures.length;ze++){const Oe=ce.get(R.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,Oe.__webglTexture,q,Se)}}else if(R!==null&&q!==0){const Se=ce.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(R,z,q,X,O,le,be,Ce=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Se){B.bindFramebuffer(D.FRAMEBUFFER,Se);try{const ze=R.textures[Ce],Oe=ze.format,Ue=ze.type;if(!se.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&q>=0&&q<=R.height-O&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(z,q,X,O,fe.convert(Oe),fe.convert(Ue),le))}finally{const ze=P!==null?ce.get(P).__webglFramebuffer:null;B.bindFramebuffer(D.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,X,O,le,be,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Se)if(z>=0&&z<=R.width-X&&q>=0&&q<=R.height-O){B.bindFramebuffer(D.FRAMEBUFFER,Se);const ze=R.textures[Ce],Oe=ze.format,Ue=ze.type;if(!se.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(z,q,X,O,fe.convert(Oe),fe.convert(Ue),0);const ft=P!==null?ce.get(P).__webglFramebuffer:null;B.bindFramebuffer(D.FRAMEBUFFER,ft);const Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Im(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(Je),D.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,q=0){const X=Math.pow(2,-q),O=Math.floor(R.image.width*X),le=Math.floor(R.image.height*X),be=z!==null?z.x:0,Ce=z!==null?z.y:0;Le.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,be,Ce,O,le),B.unbindTexture()};const mp=D.createFramebuffer(),gp=D.createFramebuffer();this.copyTextureToTexture=function(R,z,q=null,X=null,O=0,le=null){le===null&&(O!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let be,Ce,Se,ze,Oe,Ue,Je,ft,Tt;const xt=R.isCompressedTexture?R.mipmaps[le]:R.image;if(q!==null)be=q.max.x-q.min.x,Ce=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,Oe=q.min.y,Ue=q.isBox3?q.min.z:0;else{const xn=Math.pow(2,-O);be=Math.floor(xt.width*xn),Ce=Math.floor(xt.height*xn),R.isDataArrayTexture?Se=xt.depth:R.isData3DTexture?Se=Math.floor(xt.depth*xn):Se=1,ze=0,Oe=0,Ue=0}X!==null?(Je=X.x,ft=X.y,Tt=X.z):(Je=0,ft=0,Tt=0);const mt=fe.convert(z.format),Fe=fe.convert(z.type);let St;z.isData3DTexture?(Le.setTexture3D(z,0),St=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Le.setTexture2DArray(z,0),St=D.TEXTURE_2D_ARRAY):(Le.setTexture2D(z,0),St=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const tt=D.getParameter(D.UNPACK_ROW_LENGTH),un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ws=D.getParameter(D.UNPACK_SKIP_PIXELS),hn=D.getParameter(D.UNPACK_SKIP_ROWS),yr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);const wt=R.isDataArrayTexture||R.isData3DTexture,vn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const xn=ce.get(R),Xt=ce.get(z),nn=ce.get(xn.__renderTarget),Yo=ce.get(Xt.__renderTarget);B.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),B.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yo.__webglFramebuffer);for(let $i=0;$i<Se;$i++)wt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,O,Ue+$i),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(z).__webglTexture,le,Tt+$i)),D.blitFramebuffer(ze,Oe,be,Ce,Je,ft,be,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);B.bindFramebuffer(D.READ_FRAMEBUFFER,null),B.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||ce.has(R)){const xn=ce.get(R),Xt=ce.get(z);B.bindFramebuffer(D.READ_FRAMEBUFFER,mp),B.bindFramebuffer(D.DRAW_FRAMEBUFFER,gp);for(let nn=0;nn<Se;nn++)wt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xn.__webglTexture,O,Ue+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xn.__webglTexture,O),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,le,Tt+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,le),O!==0?D.blitFramebuffer(ze,Oe,be,Ce,Je,ft,be,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(St,le,Je,ft,Tt+nn,ze,Oe,be,Ce):D.copyTexSubImage2D(St,le,Je,ft,ze,Oe,be,Ce);B.bindFramebuffer(D.READ_FRAMEBUFFER,null),B.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(St,le,Je,ft,Tt,be,Ce,Se,mt,Fe,xt.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(St,le,Je,ft,Tt,be,Ce,Se,mt,xt.data):D.texSubImage3D(St,le,Je,ft,Tt,be,Ce,Se,mt,Fe,xt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,Je,ft,be,Ce,mt,Fe,xt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,Je,ft,xt.width,xt.height,mt,xt.data):D.texSubImage2D(D.TEXTURE_2D,le,Je,ft,be,Ce,mt,Fe,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,tt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ws),D.pixelStorei(D.UNPACK_SKIP_ROWS,hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,yr),le===0&&z.generateMipmaps&&D.generateMipmap(St),B.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&Le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Le.setTextureCube(R,0):R.isData3DTexture?Le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Le.setTexture2DArray(R,0):Le.setTexture2D(R,0),B.unbindTexture()},this.resetState=function(){S=0,E=0,P=null,B.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}Ze.enabled=!1;const Mt=(i=0,e=0,t=0)=>new N(i,e,t),ra=6,ds=62,ot={uTime:{value:0},uDusk:{value:0},uSight:{value:0},uDirect:{value:0},uWind:{value:1},uCat:{value:Mt()},uFar:{value:60},uSunDir:{value:Mt(-.38,.42,-1).normalize()},uSunCol:{value:Mt()},uSkyCol:{value:Mt()},uHorizon:{value:Mt()},uGround:{value:Mt()},uFogCol:{value:Mt()},uGlowCol:{value:Mt()},uShadow:{value:null},uShadowM:{value:new qe},uShadowOn:{value:1},uSoft:{value:4},uTexel:{value:1/2048},uOver:{value:null},uLamp:{value:Array.from({length:ra},()=>new Qe(0,-99,0,0))},uLampN:{value:ra},uTrail:{value:null},uFade:{value:0}},kc={uSunCol:[[.4,.19,.12],[.15,.14,.22],[.15,.225,.42]],uSkyCol:[[.076,.118,.2],[.06,.1,.186],[.052,.092,.182]],uHorizon:[[.13,.09,.1],[.07,.075,.125],[.05,.08,.145]],uGround:[[.022,.024,.022],[.014,.019,.023],[.011,.016,.024]],uFogCol:[[.05,.062,.088],[.03,.045,.073],[.022,.04,.07]],uGlowCol:[[.6,.27,.16],[.27,.16,.2],[.13,.19,.3]]};function Uf(i){ot.uDusk.value=i;const e=Math.min(1.999,Math.max(0,i)*2),t=Math.floor(e),n=e-t;for(const s in kc){const a=kc[s][t],r=kc[s][t+1];ot[s].value.set(a[0]+(r[0]-a[0])*n,a[1]+(r[1]-a[1])*n,a[2]+(r[2]-a[2])*n)}}Uf(0);const Pt=`
uniform float uTime,uDusk,uSight,uDirect,uTexel,uSoft,uShadowOn,uFar; uniform vec3 uSunDir,uSunCol,uSkyCol,uHorizon,uGround,uFogCol,uGlowCol,uCat; uniform highp sampler2DShadow uShadow; uniform sampler2D uOver; uniform mat4 uShadowM; uniform vec4 uLamp[${ra}]; uniform int uLampN;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float shadowAt(vec3 p,vec3 n){ vec4 s=uShadowM*vec4(p+n*.12,1.); vec3 c=s.xyz*.5+.5; if(uShadowOn<.5||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; c.z-=.0012; if(uSoft<2.) return texture(uShadow,c); float r=1.6*uTexel; return (texture(uShadow,c+vec3(-r,-r*.4,0.))+texture(uShadow,c+vec3(r*.4,-r,0.))+texture(uShadow,c+vec3(r,r*.4,0.))+texture(uShadow,c+vec3(-r*.4,r,0.)))*.25; }
/* how much open sky is overhead: r is the height of whatever stands here, blurred */
float openSky(vec3 p){ vec2 q=p.xz/${(ds*2).toFixed(1)}+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; vec2 o=texture(uOver,q).rg; return 1.-o.g*smoothstep(-.5,2.5,o.r*60.-p.y)*.66; }
vec3 skyLight(vec3 n){ float t=max(0.,dot(normalize(vec3(uSunDir.x,.15,uSunDir.z)),n)); return mix(uGround,mix(uHorizon,uSkyCol,smoothstep(-.1,.9,n.y)),smoothstep(-.9,.35,n.y))+uGlowCol*t*t*.16; }
/* b colour, r roughness, n normal, v toward the eye (not unit), thin: how much light passes through (leaves), fur: soft bright edge */
vec3 lit(vec3 p,vec3 n,vec3 v,vec3 b,float r,float thin,float fur,float sh,float open){
  float far=length(v); v/=max(far,1e-4); vec3 h=normalize(uSunDir+v); float nl=dot(n,uSunDir),wrapd=max(0.,(nl+.25+fur*.25)/(1.25+fur*.25)),a=max(.05,r*r),nh=max(0.,dot(n,h)),d=nh*nh*(a*a-1.)+1.,sp=min(6.,a*a/(3.14159*d*d))*.25/(mix(.5,1.,max(0.,dot(h,v)))*(r*.7+.3)),nv=max(0.,dot(n,v)),fr=pow(1.-nv,5.);
  vec3 sun=uSunCol*sh,c=b*(skyLight(n)*open+sun*wrapd)+sun*sp*max(0.,nl)*(1.-fur*.7)*(1.-thin*.6)*.6;
  c+=b*thin*(sun*(pow(max(0.,dot(-v,uSunDir)),3.)*1.5+max(0.,-nl)*.55)+skyLight(-n)*open*.45);
  vec3 rf=reflect(-v,n); c+=skyLight(rf)*open*(.035+fr*.4)*(1.-r*.75)*(1.-thin)*(1.-thin); c+=b*fur*pow(1.-nv,2.5)*(uSkyCol*1.8*open+sun*.8);
  for(int i=0;i<${ra};i++){ if(i>=uLampN) break; vec4 L=uLamp[i]; vec3 q=L.xyz-p; float s=dot(q,q),w=L.w*.5/(1.9+s*.7)*smoothstep(120.,20.,s); q/=sqrt(s+.01); float e=dot(n,q); vec3 lc=vec3(.92,1.,.34); c+=(b*(max(0.,(e+.3)/1.3)+thin*max(0.,-e)*.6)+pow(max(0.,dot(n,normalize(q+v))),24.)*(1.-r)*.35)*w*lc; }
  /* the kitchen window and the porch lamp */ vec3 w=vec3(15.,13.,59.)-p; float wd=dot(w,w); w/=sqrt(wd); c+=b*vec3(1.,.55,.22)*max(0.,(dot(n,w)+.2)/1.2+thin*.3)*smoothstep(-.1,.7,w.z)*95./(wd+90.)*open*.75;
  return c; }
/* evening mist: thicker low down, brighter toward the sunset, drifting */
vec3 mist(vec3 c,vec3 p,vec3 v){ float d=length(v); vec3 e=-v/max(d,1e-4); float low=exp(-max(0.,mix(p.y,cameraPosition.y,.4)+.2)*.34),drift=.55+.9*vnoise(p.xz*.09+vec2(uTime*.05,uTime*.021)),f=1.-exp(-d*(.0036+.0125*low*drift)); float toward=max(0.,dot(e,normalize(vec3(uSunDir.x,.06,uSunDir.z)))); vec3 m=uFogCol+uGlowCol*(pow(toward,6.)*.3+pow(toward,2.)*.04); return mix(c,m,f*.96); }
/* filmic curve, a little colour grading, and Tiger's hunting sight */
vec3 film(vec3 c){ c*=1.55; if(uSight>0.){ float g=dot(c,vec3(.25,.6,.15)); c=mix(c,g*vec3(.2,.62,.5)*.75,uSight*.88); } c=max(vec3(0.),c-.0015); c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l)*vec3(.94,1.,1.08),c,1.12-.3*uDusk*uDusk*(1.-uSight)); c=pow(max(c,0.),vec3(1./2.12)); return c+vec3(-.004,.0,.012)*(1.-l); }
vec4 finish(vec3 c,float a){ return uDirect>.5?vec4(film(c),a):vec4(c,a); }
`,Ff=`
uniform sampler2D uTrail; uniform float uWind;
vec4 trail(vec2 p){ return texture(uTrail,p/${(ds*2).toFixed(1)}+.5); }
vec2 breeze(vec2 p){ float a=uTime*.9+p.x*.11+p.y*.16,g=.5+.5*sin(uTime*.23+p.x*.03); return (vec2(.35,.9)*(sin(a)*.6+.35)*(.3+.7*g)+vec2(sin(uTime*2.3+p.x*1.9),cos(uTime*2.7+p.y*2.1))*.13)*uWind; }
`,qt=(i,e={})=>new ln({glslVersion:Yi,...i,uniforms:{...ot,...e},vertexShader:`precision highp sampler2DShadow;
`+i.vertexShader,fragmentShader:`precision highp sampler2DShadow;
`+i.fragmentShader}),zc={},V_=new Rf;function W_(i,{half:e=!1,repeat:t=!0,r:n}={}){return zc[i]||(zc[i]=new Promise((s,a)=>V_.load(`/ferocious-one/art/${i}.webp`,r=>{e&&kf(r),r.wrapS=r.wrapT=t?vs:En,r.anisotropy=e?2:6,r.colorSpace=ti,s(r)},void 0,()=>a(new Error("Could not load "+i)))))}function kf(i,e=.5){const t=i.image,n=Math.max(4,t.width*e|0),s=Math.max(4,t.height*e|0),a=document.createElement("canvas");return a.width=n,a.height=s,a.getContext("2d",{willReadFrequently:!1}).drawImage(t,0,0,n,s),i.image=a,i.needsUpdate=!0,i}const q_=[.00293,.50293,.24414,.44043,.55432],X_=[.50293,.50293,.49414,.3833,1.28917],j_=[.25293,.75293,.11914,.16455,.72404],Y_=[.37793,.75293,.11914,.16992,.70115],K_=[.26074,.50293,.10303,.24414,.422],$_=[.38037,.50293,.11426,.24414,.468],J_=[.00293,.37793,.11914,.11426,1.04274],Z_=[.12793,.37793,.11914,.08789,1.35556],Q_=[.00293,.25293,.11914,.1123,1.06087],ey=[.12793,.25293,.11914,.11816,1.00826],ty=[.0249,.12793,.0752,.11914,.63115],ny=[.14941,.12793,.07617,.11914,.63934],iy=[.27588,.12793,.07275,.11914,.61066],sy=[.39844,.12793,.07812,.11914,.65574],ry=[.02148,.00293,.08154,.11914,.68443],ay=[.14795,.00293,.0791,.11914,.66393],oy=[.2749,.00293,.0752,.11914,.63115],cy=[.39551,.00293,.08398,.11914,.70492],ly=[.51416,.25293,.09619,.24414,.394],uy=[.62793,.25293,.11914,.20703,.57547],hy=[.75293,.25293,.11914,.14941,.79739],dy=[.89551,.25293,.08398,.24414,.344],fy=[.2583,.37793,.1084,.11914,.90984],py=[.37842,.37793,.11816,.11914,.9918],my=[.25293,.25293,.11914,.11865,1.00412],gy=[.37793,.25293,.11914,.10938,1.08929],by=[.50293,.00293,.11914,.15576,.76489],vy=[.62793,.00293,.11914,.11377,1.04721],xy=[.78467,.00293,.05518,.24414,.226],_y=[.87793,.00293,.11914,.16309,.73054],Ho={fern:q_,spray:X_,hosta:j_,plantain:Y_,dandelion:K_,foxglove:$_,ivy0:J_,ivy1:Z_,ivy2:Q_,ivy3:ey,oak0:ty,oak1:ny,oak2:iy,oak3:sy,oak4:ry,oak5:ay,oak6:oy,oak7:cy,seed:ly,clock:uy,clover:hy,daisy:dy,ivy4:fy,ivy5:py,ivy6:my,ivy7:gy,moth:by,bloom:vy,bud:xy,heart:_y},{sin:Qn,cos:kn,PI:yy,max:Wl,min:Fr,hypot:Pu}=Math,pn=8;class My{constructor(e=512){const t={type:ji,depthBuffer:!1,minFilter:Ct,magFilter:Ct};this.a=new Zt(e,e,t),this.b=new Zt(e,e,t),this.n=0,this.max=10,this.p=Array.from({length:this.max},()=>new Qe),this.d=Array.from({length:this.max},()=>new Qe),this.mat=new ln({glslVersion:Yi,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uP:{value:this.p},uD:{value:this.d},uN:{value:0},uDt:{value:0},uClear:{value:1}},vertexShader:"out vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`in vec2 q; out vec4 o; uniform sampler2D t; uniform vec4 uP[10],uD[10]; uniform int uN; uniform float uDt,uClear;
void main(){ vec4 c=uClear>.5?vec4(0.):texture(t,q); vec2 w=(q-.5)*${(ds*2).toFixed(1)}; c.rgb*=exp(-uDt*mix(.75,.16,c.b)); for(int i=0;i<10;i++){ if(i>=uN) break; vec2 d=w-uP[i].xy; float l=length(d),k=smoothstep(uP[i].z,uP[i].z*.3,l)*uP[i].w; vec2 dir=normalize(d/max(l,.05)*.75+uD[i].xy); c.rg=mix(c.rg,dir*k,k*uD[i].z); c.b=mix(c.b,max(c.b,k),uD[i].z); c.a=max(c.a,uD[i].w*smoothstep(uP[i].z,uP[i].z*.7,l)); } o=c; }`}),this.scene=new so,this.scene.add(Object.assign(new ht(new Ln(2,2),this.mat),{frustumCulled:!1})),this.cam=new Fo,ot.uTrail.value=this.a.texture}press(e,t,n,s=1,a=0,r=0,o=0,l=.5){this.n>=this.max||(this.p[this.n].set(e,t,n,s),this.d[this.n].set(a,r,l,o),this.n++)}clear(){this.fresh=!1}draw(e,t){const n=this.mat.uniforms;n.t.value=this.a.texture,n.uN.value=this.n,n.uDt.value=t,n.uClear.value=this.fresh?0:1,this.fresh=!0,e.setRenderTarget(this.b),e.render(this.scene,this.cam),e.setRenderTarget(null),[this.a,this.b]=[this.b,this.a],ot.uTrail.value=this.a.texture,this.n=0}}const Sy=`in vec4 aPos,aLook; in vec3 aMore; out vec3 vP,vN,vC; out vec2 vU; out float vT,vF; uniform float uThick; ${Pt} ${Ff}
void main(){ float t=position.y,side=position.x; vec3 root=aPos.xyz; vec3 toCat=root-uCat; float cd=length(toCat.xz),ed=distance(root,cameraPosition);
vec4 tr=trail(root.xz); float cut=tr.a*step(aMore.x,.985),h=aPos.w*(1.-cut*(.8+.12*aMore.x)); float keep=uThick*mix(1.,.16,smoothstep(7.,46.,ed)); float show=smoothstep(keep,keep*.86,aMore.x)*smoothstep(uFar,uFar*.8,ed); h*=show;
vec2 dir=vec2(cos(aLook.x),sin(aLook.x)); vec2 B=dir*aLook.y*h+breeze(root.xz)*h*h*.11; B+=tr.rg*h*(1.1+.5*aMore.x); float near=smoothstep(1.35,.15,cd)*smoothstep(-1.2,.4,root.y+h-uCat.y+.6); B+=toCat.xz/max(cd,.06)*near*h*1.15; float bl=length(B)/max(h,.01); float lim=mix(1.12,.8,near); B/=max(1.,bl/lim); bl=min(bl,lim);
float y=h*(t-.42*bl*bl*t*t); vec3 p=root+vec3(B.x*t*t,y,B.y*t*t); vec3 along=normalize(vec3(B.x*2.*t,h*(1.-.84*bl*bl*t)+.02,B.y*2.*t)); vec2 fw=vec2(-dir.y,dir.x); vec3 ac=normalize(vec3(fw.x,0.,fw.y)); vec3 eye=cameraPosition-p; vec3 flat_=normalize(cross(along,normalize(eye))); ac=normalize(mix(ac,flat_*sign(dot(flat_,ac)+.001),smoothstep(3.,16.,ed)*.8));
float w=aLook.z*mix(1.-t*t,1.-pow(t,2.2),smoothstep(2.,8.,ed))*mix(.55,1.,smoothstep(.4,2.6,ed))*(1.+smoothstep(6.,50.,ed)*3.2)*min(1.,h*1.5); p+=ac*side*w; vec3 n=normalize(cross(ac,along)); if(dot(n,eye)<0.) n=-n; vN=normalize(n+ac*side*.75); vN=normalize(mix(vN,vec3(0.,1.,0.),.18+.4*smoothstep(4.,30.,ed)));
vT=t; vU=vec2((floor(aLook.w)+.5+side*.42)/8.,t); float tint=fract(aLook.w); vC=mix(vec3(.72,.95,.5),vec3(1.12,1.05,.7),tint)*(.7+.5*aMore.y); float deep=smoothstep(.0,1.5,h*t+.25); vC*=mix(.2,1.,deep); vP=p; vF=shadowAt(p,vec3(0.,1.,0.)*.8)*mix(.35,1.,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,wy=`in vec3 vP,vN,vC; in vec2 vU; in float vT,vF; out vec4 o; uniform sampler2D uMap; ${Pt}
void main(){ vec3 v=cameraPosition-vP; float d=length(v); if(d<.42&&hash(gl_FragCoord.xy)>smoothstep(.12,.42,d)) discard; vec3 b=texture(uMap,vU).rgb; b=b*b*vC; vec3 c=lit(vP,normalize(vN),v,b,.5,.35+.55*vT,0.,vF,openSky(vP)*mix(.45,1.,vT)); o=finish(mist(c,vP,v),1.); }`;function Oc(i){const e=[],t=[];for(let s=0;s<i;s++){const a=s/i;e.push(-1,a,0,1,a,0)}e.push(0,1,0);for(let s=0;s<i-1;s++){const a=s*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const n=(i-1)*2;return t.push(n,n+1,n+2),{p:new je(e,3),ix:t}}class Ty{constructor(e,t,n,s){this.group=new Ut,this.tiles=[],this.Q=s;const a=Mi(11),r=Oc(9),o=Oc(4),l=Oc(2),c=Math.ceil(116/pn),h=Math.round(pn*pn*46*s.grass);this.mat=qt({vertexShader:Sy,fragmentShader:wy,side:At},{uMap:{value:t},uThick:{value:1}});for(let u=0;u<c;u++)for(let f=0;f<c;f++){const d=-58+u*pn,g=-58+f*pn,_=[],m=[],p=[];let y=1e9,x=-1e9;for(let w=0;w<h;w++){let L=d+a()*pn,I=g+a()*pn;const F=cn(L*1.7,I*1.7),G=e.grassAt(L,I);if(G<.12||a()>.5+F*.5+(G<.6?.3:.25))continue;const H=e.ground(L,I);if(n(L,H+.3,I,.5)<.12)continue;const V=G*(.45+a()*.75)*(a()<.06?1.35:1);let ee=a()*yy*2;{const pe=n(L,H+V*.6,I,1.5);if(pe<V*.2)continue;if(pe<V*.7){const Ge=n(L+.15,H+V*.6,I,1.5)-pe,st=n(L,H+V*.6,I+.15,1.5)-pe;(Ge||st)&&(ee=Math.atan2(st,Ge)+(a()-.5))}}_.push(L,H-.04,I,V);const j=a(),he=j<.1?4:j<.17?3:j<.24?2:[0,0,1,5,6,7][a()*6|0];m.push(ee,.12+a()*.5+(V>1.4?.12:0),(.022+a()*.034)*(.75+V*.24)*(he===5?1.5:1),he+a()*.95),p.push(0,a(),a()),y=Fr(y,H),x=Wl(x,H+V)}const v=_.length/4;if(!v)continue;for(let w=0;w<v;w++)p[w*3]=(w+.5)/v;const A=new Xn(new Float32Array(_),4),S=new Xn(new Float32Array(m),4),E=new Xn(new Float32Array(p),3),P=new Pn(new N(d+pn/2,(y+x)/2,g+pn/2),pn*.75+(x-y)/2),M=[r,o,l].map(w=>{const L=new Cf;L.setAttribute("position",w.p),L.setIndex(w.ix),L.setAttribute("aPos",A),L.setAttribute("aLook",S),L.setAttribute("aMore",E),L.instanceCount=v,L.boundingSphere=P;const I=new ht(L,this.mat);return I.matrixAutoUpdate=!1,I.visible=!1,this.group.add(I),I});this.tiles.push({mesh:M,n:v,x:d+pn/2,z:g+pn/2,y:(y+x)/2})}}look(e){let t=0;for(const n of this.tiles){const s=Pu(e.x-n.x,e.y-n.y,e.z-n.z),a=Wl(0,s-pn*.7),r=a<6?0:a<19?1:2,o=a<ot.uFar.value;if(n.mesh.forEach((l,c)=>{l.visible=o&&c===r}),o){const l=a<7?1:1-.84*Fr(1,(a-7)/39)**2*(3-2*Fr(1,(a-7)/39));n.mesh[r].geometry.instanceCount=Math.ceil(n.n*Fr(1,l*this.mat.uniforms.uThick.value+.02)),t+=n.mesh[r].geometry.instanceCount}}this.drawn=t}}const Ey=`in vec4 aPos,aTurn,aLook; in vec2 aTex; in vec3 aNor; out vec3 vP,vN; out vec2 vU; out float vT,vF;
#ifdef FLOWER
out float vG;
#endif
${Pt} ${Ff}
vec3 spin(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vec3 l=spin(aTurn,position*aPos.w),n=spin(aTurn,aNor),root=aPos.xyz,p; float bendy=aLook.x,hh=max(0.,l.y);
#ifdef LITTER
vec4 tr=trail(root.xz); vec3 tc=root-uCat; float cd=length(tc.xz),k=smoothstep(1.5,.3,cd)*smoothstep(1.6,.4,abs(tc.y)); vec2 mv=tr.rg*.55+tc.xz/max(cd,.1)*k*.6; float up=k*(1.-k)*1.1+tr.b*.07; float a=(k+tr.b)*(2.+aLook.y*5.); l.y+=l.x*sin(a)*.6*min(1.,k+tr.b); p=root+l+vec3(mv.x,up,mv.y);
#else
vec2 at=root.xz+l.xz*.6; vec4 tr=trail(at); vec3 tc=vec3(root.x+l.x*.7,root.y,root.z+l.z*.7)-uCat; float cd=length(tc.xz),k=smoothstep(1.7,.2,cd)*smoothstep(-.6,.5,root.y+l.y-uCat.y+.5)*smoothstep(4.5,2.,root.y-uCat.y); float lean=smoothstep(0.,1.6,hh)*bendy;
#ifdef FLOWER
vec3 fc=root-uCat; float fd=length(fc.xz); float fk=smoothstep(3.1,.9,fd)*smoothstep(5.,2.5,abs(fc.y)); vec2 shove=fc.xz/max(fd,.1)*fk*2.*smoothstep(0.,2.2,hh); vG=smoothstep(.9,1.5,length(cameraPosition-(root+vec3(shove.x,min(hh,cameraPosition.y-root.y),shove.y))))*smoothstep(1.1,1.9,length(root.xz-cameraPosition.xz)+abs(fc.y)*.3);
#else
vec2 shove=vec2(0.);
#endif
vec2 mv=shove+(tr.rg*1.15+tc.xz/max(cd,.1)*k*.95)*lean*min(1.4,.5+hh*.4)+breeze(root.xz+l.xz*.4)*lean*.12*(.5+hh*.25); l.y*=1.-tr.a*.72*step(.5,bendy); p=root+l+vec3(mv.x,-dot(mv,mv)*.28,mv.y);
#ifdef FLUTTER
p+=n*sin(uTime*1.7+root.x*2.1+root.z*1.3+position.x*2.)*.09*uWind*aPos.w*.25;
#endif
#endif

#ifdef LOCAL
p=(modelMatrix*vec4(root+l,1.)).xyz; n=normalize(mat3(modelMatrix)*n);
#endif
vN=n; vU=aTex; vT=aLook.z; vP=p; vF=shadowAt(p,n*.6); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Ay=`in vec3 vP,vN; in vec2 vU; in float vT,vF; out vec4 o; uniform sampler2D uMap; uniform vec3 uTone; uniform float uThin,uRough; ${Pt}
#ifdef FLOWER
in float vG;
#endif
void main(){ vec4 t=texture(uMap,vU); float w=max(fwidth(t.a),.0001); if(t.a<.42) discard;
#ifdef FLOWER
if(vG<1.&&hash(gl_FragCoord.xy)>vG) discard;
#endif
 vec3 v=cameraPosition-vP; float d=length(v); if(d<1.5&&hash(gl_FragCoord.xy)>smoothstep(.45,1.5,d)) discard; vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; float g=dot(t.rgb,vec3(.33)); n=normalize(n+vec3(dFdx(g),0.,dFdy(g))*-1.2); vec3 b=t.rgb*t.rgb*uTone*vT; vec3 c=lit(vP,n,v,b,uRough,uThin,0.,vF,openSky(vP)); o=finish(mist(c,vP,v),1.); }`,Ry="in vec4 aPos,aTurn; in vec2 aTex; out vec2 vU; vec3 spin(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void main(){ vU=aTex; gl_Position=projectionMatrix*viewMatrix*vec4(aPos.xyz+spin(aTurn,position*aPos.w),1.); }";let gd;const Cy=i=>gd||(gd=new ln({glslVersion:Yi,side:At,uniforms:{uMap:{value:i}},vertexShader:Ry,fragmentShader:"in vec2 vU; uniform sampler2D uMap; out vec4 o; void main(){ if(texture(uMap,vU).a<.45) discard; o=vec4(1.); }"}));class ei{constructor(){this.P=[],this.N=[],this.T=[],this.I=[]}add(e,{at:t=[0,0,0],yaw:n=0,rise:s=1,arc:a=1.2,len:r=1,wide:o,rows:l=5,fold:c=.25,roll:h=0,twist:u=0}){const[f,d,g,_,m]=Ho[e],p=(o??r*m)/2,y=this.P.length/3,x=Qn(n),v=kn(n);let A=t[1],S=0,E=s;for(let P=0;P<=l;P++){const M=P/l,w=kn(E),L=Qn(E);for(const I of[-1,0,1]){const F=Math.abs(I)*c*p*(1-M*.4),G=u*M+h,H=I*p*kn(G),V=F+I*p*Qn(G),ee=S-L*V,j=A+w*V;this.P.push(t[0]+x*ee+v*H,j,t[2]+v*ee-x*H);const he=Pu(1,c),pe=-I*c/he,Re=1/he;this.N.push(-x*L*Re+v*pe,w*Re,-v*L*Re-x*pe),this.T.push(f+(I+1)/2*g,d+M*_)}if(P<l)for(let I=0;I<2;I++){const F=y+P*3+I;this.I.push(F,F+1,F+3,F+1,F+4,F+3)}S+=w*r/l,A+=L*r/l,E-=a/l}return this}plant(e,t,{tone:n=[1,1,1],thin:s=.8,rough:a=.55,litter:r=!1,flutter:o=!1,local:l=!1,flower:c=!1}={}){const h=new Cf;h.setAttribute("position",new je(this.P,3)),h.setAttribute("aNor",new je(this.N,3)),h.setAttribute("aTex",new je(this.T,2)),h.setIndex(this.I);const u=e.length,f=new Float32Array(u*4),d=new Float32Array(u*4),g=new Float32Array(u*4),_=new oi,m=new N;let p=0;e.forEach((v,A)=>{f.set([v.x,v.y,v.z,v.s??1],A*4),d.set(v.q||[0,Qn((v.yaw||0)/2),0,kn((v.yaw||0)/2)],A*4),g.set([v.bend??1,A*.618%1,v.tone??1,0],A*4),_.expandByPoint(m.set(v.x,v.y,v.z)),p=Wl(p,v.s??1)}),h.setAttribute("aPos",new Xn(f,4)),h.setAttribute("aTurn",new Xn(d,4)),h.setAttribute("aLook",new Xn(g,4)),h.computeBoundingSphere();const y=h.boundingSphere.radius+h.boundingSphere.center.length();h.boundingSphere=_.getBoundingSphere(new Pn),h.boundingSphere.radius+=y*p,h.instanceCount=u;const x=new ht(h,qt({vertexShader:Ey,fragmentShader:Ay,side:At,defines:{...r&&{LITTER:1},...o&&{FLUTTER:1},...l&&{LOCAL:1},...c&&{FLOWER:1}}},{uMap:{value:t},uTone:{value:new N(...n)},uThin:{value:s},uRough:{value:a}}));return x.userData.depth=Cy(t),x.matrixAutoUpdate=l,x}}function Py(i,e=24){const t=new Map;for(const n of i){const s=Math.floor(n.x/e)+","+Math.floor(n.z/e);t.has(s)?t.get(s).push(n):t.set(s,[n])}return[...t.values()]}const ao=(()=>{const i=new Cn,e=new Cn,t=new N(0,1,0),n=new N;return(s,a,r,o=0)=>(i.setFromUnitVectors(t,n.set(s,a,r).normalize()),e.setFromAxisAngle(t,o),i.multiply(e),[i.x,i.y,i.z,i.w])})();function Ly(i,e,t,n,{OAK:s,LIMBS:a,TRELLIS:r,onPatio:o}){const l=new Ut,c=[],h=Mi(23),u=(S,E)=>S+h()*(E-S),f=(S,E,P,M)=>{for(const w of Py(E,P==null?void 0:P.plot)){const L=S.plant(w,e,P);l.add(L),M&&c.push(L)}},d=(S,E,P)=>{const M=[];S=Math.round(S*n.plants);for(let w=0;M.length<S&&w<S*30;w++){const L=u(-56,56),I=u(-56,49);if(h()>E(L,I))continue;const F=i.ground(L,I);t(L,F+.5,I,1.4)<.7||M.push({x:L,y:F-.03,z:I,yaw:u(0,6.28),tone:u(.75,1.1),...P(L,I)})}return M},g=i.grassAt,_=(S,E)=>i.owl.inLawn(S,E)<1.05,m=(S,E)=>!_(S,E)&&g(S,E)>.7;for(let S=0;S<2;S++){const E=new ei,P=9-S*2;for(let M=0;M<P;M++)E.add("fern",{yaw:M/P*6.28+u(-.3,.3),rise:u(1.05,1.42),arc:u(1.3,2.1),len:u(.8,1.15),rows:8,fold:.12,roll:u(-.3,.3)});f(E,d(60,(M,w)=>(m(M,w)?.35:0)+(Pu(M,w)>42&&!_(M,w)&&w<30?.7:0),()=>({s:u(2.4,5)})),{tone:[.8,.95,.62],rough:.6},!0)}for(const[S,E,P,M,w,L]of[["hosta",40,1.5,3,.9,[.75,.92,.7]],["plantain",90,.7,1.5,.5,[.9,1,.7]],["dandelion",100,.8,1.6,.55,[.9,1.05,.6]],["foxglove",45,1.6,2.8,.95,[.85,.95,.7]]]){const I=new ei;for(let F=0;F<9;F++)I.add(S,{yaw:F*2.4+u(-.2,.2),rise:w+u(-.25,.3),arc:u(.7,1.4),len:u(.65,1.1),rows:5,fold:.3,roll:u(-.25,.25)});f(I,d(E,(F,G)=>S==="dandelion"||S==="plantain"?g(F,G)>.12?.5:0:m(F,G)?.5:0,()=>({s:u(P,M)})),{tone:L,rough:.5},S==="hosta")}for(const[S,E,P,M]of[["seed",170,2.2,4],["clock",40,1.7,2.9],["clover",130,.9,1.7],["daisy",70,.9,1.8]]){const w=new ei;for(const L of[.3,1.87])w.add(S,{yaw:L,rise:1.57,arc:S==="seed"||S==="daisy"?.22:.01,len:1,rows:4,fold:0});f(w,d(E,(L,I)=>S==="seed"?m(L,I)?.8:0:g(L,I)>.2?.5:0,()=>({s:u(P,M)})),{tone:S==="seed"?[.5,.43,.3]:[.55,.58,.5],thin:.8,rough:.8,flower:!0})}for(let S=0;S<4;S++){const E=new ei;E.add("oak"+S*2,{at:[0,.03,-.5],rise:u(.1,.5),arc:u(.4,1.1),len:1,rows:4,fold:u(.1,.5),roll:u(-.2,.2)});const P=[],M=420*n.plants;for(let w=0;P.length<M&&w<9e3;w++){const L=h()<.62,I=u(0,6.28),F=6+Math.sqrt(h())*24,G=L?s.x+Qn(I)*F:u(-56,56),H=L?s.z+kn(I)*F:u(-56,49);Math.abs(G)>57||Math.abs(H)>57||t(G,i.ground(G,H)+.3,H,.5)<.2||P.push({x:G,y:i.ground(G,H)+(o(G,H)>.5?.1:.04),z:H,s:u(.6,1.15),q:ao(u(-.25,.25),1,u(-.25,.25),u(0,6.28)),tone:u(.55,1.05)})}f(E,P,{tone:[.9,.78,.6],thin:.5,rough:.6,litter:!0})}const p=[],y=(S,E,P,M,w,L)=>p.push({x:S+M*.12,y:E,z:P+w*.12,s:L*u(.7,1.25),q:ao(M*1.6+u(-.5,.5),.75+u(-.4,.4),w*1.6+u(-.5,.5),u(-.7,.7)),bend:.12,tone:u(.6,1.15)});for(let S=0;S<950*n.plants;S++){const E=h()<.62,P=E?.15+(h()+h()-1)*.62:1.75+(h()+h()-1)*.85,M=E?u(6.5,15.8):u(20,34),w=s.foot+(s.r-s.foot)*M/s.crown+.1;y(s.x+Qn(P)*w,M,s.z+kn(P)*w,Qn(P),kn(P),1.15)}for(const[S,E,P,M]of r)for(let w=0;w<260*n.plants;w++){const L=u(-.2,14.6)*(h()<.3?.5:1),I=(h()+h()-1)*P*1.15;M==="x"?y(S-Math.sign(S)*.05,L,E+I,-Math.sign(S),0,1.05):y(S+I,L,E+.05,0,1,1.05)}for(let S=0;S<4;S++){const E=new ei;E.add("ivy"+S*2,{rise:.15,arc:.5,len:1,rows:2,fold:.22}).add("ivy"+(S*2+1)%8,{at:[.5,.1,-.4],yaw:1.4,rise:.2,arc:.6,len:.8,rows:2,fold:.2}).add("ivy"+(S+3)%8,{at:[-.45,.02,-.2],yaw:-1.7,rise:.1,arc:.5,len:.75,rows:2,fold:.2}),f(E,p.filter((P,M)=>M%4===S),{tone:[.75,.95,.55],thin:.7,rough:.5})}const x=[],v=(S,E,P,M)=>x.push({x:S,y:E,z:P,s:M,q:ao(u(-1,1),u(-.2,1.2),u(-1,1),u(0,6.28)),bend:0,tone:u(.55,1)});for(const S of a){const E=S.b[1]<22,P=(E?26:150)*n.plants;for(let M=0;M<P;M++){const w=E?u(.55,1.12):.28+.85*Math.sqrt(h()),L=E?2.6:3+w*8,I=u(0,6.28),F=u(-.7,1),G=S.a[0]+(S.b[0]-S.a[0])*w+kn(I)*L*h(),H=S.a[1]+(S.b[1]-S.a[1])*w+F*L*.6*(E?-.8:1),V=S.a[2]+(S.b[2]-S.a[2])*w+Qn(I)*L*h();H>(E?3:17)&&v(G,E?Fr(H,S.a[1]+(S.b[1]-S.a[1])*w-.9):H,V,u(3,E?4:6))}}for(let S=0;S<330*n.plants;S++){const E=u(0,6.28),P=u(.05,1.25),M=u(13,23);v(s.x+kn(E)*kn(P)*M,41+Qn(P)*M*.85,s.z+Qn(E)*kn(P)*M,u(4.5,7))}const A=new ei;for(let S=0;S<3;S++)A.add("spray",{yaw:S*2.1,rise:u(.1,.5),arc:u(.4,1),len:u(.8,1),rows:3,fold:.15,roll:u(-.4,.4)});return f(A,x,{tone:[.7,.85,.5],thin:1,rough:.6,flutter:!0,plot:14},!0),{group:l,casters:c}}const{sin:Rn,cos:fs,PI:Nt,max:xs,min:zf,hypot:Lu,abs:aa}=Math,Oi=(i,e,t)=>{const n=zf(1,xs(0,(t-i)/(e-i)));return n*n*(3-2*n)},Dy=`in vec3 aMix; out vec3 vP,vN,vM; ${Pt} void main(){ vP=position; vN=normal; vM=aMix; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,Iy=`in vec3 vP,vN,vM; out vec4 o; uniform sampler2D tTurf,tTurfN,tLit,tLitN; ${Pt}
void main(){ vec3 v=cameraPosition-vP; float d=length(v); vec2 q=vP.xz; vec2 a=q*.17,b=mat2(.8,.6,-.6,.8)*q*.061+.37; float br=vnoise(q*.35);
vec3 t1=texture(tTurf,a).rgb,t2=texture(tLit,a*1.15+.2).rgb,n1=texture(tTurfN,a).rgb,n2=texture(tLitN,a*1.15+.2).rgb; t1=mix(t1,texture(tTurf,b).rgb,.35); t2=mix(t2,texture(tLit,b).rgb,.35);
float k=clamp(vM.x+(n2.b-n1.b)*.9+(br-.5)*.7,0.,1.); k=smoothstep(.3,.7,k); vec3 c=mix(t1,t2,k),nm=mix(n1,n2,k); c=c*c*mix(1.,.55,vM.z)*(.65+.6*vnoise(q*.09+4.)); nm.xy=(nm.xy*2.-1.)*1.25*smoothstep(60.,5.,d); vec3 n=normalize(vN+vec3(nm.x,0.,-nm.y)); float ao=mix(.55,1.,smoothstep(.15,.6,nm.b));
vec3 s=lit(vP,n,v,c*ao,.82,0.,0.,shadowAt(vP,vN),openSky(vP)*mix(1.,.42,vM.y)*ao); o=finish(mist(s,vP,v),1.); }`;function Ny(i,e,t,n,s=220){const r=new Ln(122,122,s,s).rotateX(-Nt/2),o=r.attributes.position,l=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){const h=o.getX(c),u=o.getZ(c);o.setY(c,i.ground(h,u)-(n.onPatio(h,u)>.5?.12:0));const f=Lu(h-n.OAK.x,u-n.OAK.z),d=i.grassAt(h,u),g=t(h,i.ground(h,u)+.2,u,2);l[c*3]=xs(Oi(24,9,f),Oi(.75,.3,d)*(i.owl.inLawn(h,u)<1?.25:.75))+(1-Oi(0,1.6,g))*.5,l[c*3+1]=Oi(.4,2,d),l[c*3+2]=1-Oi(-.2,1.5,g)}return r.setAttribute("aMix",new Ft(l,3)),r.computeVertexNormals(),new ht(r,qt({vertexShader:Dy,fragmentShader:Iy},{tTurf:{value:e.turf},tTurfN:{value:e.turf_n},tLit:{value:e.litter},tLitN:{value:e.litter_n}}))}const Uy=`in vec4 aTint; out vec3 vP,vN; out vec2 vU; out vec4 vT; ${Pt} void main(){ vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; vU=uv; vT=aTint; gl_Position=projectionMatrix*viewMatrix*k; }`,Fy=`in vec3 vP,vN; in vec2 vU; in vec4 vT; out vec4 o; uniform sampler2D uMap,uNor,uMossT; uniform float uDeep,uRough,uMoss; ${Pt}
void main(){ vec3 v=cameraPosition-vP; float d=length(v); vec3 n=normalize(vN),t=texture(uMap,vU).rgb,m=texture(uNor,vU).rgb; vec3 px=dFdx(vP),py=dFdy(vP); vec2 ux=dFdx(vU),uy=dFdy(vU); vec3 a=cross(py,n),b=cross(n,px),T=a*ux.x+b*uy.x,B=a*ux.y+b*uy.y; float s=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec2 q=(m.xy*2.-1.)*uDeep*smoothstep(90.,6.,d); vec3 f=normalize(n+(T*q.x+B*q.y)*s); if(!gl_FrontFacing) f=-f;
vec3 c=t*t*vT.rgb; float ao=mix(.4,1.,smoothstep(.1,.6,m.b)); float gm=smoothstep(.45,.95,n.y*.8+vnoise(vP.xz*.6+vP.y*.3)*.75-.3+vT.a)*uMoss*smoothstep(.25,.6,m.b+vnoise(vP.xy*2.+vP.z)*.3); if(gm>0.){ vec3 g=texture(uMossT,vP.xz*.2+vP.y*.13).rgb; c=mix(c,g*g*vec3(.8,1.05,.5),gm); f=normalize(mix(f,n,gm*.5)); }
float low=mix(.45,1.,smoothstep(-.2,2.2,vP.y)); vec3 l=lit(vP,f,v,c*ao,mix(uRough,.95,gm),0.,gm*.5,shadowAt(vP,n),openSky(vP)*ao*low); o=finish(mist(l,vP,v),1.); }`,_s=(i,e,{deep:t=1,rough:n=.8,moss:s=0,side:a}={})=>qt({vertexShader:Uy,fragmentShader:Fy,side:a??si},{uMap:{value:i[e]},uNor:{value:i[e+"_n"]},uMossT:{value:i.turf},uDeep:{value:t},uRough:{value:n},uMoss:{value:s}});class ys{constructor(){this.P=[],this.N=[],this.U=[],this.T=[],this.I=[]}add(e,t=[1,1,1,0]){const n=this.P.length/3,s=e.attributes.position,a=e.attributes.normal,r=e.attributes.uv;for(let o=0;o<s.count;o++)this.P.push(s.getX(o),s.getY(o),s.getZ(o)),this.N.push(a.getX(o),a.getY(o),a.getZ(o)),this.U.push(r.getX(o),r.getY(o)),this.T.push(...t);for(const o of e.index.array)this.I.push(n+o);return this}mesh(e){const t=new Rt;return t.setAttribute("position",new je(this.P,3)),t.setAttribute("normal",new je(this.N,3)),t.setAttribute("uv",new je(this.U,2)),t.setAttribute("aTint",new je(this.T,4)),t.setIndex(this.I),new ht(t,e)}}function an(i,e,t,n,s=.18,a=0){const r=new mr(i,e,t,1,a?4:1,1),o=r.attributes.position,l=r.attributes.normal,c=r.attributes.uv,h=n(),u=n();for(let f=0;f<o.count;f++){const d=aa(l.getX(f))>.5?o.getZ(f):o.getX(f),g=aa(l.getY(f))>.5?o.getZ(f):o.getY(f);c.setXY(f,h+d*s,u+g*s)}return r}function ky(i,e,t){const n=Mi(5),s=new ys,a=(r,o)=>r+n()*(o-r);for(let r=0,o=34.6;o<49;r++){const l=a(3.4,4.4);for(let c=-19+a(-2,0);c<37;){const h=a(3.6,6.2);if(t.onPatio(c+h/2,o+l/2)>.45){const u=h-a(.22,.42),f=l-a(.22,.42),d=new Ln(u,f,7,7).rotateX(-Nt/2),g=d.attributes.position,_=d.attributes.uv,m=n()*5,p=n()*5,y=a(-.012,.012),x=a(-.012,.012),v=a(-.05,.07),A=n()*99;for(let E=0;E<g.count;E++){let P=g.getX(E),M=g.getZ(E);const w=aa(P)/(u/2),L=aa(M)/(f/2),I=xs(w,L),F=w>.99&&L>.99;P*=F?.955:1,M*=F?.955:1;const G=cn((P+A)*1.1,M*1.1)*.08;w>.99&&(P+=G),L>.99&&(M+=G);const H=c+h/2+P,V=o+l/2+M;g.setXYZ(E,H,(I>.99?-.22:.1)+i.ground(H,V)*.2+v+y*P+x*M+cn(H*.9,V*.9)*.025,V),_.setXY(E,H*.19+m,V*.19+p)}d.computeVertexNormals();const S=a(.62,1.02);s.add(d,[S,S*a(.95,1),S*a(.88,.98),0])}c+=h}o+=l}return s.mesh(_s(e,"slab",{deep:.9,rough:.62,moss:.35}))}function Wa(i,e,t,n,{around:s=16,along:a=14,bark:r=.16,bow:o=0,cap:l=!1}={}){const c=Mt(...i),h=Mt(...e),u=h.clone().sub(c),f=u.length();u.normalize();const d=Mt(0,1,0).cross(u);d.lengthSq()<.01&&d.set(1,0,0),d.normalize();const g=u.clone().cross(d),_=[],m=[],p=[],y=Mt(),x=xs(1,Math.round((t+n)*Nt*.17));for(let E=0;E<=a;E++){const P=E/a,M=t+(n-t)*P**.8,w=Rn(P*Nt)*o;for(let L=0;L<=s;L++){const I=L/s*Nt*2,F=M*(1+r*cn(fs(I)*1.6+i[0],P*f*.22+Rn(I)*1.6));y.copy(c).addScaledVector(u,P*f).addScaledVector(d,fs(I)*F).addScaledVector(g,Rn(I)*F),_.push(y.x,y.y+w,y.z),m.push(L/s*x,P*f*.17)}}const v=s+1;for(let E=0;E<a;E++)for(let P=0;P<s;P++){const M=E*v+P;p.push(M,M+v,M+1,M+1,M+v,M+v+1)}const A=new Rt;A.setAttribute("position",new je(_,3)),A.setAttribute("uv",new je(m,2)),A.setIndex(p),A.computeVertexNormals();const S=A.attributes.normal;for(let E=0;E<=a;E++){const P=E*v,M=P+s,w=S.getX(P)+S.getX(M),L=S.getY(P)+S.getY(M),I=S.getZ(P)+S.getZ(M),F=Lu(w,L,I);S.setXYZ(P,w/F,L/F,I/F),S.setXYZ(M,w/F,L/F,I/F)}return A}function zy(i,e,{OAK:t,LIMBS:n,ROOTS:s}){const a=new ys,r=120,o=84,l=[],c=[],h=[],u=i.ground(t.x,t.z)-1.5;for(let p=0;p<=o;p++){const y=p/o,x=u+y*(t.crown-u),v=x/t.crown;for(let A=0;A<=r;A++){const S=A/r*Nt*2,E=Rn(S),P=fs(S);let M=t.foot+(t.r-t.foot)*v;const w=cn(E*5.5+3,P*5.5+x*.05)*.42+cn(E*13,P*13+x*.12)*.16;let L=0;for(const[I]of s)L=xs(L,xs(0,fs(S-I))**9);M+=w*.8-.12+L*2.3*Oi(7,-1,x)+Oi(4,-1,x)*.5+(1-Oi(0,1.1,t.crown-x))*.25,l.push(t.x+E*M,x,t.z+P*M),c.push(A/r*7,x*.17)}}const f=r+1;for(let p=0;p<o;p++)for(let y=0;y<r;y++){const x=p*f+y;h.push(x,x+1,x+f,x+1,x+f+1,x+f)}const d=o*f,g=7;for(let p=1;p<=g;p++)for(let y=0;y<=r;y++){const x=(d+y)*3,v=1-p/g,A=l[x]-t.x,S=l[x+2]-t.z;l.push(t.x+A*v,t.crown+.02+cn(A*v*.9,S*v*.9)*.07-(p===1?0:.02),t.z+S*v),c.push(A*v*.17,S*v*.17);const E=d+(p-1)*f+y;y<r&&h.push(E,E+1,E+f,E+1,E+f+1,E+f)}const _=new Rt;_.setAttribute("position",new je(l,3)),_.setAttribute("uv",new je(c,2)),_.setIndex(h),_.computeVertexNormals();const m=_.attributes.normal;for(let p=0;p<=o;p++){const y=p*f,x=y+r,v=m.getX(y)+m.getX(x),A=m.getY(y)+m.getY(x),S=m.getZ(y)+m.getZ(x),E=Lu(v,A,S)||1;m.setXYZ(y,v/E,A/E,S/E),m.setXYZ(x,v/E,A/E,S/E)}a.add(_),n.forEach((p,y)=>{if(a.add(Wa(p.a,p.b,p.r,p.r2,{around:y<2?26:14,along:y<2?30:16,bark:.13}),[1,1,1,y<2?.12:0]),y>1)for(let x=0;x<4;x++){const v=.4+x*.16,A=x%2?1:-1,S=p.a[0]+(p.b[0]-p.a[0])*v,E=p.a[1]+(p.b[1]-p.a[1])*v,P=p.a[2]+(p.b[2]-p.a[2])*v,M=p.r+(p.r2-p.r)*v;a.add(Wa([S,E,P],[S+A*(6-x)*1.3,E+4+x,P+(x-1.5)*4],M*.55,.12,{around:8,along:7}))}});for(const[p,y]of s){const x=(A,S)=>[t.x+Rn(p+(A>10?Rn(p*7)*.12:0))*A,i.ground(t.x+Rn(p)*A,t.z+fs(p)*A)+S,t.z+fs(p)*A],v=t.foot+y*.5;a.add(Wa(x(t.foot-2.2,1.5),x(v,.35),1.9,1.05,{around:18,along:10,bark:.2}),[1,1,1,.2]),a.add(Wa(x(v-.3,.4),x(t.foot+y+1.5,-.7),1.08,.35,{around:16,along:10,bark:.22}),[1,1,1,.2])}return a.mesh(_s(e,"bark",{deep:1.7,rough:.85,moss:.9}))}function Oy(i,e){const t=new ys,n=Mi(9),s=(o,l)=>o+n()*(l-o),a=14.6,r=(o,l)=>{for(let h=-o;h<o;){const u=s(2,2.7),f=an(u-.09,a+s(-.35,.25),.3,n,.13),d=s(.5,.95);f.rotateZ(s(-.006,.006)),f.translate(h+u/2,a/2-.6,s(-.05,.05)),l(f),t.add(f,[d,d*s(.93,1),d*s(.86,.97),0]),h+=u}for(const h of[2.2,12]){const u=an(1,o*2,.5,n,.13);u.rotateZ(Nt/2),u.translate(0,h,.4),l(u),t.add(u,[.55,.52,.48,0])}const c=an(1.7,o*2,.35,n,.13);c.rotateZ(Nt/2).rotateX(Nt/2),c.translate(0,a-.05,-.6),l(c),t.add(c,[.75,.72,.66,.15])};return r(60,o=>o.translate(0,0,-57.5)),r(60,o=>o.rotateY(Nt/2).translate(-57.5,0,0)),r(60,o=>o.rotateY(-Nt/2).translate(57.5,0,0)),t.mesh(_s(e,"wood",{deep:1.1,rough:.85,moss:.3}))}function By(i,e,{PORCH:t}){const n=new ys,s=new ys,a=Mi(14),r=(c,h)=>c+a()*(h-c),o=new Ut;for(let c=-.5;c<40;c+=1.9){const h=an(1.95,124,.3,a,.1);h.rotateZ(Nt/2).rotateX(-.1),h.translate(0,c,60.1);const u=r(1.5,1.75);s.add(h,[u*.5,u*.56,u*.6,-1])}for(let c=-t.w;c<t.w-.1;c+=1.8){const h=an(1.68,t.d*2,.3,a,.14);h.rotateX(Nt/2),h.translate(c+.9,t.y-.13,t.z);const u=r(.7,1);n.add(h,[u,u*.92,u*.82,-.4])}{const c=an(1,t.w*2,2.4,a,.14);c.rotateZ(Nt/2),c.translate(0,1.35,51.6),n.add(c,[.6,.55,.5,0])}{const c=an(t.w*1.1,1.8,2.6,a,.14);c.translate(0,.3,48.9),n.add(c,[.85,.8,.72,0])}for(const[c,h,u,f,d]of[[-5.2,14,1.2,24,.7],[5.2,14,1.2,24,.7],[0,26.4,11.6,1.4,.7]]){const g=u>f?an(f,u,d,a,.1).rotateZ(Nt/2):an(u,f,d,a,.1);g.translate(c,h,59.75),n.add(g,[1.7,1.65,1.5,-1])}for(let c=-2;c<3;c++){const h=an(1.82,23.4,.3,a,.07);h.translate(c*1.87,14,59.82);const u=r(.92,1.06);n.add(h,[.4*u,.62*u,.6*u,-1])}for(const c of[8.4,21.5]){const h=an(1.7,9.1,.3,a,.07).rotateZ(Nt/2);h.translate(0,c,59.6),n.add(h,[.42,.64,.62,-1])}{const c=an(3.7,5,.3,a,.1);c.translate(0,4.7,59.66),n.add(c,[1.5,1.45,1.3,-1])}{const c=an(3.1,4.4,.12,a,.1);c.translate(0,4.7,59.5),n.add(c,[.18,.2,.22,-1])}for(const[c,h,u,f]of[[7.3,14,1,14],[22.7,14,1,14],[15,20.8,16.4,1],[15,7.2,17.4,1.1],[15,14,.55,13],[15,14,15,.5]]){const d=an(u,f,.8,a,.1);d.translate(c,h,59.6),n.add(d,[1.8,1.75,1.6,-1])}o.add(s.mesh(_s(e,"slab",{deep:.25,rough:.6}))),o.add(n.mesh(_s(e,"wood",{deep:.5,rough:.6,moss:.25})));const l=new ht(new Ln(15,13.4).rotateY(Nt).translate(15,14,59.85),qt({vertexShader:"out vec2 q; out vec3 vP; void main(){ q=uv; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`in vec2 q; in vec3 vP; out vec4 o; uniform sampler2D t; ${Pt} void main(){ vec3 c=texture(t,q).rgb; c=c*c*vec3(1.7,1.35,.9); o=finish(mist(c,vP,cameraPosition-vP),1.); }`},{t:{value:e.window}}));return o.add(l),o}function Hy(i,e,t){const n=[[.12,6.6],[.1,5.6],[.9,5.1],[3.4,4.98],[5.7,4.95],[6.42,4.5],[6.42,2.5],[6.55,.5],[7.05,-.7],[8.3,-1.1],[10.6,-1.5],[11.85,-2.35],[11.6,-3.7],[9.4,-4.05],[7.6,-4.1]].map(([m,p])=>Mt(0,m,p)),s=new yu(n),a=26,r=120,o=[],l=[],c=[],h=Mt(),u=Mt(),f=s.getLength(),d=i.ground(t.x,t.z);for(let m=0;m<=r;m++){const p=m/r;s.getPointAt(p,h),s.getTangentAt(p,u);const y=zf(1,aa(u.y)*1.2),x=-u.z,v=u.y;for(let A=0;A<=a;A++){const S=A/a*2-1,E=(Rn(S*7+p*5)*.5+Rn(S*12.3-p*9)*.22+cn(S*2,p*14)*.5)*(.05+.17*y)+.1,P=1.85*(1-.07*y+cn(p*11,S>0?1:5)*.05);o.push(S*P,xs(h.y+x*E,.06),h.z+v*E),l.push((S+1)*.42+.05,p*f/2.3)}}for(let m=0;m<r;m++)for(let p=0;p<a;p++){const y=m*(a+1)+p;c.push(y,y+1,y+a+1,y+1,y+a+2,y+a+1)}const g=new Rt;g.setAttribute("position",new je(o,3)),g.setAttribute("uv",new je(l,2)),g.setIndex(c),g.computeVertexNormals();const _=new ys().add(g,[.8,.74,.7,-1]).mesh(_s(e,"wool",{deep:1.3,rough:1,side:At}));return _.position.set(t.x,d,t.z),_.rotation.y=t.yaw,_}function Gy(i,e,t,n,s){const a=Mi(e),r=(m,p)=>m+a()*(p-m),o=new ys,l=new Ut,c=[],h=new zo(.022,.13,4,1).translate(0,.06,0),u=new vt,f=Mt(0,1,0),d=Mt(),g=Mt(),_=Mt();for(let m=0;m<30;m++){const p=r(0,6.28),y=r(1.6,4)*(a()<.5?-1:1),x=r(.35,1.12),v=8,A=[],S=m%6===0?1.22:1;for(let F=0;F<=v;F++){const G=F/v,H=p+y*G,V=i*r(.8,1.02)*(1-.42*Rn(G*Nt)*x)*S;A.push(Mt(Rn(H)*V,-i*.75+Rn(G*Nt)*i*1.55*x*S+r(-.12,.12)*i,fs(H)*V))}const E=new yu(A),P=r(.022,.05),M=new Su(E,40,P,5,!1),w=M.attributes.position,L=M.attributes.uv;for(let F=0;F<=40;F++){E.getPoint(F/40,d);const G=1.15-.75*F/40;for(let H=0;H<=5;H++){const V=F*6+H;w.setXYZ(V,d.x+(w.getX(V)-d.x)*G,d.y+(w.getY(V)-d.y)*G,d.z+(w.getZ(V)-d.z)*G)}}for(let F=0;F<L.count;F++)L.setXY(F,L.getY(F)*.1+m*.13,L.getX(F)*2.2);const I=r(.5,1);o.add(M,[1.1*I,.72*I,.6*I,-1]);for(let F=0;F<13;F++){const G=(F+a())/13;if(E.getPoint(G,d),E.getTangent(G,g),_.set(r(-1,1),r(-1,1),r(-1,1)).cross(g).normalize(),F<9&&(u.position.copy(d),u.quaternion.setFromUnitVectors(f,_),u.updateMatrix(),o.add(h.clone().applyMatrix4(u.matrix),[1.3,.7,.55,-1])),a()<.42){const H=new Cn().setFromUnitVectors(f,_.y<0?_.negate():_).multiply(new Cn().setFromAxisAngle(f,r(0,6.28)));c.push({x:d.x,y:d.y,z:d.z,s:r(.45,.95),q:[H.x,H.y,H.z,H.w],bend:0,tone:r(.4,1)})}}}l.add(o.mesh(_s(t,"bark",{deep:.7,rough:.9})));for(let m=0;m<2;m++){const p=new s;for(let y=0;y<3;y++)p.add("ivy"+(m*3+y),{yaw:(y-1)*1.1,rise:.5,arc:1.3,len:y===1?1:.75,rows:3,fold:.35,roll:(y-1)*.3});l.add(p.plant(c.filter((y,x)=>x%2===m),n,{tone:[.75,.55,.3],thin:.6,rough:.6,local:!0}))}return l}function bd(i,e){if(e===sm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Bl||e===of){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Bl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Vy extends vr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yy(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new e1(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new n1(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new c1(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Gr.extractUrlBase(e);r=Gr.resolveURL(c,this.path)}else r=Gr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Af(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Of){try{r[$e.KHR_BINARY_GLTF]=new l1(e)}catch(u){s&&s(u);return}a=JSON.parse(r[$e.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new M1(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:r[u]=new Xy;break;case $e.KHR_DRACO_MESH_COMPRESSION:r[u]=new u1(a,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:r[u]=new h1;break;case $e.KHR_MESH_QUANTIZATION:r[u]=new d1;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function Wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class qy{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new We(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yg(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xg(h),c.distance=u;break;case"spot":c=new Wg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Xy{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(e,t,n){const s=[];e.color=new We(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Wt),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Ht))}return Promise.all(s)}}class jy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class Yy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(o,o)}return Promise.all(a)}}class Ky{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class $y{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class Jy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Wt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ht)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class Zy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class Qy{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(o[0],o[1],o[2],Wt),Promise.all(a)}}class e1{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class t1{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(o[0],o[1],o[2],Wt),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Ht)),Promise.all(a)}}class n1{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class i1{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class s1{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class r1{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class a1{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class o1{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class c1{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const _=new qe,m=new N,p=new Cn,y=new N(1,1,1),x=new pu(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(m,p,y));for(const v in l)if(v==="_COLOR_0"){const A=l[v];x.instanceColor=new Xn(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);vt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Of="glTF",Lr=12,vd={JSON:1313821514,BIN:5130562};class l1{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Lr,a=new DataView(e,Lr);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===vd.JSON){const c=new Uint8Array(e,Lr+r,o);this.content=n.decode(c)}else if(l===vd.BIN){const c=Lr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class u1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=ql[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=ql[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Zs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},o,c,Wt,f)})})}}class h1{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class d1{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Bf extends da{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+u;for(let v=0;v!==o;v++){const A=r[_+v+o],S=r[_+v+l]*h,E=r[g+v+o],P=r[g+v]*h;a[v]=y*A+x*S+m*E+p*P}return a}}const f1=new Cn;class p1 extends Bf{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return f1.fromArray(a).normalize().toArray(a),a}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xd={9728:tn,9729:Ct,9984:Zd,9985:Qa,9986:Nr,9987:xi},_d={33071:En,33648:xo,10497:vs},Bc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m1={CUBICSPLINE:void 0,LINEAR:ta,STEP:ea},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function is(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b1(i,e,t){let n=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(a){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function v1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x1(i){let e;const t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=i.indices+":"+Gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Gc(i.targets[n]);return e}function Gc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const y1=new qe;class M1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new Rf(this.options.manager):this.textureLoader=new Kg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Af(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return is(a,o,s),$n(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(Gr.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Bc[s.type],o=Zs[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new Ft(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Bc[s.type],c=Zs[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,m;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let x=t.cache.get(y);x||(_=new c(o,p*d,s.count*d/h),x=new sg(_,d/h),t.cache.add(y,x)),m=new du(x,l,f%d/h,g)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new Ft(_,l,g);if(s.sparse!==void 0){const p=Bc.SCALAR,y=Zs[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,A=new y(r[1],x,s.sparse.count*p),S=new c(r[2],v,s.sparse.count*l);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,P=A.length;E<P;E++){const M=A[E];if(m.setX(M,S[E*l]),l>=2&&m.setY(M,S[E*l+1]),l>=3&&m.setZ(M,S[E*l+2]),l>=4&&m.setW(M,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(a.samplers||{})[r.sampler]||{};return h.magFilter=xd[f.magFilter]||Ct,h.minFilter=xd[f.minFilter]||xi,h.wrapS=_d[f.wrapS]||vs,h.wrapT=_d[f.wrapT]||vs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Bt(_);m.needsUpdate=!0,f(m)}),t.load(Gr.resolveURL(u,a.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),$n(u,r),u.userData.mimeType=r.mimeType||_1(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[$e.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new _f,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new xf,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wu}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){const u=s[$e.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new We(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Wt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ht)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=At);const h=a.alphaMode||Hc.OPAQUE;if(h===Hc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Hc.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Gi&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new _e(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==Gi&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Gi){const u=a.emissiveFactor;o.emissive=new We().setRGB(u[0],u[1],u[2],Wt)}return a.emissiveTexture!==void 0&&r!==Gi&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Ht)),Promise.all(c).then(function(){const u=new r(o);return a.name&&(u.name=a.name),$n(u,a),t.associations.set(u,{materials:e}),a.extensions&&is(s,u,a),u})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return yd(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=x1(c),u=s[h];if(u)r.push(u.promise);else{let f;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=yd(new Rt,c,t),s[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?g1(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const _=h[d],m=r[d];let p;const y=c[d];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new bf(_,y):new ht(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?p.geometry=bd(p.geometry,of):m.mode===wn.TRIANGLE_FAN&&(p.geometry=bd(p.geometry,Bl));else if(m.mode===wn.LINES)p=new hg(_,y);else if(m.mode===wn.LINE_STRIP)p=new gu(_,y);else if(m.mode===wn.LINE_LOOP)p=new dg(_,y);else if(m.mode===wn.POINTS)p=new yf(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v1(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),$n(p,a),m.extensions&&is(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&is(s,u[0],a),u[0];const f=new Ut;a.extensions&&is(s,f,a),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Lm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new sa(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const f=new qe;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ko(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let x=0,v=f.length;x<v;x++){const A=f[x],S=d[x],E=g[x],P=_[x],M=m[x];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const w=n._createAnimationTracks(A,S,E,P,M);if(w)for(let L=0;L<w.length;L++)p.push(w[L])}const y=new Fg(a,void 0,p);return $n(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,y1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new fu:c.length>1?h=new Ut:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),$n(h,a),a.extensions&&is(n,h,a),a.matrix!==void 0){const u=new qe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new Ut;n.name&&(a.name=s.createUniqueName(n.name)),$n(a,n),n.extensions&&is(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof ii||f instanceof Bt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];Li[a.path]===Li.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Li[a.path]){case Li.weights:c=cr;break;case Li.rotation:c=lr;break;case Li.translation:case Li.scale:c=ur;break;default:n.itemSize===1?c=cr:c=ur;break}const h=s.interpolation!==void 0?m1[s.interpolation]:ta,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+Li[a.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xl(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof lr?p1:Bf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function S1(i,e,t){const n=e.attributes,s=new oi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){const h=Xl(Zs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new N,l=new N;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const _=Xl(Zs[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Pn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function yd(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(const r in n){const o=ql[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return Ze.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),$n(i,e),S1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?b1(i,e.targets,t):i})}var w1=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),a,r=WebAssembly.instantiate(s,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var v=p.charCodeAt(x);y[x]=v>96?v-97:v>64?v-39:v+4}for(var A=0,x=0;x<p.length;++x)y[A++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,A)}function l(p,y,x,v,A,S,E){var P=p.exports.sbrk,M=v+3&-4,w=P(M*A),L=P(S.length),I=new Uint8Array(p.exports.memory.buffer);I.set(S,L);var F=y(w,v,A,L,S.length);if(F==0&&E&&E(w,M,A),x.set(I.subarray(w,w+v*A)),P(w-P(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var v=x.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),x=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(x),A=u.length;A<p;++A)u[A]=d(v);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function _(p,y,x,v,A){for(var S=u[0],E=1;E<u.length;++E)u[E].pending<S.pending&&(S=u[E]);return new Promise(function(P,M){var w=new Uint8Array(x),L=++f;S.pending+=p,S.requests[L]={resolve:P,reject:M},S.object.postMessage({id:L,count:p,size:y,source:w,mode:v,filter:A},[w.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(x){try{var v=new Uint8Array(y.count*y.size);l(x,x.exports[y.mode],v,y.count,y.size,y.source,x.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:r,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,x,v,A){l(a,a.exports.meshopt_decodeVertexBuffer,p,y,x,v,a.exports[c[A]])},decodeIndexBuffer:function(p,y,x,v){l(a,a.exports.meshopt_decodeIndexBuffer,p,y,x,v)},decodeIndexSequence:function(p,y,x,v){l(a,a.exports.meshopt_decodeIndexSequence,p,y,x,v)},decodeGltfBuffer:function(p,y,x,v,A,S){l(a,a.exports[h[A]],p,y,x,v,a.exports[c[S]])},decodeGltfBufferAsync:function(p,y,x,v,A){return u.length>0?_(p,y,x,h[v],c[A]):r.then(function(){var S=new Uint8Array(p*y);return l(a,a.exports[h[v]],S,p,y,x,a.exports[c[A]]),S})}}})();const T1={smooth:5,bones:{arm:["",0,0,.5,.3,0,0,-.14],wrist:["arm",0,0,-.19,.24,0,0,-.27],t1:["wrist",-.085,.01,-.3,.1,-.12,0,-.37],t2:["wrist",-.035,.02,-.32,.1,-.058,0,-.45],t3:["wrist",.02,.02,-.32,.1,.03,0,-.46],t4:["wrist",.075,.01,-.3,.1,.112,0,-.39]}},E1={smooth:8,bones:{hip:["",0,.62,.12,.95,0,.72,-.25],chest:["hip",0,.78,-.35,.95,0,.74,-.78],head:["chest",0,.9,-.9,.8,0,1,-1.3],armL:["chest",.24,.56,-.78,.42,.27,.3,-.76],handL:["armL",.27,.28,-.76,.42,.3,.04,-1.02],armR:["chest",-.24,.56,-.78,.42,-.27,.3,-.76],handR:["armR",-.27,.28,-.76,.42,-.3,.04,-1.02],legL:["hip",.33,.5,.12,.6,.36,.28,.02],footL:["legL",.36,.17,.12,.45,.36,.04,-.18],legR:["hip",-.33,.5,.12,.6,-.36,.28,.02],footR:["legR",-.36,.17,.12,.45,-.36,.04,-.18],tail1:["hip",0,.68,.36,.75,0,1,.58],tail2:["tail1",0,1.04,.62,.8,0,1.2,.98],tail3:["tail2",0,1.22,1.03,.8,0,.95,1.32],tail4:["tail3",0,.85,1.33,.8,0,.1,1.05]}},A1={smooth:10,bones:{body:["",0,-.2,.1,1.3,0,.6,-.4],head:["body",0,.75,-.85,1.1,0,1.3,-1.3],wingL:["body",1.1,.8,0,1,2.5,1.1,-.1],tipL:["wingL",2.6,1.1,-.1,1.25,5.4,2,-1.2],wingR:["body",-1.1,.8,0,1,-2.5,1.1,-.1],tipR:["wingR",-2.6,1.1,-.1,1.25,-5.4,2,-1.2],legL:["body",.35,-.9,-.3,.55,.35,-1.9,-.5],legR:["body",-.35,-.9,-.3,.55,-.35,-1.9,-.5],tail:["body",0,-.9,.7,1.1,0,-2,1.6]}},Hf={paw:T1,squirrel:E1,owl:A1},{sin:Et,cos:mn,PI:Vr,max:Ms,min:Gf,hypot:R1,abs:C1,exp:Vf}=Math,Jn=(i,e=0,t=1)=>Ms(e,Gf(t,i)),Qs=(i,e,t)=>{const n=Jn((t-i)/(e-i));return n*n*(3-2*n)},P1=new Vy().setMeshoptDecoder(w1),Ss={},L1=(i,e)=>Promise.all(i.map(t=>Ss[t]?null:P1.loadAsync(`/ferocious-one/art/${t}.glb`).then(n=>{let s;n.scene.traverse(u=>{u.isMesh&&(s=u)}),s.updateWorldMatrix(!0,!1);const a=s.geometry,r=a.attributes.position,o=new Float32Array(r.count*3),l=new N;for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(s.matrixWorld).toArray(o,u*3);if(t==="paw")for(let u=2;u<o.length;u+=3)o[u]+=Ms(0,o[u]-.3)*1.1;a.setAttribute("position",new Ft(o,3)),a.computeBoundingSphere(),a.computeBoundingBox();const c=s.material.map,h=s.material.normalMap;for(const u of[c,h])e&&kf(u),u.colorSpace=ti,u.anisotropy=e?2:6;Ss[t]={geo:a,map:c,nor:h}}))),D1=`out vec2 vU; out vec3 vP,vX,vY,vZ,vL; out float vS; ${Pt}
#include <skinning_pars_vertex>
void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec3 p=position; vL=position; mat3 R=mat3(m);
#ifdef USE_SKINNING
mat4 K=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w; K=bindMatrixInverse*K*bindMatrix; p=(K*vec4(p,1.)).xyz; R=R*mat3(K);
#endif
vec4 k=m*vec4(p,1.); vX=R[0]; vY=R[1]; vZ=R[2]; vU=uv; vP=k.xyz; gl_Position=projectionMatrix*viewMatrix*k;
#ifdef HAND
gl_Position.z=gl_Position.z*.04-gl_Position.w*.94; vS=shadowAt(uCat+vec3(0.,1.,0.),vec3(0.,1.,0.));
#else
vS=0.;
#endif
}`,I1=`in vec2 vU; in vec3 vP,vX,vY,vZ,vL; in float vS; out vec4 o; uniform sampler2D uMap,uNor,uDet; uniform vec3 uTint,uGlow; uniform float uFur,uDark,uFoot,uGone,uLift; ${Pt}
void main(){ if(uGone>0.&&hash(gl_FragCoord.xy*.73)<uGone) discard; vec4 t=texture(uMap,vU); vec3 n=normalize(mat3(vX,vY,vZ)*(texture(uNor,vU).xyz*2.-1.)),v=cameraPosition-vP; vec3 b=t.rgb*t.rgb*uTint; float d=length(v);
#ifdef HAND
float sh=vS,op=openSky(uCat+vec3(0.,1.,0.)); vec3 vv=v*2.2; { float g=dot(b,vec3(.3,.59,.11)); float band=smoothstep(.5,.75,vnoise(vec2(vL.z*15.+vL.x*1.5,3.))); float arm=smoothstep(-.42,-.2,vL.z); b*=mix(1.,.72+.56*vnoise(vec2(vL.x*70.+vL.y*55.,vL.z*9.)),smoothstep(-.45,.1,vL.z)); b=mix(vec3(g),b,.8)*mix(vec3(1.,.86,.7),mix(vec3(1.,.72,.45),vec3(.74,.4,.2),band),arm); }
#else
float sh=shadowAt(vP,n),op=openSky(vP); vec3 vv=v;
#endif
#ifdef GRAIN
vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 q=vP*.62; vec3 gx=texture(uDet,q.zy).rgb,gy=texture(uDet,q.xz).rgb,gz=texture(uDet,q.xy).rgb; float cl=smoothstep(22.,2.,d),h=gx.b*w.x+gy.b*w.y+gz.b*w.z; b*=mix(1.,.45+1.15*h,cl*.75); vec3 dn=vec3(0.,gx.y-.5,gx.x-.5)*w.x+vec3(gy.x-.5,0.,.5-gy.y)*w.y+vec3(gz.x-.5,gz.y-.5,0.)*w.z; n=normalize(n+dn*cl*1.5);
#endif
float ao=mix(.4,1.,smoothstep(-.1,1.5,vP.y-uFoot)); op*=ao; if(uDark>0.){ op*=mix(1.,.3,uDark*step(dot(n,v)*0.+.5,1.)); }
vec3 c=lit(vP,n,vv,b*uLift,t.a,0.,uFur,sh,op)+uGlow*b; o=finish(mist(c,vP,v),1.); }`,Du=(i,{fur:e=0,tint:t=[1,1,1],hand:n=!1,grain:s=!1,foot:a=-99,lift:r=1,dark:o=0,det:l=null}={})=>qt({vertexShader:D1,fragmentShader:I1,defines:{...n&&{HAND:1},...s&&{GRAIN:1}}},{uMap:{value:Ss[i].map},uNor:{value:Ss[i].nor},uTint:{value:Mt(...t)},uGlow:{value:Mt()},uFur:{value:e},uFoot:{value:a},uGone:{value:0},uLift:{value:r},uDark:{value:o},uDet:{value:l}}),N1={stone:[.85,.9,.82],rabbit:[.9,.93,.86]},U1={chair:"slab",table:"wood",log:"bark",stump:"bark"};function F1(i,e,t){const n=new ht(Ss[i.model].geo,Du(i.model,{grain:!0,det:t[(U1[i.model]||"slab")+"_n"],foot:e.ground(i.x,i.z),tint:N1[i.model]}));return n.position.set(i.x,e.ground(i.x,i.z)-(i.model==="stone"?i.size*.14:i.model==="shrooms"?i.size*.1:i.model==="stump"?.35:i.sink||.06),i.z),n.rotation.y=i.yaw,n.scale.setScalar(i.size),n}function Iu(i,e){const t=Hf[i],n=Du(i,e),s=new bf(Ss[i].geo,n),a=new Ut,r=new Ut,o={},l=[];s.frustumCulled=!1,r.add(s),a.add(r);for(const[c,[h,u,f,d]]of Object.entries(t.bones)){const g=o[c]=new fu;l.push(g);const _=h?t.bones[h]:[0,0,0,0];g.position.set(u-_[1],f-_[2],d-_[3]),(h?o[h]:s).add(g)}s.updateMatrixWorld(!0),s.bind(new ko(l));for(const c of l)c.home=c.position.clone();return{root:a,inner:r,body:s,mat:n,B:o,rest(){for(const c of l)c.rotation.set(0,0,0)}}}const Gn=(i,e,t,n,s)=>{i[e]+=(t-i[e])*(1-Vf(-n*s))};class k1{constructor(){this.root=new Ut,this.claw=0;const e=new zo(.0125,.075,7,4).rotateX(-Vr/2).translate(0,0,-.036);{const n=e.attributes.position;for(let s=0;s<n.count;s++)n.setY(s,n.getY(s)-(n.getZ(s)*5)**2*.22);e.computeVertexNormals()}const t=qt({vertexShader:`out vec3 vP,vN; ${Pt} void main(){ vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*k; gl_Position.z=gl_Position.z*.04-gl_Position.w*.94; }`,fragmentShader:`in vec3 vP,vN; out vec4 o; ${Pt} void main(){ vec3 v=cameraPosition-vP; o=finish(lit(vP,normalize(vN),v,vec3(.62,.55,.45),.25,.4,0.,.6,.9),1.); }`});this.arm=[-1,1].map(n=>{const s=Iu("paw",{hand:!0,fur:.55,lift:1.12}),a=new Ut;return s.inner.scale.set(n*.66,.66,.66),a.add(s.root),this.root.add(a),s.claws=["t1","t2","t3","t4"].map(r=>{const o=Hf.paw.bones[r],l=new ht(e,t);return l.frustumCulled=!1,s.B[r].add(l),l.tip=[o[5]-o[1],o[6]-o[2]+.008,o[7]-o[3]],l}),{...s,hold:a,s:n,x:n*.2,y:-.6,z:-.3,rx:0,ry:0,rz:0,curl:0,spread:0}})}update(e,t,n,s){const a=e.climbing?"climb":e.pouncing?"pounce":e.grounded?"walk":"air",r=Jn(e.speed/4),o=e.stride*(a==="climb"?1.75:e.speed>6.5?1.05:1.45),l=e.swipe>0?1-e.swipe/.42:-1;Gn(this,"claw",l>=0||a==="climb"||a==="pounce"?1:0,14,n),this.root.position.copy(s.position),this.root.quaternion.copy(s.quaternion);const c=s.rotation.x;for(const h of this.arm){const u=h.s,f=o+(u>0?Vr:0),d=Et(f),g=Ms(0,mn(f));let _,m,p,y,x=-u*.1,v=0,A=0,S=0,E=13;if(a==="walk"){_=u*.2,m=-.375+g*.085*r-(1-Jn(e.eye-.7,0,.45)/.45)*-.05,p=-.42-d*.13*r,y=-.06-g*.25*r,A=g*r*.7;const M=Jn(c,-1,1.2);m-=M*.42,p+=C1(M)*.06,y-=M*.75,e.holding&&(m+=.03,p+=.12*e.charge,_*=1+.1*e.charge,m+=Et(t*17+u)*.006*e.charge)}else if(a==="pounce"){const M=Jn(e.air*6);_=u*(.17+.02*M),m=-.17-.05*Jn(e.air),p=-.62,y=.28-Jn(e.air-.35)*.6,S=1,x=-u*.06,E=16}else if(a==="air")_=u*.21,m=-.35,p=-.42,y=.1,S=.4;else{_=u*.21,m=-.15+d*.17,p=-.4-.05*g,y=1.02+d*.12,x=u*.05,S=.6,A=.35,E=18;const M=Jn(c,-1,1.2);m-=M*.25,y-=M*.35}if(l>=0&&e.paw===u){const M=Qs(0,.28,l),w=Qs(.24,.62,l),L=Qs(.7,1,l);_=u*(.2+.24*M-.62*w+.12*L),m=-.36+.36*M-.2*w-.16*L,p=-.4-.06*M-.3*Et(w*Vr)+.06*L,y=-.1+.75*M-.75*w,x=u*(-.1-.25*M+1*w-.5*L),v=u*(.5*M-1.15*w+.6*L),S=1-L,A=-.2+.5*w,E=60}e.landed>.1&&a==="walk"&&(m-=e.landed*.05,p-=e.landed*.16,S=e.landed);for(const[M,w]of[["x",_],["y",m],["z",p],["rx",y],["ry",x],["rz",v],["curl",A],["spread",S]])Gn(h,M,w,E,n);h.hold.position.set(h.x,h.y,h.z),h.hold.rotation.set(h.rx,h.ry,h.rz,"YXZ");const P=h.B;P.wrist.rotation.x=-h.curl*.9+h.spread*.12+(a==="climb"?-.25:0),[[-1.5,"t1"],[-.5,"t2"],[.5,"t3"],[1.5,"t4"]].forEach(([M,w])=>{P[w].rotation.set(-h.curl*.5-this.claw*.22,-M*.13*h.spread,0)}),h.claws.forEach(M=>{M.position.set(M.tip[0],M.tip[1]-.012,M.tip[2]+.06*(1-this.claw)+.012),M.visible=this.claw>.05,M.rotation.x=-.35})}}}class Md{constructor(e,t=1){const n=Iu("squirrel",{fur:.7,tint:e,lift:1.1});Object.assign(this,n),this.scale=t,this.now={up:0,run:0,tilt:0,roll:0,look:0},this.run=0,this.seed=Math.random()*9,this.nut=new ht(Ss.acorn.geo,Du("acorn",{lift:1.3})),this.nut.scale.setScalar(.34),this.B.head.add(this.nut),this.nut.position.set(0,-.12,-.5),this.nut.rotation.z=1.2}update(e,t,n,s){const a=this.now,r=this.B,o=e.speed>.6,l=e.state==="climb"||e.state==="down";Gn(a,"up",e.state==="gather"||e.state==="watch"||e.state==="rest"&&Et(t*.4+this.seed)>.2?1:0,6,n),Gn(a,"run",o?1:0,9,n),Gn(a,"tilt",l?e.state==="down"?-1.45:1.45:0,9,n),Gn(a,"roll",e.state==="dazed"?1.35:0,8,n),this.run+=e.speed*n*2.1;const c=this.run,h=Et(c),u=a.run,f=a.up*(1-u),d=Et(t*5+this.seed),g=e.state==="gather"?Et(t*22):0,_=e.state==="watch"?1:0;let m=0;if(_){let y=Math.atan2(-(s.x-e.x),-(s.z-e.z))-e.yaw;m=Jn(Math.atan2(Et(y),mn(y)),-1.1,1.1)}Gn(a,"look",m+(1-_)*(1-u)*Et(t*.9+this.seed*3)*.4,6,n),this.rest(),r.hip.rotation.x=f*.82+mn(c)*.24*u+d*.008,r.hip.position.y=r.hip.home.y+Ms(0,h)*.26*u-f*.1,r.chest.rotation.x=f*.12-mn(c+.5)*.3*u,r.head.rotation.set(-f*.72+mn(c+.6)*.12*u+g*.05,a.look,Et(t*1.7+this.seed)*.06);for(const y of["L","R"]){const x=y==="L"?.15:-.15;r["arm"+y].rotation.x=h*.95*u+f*(.35+g*.05),r["hand"+y].rotation.x=-Ms(0,mn(c))*.7*u+f*1.15,r["leg"+y].rotation.x=Et(c+2.3+x)*.85*u-f*.82,r["foot"+y].rotation.x=-Et(c+2.9+x)*.7*u}const p=_?Et(t*14)*.22:0;r.tail1.rotation.set(f*-.35-.35*u+mn(c)*.16*u,Et(t*1.3+this.seed)*.08,0),r.tail2.rotation.set(-.25*u+mn(c-.7)*.14*u+p*.5-f*.1,p*.6,0),r.tail3.rotation.set(.32*u+mn(c-1.3)*.14*u+f*.12,p,0),r.tail4.rotation.set(.3*u+mn(c-1.9)*.12*u+f*.2,Et(t*2+this.seed)*.12,0),this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(a.tilt,e.yaw,a.roll,"YXZ"),this.root.scale.setScalar(this.scale),a.roll>.1&&(this.root.position.y+=.2),this.nut.visible=!!e.nut,this.root.visible=!e.gone&&!(e.state==="climb"&&e.up>15),this.mat.uniforms.uGone.value=l?Jn((e.up-12)/3.5):0}}class z1{constructor(){Object.assign(this,Iu("owl",{fur:.5,lift:1.25})),this.f=0,this.now={tilt:-1.25,flap:1,tuck:0}}update(e,t,n){const s=this.now,a=this.B,r=e.state==="dive"?Qs(.75,1.2,e.t):0,o=e.state==="dive"?1-r:0;Gn(s,"tilt",e.state==="warn"?-.55:e.state==="dive"?-1.35+r*1.3:-1.22,9,n),Gn(s,"flap",e.flap,5,n),Gn(s,"tuck",o,6,n),this.f+=n*(6.2+(e.state==="warn"||e.state==="away"?4:0));const l=Et(this.f),c=Et(this.f-.9);this.rest(),a.head.rotation.x=-s.tilt*(o>.3?1.12:.85);for(const[h,u]of[["L",1],["R",-1]])a["wing"+h].rotation.set(0,u*(l*.62*s.flap-.08-s.tuck*.5),u*(-s.tuck*.5)),a["tip"+h].rotation.set(0,u*(c*.5*s.flap-.05-s.tuck*.5),u*-s.tuck*.8),a["leg"+h].rotation.x=-.9+r*2;a.tail.rotation.x=.3*l*s.flap*.3-r*.5,this.root.position.set(e.x,e.y+l*-.2*s.flap,e.z),this.root.rotation.set(e.pitch*.8,e.yaw,e.bank,"YXZ"),this.inner.rotation.x=s.tilt,this.root.visible=!e.gone&&e.awake}}let Vc,Sd;class O1{constructor(e){if(!Vc){const[t,n,s,a]=Ho.moth;Vc=[0,1].map(r=>{const o=new Ln(.5,.95,2,3).translate(r?.25:-.25,0,0),l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,t+(r+l.getX(c))*s/2,n+l.getY(c)*a);return o.rotateX(-Vr/2)}),Sd=qt({side:At,vertexShader:"out vec2 vU; out vec3 vP,vN; void main(){ vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*k; }",fragmentShader:`in vec2 vU; in vec3 vP,vN; out vec4 o; uniform sampler2D t; ${Pt} void main(){ vec4 c=texture(t,vU); if(c.a<.4) discard; vec3 b=c.rgb*c.rgb,v=cameraPosition-vP; o=finish(mist(lit(vP,normalize(vN),v,b,.7,1.,.3,.7,1.)+b*vec3(.28,.42,.3),vP,v),1.); }`},{t:{value:e}})}this.root=new Ut,this.wing=Vc.map(t=>{const n=new ht(t,Sd);return this.root.add(n),n}),this.mesh=this.wing,this.root.scale.setScalar(1.25)}update(e,t){const n=Et(t*13+e.a*3)*.75+.35,s=mn(e.a*.7)*.7,a=-Et(e.a*.55)*.55;this.wing[0].rotation.z=-n,this.wing[1].rotation.z=n,this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(.35,Math.atan2(-s,-a),0,"YXZ"),this.root.visible=!e.gone}}const B1=`in vec3 vP,vN,vL; out vec4 o; uniform float uLit; uniform vec3 uBase; ${Pt} void main(){ vec3 v=cameraPosition-vP,e=normalize(v),n=normalize(vN); if(dot(n,e)<0.) n=-n; float f=pow(1.-dot(n,e),2.4); vec3 r=reflect(-e,n),c=skyLight(r)*(.12+f*1.5); vec3 h=normalize(uSunDir+e); c+=uSunCol*pow(max(0.,dot(n,h)),90.)*1.2; float g=exp(-abs(vL.y-.55)*2.); c+=vec3(.75,1.,.22)*uLit*(.10+f*.55)*g; o=finish(c,clamp(f*.75+.1,0.,1.)); o.a=clamp(f*.7+.09,0.,1.); }`;class H1{constructor(e,t){this.root=new Ut;const n=[[.02,0],[.5,0],[.58,.06],[.6,.16],[.6,1.02],[.55,1.16],[.44,1.24],[.42,1.36],[.46,1.38]].map(([a,r])=>new _e(a,r)),s="out vec3 vP,vN,vL; void main(){ vec4 k=modelMatrix*vec4(position,1.); vL=position; vP=k.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*k; }";this.glass=new ht(new wo(n,32),qt({transparent:!0,depthWrite:!1,side:At,vertexShader:s,fragmentShader:B1},{uLit:{value:1},uBase:{value:Mt()}})),this.glass.renderOrder=5,this.lid=new ht(new wo([[0,1.5],[.4,1.5],[.475,1.47],[.485,1.3],[.47,1.29]].map(([a,r])=>new _e(a,r)).reverse(),40),qt({side:At,vertexShader:s,fragmentShader:`in vec3 vP,vN,vL; out vec4 o; ${Pt} void main(){ vec3 v=cameraPosition-vP,n=normalize(vN); if(dot(n,v)<0.) n=-n; float a=atan(vL.x,vL.z),rib=abs(length(vL.xz)-.48)<.03?sin(a*70.)*.5:0.; n=normalize(n+vec3(cos(a),0.,-sin(a))*rib); float ru=smoothstep(.45,.75,vnoise(vL.xz*9.+vL.y*7.)); vec3 b=mix(vec3(.34,.33,.3),vec3(.2,.075,.03),ru*.8); vec3 c=lit(vP,n,v,b,mix(.32,.8,ru),0.,0.,shadowAt(vP,n),openSky(vP))+vec3(.6,.9,.2)*.06; o=finish(mist(c,vP,v),1.); }`})),this.core=new ht(new Oo(.42,12,10).translate(0,.62,0),new Gi({colorWrite:!1,depthWrite:!1})),this.root.add(this.glass,this.lid,this.core),this.root.scale.setScalar(t?1.55:1.15),this.spin=0,this.pop=0}update(e,t,n){this.root.visible=e.here;const s=this.glass.material.uniforms;if(e.free){this.pop+=n;const r=this.pop;this.lid.position.set(r*1.2,r*5-r*r*9,r*.5),this.lid.rotation.set(r*7,0,r*5),this.lid.visible=r<1.3,s.uLit.value=Ms(0,1-r*1.5)}const a=e.shake*Et(t*45)*.12;this.spin+=e.spin*n,e.spin*=Vf(-n*2),this.root.position.set(e.x,e.y-.55*(e.how==="fall"?1:.9),e.z),this.root.rotation.set(a+(e.free?1.45*Gf(1,this.pop*4):e.tilt||0),this.spin,a*.7)}}class G1{constructor(e,t,n,s,a){this.root=new Ut,this.open=0;const r=new ei,o=new ei,l=[0,0,0];for(let x=0;x<9;x++)r.add("heart",{at:[Et(x*2.4)*.12,.12+x*.1,mn(x*2.4)*.12],yaw:x*2.4,rise:.55,arc:1.1,len:1.5-x*.06,rows:5,fold:.22});r.add("bud",{at:l,rise:1.57,arc:0,len:.01}),o.add("bud",{at:l,rise:1.57,arc:0,len:1.5,rows:3,fold:.3}).add("bud",{at:l,yaw:1.57,rise:1.57,arc:0,len:1.5,rows:3,fold:.3});const[c,h,u,f]=Ho.bloom,d=new vu(1.35,40,0,Vr*2),g=new Mu(.02,1.35,40,7),_=g.attributes.position,m=g.attributes.uv;for(let x=0;x<_.count;x++){const v=_.getX(x),A=_.getY(x),S=R1(v,A)/1.35;m.setXY(x,c+(v/2.7+.5)*u,h+(A/2.7+.5)*f),_.setZ(x,.55*S**1.4-.75*S**4*.35+mn(Math.atan2(A,v)*5)*.05*S)}g.computeVertexNormals(),d.dispose();const p=r.plant([{x:0,y:0,z:0,s:1,yaw:a,bend:.5}],s,{tone:[.8,.95,.7],thin:.7,rough:.5}),y=o.plant([{x:0,y:0,z:0,s:1,bend:0}],s,{thin:.5});this.bud=y,y.matrixAutoUpdate=p.matrixAutoUpdate=!0,this.face=new ht(g,qt({side:At,vertexShader:"out vec2 vU; out vec3 vP,vN; out float vR; void main(){ vR=length(position.xy)/1.35; vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*k; }",fragmentShader:`in vec2 vU; in vec3 vP,vN; in float vR; out vec4 o; uniform sampler2D t; uniform float uOpen; ${Pt} void main(){ vec4 c=texture(t,vU); if(c.a<.4) discard; vec3 b=c.rgb*c.rgb,v=cameraPosition-vP,n=normalize(vN); if(dot(n,v)<0.) n=-n; float pulse=.75+.25*sin(uTime*1.4-vR*3.); o=finish(mist(lit(vP,n,v,b*.42,.55,.6,.2,.7,.8)+b*mix(vec3(.55,.9,.35),vec3(.42,.62,.95),vR)*uOpen*(.07+.8*exp(-vR*3.)+.1*pow(vR,6.))*pulse,vP,v),1.); }`},{t:{value:s},uOpen:{value:0}})),this.stem=2.65,this.root.position.set(e,t,n),this.head=new Ut,this.head.position.set(0,this.stem,.1),this.head.rotation.x=.1,this.face.rotation.set(-.35,0,0),this.head.add(this.face),this.root.add(p,this.head),this.root.add(y),y.userData.y=this.stem-.5,this.want=0,this.budSpot=y.geometry.attributes.aPos,this.budSpot.setXYZW(0,e,t+this.stem-.4,n,1),p.geometry.attributes.aPos.setXYZW(0,e,t,n,1);for(const x of[p,y])x.geometry.boundingSphere.center.set(e,t+1.5,n),x.geometry.boundingSphere.radius=4;this.x=e,this.y=t,this.z=n}update(e,t){Gn(this,"open",this.want,.9,t);const n=this.open,s=Qs(0,.7,n);this.face.visible=n>.02,this.face.scale.set(s,s,.35+.65*n+(1-n)*2),this.face.material.uniforms.uOpen.value=n,this.budSpot.setW(0,Ms(.001,1-Qs(0,.45,n))),this.budSpot.needsUpdate=n<.99&&n>0,this.head.rotation.z=Et(e*.8+this.x)*.05}}const V1=()=>new ln({glslVersion:Yi,side:At,depthTest:!1,depthWrite:!1,vertexShader:`#include <skinning_pars_vertex>
void main(){ vec3 p=position;
#ifdef USE_SKINNING
mat4 K=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w; p=(bindMatrixInverse*K*bindMatrix*vec4(p,1.)).xyz;
#endif
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); }`,fragmentShader:"out vec4 o; void main(){ o=vec4(1.); }"}),{sin:rn,cos:qa,PI:Wf,max:qf,min:Nu,hypot:wd,random:It,floor:Td}=Math,Un=(i,e=0,t=1)=>qf(e,Nu(t,i)),ss=i=>i*i*(3-2*i),Vs=27,Ed=i=>((i+Vs)%(Vs*2)+Vs*2)%(Vs*2)-Vs;class W1{constructor(e,t){const n=t.L,s=Mi(77);this.n=e,this.extra=90,this.feast=e*5,this.won=0;const a=n.crown,r=e+this.extra+this.feast;this.wild=Array.from({length:this.feast},()=>({u:s(),a:s()*6.28,s:.5+s(),h:s(),ox:(s()-.5)*5})),this.oak=a,this.f=Array.from({length:r},(l,c)=>{let h,u,f=0;do h=(s()-.5)*104,u=-54+s()*98;while(n.owl.inLawn(h,u)<.5&&s()<.6&&++f<9);return{x:h,z:u,y:n.ground(h,u),h:1.1+s()**1.6*6,a:s()*99,s:.5+s()*.8,r:.5+s()*1.6,rank:s(),glow:0,up:0}}),this.pos=new Float32Array(r*3),this.lit=new Float32Array(r*2);const o=new Rt;o.setAttribute("position",new Ft(this.pos,3)),o.setAttribute("aLit",new Ft(this.lit,2)),this.size={value:1},this.points=new yf(o,qt({transparent:!0,depthWrite:!1,blending:Kr,vertexShader:"in vec2 aLit; out vec2 vL; out float vD; uniform float uSize; void main(){ vec4 k=viewMatrix*vec4(position,1.); vL=aLit; vD=-k.z; gl_Position=projectionMatrix*k; gl_PointSize=clamp(uSize*aLit.y*projectionMatrix[1][1]/max(.2,-k.z),2.,uSize*.35); }",fragmentShader:`in vec2 vL; in float vD; out vec4 o; ${Pt} void main(){ vec2 q=gl_PointCoord-.5; float r=length(q)*2.; if(r>1.) discard; float core=smoothstep(.16,.02,r),halo=pow(1.-r,3.2); vec3 c=(vec3(1.,1.,.55)*core*3.2+vec3(.62,.95,.13)*halo*.75)*vL.x*smoothstep(.15,.9,vD)*exp(-vD*.012); o=finish(uDirect>.5?c*.8:c,1.); if(uDirect>.5) o.rgb-=film(vec3(0.)); }`},{uSize:this.size})),this.points.frustumCulled=!1,this.points.renderOrder=20,this.bursts=[],this.near=[],this.b=0}burst(e,t,n=60){for(let s=0;s<n;s++){const a=this.f[this.n+this.b++%this.extra];Object.assign(a,{burst:1,bx:e.x,by:e.y+.5,bz:e.z,to:t,t:-It()*1.6,d:4.5+It()*3,ox:(It()-.5)*9,oy:4+It()*9,oz:(It()-.5)*9})}}update(e,t,n,s){this.size.value=ot.uTexel&&innerHeight*Nu(devicePixelRatio||1,2)*.5;const{st:a,jars:r,p:o}=n,l=a.won?1:.4+a.freed*.2+a.dusk*.1,c=this.pos,h=this.lit,u=[];let f=0;const d=(y,x,v,A,S)=>{if(c[f*3]=y,c[f*3+1]=x,c[f*3+2]=v,h[f*2]=A,h[f*2+1]=S,f++,A>.08){const E=wd(y-s.position.x,x-s.position.y,v-s.position.z);E<26&&u.push([E-A*3,y,x,v,A])}};this.won=a.won?this.won+t:0,this.points.geometry.setDrawRange(0,this.n+this.extra+(a.won?this.feast:0));for(let y=0;y<this.n+this.extra;y++){const x=this.f[y];if(y<this.n){x.up+=((x.rank<l?1:0)-x.up)*(1-Math.exp(-t*.35));const v=e*x.s+x.a,A=ss(Un(rn(v*1.15)*1.6+.25)),S=a.won?1:0,E=x.x+rn(v*.5)*x.r*2+rn(v*1.3)*.5,P=x.z+qa(v*.43)*x.r*2,M=s.position.x+Ed(E-s.position.x),w=s.position.z+Ed(P-s.position.z),L=ss(Un((Vs-qf(Math.abs(M-s.position.x),Math.abs(w-s.position.z)))/5))*(Math.abs(M)<57&&w<50&&w>-57?1:0),I=n.L.ground(M,w)+.25+x.h*ss(x.up)*(1+S*4*Un(x.up))+rn(v*.9)*.4;d(M,I,w,A*Un(x.up*1.6)*L,.8)}else if(x.burst){x.t+=t;const v=Un(x.t/x.d),A=ss(v);if(x.t<0)d(0,-99,0,0,0);else{const S=rn(v*Wf),E=x.bx+(x.to.x-x.bx)*A+x.ox*S+rn(e*3+y)*.5,P=x.by+(x.to.y-x.by)*A+x.oy*S,M=x.bz+(x.to.z-x.bz)*A+x.oz*S+qa(e*2.6+y)*.5;d(E,P,M,Un(x.t*3)*Un((1-v)*6)*(.7+.3*rn(e*7+y)),.4),v>=1&&(x.burst=0)}}else d(0,-99,0,0,0)}if(a.won){f=this.n+this.extra;const y=7+this.won*7,x=this.oak;for(const v of this.wild){const A=2+v.u**.75*62,S=v.a+e*(.1+1.6/(4+A))*v.s,E=Un((y-A)/9),P=x.x+rn(S)*A+v.ox,M=x.z+qa(S)*A,w=Math.max(n.L.ground(P,M)+.5+v.h*7,x.y*Math.exp(-A/21)+(v.h-.35)*13)+rn(e*v.s+v.a)*.8;c[f*3]=P,c[f*3+1]=w,c[f*3+2]=M,h[f*2]=ss(E)*(.45+.55*ss(Un(rn(e*1.7*v.s+v.a*9)+.5))),h[f*2+1]=.75,f++}}let g=this.n+this.extra-1;const _=(y,x,v,A,S)=>{for(let E=0;E<A&&g>this.n;E++,g--){if(this.f[g].burst)continue;const P=e*(1.1+E*.13)+E*2.1,M=g;c[M*3]=y+rn(P)*.3*S,c[M*3+1]=x+.1+rn(P*1.7+E)*.32*S,c[M*3+2]=v+qa(P*1.2)*.3*S,h[M*2]=.35+.65*ss(Un(rn(e*1.4+E*1.3)*.5+.6)),h[M*2+1]=E?.26*S:.55*S}u.push([wd(y-s.position.x,x-s.position.y,v-s.position.z)-6,y,x+.3,v,1.5*S+.2*rn(e*2.2)])};for(const y of r)!y.free&&y.here&&_(y.x,y.y,y.z,y.how==="queen"?12:7,y.how==="queen"?1.35:1);const m=n.thief;m.jar&&!m.inside&&!m.gone&&m.state==="run"&&_(m.x,m.y+.7,m.z,5,.8),u.sort((y,x)=>y[0]-x[0]);const p=ot.uLamp.value;for(let y=0;y<ra;y++){const x=u[y],v=p[y];if(x){const A=y>=ot.uLampN.value-1&&u[y+1]?Un((u[y+1][0]-x[0])/1.5):1;v.set(x[1],x[2],x[3],x[4]*1.15*A)}else v.w=0}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.aLit.needsUpdate=!0}}class q1{constructor(e,t=150){this.n=t,this.i=0,this.b=Array.from({length:t},()=>({life:0})),this.mesh=new pu(new Ln(1,1,2,2),null,t);const n=this.mesh.geometry.attributes.position;for(let s=0;s<n.count;s++)n.setZ(s,n.getX(s)**2*.8);this.uv=new Xn(new Float32Array(t*4),4),this.tone=new Xn(new Float32Array(t*4),4),this.mesh.geometry.setAttribute("aUv",this.uv),this.mesh.geometry.setAttribute("aTone",this.tone),this.mesh.material=qt({side:At,vertexShader:"in vec4 aUv,aTone; out vec2 vU,vQ; out vec3 vP,vN; out vec4 vT; void main(){ vec4 k=modelMatrix*instanceMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(instanceMatrix)*vec3(0.,0.,1.); vQ=uv; vU=aUv.xy+uv*aUv.zw; vT=aTone; gl_Position=projectionMatrix*viewMatrix*k; }",fragmentShader:`in vec2 vU,vQ; in vec3 vP,vN; in vec4 vT; out vec4 o; uniform sampler2D t; ${Pt} void main(){ vec4 c=texture(t,vU); if(vT.a>.5){ c=vec4(1.); if(abs(vQ.x-.5)>.5*sqrt(max(0.,1.-vQ.y))) discard; } else if(c.a<.4) discard; vec3 b=vT.a>.5?vT.rgb*(.6+.6*abs(fract(vQ.x*3.)-.5)):c.rgb*c.rgb*vT.rgb,v=cameraPosition-vP; if(length(v)<.75) discard; o=finish(mist(lit(vP,normalize(vN),v,b,.7,.6,0.,.7,openSky(vP)),vP,v),1.); }`},{t:{value:e}}),this.mesh.frustumCulled=!1,this.o=new vt;for(let s=0;s<t;s++)this.o.scale.setScalar(0),this.o.updateMatrix(),this.mesh.setMatrixAt(s,this.o.matrix)}fling(e,t,n,s,a,r=3,o=0,l=0){for(let c=0;c<a;c++){const h=this.i++%this.n,u=this.b[h],f=()=>It()-.5;Object.assign(u,{x:t+f(),y:n+f()*.8,z:s+f(),vx:f()*r*1.6+o,vy:1.5+It()*r,vz:f()*r*1.6+l,life:1.6+It()*1.6,a:It()*6,b:It()*6,wa:f()*14,wb:f()*14,sx:1,drag:1.6});const d=this.tone.array,g=this.uv.array;if(e==="grass"){u.sx=.035,u.sy=.3+It()*.4;const _=.025+It()*.05;d.set([_*.75,_*1.3,_*.25,1],h*4),u.drag=2.6}else if(e==="chip"){u.sx=.1+It()*.1,u.sy=.08+It()*.1,u.drag=.8;const _=.05+It()*.09;d.set([_*1.5,_*1.1,_*.7,1],h*4)}else{const _=Ho[It()<.5?"oak"+Td(It()*8):"ivy"+Td(It()*8)];g.set(_.slice(0,4),h*4),u.sy=.45+It()*.4,u.sx=u.sy*_[4],u.drag=3,d.set([.8,.8,.6,0],h*4)}}this.uv.needsUpdate=this.tone.needsUpdate=!0}update(e){let t=!1;for(let n=0;n<this.n;n++){const s=this.b[n];if(s.life<=0)continue;t=!0,s.life-=e;const a=Math.exp(-s.drag*e);s.vx*=a,s.vz*=a,s.vy=(s.vy-8*e)*Math.exp(-s.drag*e),s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.a+=s.wa*e,s.b+=s.wb*e;const r=s.life>0?Nu(1,s.life*3):0;this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.a,s.b,s.a*.5),this.o.scale.set(s.sx*r,s.sy*r,s.sy*r),this.o.updateMatrix(),this.mesh.setMatrixAt(n,this.o.matrix)}this.mesh.visible=t,t&&(this.mesh.instanceMatrix.needsUpdate=!0)}}class X1{constructor(e){this.mesh=new pu(new Ln(1,1,4,4).rotateX(-Wf/2),qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"out vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"in vec2 q; out vec4 o; void main(){ float r=length(q); o=vec4(0.,0.,0.,.62*smoothstep(1.,.1,r)); }"}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.o=new vt}update(e){let t=0;const n=e.L,s=(r,o,l,c,h)=>{this.o.position.set(r,n.ground(r,o)+.05,o),this.o.rotation.y=h,this.o.scale.set(l,1,c),this.o.updateMatrix(),this.mesh.setMatrixAt(t++,this.o.matrix)};for(const r of[...e.squirrels,e.thief])!r.gone&&!r.inside&&!(r.up>1)&&s(r.x,r.z,1.3,2.4,r.yaw);const a=e.owl;a.awake&&!a.gone&&a.state==="dive"&&s(a.x,a.z,9,4.5,a.yaw),this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0}}const Go=[{name:"Fastest",ratio:.7,grass:.22,reach:26,plants:.4,flies:60,lamps:2,art:.5,glow:!1,shadow:1024,soft:1,samples:0},{name:"Low",ratio:.85,grass:.4,reach:34,plants:.65,flies:110,lamps:3,art:.5,glow:!1,shadow:2048,soft:1,samples:0},{name:"Medium",ratio:1.1,grass:.7,reach:46,plants:.85,flies:170,lamps:4,art:1,glow:!0,shadow:2048,soft:4,samples:0},{name:"High",ratio:1.6,grass:1,reach:62,plants:1,flies:260,lamps:6,art:1,glow:!0,shadow:4096,soft:4,samples:4}];function j1(i="",e=""){return/Tesla|QtCar/i.test(i)?/AMD|Radeon|ATI/i.test(e)?2:0:/SwiftShader|llvmpipe|Software/i.test(e)?0:/Android|iPhone|iPad|Mobile/i.test(i)||/Intel|Mali|Adreno/i.test(e)?1:3}class Y1{constructor(e){this.tier=e,this.scale=1,this.skip=2,this.before=0,this.flat=0,this.done=!1,this.from=null}feed(e){if(this.done||this.skip-- >0)return!1;if(e>50)return this.before=0,!1;if(this.before&&e<this.before*1.06){if(++this.flat>=2)return Object.assign(this,this.from),this.done=!0,!0}else this.flat=0,this.from={tier:this.tier,scale:this.scale};if(this.scale>.75)this.scale=this.scale>.9?.85:.7;else if(this.tier>0)this.tier--,this.scale=1;else return this.done=!0,!1;return this.before=e,this.skip=1,!0}}const{max:Ws,min:Xf,hypot:K1,sin:Di,cos:Wc}=Math,qc=(i,e=0,t=1)=>Ws(e,Xf(t,i)),$1="out vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }",J1=new Ln(2,2);class Z1{constructor(e,t){const n=this.r=new G_({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});n.autoClear=!1,n.info.autoReset=!1,n.outputColorSpace=Wt,this.tier=t,this.scale=1,this.scene=new so,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Qt(72,1,.06,420),this.cam.rotation.order="YXZ",this.flat=new Fo,this.shake=0,this.hurt=0,this.one=(s,a={},r={})=>{const o=new so,l=new ht(J1,qt({vertexShader:$1,fragmentShader:s,depthTest:!1,depthWrite:!1,...r},a));return l.frustumCulled=!1,o.add(l),{s:o,u:l.material.uniforms}}}get Q(){return Go[this.tier]}async build(e,t){const n=this.Q,s=n.art<1,a=e.L,r={},o=["turf","turf_n","litter","litter_n","bark","bark_n","wood","wood_n","slab","slab_n","wool","wool_n","blades","flora","window","sky0","sky1"];let l=0;const c=[...new Set(kr.map(p=>p.model)),"paw","squirrel","owl","acorn"],h=o.length+c.length,u=()=>t(++l/h*.7);this.sim=e,await Promise.all([...o.map(p=>W_(p,{half:s&&!/^sky|blades/.test(p)}).then(y=>{r[p]=y,u()})),...c.map(p=>L1([p],s).then(u))]),r.blades.wrapT=En,r.flora.wrapS=r.flora.wrapT=En;const f=()=>new Promise(p=>setTimeout(p)),d=this.scene,g=p=>(d.add(p),p);this.pic=r,this.sky=g(this.dome(r)),t(.72),await f();const _=[];g(Ny(a,r,Za,Ts,n.grass<.5?110:220)),_.push(g(ky(a,r,Ts)),g(zy(a,r,Ts))),g(Oy(a,r)),g(By(a,r,Ts)),t(.76),await f();for(const p of kr)_.push(g(F1(p,a,r)));_.push(g(Hy(a,r,kr.find(p=>p.id==="chair"))));const m=Ly(a,r.flora,Za,n,Ts);g(m.group),_.push(...m.casters),t(.84),await f(),this.trail=new My(s?256:512),this.grass=new Ty(a,r.blades,Za,n),g(this.grass.group),t(.92),await f(),this.brush=e.brush.map((p,y)=>{const x=Gy(p.r,y+3,r,r.flora,ei);return x.position.set(p.x,p.y,p.z),x.rotation.y=y*1.7,g(x),x}),this.squirrels=e.squirrels.map((p,y)=>new Md([[1,1,1],[1.12,.95,.8],[.88,.9,.95],[1.05,.98,.9]][y%4],.92+y*7%5*.035)),this.thief=new Md([.62,.55,.52],1.2),this.owl=new z1,this.moths=e.moths.map(()=>new O1(r.flora)),this.jars=e.jars.map(p=>new H1(p,p.how==="queen")),this.flowers=a.flowers.map(([p,y],x)=>new G1(p,a.ground(p,y)-.05,y,r.flora,x*2)),this.paws=new k1;for(const p of[...this.squirrels,this.thief,this.owl,...this.moths,...this.jars,...this.flowers])g(p.root);g(this.paws.root),this.flies=new W1(n.flies,e),g(this.flies.points),this.bits=new q1(r.flora),g(this.bits.mesh),this.shades=new X1(12),g(this.shades.mesh),this.marks=[...this.squirrels,this.thief].map(p=>p.body).concat(this.owl.body,...this.moths.map(p=>p.wing),...this.jars.map(p=>p.core));for(const p of this.marks)p.layers.enable(1);this.maskM=V1(),this.vineAt=this.vine(m,r),this.stillShadows(_),this.sizes(),t(.96),await f(),this.warm(),t(1)}renew(e){this.sim=e,this.trail.fresh=!1,this.jars.forEach(t=>{t.pop=0,t.lid.visible=!0,t.lid.position.set(0,0,0),t.lid.rotation.set(0,0,0),t.glass.material.uniforms.uLit.value=1}),this.flies.f.forEach(t=>{t.burst=0,t.up=0}),this.flowers.forEach(t=>{t.open=0,t.budSpot.setW(0,1),t.budSpot.needsUpdate=!0})}dome(e){const t=new ht(new Oo(300,48,28),qt({side:en,depthWrite:!1,vertexShader:"out vec3 vE; void main(){ vE=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`in vec3 vE; out vec4 o; uniform sampler2D a,b; ${Pt}
void main(){ vec3 e=normalize(vE); float el=asin(clamp(e.y,-1.,1.))*57.29578; float up=el-8.*smoothstep(80.,5.,el); vec2 q=vec2(.5+atan(e.x,-e.z)*.1591549,1.-(90.-up)/101.25); q.y=max(q.y,.03); vec2 gx=vec2(dFdx(e.x),dFdy(e.x)); vec3 s0=textureLod(a,q,0.).rgb,s1=textureLod(b,q,0.).rgb; s0=s0*s0*.55; s1=s1*s1*.5; float k=smoothstep(.2,.95,uDusk); vec3 c=mix(s0,s1,k); float f=max(0.,dot(normalize(vec3(e.x,0.,e.z)),normalize(vec3(uSunDir.x*.2,0.,uSunDir.z)))); float hz=exp(-max(0.,up-1.)*.075); c+=uGlowCol*hz*pow(f,2.5)*.42*(1.-k*.6)*smoothstep(-.02,.12,c.b+c.r*.5);
/* stars come out as it darkens */ vec2 g=vec2(atan(e.x,-e.z)*46.,e.y*52.),id=floor(g); float r=hash(id+3.1); vec2 w=fract(g)-.5-vec2(hash(id)-.5,hash(id+7.)-.5)*.7; float st=smoothstep(.93,1.,r)*smoothstep(.09,.0,length(w))*(.6+.4*sin(uTime*(1.+r*3.)+r*60.)); c+=vec3(.75,.85,1.)*st*smoothstep(12.,40.,up)*(.25+.9*uDusk)*smoothstep(.25,.02,c.g);
c=mix(c,uFogCol+uGlowCol*pow(f,3.)*.22,max(smoothstep(9.,-4.,up)*.55,smoothstep(.5,-3.5,up))); o=finish(c,1.); }`},{a:{value:e.sky0},b:{value:e.sky1}}));t.frustumCulled=!1,t.renderOrder=10;for(const n of[e.sky0,e.sky1])n.generateMipmaps=!1,n.minFilter=Ct,n.wrapT=En;return t}vine(){const{OAK:e}=Ts,t=Mi(41),n=[],s=(r,o)=>r+t()*(o-r);for(let r=0;r<420*this.Q.plants;r++){const o=.15+(t()+t()-1)*.55,l=s(1.6,9.4),c=e.foot+(e.r-e.foot)*l/e.crown+.12,h=[Di(o)*1.6+s(-.5,.5),.75,Wc(o)*1.6+s(-.5,.5)];n.push({x:e.x+Di(o)*c,y:l,z:e.z+Wc(o)*c,s:1.2*s(.75,1.3),q:ao(...h,s(-.7,.7)),bend:.12,tone:s(.8,1.3)})}return n.sort((r,o)=>o.y-r.y),[0,1].map(r=>{const o=new ei;o.add("ivy"+(r?1:5),{rise:.15,arc:.5,len:1,rows:2,fold:.22}).add("ivy"+(r?6:2),{at:[.5,.1,-.4],yaw:1.4,rise:.2,arc:.6,len:.8,rows:2,fold:.2});const l=o.plant(n.filter((c,h)=>h%2===r),this.pic.flora,{tone:[.95,1.15,.75],thin:.6,rough:.32});return l.userData.all=l.geometry.instanceCount,this.scene.add(l),l})}stillShadows(e){const t=this.r,n=this.Q.shadow,s=new ln({glslVersion:Yi,side:At,vertexShader:"void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"out vec4 o; void main(){ o=vec4(1.); }"}),a=new Zt(n,n,{depthBuffer:!0});a.depthTexture=new bu(n,n,Xi),a.depthTexture.compareFunction=lu,a.depthTexture.minFilter=a.depthTexture.magFilter=Ct;const r=new so,o=new sa(-66,66,52,-52,1,260);o.position.copy(ot.uSunDir.value).multiplyScalar(130),o.position.y+=6,o.lookAt(0,6,0),o.updateMatrixWorld(),o.updateProjectionMatrix();const l=e.map(p=>[p,p.material,p.parent]);for(const p of e)p.material=p.userData.depth||s;for(const[p]of l)r.add(p);t.setRenderTarget(a),t.clear(),t.render(r,o),ot.uShadow.value=a.depthTexture,ot.uTexel.value=1/n,ot.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const c={type:ji,minFilter:Ct,magFilter:Ct},h=new Zt(256,256,c),u=new Zt(256,256,c),f=new sa(-ds,ds,ds,-ds,1,100);f.position.set(0,90,0),f.up.set(0,0,-1),f.lookAt(0,0,0),f.updateMatrixWorld();const d=(p,y={})=>new ln({glslVersion:Yi,side:At,uniforms:y,vertexShader:p,fragmentShader:"in float y; out vec4 o; void main(){ if(y<.8) discard; o=vec4(y/60.,1.,0.,1.); }"}),g=d("out float y; void main(){ vec4 k=modelMatrix*vec4(position,1.); y=k.y; gl_Position=projectionMatrix*viewMatrix*k; }"),_=d("in vec4 aPos,aTurn; out float y; vec3 spin(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void main(){ vec3 k=aPos.xyz+spin(aTurn,position*aPos.w*.8); y=k.y; gl_Position=projectionMatrix*viewMatrix*vec4(k,1.); }");for(const[p]of l)p.material=p.userData.depth?_:g;t.setClearColor(0,0),t.setRenderTarget(h),t.clear(),t.render(r,f);const m=this.one("in vec2 q; out vec4 o; uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=vec4(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)*.06); vec4 s=texture(t,q+d*float(i)); c+=vec4(s.r*s.g,s.g,0.,0.)*k; w+=k; } c/=w; o=vec4(c.g>.001?c.r/c.g:0.,c.g,0.,1.); }",{t:{value:h.texture},d:{value:new _e(1.3/256,0)}});t.setRenderTarget(u),t.render(m.s,this.flat),m.u.t.value=u.texture,m.u.d.value.set(0,1.3/256),t.setRenderTarget(h),t.render(m.s,this.flat),ot.uOver.value=h.texture,t.setRenderTarget(null);for(const[p,y,x]of l)p.material=y,x.add(p)}sizes(){const e=innerWidth,t=innerHeight,n=Xf(devicePixelRatio||1,2,this.Q.ratio)*this.scale;this.r.setPixelRatio(n),this.r.setSize(e,t,!1);const s=Math.round(e*n),a=Math.round(t*n);this.cam.aspect=e/t,this.cam.fov=this.fov=e/t<1?84:e/t<1.4?76:70,this.cam.updateProjectionMatrix(),ot.uFar.value=this.Q.reach,ot.uSoft.value=this.Q.soft,ot.uLampN.value=this.Q.lamps,ot.uDirect.value=this.Q.glow?0:1;for(const o of[this.main,this.mask,...this.small||[]])o==null||o.dispose();const r={type:ji,minFilter:Ct,magFilter:Ct};this.mask=new Zt(s>>1,a>>1,{depthBuffer:!1}),this.Q.glow?(this.main=new Zt(s,a,{...r,samples:this.Q.samples}),this.small=[2,4,8,16,32].map(o=>new Zt(Ws(2,s/o|0),Ws(2,a/o|0),{...r,depthBuffer:!1}))):(this.main=null,this.small=null),this.down||(this.down=this.one("in vec2 q; out vec4 o; uniform sampler2D t; uniform vec2 d; uniform float cut; void main(){ vec3 c=texture(t,q+d*vec2(-.5,-.5)).rgb+texture(t,q+d*vec2(.5,-.5)).rgb+texture(t,q+d*vec2(-.5,.5)).rgb+texture(t,q+d*.5).rgb; c*=.25; if(cut>0.){ c=min(c,vec3(9.)); float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-cut)/max(l,1e-4); } o=vec4(c,1.); }",{t:{value:null},d:{value:new _e},cut:{value:0}})),this.up||(this.up=this.one("in vec2 q; out vec4 o; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture(t,q).rgb*4.; c+=2.*(texture(t,q+vec2(d.x,0.)).rgb+texture(t,q-vec2(d.x,0.)).rgb+texture(t,q+vec2(0.,d.y)).rgb+texture(t,q-vec2(0.,d.y)).rgb); c+=texture(t,q+d).rgb+texture(t,q-d).rgb+texture(t,q+vec2(d.x,-d.y)).rgb+texture(t,q+vec2(-d.x,d.y)).rgb; o=vec4(c/16.,1.); }",{t:{value:null},d:{value:new _e}},{transparent:!0,blending:Kr})),this.last||(this.last=this.one(`in vec2 q; out vec4 o; uniform sampler2D t,g,s; uniform vec2 uSun; uniform float uRays,uHurt,uCrouch; ${Pt} void main(){ vec2 e=q-.5; vec3 c=texture(t,q).rgb,b=texture(g,q).rgb; c+=b*.16; if(uRays>0.){ vec2 d=(uSun-q)/14.; vec3 y=vec3(0.); vec2 p=q+d*hash(gl_FragCoord.xy); for(int i=0;i<12;i++){ y+=max(vec3(0.),texture(s,clamp(p,.002,.998)).rgb-.12)*(1.-float(i)/13.); p+=d; } c+=y/12.*uRays*vec3(1.,.8,.62)*.75; } c*=1.-dot(e,e)*(.75+uCrouch*.7); c=film(c); c=mix(c,vec3(.5,.02,.0)*(.2+c),uHurt*smoothstep(.15,.75,length(e))); c+=(hash(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.022; o=vec4(c,1.); }`,{t:{value:null},g:{value:null},s:{value:null},uSun:{value:new _e},uRays:{value:0},uHurt:{value:0},uCrouch:{value:0}})),this.glow||(this.glow=this.one("in vec2 q; out vec4 o; uniform sampler2D t; uniform vec2 d; uniform float k,uTime2; void main(){ float c=texture(t,q).r,m=0.,w=0.; for(int i=0;i<12;i++){ float a=float(i)*.5236; vec2 u=vec2(cos(a),sin(a)); m=max(m,texture(t,q+u*d*1.6).r); w+=texture(t,q+u*d*4.5).r+texture(t,q+u*d*9.).r*.6; } float edge=clamp(m-c,0.,1.); vec3 g=vec3(.22,1.,.38); o=vec4(g*(edge*1.05+w/19.*.6*(1.-c*.75)+c*(.1+.05*sin(q.y*500.+uTime2*6.)))*k,1.); }",{t:{value:null},d:{value:new _e},k:{value:0},uTime2:ot.uTime},{transparent:!0,blending:Kr})),this.hold||(this.hold=this.one("in vec2 q; out vec4 o; uniform vec4 c; void main(){ o=c; }",{c:{value:new Qe}},{transparent:!0}))}warm(){const e=[];this.scene.traverse(t=>{(t.isMesh||t.isPoints)&&(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)}),this.cam.position.set(0,3,50),this.cam.updateMatrixWorld(),this.r.compile(this.scene,this.cam),this.main&&this.r.setRenderTarget(this.main),this.r.clear(),this.r.render(this.scene,this.cam),this.outlines(1),this.r.setRenderTarget(null),this.r.clear();for(const[t,n,s]of e)t.visible=n,t.frustumCulled=s}outlines(e){const t=this.r;this.cam.layers.set(1),this.scene.overrideMaterial=this.maskM,t.setRenderTarget(this.mask),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.cam),this.scene.overrideMaterial=null,this.cam.layers.set(0),t.setRenderTarget(null),this.glow.u.t.value=this.mask.texture,this.glow.u.d.value.set(1/this.mask.width,1/this.mask.height),this.glow.u.k.value=e,t.render(this.glow.s,this.flat)}draw(e,t,n,s){const{sim:a,r,cam:o}=this,{p:l,st:c}=a;if(ot.uTime.value=t,Uf(c.dusk),this.flies.won){const d=qc(this.flies.won/9);for(const[g,_,m,p]of[["uSkyCol",.055,.088,.012],["uGround",.04,.06,.01],["uFogCol",.018,.028,.004],["uGlowCol",.14,.2,0]]){const y=ot[g].value;y.set(y.x+_*d,y.y+m*d,y.z+p*d)}}ot.uSight.value+=((c.sighting?1:0)-ot.uSight.value)*(1-Math.exp(-n*7)),this.hurt=Ws(0,this.hurt-n*1.2),this.shake=Ws(0,this.shake-n*2.2);const h=this.shake**2*.06;o.position.set(e.x+Di(t*61)*h,e.y+Di(t*73)*h,e.z),o.rotation.set(e.pitch+Di(t*57)*h,e.yaw+Di(t*49)*h,e.roll||0);const u=this.fov+(e.wide||0);if(Math.abs(o.fov-u)>.02&&(o.fov=u,o.updateProjectionMatrix()),o.updateMatrixWorld(),ot.uCat.value.set(s?0:l.x,s?-99:l.y,s?0:l.z),!s){const d=a.L.ground(l.x,l.z);l.y<d+1&&this.trail.press(l.x,l.z,1.45,qc(1.1-(l.y-d)),l.vx*.09,l.vz*.09,0,.6)}for(const d of[...a.squirrels,a.thief])d.speed>1&&!d.inside&&!d.gone&&K1(d.x-e.x,d.z-e.z)<34&&!(d.up>.1)&&this.trail.press(d.x,d.z,.95,.8,-Di(d.yaw)*.5,-Wc(d.yaw)*.5,0,.5);this.trail.draw(r,n),a.squirrels.forEach((d,g)=>this.squirrels[g].update(d,t,n,l)),this.thief.update(a.thief,t,n,l),this.thief.body.layers.set(a.thief.inside?1:0),a.thief.inside||this.thief.body.layers.enable(1),this.thief.nut.visible=!1,this.owl.update(a.owl,t,n),a.moths.forEach((d,g)=>this.moths[g].update(d,t)),a.jars.forEach((d,g)=>this.jars[g].update(d,t,n)),this.flowers.forEach((d,g)=>{d.want=g<c.freed?1:0,d.update(t,n)}),a.brush.forEach((d,g)=>{const _=this.brush[g];_.visible=d.hp>0;const m=d.shake*Di(t*40)*.08;_.scale.setScalar(.72+.28*d.hp/d.max),_.position.x=d.x+m});for(const d of this.vineAt)d.geometry.instanceCount=Math.floor(d.userData.all*c.vine),d.visible=c.vine>0;this.paws.root.visible=!s,s||this.paws.update(l,t,n,o),this.flies.update(t,n,a,o),this.bits.update(n),this.shades.update(a),this.grass.look(o.position),this.sky.position.copy(o.position);const f=this.main;if(r.info.reset(),r.setClearColor(0,1),r.setRenderTarget(f),r.clear(),r.render(this.scene,o),f){const d=this.small,g=(x,v,A,S=!0)=>{x.u.t.value=v.texture,r.setRenderTarget(A),S&&r.clear(),r.render(x.s,this.flat)};for(let x=0;x<d.length;x++){const v=x?d[x-1]:f;this.down.u.d.value.set(1/v.width,1/v.height),this.down.u.cut.value=x===1?.5:0,g(this.down,v,d[x])}for(let x=d.length-1;x>1;x--)this.up.u.d.value.set(1/d[x].width,1/d[x].height),g(this.up,d[x],d[x-1],!1);const _=this.last.u,m=this.sunAt||(this.sunAt=Mt());m.set(ot.uSunDir.value.x*.15,.1,ot.uSunDir.value.z).normalize().multiplyScalar(100).add(o.position).project(o);const p=m.z<1,y=p?qc(1.6-Ws(Math.abs(m.x),Math.abs(m.y))):0;_.uSun.value.set(m.x*.5+.5,m.y*.5+.5),_.uRays.value=y*(1-ot.uSight.value),_.uHurt.value=this.hurt,_.uCrouch.value=l.stalking&&!s?1:0,_.g.value=d[1].texture,_.s.value=d[2].texture,g(this.last,f,null)}else this.hurt>0&&(this.hold.u.c.value.set(.5,.02,0,this.hurt*.35),r.render(this.hold.s,this.flat));ot.uSight.value>.02&&this.outlines(ot.uSight.value)}}const bt={mx:0,my:0,yaw:0,pitch:0,jump:!1,run:!1,stalk:!1,swipe:!1,pounce:!1,sight:!1},{min:jf,max:Yf,hypot:jl,sign:Q1,abs:eM}=Math,To=new Set,Dr={},oa=(i,e,t)=>Yf(e,jf(t,i));let Jt={},bi=/Tesla|QtCar/i.test(navigator.userAgent),Bi,ki=[0,0],Uu=!1,oo=[],Xc=0,Yl=1,ca=bi?"touch":"keys",tM=!1;const hr=()=>ca,Kf=i=>{Yl=i},la=()=>bi,co=i=>{var e;ca!==i&&(ca=i,document.body.dataset.with=i,(e=Jt.changed)==null||e.call(Jt,i))},jc={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",KeyD:"r",ArrowLeft:"tl",ArrowRight:"tr",ShiftLeft:"run",ShiftRight:"run",KeyC:"stalk",ControlLeft:"stalk",Space:"jump",KeyR:"lu",KeyV:"ld"},Ad={KeyE:"pounce",KeyF:"pounce",KeyJ:"swipe",KeyX:"swipe",KeyQ:"sight",KeyH:"sight",KeyP:"pause",Escape:"pause",KeyM:"mute"},Rd={Enter:"ok",Space:"ok",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Escape:"back"};function Vo(){To.clear(),Uu=!1,ki=[0,0];for(const i of oo)i()}const Fu=()=>{var i,e;if(!bi&&Bi.requestPointerLock&&document.pointerLockElement!==Bi)try{(e=(i=Bi.requestPointerLock())==null?void 0:i.catch)==null||e.call(i,()=>{})}catch{}},$f=()=>{document.pointerLockElement&&document.exitPointerLock()},nM=i=>{i==="pause"||i==="mute"?Jt[i]():bt[i]=!0};function iM(i,e){Bi=i,Jt=e,document.body.dataset.with=ca,bi&&document.body.classList.add("touching"),addEventListener("keydown",n=>{if(!(n.metaKey||n.altKey)){if(co("keys"),Rd[n.code]&&Jt.nav(Rd[n.code])){n.preventDefault();return}/^(Arrow|Space)/.test(n.code)&&n.preventDefault(),!n.repeat&&(jc[n.code]&&To.add(jc[n.code]),Ad[n.code]&&nM(Ad[n.code]))}}),addEventListener("keyup",n=>To.delete(jc[n.code])),addEventListener("blur",Vo),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(bi||(bi=!0,document.body.classList.add("touching")),co("touch"))},!0);let t=!1;Bi.addEventListener("mousedown",n=>{if(bi||(co("keys"),!Jt.playing()))return;const s=document.pointerLockElement===Bi;s||Fu(),t=!0,n.button===2?bt.pounce=!0:(s||!Bi.requestPointerLock)&&(bt.swipe=!0)}),addEventListener("mouseup",()=>{t=!1}),addEventListener("mousemove",n=>{bi||!Jt.playing()||!(document.pointerLockElement===Bi||t)||Eo(oa(n.movementX,-160,160)*.0023,oa(n.movementY,-160,160)*.0023)}),document.addEventListener("pointerlockchange",()=>{var n;!document.pointerLockElement&&!bi&&ca==="keys"&&((n=Jt.unlocked)==null||n.call(Jt))})}const Eo=(i,e)=>{bt.yaw-=i*Yl,bt.pitch=oa(bt.pitch-e*Yl,-1.35,1.35)};function sM(i){const e=i.querySelector(".stick"),t=e.firstElementChild,n=t.firstElementChild;let s=null,a=0,r=0,o=60;const l=(u,f)=>{const d=jl(u,f);d>1&&(u/=d,f/=d),ki=[u,f],n.style.transform=`translate(${u*o*.75}px,${f*o*.75}px)`,t.classList.toggle("full",d>.92)},c=()=>{s=null,l(0,0),t.style.transform="",t.classList.remove("on")};oo.push(c),e.addEventListener("pointerdown",u=>{if(s!==null)return;u.preventDefault(),s=u.pointerId,e.setPointerCapture(s);const f=t.getBoundingClientRect(),d=f.left+f.width/2,g=f.top+f.height/2;o=f.width/2,a=u.clientX,r=u.clientY,t.classList.add("on"),t.style.transform=`translate(${a-d}px,${r-g}px)`,l(0,0)}),e.addEventListener("pointermove",u=>{u.pointerId===s&&l((u.clientX-a)/o,(u.clientY-r)/o)});for(const u of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(u,f=>{f.pointerId===s&&c()});const h=(u,f)=>{let d=null,g=0,_=0;oo.push(()=>{d=null}),u.addEventListener("pointerdown",m=>{d===null&&(m.preventDefault(),d=m.pointerId,g=m.clientX,_=m.clientY,u.setPointerCapture(d),f==null||f(!0))}),u.addEventListener("pointermove",m=>{if(m.pointerId!==d)return;const p=3.6/Yf(500,jf(innerWidth,innerHeight*1.5));Eo((m.clientX-g)*p,(m.clientY-_)*p*.8),g=m.clientX,_=m.clientY});for(const m of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(m,p=>{p.pointerId===d&&(d=null,f==null||f(!1))})};h(i.querySelector(".look"));for(const u of i.querySelectorAll(".pads button")){const f=u.dataset.k;oo.push(()=>u.classList.remove("on")),h(u,d=>{u.classList.toggle("on",d),f==="jump"?Uu=d:d&&(bt[f]=!0)})}}const Xa=i=>{const e=eM(i);return e<.12?0:Q1(i)*((e-.12)/.88)**1.4};function rM(i){var h;const e=u=>To.has(u)?1:0;let t=e("r")-e("l"),n=e("u")-e("d"),s=!!e("run"),a=!!e("stalk"),r=!!e("jump")||Uu,o=e("tr")-e("tl"),l=e("ld")-e("lu");if(ki[0]||ki[1]){const u=jl(ki[0],ki[1]),f=u<.14?0:1;t+=ki[0]*f,n-=ki[1]*f,s||(s=u>.97),a||(a=u<.5)}const c=[...((h=navigator.getGamepads)==null?void 0:h.call(navigator))||[]].find(u=>(u==null?void 0:u.connected)&&u.buttons.length>9);if(c){const u=y=>{var x,v;return((x=c.buttons[y])==null?void 0:x.pressed)||((v=c.buttons[y])==null?void 0:v.value)>.4},f=Xa(c.axes[0]||0),d=Xa(c.axes[1]||0),g=Xa(c.axes[2]||0),_=Xa(c.axes[3]||0),m=(y,x,v)=>{x&&!Dr[y]&&v(),Dr[y]=x};(f||d||g||_||c.buttons.some(y=>y.pressed))&&co("pad"),t+=f+(u(15)?1:0)-(u(14)?1:0),n-=d-(u(12)?1:0)+(u(13)?1:0);const p=jl(f,d);p&&(s||(s=p>.9||u(10)),a||(a=p<.4)),a||(a=u(6)||tM),Eo(g*i*2.9,_*i*2),m("ok",u(0),()=>{Dr.menu=Jt.nav("ok")}),u(0)||(Dr.menu=!1),r||(r=u(0)&&!Dr.menu),m("b",u(1),()=>{Jt.nav("back")||(bt.pounce=!0)}),m("rt",u(7),()=>{bt.swipe=!0}),m("x",u(2),()=>{bt.swipe=!0}),m("y",u(3),()=>{bt.sight=!0}),m("lb",u(4),()=>{bt.sight=!0}),m("rb",u(5),()=>{bt.pounce=!0}),m("st",u(9)&&!u(8),()=>Jt.pause());for(const[y,x]of[["left",u(14)||f<-.6],["right",u(15)||f>.6],["up",u(12)||d<-.6],["down",u(13)||d>.6]])m(y,x,()=>Jt.nav(y))}return Xc+=(o-Xc)*(1-Math.exp(-i*9)),Eo(Xc*i*2.3,l*i*1.4),bt.mx=oa(t,-1,1),bt.my=oa(n,-1,1),bt.run=s,bt.stalk=a&&!s,bt.jump=r,bt}const Jf=()=>{bt.swipe=bt.pounce=bt.sight=!1},aM="/ferocious-one/",Yc={},{max:Cd,min:Kl,hypot:oM,sin:cM,cos:lM,random:$l}=Math;let ut,Ys,ms,ku,Zf,lo={},Ir={},Kc=null,Wo=!1,qs={x:0,y:0,z:0,yaw:0},gs=null;try{Wo=localStorage.getItem("ferocious-mute")==="1"}catch{}const Qf={step_grass:[4,.26],step_stone:[3,.2],step_wood:[3,.3],step_soil:[3,.22],leap:[2,.5],land:[2,.5],swipe:[3,.5],tear:[2,.7],crash:[1,.8],claw:[3,.4],clink:[2,.6],smash:[1,.9],freed:[1,.75],bloom:[1,.6],chatter:[2,.55],scurry:[2,.4],caught:[2,.6],moth:[1,.55],hoot:[2,.55],screech:[1,.85],wings:[2,.8],hurt:[1,.7],hiss:[1,.8],sight:[1,.5],rustle:[2,.55],laugh:[1,.6],vine:[1,.9],purr:[1,.8],meow:[1,.9],nibble:[1,.35]},_r=i=>Yc[i]||(Yc[i]=fetch(`${aM}audio/${i}.mp3`).then(e=>{if(!e.ok)throw new Error(`${i}: ${e.status}`);return e.arrayBuffer()}).then(e=>new Promise((t,n)=>ut.decodeAudioData(e,t,n))).catch(e=>(console.warn("Sound did not load",e.message),null))),ps=(i,e)=>{const t=ut.createGain();return t.gain.value=i,t.connect(e),t},qo=()=>Wo;function zu(i){Wo=i;try{localStorage.setItem("ferocious-mute",i?"1":"0")}catch{}Ys&&Ys.gain.setTargetAtTime(i?0:.9,ut.currentTime,.05)}const Ou=i=>ut&&(i?ut.suspend():ut.resume());function ep(){if(ut){ut.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;ut=new i;const e=ut.createDynamicsCompressor();e.threshold.value=-14,e.connect(ut.destination),Ys=ps(Wo?0:.9,e),ms=ps(.5,Ys),ku=ps(.85,Ys),Zf=ps(1.15,Ys);for(const[t,[n]]of Object.entries(Qf))for(let s=1;s<=n;s++)_r(`s/${t}${n>1?s:""}`);for(const t of["dusk","night","brush"])uM(t)}async function uM(i){const e=await _r("a/"+i);if(!e)return;const t=ut.createBufferSource(),n=ps(0,ku);t.buffer=e,t.loop=!0,t.loopStart=.06,t.loopEnd=e.duration-.06,t.connect(n),t.start(0,$l()*e.duration),lo[i]={g:n,s:t}}function uo(i,e,t=1){if(!ut)return;const n=ut.currentTime,s=(a,r,o=.5)=>{var l;return(l=lo[a])==null?void 0:l.g.gain.setTargetAtTime(r,n,o)};s("dusk",(1-i*.8)*.5*t),s("night",(.12+i*.5)*t),s("brush",Kl(1,e)*.75*t,.06),lo.brush&&lo.brush.s.playbackRate.setTargetAtTime(.85+Kl(1,e)*.3,n,.1)}const tp=(i,e,t,n)=>{qs={x:i,y:e,z:t,yaw:n}};function Be(i,{at:e,rate:t=1,vol:n=1,delay:s=0}={}){const a=Qf[i];!a||!ut||ut.state!=="running"||_r(`s/${i}${a[0]>1?1+Math.floor($l()*a[0]):""}`).then(r=>{if(!r)return;const o=ut.createBufferSource(),l=ps(a[1]*n,ku);o.buffer=r,o.playbackRate.value=t*(.94+$l()*.12);let c=l;if(e){const h=e.x-qs.x,u=e.z-qs.z,f=oM(h,u,e.y-qs.y);if(l.gain.value*=1/(1+(f/9)**1.6),ut.createStereoPanner&&f>.5){const d=ut.createStereoPanner();d.pan.value=Cd(-.85,Kl(.85,(h*lM(qs.yaw)-u*cM(qs.yaw))/Cd(f,2))),o.connect(d).connect(l),c=null}}c&&o.connect(l),o.start(ut.currentTime+s)})}async function dr(i,e=1.6){if(!ut||Kc===i)return;Kc=i;for(const a in Ir)if(a!==i){const r=Ir[a];r.g.gain.setTargetAtTime(0,ut.currentTime,e/3),setTimeout(()=>{try{r.s.stop()}catch{}},e*1500+500),delete Ir[a]}if(!i)return;const t=await _r("m/"+i);if(!t||Kc!==i||Ir[i])return;const n=ut.createBufferSource(),s=ps(0,ms);n.buffer=t,n.loop=i!=="theme"&&i!=="end",n.loop&&(n.loopStart=.05,n.loopEnd=t.duration-.05),n.connect(s),n.start(),s.gain.setTargetAtTime(1,ut.currentTime,i==="theme"?.05:e/3),Ir[i]={s:n,g:s}}function Ao(){if(gs){try{gs.stop()}catch{}gs=null,ms==null||ms.gain.setTargetAtTime(.5,ut.currentTime,.4)}}async function np(i){if(Ao(),!ut)return 0;const e=await _r("v/"+i);if(!e)return 0;Ao();const t=gs=ut.createBufferSource();return t.buffer=e,t.connect(Zf),ms.gain.setTargetAtTime(.2,ut.currentTime,.25),t.onended=()=>{gs===t&&(gs=null,ms.gain.setTargetAtTime(.5,ut.currentTime,.6))},t.start(),e.duration}const ip=()=>!!gs,hM=i=>_r(i),dM=Object.freeze(Object.defineProperty({__proto__:null,air:uo,hush:Ao,isMuted:qo,listen:tp,play:Be,ready:hM,setMuted:zu,song:dr,speak:np,start:ep,suspend:Ou,talking:ip},Symbol.toStringTag,{value:"Module"})),fM="When the sun goes down, an ordinary back yard becomes something else.",pM="The squirrels take everything that shines. Tonight, they took the fireflies, and their queen.",mM="But something ferocious has just woken up.",gM="Three jars of fireflies are hidden in the jungle. Find them. Set them free.",bM="Old, dry tangles. One good swipe of the claws, or two, or three.",vM="One jar open. And at the foot of the great oak, a moonflower wakes.",xM="Something else is awake now. The owl owns the open lawn. Keep to the tall grass.",_M="There is a light on the mountain. Climb the chair, and pounce.",yM="Every cat knows what to do with a thing near the edge of a table.",MM="The old thief has a jar, and five places to hide. But nothing hides from hunting sight.",SM="Empty. And somewhere close, somebody is laughing.",wM="Two. The night is growing brighter.",TM="Three. The moonflowers are open. And look, the great oak is letting down its vine.",EM="Don't look down. Cats never look down.",AM="The crown of the oak. The queen is here. But this is the owl's house. Wait for the dive, then swipe.",RM="Not while the owl is watching.",CM="Tonight, the owl has met something worse than an owl.",PM="All night long, the yard had whispered about the ferocious one.",LM="Soft paws. Sharp claws. And home in time for breakfast.",Pd={intro1:fM,intro2:pM,intro3:mM,start:gM,blocked:bM,freed1:vM,owl:xM,table:_M,edge:yM,thief:MM,empty:SM,freed2:wM,vine:TM,limb:EM,finale:AM,sealed:RM,beaten:CM,win1:PM,win2:LM},{min:Ld,max:Dd,atan2:Id,hypot:DM,sin:$c}=Math,IM=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);function Nd(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;const n=u=>i[Dd(0,Ld(i.length-1,u))],s=n(t),a=n(t+1),r=Dd(0,Ld(1,(e-s[0])/(a[0]-s[0]))),o=[1,2,3,4,5,6].map(u=>IM(n(t-1)[u],s[u],a[u],n(t+2)[u],r)),l=o[3]-o[0],c=o[4]-o[1],h=o[5]-o[2];return{x:o[0]+$c(e*.7)*.05,y:o[1]+$c(e*.9)*.04,z:o[2],yaw:Id(-l,-h),pitch:Id(c,DM(l,h)),roll:$c(e*.31)*.012,wide:-12}}const NM={long:33,keys:[[0,-17,13,8,-11,21,-70],[6,-12,10,-3,-4,13,-62],[12,-1,6.5,-13,9,5.5,-46],[17,-14,2.3,-12,-23,2.6,-21],[21.5,-30,1.7,3,-38,3.8,-8],[26,-14,1.9,18.5,-21,2.6,20.8],[30,-3,2.1,38,0,3.4,54],[33,0,3.6,53.4,0,3.5,40]],lines:[[1.6,"intro1"],[10.6,"intro2"],[22,"intro3"]]},Ud={long:72,keys:[[0,-4,1.7,33,1,4.6,0],[18,-6.5,2,29,2.5,5,-14],[36,-1,2.6,25,7,7.2,-30],[54,2,1.8,30,3,5,-12],[72,-4,1.7,33,1,4.6,0]]},UM={long:27,keys:[[0,15,34.6,-37,10.5,34.2,-44],[5,18,37,-33,9,38,-46],[11,24,31,-18,4,22,-48],[17,14,12,4,6,14,-46],[22,3,3.4,30,6,13,-40],[27,0,3.4,50,5,11,-30]],lines:[[7,"win1"],[17.5,"win2"]]},He=i=>document.querySelector(i),{min:er,max:tr,sin:os,cos:Jl,hypot:FM,PI:kM,atan2:zM}=Math,nr=new URLSearchParams(location.search),Zl=(i,e=0,t=1)=>tr(e,er(t,i)),Tn={get:i=>{try{return localStorage.getItem("ferocious-"+i)}catch{return null}},set:(i,e)=>{try{localStorage.setItem("ferocious-"+i,e)}catch{}}},Jc=He("#c");let it,yt,bs,nt="load",vi=0,zi=0,zn=null,ho=0,Fd=0,ja=0,fo=0,Zc=0,Qc=0,Ks=0,Ya=0,On={},po=0,Wr=0,fr="",mo=0,ua=[],Gs=0,Ro=0,Vi=[],qr=0;const Xo=(i,e)=>{const t=He("#words");i&&(t.textContent=i),t.classList.toggle("on",!!i),po=vi+e};function on(i,e){On[i]&&!e||(On[i]=1,ua.push(i))}async function Xr(){if(!ua.length||Xr.busy||ip())return;const i=ua.shift();Xr.busy=!0;const e=await Promise.race([np(i),new Promise(t=>setTimeout(()=>t(0),2500))]);Xr.busy=!1,Xo(Pd[i],tr(e+.5,Pd[i].length*.062))}const sp={keys:{move:"WASD",jump:"Space",pounce:"E",swipe:"Left click",sight:"Q",run:"Shift",up:"W",stalk:"C"},touch:{move:"Left thumb",jump:"JUMP",pounce:"POUNCE",swipe:"SWIPE",sight:"SIGHT",run:"Push far",up:"Push up",stalk:"Push gently"},pad:{move:"Left stick",jump:"A",pounce:"B",swipe:"X",sight:"Y",run:"Push far",up:"Push up",stalk:"LT"}},OM={move:"Explore with {move}. {run} to run.",swipe:"{swipe} to swipe the tangle away.",climb:"Face a vine, bark or cloth and hold {up} to climb.",leap:"Hold {jump}, press forward, then let go to pounce. Or press {pounce}.",sight:"{sight} for hunting sight. Living things glow through everything.",hide:"Tall grass hides you from the owl.",dodge:"Swipe as the owl reaches you, or leap aside!",push:"{swipe} to knock the jar.",stalk:"Move slowly ({stalk}) and squirrels will not hear you."};function bn(i,e=6){if(fr===i){Wr=tr(Wr,vi+1.2);return}fr=i,Wr=vi+e,He(".hint").innerHTML=OM[i].replace(/\{(\w+)\}/g,(t,n)=>`<kbd>${sp[hr()][n]}</kbd>`),He(".hint").classList.add("on")}function Ui(i){const e=He(".goal");e.textContent=i,e.classList.add("on"),mo=vi+7}const go={jars:"Free the fireflies from three jars",oak:"Climb the Great Oak",owl:"Drive off the owl",queen:"Free the Firefly Queen"};function Ka(i,e=!0){const t=He("#menu");t.innerHTML=`<div class="in">${i}</div>`,t.hidden=!1,t.className=nt==="title"?"wide":e?"dim":"",Vi=[...t.querySelectorAll("button")],qr=0,Bu();for(const n of Vi)n.onclick=()=>{var s;ep(),(s=bo[n.dataset.do])==null||s.call(bo)}}const Bu=()=>Vi.forEach((i,e)=>i.classList.toggle("at",e===qr&&hr()!=="touch")),Co=()=>{He("#menu").hidden=!0,Vi=[]},kd=()=>{const i=sp[hr()];return`<table><tr><td>Move</td><td>${i.move}. ${i.run} to run, ${i.stalk.toLowerCase()==="c"?"C":i.stalk.toLowerCase()} to creep.</td></tr><tr><td>Look</td><td>${{keys:"Mouse, or left and right arrows",touch:"Right thumb, anywhere",pad:"Right stick"}[hr()]}</td></tr><tr><td>Hunting sight</td><td>${i.sight}. Creatures glow green through anything, for up to 7 seconds.</td></tr><tr><td>Pounce</td><td>${i.pounce}, or hold ${i.jump}, press forward and let go.</td></tr><tr><td>Swipe</td><td>${i.swipe}. Stuns creatures and clears grass and tangles.</td></tr><tr><td>Climb</td><td>Press forward against vines, bark, wood or cloth.</td></tr></table>`},zd=()=>`<div class="row opts"><button data-do="sound">Sound: ${qo()?"off":"on"}</button><button data-do="look">Look speed: ${["slow","normal","fast"][+(Tn.get("look")??1)]}</button><button data-do="gfx">Graphics: ${Tn.get("gfx")===null?"automatic":Go[Tn.get("gfx")].name.toLowerCase()}</button></div>`;let jr="title";const BM={title:()=>Ka(`<h1>The Ferocious One</h1><p class="sub">Twilight falls, and the back yard becomes a jungle.<br>You are Tiger.</p><div class="row"><button class="main" data-do="play">Begin</button><button data-do="how">How to play</button></div>${zd()}`),how:()=>Ka(`<h1>How to hunt</h1>${kd()}<div class="row"><button class="main" data-do="back">Back</button></div>`),pause:()=>Ka(`<h1>Paused</h1>${kd()}<div class="row"><button class="main" data-do="go">Keep hunting</button><button data-do="again">Start over</button><button data-do="arcade">Arcade</button></div>${zd()}`),end:()=>{const i=it.st,e=Math.floor(Ks/60),t=+(Tn.get("best")||0);(!t||Ks<t)&&Tn.set("best",Ks),Ka(`<h1>The Ferocious One</h1><p class="sub">The queen is free, and the whole yard knows your name.</p><p class="score">Time: ${e}:${String(Math.floor(Ks%60)).padStart(2,"0")}<br>Squirrels surprised: ${i.caught}<br>Moon moths caught: ${i.moths} of ${it.moths.length}</p><div class="row"><button class="main" data-do="again">Hunt again</button><button data-do="arcade">Arcade</button></div>`)}},Hi=i=>{jr=i,BM[i]()},bo={play:()=>{Co(),$f(),Hu("open")},how:()=>Hi("how"),back:()=>Hi(nt==="pause"?"pause":"title"),go:()=>Vu(),again:()=>{Co(),HM(),Po()},arcade:()=>{location.href="/arcade/"},sound:()=>{zu(!qo()),Hi(jr)},look:()=>{const i=(+(Tn.get("look")??1)+1)%3;Tn.set("look",i),Kf([.6,1,1.5][i]),Hi(jr)},gfx:()=>{const i=Tn.get("gfx");if(i===null)Tn.set("gfx",Go.length-1);else if(+i>0)Tn.set("gfx",+i-1);else try{localStorage.removeItem("ferocious-gfx")}catch{}rp(),Hi(jr)}};function rp(){const i=nr.get("gfx")??Tn.get("gfx"),e=i!==null?+i:up;bs=new Y1(Zl(e,0,3)),i!==null&&(bs.done=!0),yt.ready&&(yt.tier=bs.tier,yt.scale=1,yt.sizes())}function HM(){const i=it;it=Gd(vo,7+Math.floor(Math.random()*1e6)),i&&yt.renew(it),On={},ua=[],Ks=0,Xo("",0),fr="",He(".hint").classList.remove("on")}function Hu(i){zn={open:NM,end:UM}[i],zn.name=i,zi=0,ho=0,nt="film",document.body.classList.remove("play"),He("#film").classList.add("on"),He("#hud").hidden=He("#touch").hidden=He("#btnPause").hidden=!0,He("#skip").hidden=!1,dr(i==="open"?"theme":"end"),ua=[],Xo("",0),Vo()}function Gu(){const i=zn.name;He("#black").classList.add("on"),He("#skip").hidden=!0,nt="cut",Ao(),Xo("",0),setTimeout(()=>{He("#film").classList.remove("on"),zn=null,i==="open"?Po():(nt="title",He("#film").classList.remove("on"),Hi("end")),He("#black").classList.remove("on")},1200)}function Po(){nt="play",Co(),document.body.classList.add("play"),He("#hud").hidden=!1,He("#touch").hidden=!la(),He("#btnPause").hidden=!1,bt.yaw=it.p.yaw,bt.pitch=-.02,dr("wander",4),!la()&&hr()==="keys"&&Fu(),Xs(),setTimeout(()=>{nt==="play"&&(Ui(go.jars),on("start"),bn("move",8))},900)}function $a(){nt==="play"?(nt="pause",Vo(),$f(),He("#touch").hidden=He("#btnPause").hidden=!0,Ou(!0),Hi("pause")):nt==="pause"&&Vu()}function Vu(){Co(),nt="play",He("#touch").hidden=!la(),He("#btnPause").hidden=!1,Ou(!1),Vo(),Jf(),!la()&&hr()==="keys"&&Fu()}function GM(i){var e;return nt==="film"?(i==="ok"&&zi>1&&Gu(),!0):Vi.length?(i==="ok"?(e=Vi[qr])==null||e.click():i==="back"?jr==="how"?bo.back():nt==="pause"&&Vu():(qr=(qr+(i==="left"||i==="up"?-1:1)+Vi.length)%Vi.length,Bu()),!0):!1}function ap(i){const e=it.p,t=yt,n=i.x!==void 0?i:void 0;switch(i.type){case"jump":Be("leap",{vol:.5,rate:1.15});break;case"pounce":Be("leap",{rate:i.action?1:.92}),t.shake=tr(t.shake,.25);break;case"mantle":Be("claw",{vol:.8});break;case"land":i.hard>.15&&(Be("land",{vol:.4+i.hard}),Ro=tr(Ro,i.hard),i.tag==="grass"&&t.bits.fling("grass",e.x,e.y+.3,e.z,Math.ceil(i.hard*9),2.5),i.hard>.5&&(t.shake=tr(t.shake,i.hard*.7))),Be("step_"+op(i.tag),{vol:1});break;case"swipe":Be("swipe");break;case"mow":Be("rustle",{vol:.8}),Be("tear",{vol:.35,rate:1.3}),t.bits.fling("grass",i.x,i.y+.6,i.z,16,3.5,-Jl(e.yaw)*i.cut*.1*e.swipe,0),t.trail.press(i.x,i.z,2.1,1,-os(e.yaw),-Jl(e.yaw),1,1);break;case"tear":Be("tear",{at:n}),t.bits.fling("leaf",i.x,i.y,i.z,9,3),t.bits.fling("chip",i.x,i.y,i.z,8,3),t.shake=.3;break;case"cleared":Be("crash",{at:n}),t.bits.fling("leaf",i.x,i.y,i.z,26,5),t.bits.fling("chip",i.x,i.y,i.z,26,5),t.shake=.5;break;case"scratch":Be((i.tag==="stone","claw"),{rate:i.tag==="stone"?1.3:1}),i.tag!=="stone"&&t.bits.fling("chip",i.x,i.y,i.z,5,2);break;case"climb":Be("claw");break;case"blocked":on("blocked"),bn("swipe",7);break;case"clink":Be("clink",{at:n}),i.how==="fall"&&on("edge");break;case"sealed":Be("clink",{at:n}),on("sealed",!0);break;case"freed":{Be("smash",{at:n}),Be("freed");const s=it.L.flowers[i.count-1];t.flies.burst(i,{x:s[0],y:it.L.ground(...s)+2.7,z:s[1]},75),t.shake=.5,on(["freed1","freed2","vine"][i.count-1]),i.count===1&&on("owl"),i.count<3&&Ui(`${["","Two jars","One jar"][i.count]} left`),Xs(),Be("bloom",{delay:5});break}case"vine":Be("vine",{delay:2}),Ui(go.oak);break;case"rustle":Be("rustle",{at:n});break;case"empty":Be("rustle",{at:n}),Be("laugh",{at:{x:i.tx,y:0,z:i.tz},delay:.5,vol:1.6}),t.bits.fling("leaf",i.x,i.y,i.z,8,3),On.empty!==2&&(on("empty"),On.empty=2),bn("sight",6);break;case"flush":Be("chatter",{at:n}),t.bits.fling("leaf",i.x,i.y+.5,i.z,12,4),Ui(i.count<3?`The thief bolts! ${3-i.count} more`:"He dropped the jar!");break;case"dropped":Be("clink",{at:n}),Be("chatter",{at:n}),Ui("He dropped the jar!");break;case"alarm":Be("chatter",{at:n}),On.stalk||(On.stalk=1,bn("stalk",6));break;case"notice":Be("chatter",{at:n,vol:.35,rate:1.2});break;case"scurry":Be("scurry",{at:n});break;case"stash":Be("nibble",{at:n});break;case"caught":Be("caught",{at:n}),t.shake=.3,Xs();break;case"moth":Be("moth",{at:n}),He(".moths").textContent=`Moon moths ${i.count} / ${i.of}`;break;case"sight":Be("sight");break;case"sightEnd":Be("sight",{rate:.6,vol:.5});break;case"screech":Be("screech",{at:n,vol:1.6}),Be("wings",{at:n,delay:.8}),(!On.dodge||it.st.finale)&&(On.dodge=1,bn("dodge",5));break;case"dive":Be("wings",{at:n,vol:2});break;case"hurt":Be("hurt"),t.hurt=1,t.shake=1,He(".lives").classList.remove("ouch"),He(".lives").offsetWidth,He(".lives").classList.add("ouch"),bn("hide",5),Xs();break;case"repelled":Be("hiss"),Be("screech",{at:n,rate:1.25}),Be("caught",{at:n}),t.bits.fling("leaf",i.x,i.y,i.z,14,5),t.shake=.7,it.st.finale&&i.count<3&&Ui(`${3-i.count} more`);break;case"missed":Be("wings",{at:it.owl});break;case"finale":on("finale"),Ui(go.owl),dr("hunt",2);break;case"beaten":on("beaten"),Ui(go.queen),dr("wander",3),Be("hoot",{at:it.owl,delay:1});break;case"sleep":on("start",!0),Xs(),He("#black").classList.add("on"),setTimeout(()=>He("#black").classList.remove("on"),500);break;case"win":Be("smash",{at:n}),Be("freed",{vol:1.3}),Be("meow",{delay:2.4}),t.flies.burst(i,{x:6,y:62,z:-40},90),Xs(),setTimeout(()=>Hu("end"),900);break}}const op=i=>({grass:"grass",soil:"soil",wood:"wood",cloth:"soil",stone:"stone"})[i]||"soil";function Xs(){He(".lives b").textContent=it.p.lives,He(".jars").innerHTML=[0,1,2].map(i=>`<i class="${i<it.st.freed?"on":""}"></i>`).join("")+`<i class="queen ${it.st.won?"on":""}"></i>`}function VM(){const{p:i,st:e,jars:t,thief:n}=it,s=(r,o,l)=>FM(i.x-r,i.z-o)<l;(r=>t.find(o=>o.id===r))("table").free||(s(22,41,13)&&i.y<5&&(on("table"),(s(13.5,41.5,7)||s(22,41,8))&&bn("climb",2)),i.y>9.5&&s(15,41.5,5)&&bn("leap",2),i.y>7.4&&s(27.8,41.5,6.4)&&bn("push",2)),n.jar&&s(-31,-7,17)&&(on("thief"),!e.sighting&&n.inside&&!On.sighted&&(On.sighted=1,bn("sight",9))),e.freed&&e.exposed>.8&&!e.finale&&bn("hide",1.5),e.vine>=1&&!e.finale&&i.y<5&&s(13,-34,7)&&bn("climb",2),i.y>16&&s(31,-28,4)&&(on("limb"),bn("leap",2))}function cp(i){requestAnimationFrame(cp);const e=er(.25,(i-Fd)/1e3||0);Fd=i,!(nt==="load"||nr.has("still"))&&lp(e)}function lp(i){const e=er(.05,i);vi+=e,Zc++,(Qc+=i)>1&&(fo=Zc/Qc,Zc=0,Qc=0,nr.has("fps")&&(Ql.textContent=`${fo.toFixed(0)} fps · ${Go[yt.tier].name} · ${yt.scale} · ${(yt.r.info.render.triangles/1e3).toFixed(0)}k`),(nt==="play"||nt==="title")&&!document.hidden&&bs.feed(fo)&&(yt.tier=bs.tier,yt.scale=bs.scale,yt.sizes()));const t=rM(e),{p:n,st:s}=it;let a;if(nt==="play"){Ks+=e,ja+=e;let r=0;for(;ja>=1/90&&r++<6;){if(it.step(1/90,t),Jf(),ja-=1/90,it.events.length)for(const h of it.events.splice(0))ap(h);if(nt!=="play")break}r>=6&&(ja=0),VM();const o=n.speed>6.5?.82:1.25;(n.grounded||n.climbing)&&n.speed>.8&&n.stride-Ya>o*(n.climbing?.8:1)&&(Ya=n.stride,Be(n.climbing?"claw":"step_"+op(n.floor),{vol:n.climbing?.55:n.stalking?.3:n.speed>6.5?1:.65})),n.stride<Ya&&(Ya=n.stride),tp(n.x,n.y+1,n.z,n.yaw),uo(s.dusk,n.grass>.4&&n.y<it.L.ground(n.x,n.z)+2?n.speed/8*er(1,n.grass/1.3):0),dr(s.finale&&s.repelled<3||["warn","dive"].includes(it.owl.state)?"hunt":"wander",2),!Xr.busy&&it.owl.awake&&Math.random()<e*.025&&Be("hoot",{at:it.owl,vol:1.5});const l=n.grounded?Zl(n.speed/5):0;Gs+=(l-Gs)*(1-Math.exp(-e*8)),Ro*=Math.exp(-e*7);const c=n.stride*(n.speed>6.5?1.05:1.45);a={x:n.x+Jl(n.yaw)*os(c)*.03*Gs,y:n.y+n.eye+os(c*2)*.035*Gs-Ro*.3+(n.climbing?os(n.stride*1.75)*.04:0),z:n.z-os(n.yaw)*os(c)*.03*Gs,yaw:t.yaw,pitch:Zl(t.pitch+(n.climbing?.25:0),-1.4,1.4),roll:-t.mx*.018*l+os(c)*.006*Gs,wide:yt.wide=(yt.wide||0)+((n.pouncing?9:n.speed>6.5?4:n.holding?-6*n.charge:0)-(yt.wide||0))*(1-Math.exp(-e*7))},qM()}else if(nt==="film"||nt==="cut"){if(zn){for(zi+=e,a=Nd(zn.keys,er(zi,zn.long));zn.lines[ho]&&zi>zn.lines[ho][0];)on(zn.lines[ho++][1],!0);nt==="film"&&zi>zn.long-1.1&&Gu(),Od(e)}uo(s.dusk,0,.8)}else zi+=e,a=Nd(Ud.keys,zi%Ud.long),nt!=="pause"&&Od(e),uo(s.dusk,0,.6),nt==="pause"&&(a=yt.eye);Xr(),po&&vi>po&&(He("#words").classList.remove("on"),po=0),fr&&vi>Wr&&(fr="",He(".hint").classList.remove("on")),mo&&vi>mo&&(mo=0,He(".goal").classList.remove("on")),a&&(yt.eye=a,yt.draw(a,vi,e,nt!=="play"&&nt!=="pause"))}const WM={mx:0,my:0,yaw:0,pitch:0};function Od(i){const e=it.p.yaw;it.step(er(i,.034),{...WM,yaw:e}),it.events.length=0}function qM(){const{p:i,st:e,owl:t}=it;He(".aim circle").style.strokeDashoffset=113.1*(1-i.charge);const n=He(".eye");n.classList.toggle("on",e.sighting),n.classList.toggle("low",e.sight<1.5),He(".eye .fg").style.strokeDashoffset=175.9*(1-e.sight/Hd.sight);const s=He(".danger"),a=t.state==="warn"||t.state==="dive";s.classList.toggle("on",a),a&&s.style.setProperty("--a",`${(-(zM(-(t.x-i.x),-(t.z-i.z))-bt.yaw)*180/kM).toFixed(0)}deg`)}let up=3,Ql;const XM=(()=>{try{const i=document.createElement("canvas").getContext("webgl"),e=i.getExtension("WEBGL_debug_renderer_info");return String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{return""}})();async function jM(){up=j1(navigator.userAgent,XM),yt={},rp(),Kf([.6,1,1.5][+(Tn.get("look")??1)]),yt=new Z1(Jc,bs.tier),it=Gd(vo,7),nr.has("fps")&&(Ql=document.body.appendChild(document.createElement("div")),Ql.style.cssText="position:fixed;left:8px;bottom:6px;font:14px monospace;background:#000a;padding:3px 7px;z-index:9"),await yt.build(it,i=>{He(".track i").style.width=`${i*100}%`}),yt.ready=!0,nr.has("debug")&&(window.__g={get sim(){return it},view:yt,input:bt,tick:lp,begin:Po,U:ot,startFilm:Hu,get mode(){return nt},get fps(){return fo},yard:vo,react:ap,A:dM}),iM(Jc,{nav:GM,pause:$a,mute:()=>zu(!qo()),playing:()=>nt==="play",unlocked:()=>{nt==="play"&&$a()},changed:i=>{He("#touch").hidden=!(la()&&nt==="play"),fr&&(Wr=0),Bu()}}),sM(He("#touch")),He("#skip").onclick=()=>{nt==="film"&&Gu()},He("#btnPause").onclick=$a,addEventListener("resize",()=>yt.sizes()),document.addEventListener("visibilitychange",()=>{document.hidden&&nt==="play"&&$a()}),Jc.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),nt="title",He("#load").classList.add("off"),nr.has("go")?Po():Hi("title"),requestAnimationFrame(cp)}jM().catch(i=>{console.error(i),He("#load p").textContent="The yard would not load. Please refresh the page."});
