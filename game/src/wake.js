/* R30 world-space sailing wake. Presentation only; no game-state writes. */
(function(root){'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rand=n=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)};
let textures=null;
function foamTextures(doc){if(textures)return textures; textures=[];for(let v=0;v<8;v++){const cv=doc.createElement('canvas');cv.width=64;cv.height=40;const c=cv.getContext('2d'),im=c.createImageData(64,40);for(let y=0;y<40;y++)for(let x=0;x<64;x++){let X=(x-31.5)/29,Y=(y-19.5)/17;let k=x+y*64,phase=v*2.31;let rr=X*X+Y*Y;let rim=Math.max(0,1-rr*(.92+.18*Math.sin(X*9+Y*5+phase)+.12*Math.sin(Y*13-X*6+phase)));let f=.50+.23*Math.sin(X*15+Y*8+phase)+.16*Math.sin(Y*23-X*19)+.11*Math.sin(X*37+Y*31+phase);let a=Math.min(1,rim*1.6)*Math.max(0,(f-.17)*1.45);im.data[k*4]=221;im.data[k*4+1]=240;im.data[k*4+2]=230;im.data[k*4+3]=Math.round(255*a);}c.putImageData(im,0,0);textures.push(cv);}return textures;}
class Wake {
 constructor(){this.samples=[];this.spray=[];this.time=0;this.acc=0;this.serial=1;this.last=null;this.active=false;}
 reset(){this.samples=[];this.spray=[];this.acc=0;this.last=null;this.active=false;}
 step(dt,s){dt=clamp(dt,0,.2);this.time+=dt;const speed=Math.hypot(s.vx,s.vz), moving=speed>.3&&!s.moored;
 if(this.last&&Math.hypot(s.x-this.last.x,s.z-this.last.z)>4)this.reset();
 this.last={x:s.x,z:s.z};this.active=moving;this.samples=this.samples.filter(q=>this.time-q.t<7.2);this.spray=this.spray.filter(q=>this.time-q.t<q.life);
 if(!moving){this.acc=0;return;}this.acc+=dt;const f=[-Math.sin(s.angle),-Math.cos(s.angle)],r=[f[1],-f[0]],gain=clamp(speed/6,0,1.35);
 while(this.acc>=.12){this.acc-=.12;let id=this.serial++;let t=this.time-this.acc;this.samples.push({x:s.x-f[0]*3.25,z:s.z-f[1]*3.25,fx:f[0],fz:f[1],rx:r[0],rz:r[1],t,id,gain});
 for(let side of [-1,1])for(let j=0;j<2;j++){let seed=id*19+j*7+side*3;let b=2.15+rand(seed)*1.1,l=side*(.55+rand(seed+1)*.6);this.spray.push({x:s.x+f[0]*b+r[0]*l,z:s.z+f[1]*b+r[1]*l,vx:r[0]*side*(.65+rand(seed+2)*1.4)-f[0]*(.65+gain),vz:r[1]*side*(.65+rand(seed+2)*1.4)-f[1]*(.65+gain),vy:.55+rand(seed+3)*1.05,t,life:.34+rand(seed+4)*.42,size:.045+rand(seed+5)*.085});}}
 if(this.samples.length>70)this.samples.splice(0,this.samples.length-70);if(this.spray.length>100)this.spray.splice(0,this.spray.length-100);
 }
 draw(c,P,s,blocked=()=>false){const now=this.time;const dot=(x,z,y,rad,alpha,col='217,237,224',seed=0)=>{if(alpha<.012||blocked(x,z))return;const p=P(x,z,y),q=P(x+rad,z,y);if(p[3]<.15)return;const radius=Math.max(.48,Math.hypot(q[0]-p[0],q[1]-p[1]));let key=Math.floor(Math.abs(x*97+z*183+seed*33));c.save();c.translate(p[0],p[1]);c.rotate((rand(key+15)-.5)*2.5);if(y>.12){c.fillStyle=`rgba(${col},${clamp(alpha,0,.9)})`;c.beginPath();c.ellipse(0,0,radius*.58,radius*.8,0,0,Math.PI*2);c.fill()}else{const tex=foamTextures(c.canvas.ownerDocument)[key%8];c.globalAlpha=clamp(alpha*1.18,0,.9);let rx=radius*(1.7+rand(key)*.7),ry=Math.max(.7,radius*(.6+rand(key+1)*.5));c.drawImage(tex,-rx,-ry,rx*2,ry*2);}c.restore()};
 const patch=(x,z,rx,rz,fx,fz,width,length,a)=>{if(a<.01||blocked(x,z))return;const p=P(x,z,.025),q=P(x+rx*width,z+rz*width,.025),r=P(x+fx*length,z+fz*length,.025);if(p[3]<.15)return;const w=Math.hypot(q[0]-p[0],q[1]-p[1]),h=Math.hypot(r[0]-p[0],r[1]-p[1]);if(w<.3||h<.3)return;c.save();c.translate(p[0],p[1]);c.rotate(Math.atan2(r[1]-p[1],r[0]-p[0]));c.scale(Math.max(.5,h),Math.max(.5,w));const grad=c.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,`rgba(179,223,214,${a})`);grad.addColorStop(.45,`rgba(150,207,203,${a*.6})`);grad.addColorStop(1,'rgba(150,207,203,0)');c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()};
 c.save();for(const q of this.samples){const age=now-q.t,life=clamp(1-age/7.2,0,1),alpha=life*life*q.gain,spread=.56+age*.38;
 // The broad translucent disturbed-water ribbon underneath the foam.
 patch(q.x,q.z,q.rx,q.rz,q.fx,q.fz,spread+.6,.8+age*.24,alpha*.27);
 // A broken, wider Kelvin wake with short oblique crests and uneven foam clusters.
 for(let sign of [-1,1]){const edge=1.04+age*.70,ex=q.x+q.rx*sign*edge,ez=q.z+q.rz*sign*edge;patch(ex,ez,q.rx,q.rz,q.fx,q.fz,.45+age*.13,.55+age*.12,alpha*.12);
 if(q.id%2===0&&alpha>.07&&!blocked(ex,ez)){let k=.24+age*.085;let pa=P(ex-q.rx*sign*k,ez-q.rz*sign*k,.03),pb=P(ex+q.rx*sign*k-q.fx*.6,ez+q.rz*sign*k-q.fz*.6,.03);if(pa[3]>.15&&pb[3]>.15){c.beginPath();c.moveTo(pa[0],pa[1]);c.quadraticCurveTo((pa[0]+pb[0])/2+1.5,(pa[1]+pb[1])/2-1,pb[0],pb[1]);c.lineWidth=.65+alpha*.55;c.lineCap='round';c.strokeStyle=`rgba(222,240,229,${alpha*.29})`;c.stroke();}}
 for(let j=0;j<5;j++){let seed=q.id*47+j*11+sign*3;let lateral=sign*(edge+(rand(seed)-.5)*(.55+age*.25)),along=(rand(seed+1)-.5)*1.05;dot(q.x+q.rx*lateral+q.fx*along,q.z+q.rz*lateral+q.fz*along,.035,.055+rand(seed+2)*(.12+age*.025),alpha*(.15+.52*rand(seed+3)));}}
 // Dense, irregular turbulent whitewater directly aft, fading into isolated bubbles.
 for(let j=0;j<9;j++){let seed=q.id*79+j*13,lateral=(rand(seed)-.5)*spread*2,along=(rand(seed+1)-.5)*1.55;dot(q.x+q.rx*lateral+q.fx*along,q.z+q.rz*lateral+q.fz*along,.035,.06+rand(seed+2)*(.14+age*.028),alpha*(.18+.55*rand(seed+3)),j%4===0?'237,244,228':'193,228,218');}}
 // Bow shoulder waves cling to the hull, not a pair of lines.
 const speed=Math.hypot(s.vx,s.vz),g=clamp(speed/5.8,0,1.2);if(this.active&&g>.05){const f=[-Math.sin(s.angle),-Math.cos(s.angle)],r=[f[1],-f[0]];
 for(let sign of [-1,1])for(let j=0;j<22;j++){let u=j/21,seed=j*7+sign*3,along=3.45-u*6.25,lateral=sign*(.26+Math.sin(Math.PI*u*.94)*1.37+u*.25+(rand(seed)-.5)*.30),a=g*(.2+.48*(1-u))*(.55+.45*Math.sin(now*12+j*2)**2);let x=s.x+f[0]*along+r[0]*lateral,z=s.z+f[1]*along+r[1]*lateral;dot(x,z,.035,.09+rand(seed+5)*.23,a);if(j%3===0)patch(x,z,r[0],r[1],f[0],f[1],.27,.48,a*.23);}}
 for(const q of this.spray){let age=now-q.t,u=age/q.life,y=Math.max(.035,.05+q.vy*age-1.4*age*age);dot(q.x+q.vx*age,q.z+q.vz*age,y,q.size*(1+u*.55),(1-u)*.66,'236,248,239');}c.restore();}
}
if(typeof module==='object'&&module.exports)module.exports=Wake;else root.SailWake=Wake;
})(globalThis);
