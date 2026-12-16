(()=>{var Il=0,yc=1,Ll=2;var Mc=1,Ul=2,pi=3,Ci=0,Pn=1,mn=2,Di=0,ls=1,Ir=2,Sc=3,bc=4,Ni=5,Xi=100,Dl=101,Nl=102,Fl=103,Ol=104,Bl=200,li=201,zl=202,Vl=203,va=204,Yi=205,kl=206,Hl=207,Gl=208,Wl=209,ql=210,Xl=211,Yl=212,Zl=213,$l=214,Va=0,ka=1,Ha=2,us=3,Ga=4,Wa=5,qa=6,Xa=7,Tc=0,Jl=1,jl=2,ui=0,Kl=1,Ql=2,tu=3,eu=4,nu=5,iu=6,su=7;var wc=300,xs=301,_s=302,Ya=303,Za=304,Lr=306,hs=1e3,qi=1001,xa=1002,bn=1003,ru=1004;var Ur=1005;var cn=1006,$a=1007;var In=1008;var ii=1009,Ec=1010,Ac=1011,Qs=1012,tr=1013,si=1014,Wn=1015,Ki=1016,Ja=1017,ja=1018,er=1020,Cc=35902,Rc=35899,Pc=1021,Ic=1022,Tn=1023,Gs=1026,nr=1027,Dr=1028,Ka=1029,Lc=1030,Qa=1031;var ir=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37808,co=37809,lo=37810,uo=37811,ho=37812,fo=37813,po=37814,mo=37815,go=37816,vo=37817,xo=37818,_o=37819,yo=37820,Mo=37821,So=36492,bo=36494,To=36495,wo=36283,Eo=36284,Ao=36285,Co=36286;var vr=2300,_a=2301,ma=2302,pc=2400,mc=2401,gc=2402;var au=3200,ou=3201;var cu=0,lu=1,wn="",Jn="srgb",Ri="srgb-linear",xr="linear",qe="srgb";var cs=7680;var vc=519,uu=512,hu=513,fu=514,Uc=515,du=516,pu=517,mu=518,gu=519,xc=35044,Dc=35048;var qn="300 es",ci=2e3,_r=2001;var Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,ya=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function Go(i,t,e){return(1-e)*i+e*t}function fr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],v=r[a+2],S=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=S;return}if(h!==S||l!==d||c!==p||u!==v){let g=1-o,f=l*d+c*p+u*v+h*S,E=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let D=Math.sqrt(w),P=Math.atan2(D,f*E);g=Math.sin(g*P)/D,o=Math.sin(o*P)/D}let b=o*E;if(l=l*g+d*b,c=c*g+p*b,u=u*g+v*b,h=h*g+S*b,g===1-o){let D=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=D,c*=D,u*=D,h*=D}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+u*h+l*p-c*d,t[e+1]=l*v+u*d+c*h-o*p,t[e+2]=c*v+u*p+o*d-l*h,t[e+3]=u*v-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"YXZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"ZXY":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"ZYX":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"YZX":this._x=d*u*h+c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h-d*p*v;break;case"XZY":this._x=d*u*h-c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new H,pl=new Hn,we=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],v=n[8],S=s[0],g=s[3],f=s[6],E=s[1],w=s[4],b=s[7],D=s[2],P=s[5],A=s[8];return r[0]=a*S+o*E+l*D,r[3]=a*g+o*w+l*P,r[6]=a*f+o*b+l*A,r[1]=c*S+u*E+h*D,r[4]=c*g+u*w+h*P,r[7]=c*f+u*b+h*A,r[2]=d*S+p*E+v*D,r[5]=d*g+p*w+v*P,r[8]=d*f+p*b+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,v=e*h+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=h*S,t[1]=(s*c-u*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qo=new we;function Nc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=Ws("canvas");return i.style.display="block",i}var ml={};function qs(i){i in ml||(ml[i]=!0,console.warn(i))}function xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gl=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mh(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var Be=mh();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Ws("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gh=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vh=0,Yo=new H,Rn=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=cn,a=In,o=Tn,l=ii,c=i.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=zr(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=wc;Rn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],v=l[9],S=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,D=(f+1)/2,P=(u+d)/4,A=(h+S)/4,L=(v+g)/4;return w>b&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=P/n,r=A/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-v)*(g-v)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-v)/E,this.y=(h-S)/E,this.z=(d-u)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),Ps.subVectors(t.a,dr),Is.subVectors(t.b,dr),Ls.subVectors(t.c,dr),Bi.subVectors(Is,Ps),zi.subVectors(Ls,Is),ss.subVectors(Ps,Ls);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return!Zo(e,Ps,Is,Ls,jr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,Ps,Is,Ls,jr))?!1:(Kr.crossVectors(Bi,zi),e=[Kr.x,Kr.y,Kr.z],Zo(e,Ps,Is,Ls,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],ri=new H,Jr=new Zi,Ps=new H,Is=new H,Ls=new H,Bi=new H,zi=new H,ss=new H,dr=new H,jr=new H,Kr=new H,rs=new H;function Zo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var xh=new Zi,pr=new H,$o=new H,Ys=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add($o)),this.expandByPoint(pr.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bi=new H,Jo=new H,Qr=new H,Vi=new H,jo=new H,ta=new H,Ko=new H,Zs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=Vi.dot(this.direction),l=-Vi.dot(Qr),c=Vi.lengthSq(),u=Math.abs(1-a*a),h,d,p,v;if(u>0)if(h=a*l-o,d=a*o-l,v=r*u,h>=0)if(d>=-v)if(d<=v){let S=1/u;h*=S,d*=S,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jo).addScaledVector(Qr,d),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){jo.subVectors(e,t),ta.subVectors(n,t),Ko.crossVectors(jo,ta);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,t);let l=o*this.direction.dot(ta.crossVectors(Vi,ta));if(l<0)return null;let c=o*this.direction.dot(jo.cross(Vi));if(c<0||l+c>a)return null;let u=-o*Vi.dot(Ko);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class i{constructor(t,e,n,s,r,a,o,l,c,u,h,d,p,v,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,p,v,S,g)}set(t,e,n,s,r,a,o,l,c,u,h,d,p,v,S,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=v,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*h,v=o*u,S=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+v*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=v+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,v=c*u,S=c*h;e[0]=d+S*o,e[4]=v*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-v,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,v=c*u,S=c*h;e[0]=d-S*o,e[4]=-a*h,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*u,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*h,v=o*u,S=o*h;e[0]=l*u,e[4]=v*c-p,e[8]=d*c+S,e[1]=l*h,e[5]=S*c+d,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,v=o*l,S=o*c;e[0]=l*u,e[4]=S-d*h,e[8]=v*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+v,e[10]=d-S*h}else if(t.order==="XZY"){let d=a*l,p=a*c,v=o*l,S=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+S,e[5]=a*u,e[9]=p*h-v,e[2]=v*h-p,e[6]=o*u,e[10]=S*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_h,t,yh)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ki.crossVectors(n,Zn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ki.crossVectors(n,Zn)),ki.normalize(),ea.crossVectors(Zn,ki),s[0]=ki.x,s[4]=ea.x,s[8]=Zn.x,s[1]=ki.y,s[5]=ea.y,s[9]=Zn.y,s[2]=ki.z,s[6]=ea.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],v=n[2],S=n[6],g=n[10],f=n[14],E=n[3],w=n[7],b=n[11],D=n[15],P=s[0],A=s[4],L=s[8],y=s[12],_=s[1],I=s[5],z=s[9],et=s[13],nt=s[2],ct=s[6],X=s[10],ot=s[14],Y=s[3],ft=s[7],Pt=s[11],St=s[15];return r[0]=a*P+o*_+l*nt+c*Y,r[4]=a*A+o*I+l*ct+c*ft,r[8]=a*L+o*z+l*X+c*Pt,r[12]=a*y+o*et+l*ot+c*St,r[1]=u*P+h*_+d*nt+p*Y,r[5]=u*A+h*I+d*ct+p*ft,r[9]=u*L+h*z+d*X+p*Pt,r[13]=u*y+h*et+d*ot+p*St,r[2]=v*P+S*_+g*nt+f*Y,r[6]=v*A+S*I+g*ct+f*ft,r[10]=v*L+S*z+g*X+f*Pt,r[14]=v*y+S*et+g*ot+f*St,r[3]=E*P+w*_+b*nt+D*Y,r[7]=E*A+w*I+b*ct+D*ft,r[11]=E*L+w*z+b*X+D*Pt,r[15]=E*y+w*et+b*ot+D*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],v=t[3],S=t[7],g=t[11],f=t[15];return v*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*p-n*l*p)+S*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+g*(+e*c*h-e*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+f*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],v=t[12],S=t[13],g=t[14],f=t[15],E=h*g*c-S*d*c+S*l*p-o*g*p-h*l*f+o*d*f,w=v*d*c-u*g*c-v*l*p+a*g*p+u*l*f-a*d*f,b=u*S*c-v*h*c+v*o*p-a*S*p-u*o*f+a*h*f,D=v*h*l-u*S*l-v*o*d+a*S*d+u*o*g-a*h*g,P=e*E+n*w+s*b+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return t[0]=E*A,t[1]=(S*d*r-h*g*r-S*s*p+n*g*p+h*s*f-n*d*f)*A,t[2]=(o*g*r-S*l*r+S*s*c-n*g*c-o*s*f+n*l*f)*A,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*p-n*l*p)*A,t[4]=w*A,t[5]=(u*g*r-v*d*r+v*s*p-e*g*p-u*s*f+e*d*f)*A,t[6]=(v*l*r-a*g*r-v*s*c+e*g*c+a*s*f-e*l*f)*A,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*p+e*l*p)*A,t[8]=b*A,t[9]=(v*h*r-u*S*r-v*n*p+e*S*p+u*n*f-e*h*f)*A,t[10]=(a*S*r-v*o*r+v*n*c-e*S*c-a*n*f+e*o*f)*A,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*p-e*o*p)*A,t[12]=D*A,t[13]=(u*S*s-v*h*s+v*n*d-e*S*d-u*n*g+e*h*g)*A,t[14]=(v*o*s-a*S*s-v*n*l+e*S*l+a*n*g-e*o*g)*A,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,v=r*h,S=a*u,g=a*h,f=o*h,E=l*c,w=l*u,b=l*h,D=n.x,P=n.y,A=n.z;return s[0]=(1-(S+f))*D,s[1]=(p+b)*D,s[2]=(v-w)*D,s[3]=0,s[4]=(p-b)*P,s[5]=(1-(d+f))*P,s[6]=(g+E)*P,s[7]=0,s[8]=(v+w)*A,s[9]=(g-E)*A,s[10]=(1-(d+S))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,u=1/a,h=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,e.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),v,S;if(l)v=r/(a-r),S=a*r/(a-r);else if(o===ci)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===_r)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),v,S;if(l)v=1/(a-r),S=a/(a-r);else if(o===ci)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===_r)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new H,ai=new Oe,_h=new H(0,0,0),yh=new H(1,1,1),ki=new H,ea=new H,Zn=new H,xl=new Oe,_l=new Hn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mh=0,yl=new H,Ds=new Hn,Ti=new Oe,na=new H,mr=new H,Sh=new H,bh=new Hn,Ml=new H(1,0,0),Sl=new H(0,1,0),bl=new H(0,0,1),Tl={type:"added"},Th={type:"removed"},Ns={type:"childadded",child:null},Qo={type:"childremoved",child:null},ei=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Gn,n=new Hn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new we}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(mr,na,this.up):Ti.lookAt(na,mr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ei.DEFAULT_UP=new H(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new H,wi=new H,tc=new H,Ei=new H,Fs=new H,Os=new H,wl=new H,ec=new H,nc=new H,ic=new H,sc=new Pe,rc=new Pe,ac=new Pe,Wi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),wi.subVectors(n,e),tc.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(wi),l=oi.dot(tc),c=wi.dot(wi),u=wi.dot(tc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),wi.subVectors(t,e),oi.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),oi.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,n),Os.subVectors(r,n),ec.subVectors(t,n);let l=Fs.dot(ec),c=Os.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let u=Fs.dot(nc),h=Os.dot(nc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Fs,a);ic.subVectors(t,r);let p=Fs.dot(ic),v=Os.dot(ic);if(v>=0&&p<=v)return e.copy(r);let S=p*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Os,o);let g=u*v-p*h;if(g<=0&&h-u>=0&&p-v>=0)return wl.subVectors(r,s),o=(h-u)/(h-u+(p-v)),e.copy(s).addScaledVector(wl,o);let f=1/(g+S+d);return a=S*f,o=d*f,e.copy(n).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=ph(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oc(a,r,t+1/3),this.g=oc(a,r,t),this.b=oc(a,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return Be.workingToColorSpace(Nn.copy(this),t),Math.round(Ie(Nn.r*255,0,255))*65536+Math.round(Ie(Nn.g*255,0,255))*256+Math.round(Ie(Nn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Jn){Be.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ia);let n=Go(Hi.h,ia.h,e),s=Go(Hi.s,ia.s,e),r=Go(Hi.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ve;Ve.NAMES=_u;var wh=0,fs=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=ls,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=Yi,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==va&&(n.blendSrc=this.blendSrc),this.blendDst!==Yi&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ds=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new H,sa=new Ae,Eh=0,kn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),n=Vn(n,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var Sr=class extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ah=0,Qn=new Oe,cc=new ei,Bs=new H,$n=new Zi,gr=new Zi,Mn=new H,ln=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nc(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors($n.min,gr.min),$n.expandByPoint(Mn),Mn.addVectors($n.max,gr.max),$n.expandByPoint(Mn)):($n.expandByPoint(gr.min),$n.expandByPoint(gr.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mn.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),Mn.add(Bs)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new H,l[L]=new H;let c=new H,u=new H,h=new H,d=new Ae,p=new Ae,v=new Ae,S=new H,g=new H;function f(L,y,_){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,y),v.fromBufferAttribute(r,_),u.sub(c),h.sub(c),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(S.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[L].add(S),o[y].add(S),o[_].add(S),l[L].add(g),l[y].add(g),l[_].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,y=E.length;L<y;++L){let _=E[L],I=_.start,z=_.count;for(let et=I,nt=I+z;et<nt;et+=3)f(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let w=new H,b=new H,D=new H,P=new H;function A(L){D.fromBufferAttribute(s,L),P.copy(D);let y=o[L];w.copy(y),w.sub(D.multiplyScalar(D.dot(y))).normalize(),b.crossVectors(P,y);let I=b.dot(l[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,I)}for(let L=0,y=E.length;L<y;++L){let _=E[L],I=_.start,z=_.count;for(let et=I,nt=I+z;et<nt;et+=3)A(t.getX(et+0)),A(t.getX(et+1)),A(t.getX(et+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),S=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,v=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let f=0;f<u;f++)d[v++]=c[p++]}return new kn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=new Oe,as=new Zs,ra=new Ys,Al=new H,aa=new H,oa=new H,ca=new H,lc=new H,la=new H,Cl=new H,ua=new H,Le=class extends ei{constructor(t=new ln,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(lc.fromBufferAttribute(h,t),a?la.addScaledVector(lc,u):la.addScaledVector(lc.sub(e),u))}e.add(la)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ra.containsPoint(as.origin)===!1&&(as.intersectSphere(ra,Al)===null||as.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(El.copy(r).invert(),as.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=d.length;v<S;v++){let g=d[v],f=a[g.materialIndex],E=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=E,D=w;b<D;b+=3){let P=o.getX(b),A=o.getX(b+1),L=o.getX(b+2);s=ha(this,f,t,n,c,u,h,P,A,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){let E=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);s=ha(this,a,t,n,c,u,h,E,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,S=d.length;v<S;v++){let g=d[v],f=a[g.materialIndex],E=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=E,D=w;b<D;b+=3){let P=b,A=b+1,L=b+2;s=ha(this,f,t,n,c,u,h,P,A,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){let E=g,w=g+1,b=g+2;s=ha(this,a,t,n,c,u,h,E,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ch(i,t,e,n,s,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,aa),i.getVertexPosition(l,oa),i.getVertexPosition(c,ca);let u=Ch(i,t,e,n,aa,oa,ca,Cl);if(u){let h=new H;Wi.getBarycoord(Cl,aa,oa,ca,h),s&&(u.uv=Wi.getInterpolatedAttribute(s,o,l,c,h,new Ae)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,o,l,c,h,new Ae)),a&&(u.normal=Wi.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};Wi.getNormal(aa,oa,ca,d.normal),u.face=d,u.barycoord=h}return u}var $s=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function v(S,g,f,E,w,b,D,P,A,L,y){let _=b/A,I=D/L,z=b/2,et=D/2,nt=P/2,ct=A+1,X=L+1,ot=0,Y=0,ft=new H;for(let Pt=0;Pt<X;Pt++){let St=Pt*I-et;for(let qt=0;qt<ct;qt++){let Zt=qt*_-z;ft[S]=Zt*E,ft[g]=St*w,ft[f]=nt,c.push(ft.x,ft.y,ft.z),ft[S]=0,ft[g]=0,ft[f]=P>0?1:-1,u.push(ft.x,ft.y,ft.z),h.push(qt/A),h.push(1-Pt/L),ot+=1}}for(let Pt=0;Pt<L;Pt++)for(let St=0;St<A;St++){let qt=d+St+ct*Pt,Zt=d+St+ct*(Pt+1),Se=d+(St+1)+ct*(Pt+1),ge=d+(St+1)+ct*Pt;l.push(qt,Zt,ge),l.push(Zt,Se,ge),Y+=6}o.addGroup(p,Y,y),p+=Y,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Rh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var yu={clone:ys,merge:On},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ii=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new H,Rl=new Ae,Pl=new Ae,Sn=class extends Ii{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Rl,Pl),e.subVectors(Pl,Rl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Vs=1,Ta=class extends ei{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(zs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new Sn(zs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new Sn(zs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new Sn(zs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new Sn(zs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new Sn(zs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Tr=class extends Rn{constructor(t=[],e=xs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Di});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=cn),new Ta(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fn=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lh={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),f=this._getHandJoint(c,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var fi=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var di=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,u=bn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var uc=new H,Uh=new H,Dh=new we,ti=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dh.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Ys,Nh=new Ae(.5,.5),fa=new H,wr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],v=r[8],S=r[9],g=r[10],f=r[11],E=r[12],w=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-a,p-u,f-v,D-E).normalize(),s[1].setComponents(c+a,p+u,f+v,D+E).normalize(),s[2].setComponents(c+o,p+h,f+S,D+w).normalize(),s[3].setComponents(c-o,p-h,f-S,D-w).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,p-d,f-g,D-b).normalize();else if(s[4].setComponents(c-l,p-d,f-g,D-b).normalize(),e===ci)s[5].setComponents(c+l,p+d,f+g,D+b).normalize();else if(e===_r)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Nh.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Er=class extends Rn{constructor(t,e,n,s,r=cn,a=cn,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}};var Ar=class extends Rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ps=class extends Rn{constructor(t,e,n=si,s,r,a,o=bn,l=bn,c,u=Gs,h=1){if(u!==Gs&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cr=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ms=class i extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rr=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],v=0,S=[],g=n/2,f=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2));function E(){let b=new H,D=new H,P=0,A=(e-t)/n;for(let L=0;L<=r;L++){let y=[],_=L/r,I=_*(e-t)+t;for(let z=0;z<=s;z++){let et=z/s,nt=et*l+o,ct=Math.sin(nt),X=Math.cos(nt);D.x=I*ct,D.y=-_*n+g,D.z=I*X,h.push(D.x,D.y,D.z),b.set(ct,A,X).normalize(),d.push(b.x,b.y,b.z),p.push(et,1-_),y.push(v++)}S.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){let _=S[y][L],I=S[y+1][L],z=S[y+1][L+1],et=S[y][L+1];(t>0||y!==0)&&(u.push(_,I,et),P+=3),(e>0||y!==r-1)&&(u.push(I,z,et),P+=3)}c.addGroup(f,P,0),f+=P}function w(b){let D=v,P=new Ae,A=new H,L=0,y=b===!0?t:e,_=b===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*_,0),d.push(0,_,0),p.push(.5,.5),v++;let I=v;for(let z=0;z<=s;z++){let nt=z/s*l+o,ct=Math.cos(nt),X=Math.sin(nt);A.x=y*X,A.y=g*_,A.z=y*ct,h.push(A.x,A.y,A.z),d.push(0,_,0),P.x=ct*.5+.5,P.y=X*.5*_+.5,p.push(P.x,P.y),v++}for(let z=0;z<s;z++){let et=D+z,nt=I+z;b===!0?u.push(nt,nt+1,et):u.push(nt+1,nt,et),L+=3}c.addGroup(f,L,b===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ae:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Oe;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var da=new H,hc=new Oc,fc=new Oc,dc=new Oc,gs=class extends Ea{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),p),S=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),hc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,v,S,g),fc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,v,S,g),dc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),fc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),dc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(hc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ni=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],v=[],S=[],g=[];for(let f=0;f<u;f++){let E=f*d-a;for(let w=0;w<c;w++){let b=w*h-r;v.push(b,-E,0),S.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let w=E+c*f,b=E+c*(f+1),D=E+1+c*(f+1),P=E+1+c*f;p.push(w,b,P),p.push(b,D,P)}this.setIndex(p),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(S,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,d=new H,p=[],v=[],S=[],g=[];for(let f=0;f<=n;f++){let E=[],w=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let D=0;D<=e;D++){let P=D/e;h.x=-t*Math.cos(s+P*r)*Math.sin(a+w*o),h.y=t*Math.cos(a+w*o),h.z=t*Math.sin(s+P*r)*Math.sin(a+w*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),g.push(P+b,1-w),E.push(c++)}u.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let w=u[f][E+1],b=u[f][E],D=u[f+1][E],P=u[f+1][E+1];(f!==0||a>0)&&p.push(w,b,P),(f!==n-1||l<Math.PI)&&p.push(b,D,P)}this.setIndex(p),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(S,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Aa=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),S=v*v,g=S*v,f=-d*g+2*d*S-d*v,E=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*v+1,w=(-1-p)*g+(1.5+p)*S+.5*v,b=p*g-p*S;for(let D=0;D!==o;++D)r[D]=f*a[u+D]+E*a[c+D]+w*a[l+D]+b*a[h+D];return r}},Pa=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Ia=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pa(e,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pa(t.times,Array),values:pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let v=0;v!==n;++v){let S=e[h+v];if(S!==e[d+v]||S!==e[p+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=_a;var $i=class extends jn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=vr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Ua=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Da=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends jn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=vr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="vector";var ga={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mu=new Fa,Ks=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=new WeakMap,Oa=class extends Ks{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ga.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=ks.get(a);h===void 0&&(h=[],ks.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Ws("img");function l(){u(),e&&e(this);let h=ks.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}ks.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),ga.remove(`image:${t}`);let d=ks.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(h)}ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ga.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Ui=class extends Ks{constructor(t){super(t)}load(t,e,n,s){let r=new Rn,a=new Oa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ba=class extends Ii{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ji=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var za=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bc="\\[\\]\\.:\\/",Oh=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",Bh="[^"+Bc.replace("\\.","")+"]",zh=/((?:WC+[\/:])*)/.source.replace("WC",zc),Vh=/(WCOD+)?/.source.replace("WCOD",Bh),kh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),Hh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),Gh=new RegExp("^"+zh+Vh+kh+Hh+"$"),Wh=["material","materials","bones","map"],_c=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Oh,"")}static parseTrackName(t){let e=Gh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=_c;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P0=new Float32Array(1);function Vc(i,t,e,n){let s=qh(n);switch(e){case Pc:return i*t;case Dr:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Ic:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case ir:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case So:case bo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wo:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ao:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qh(i){switch(i){case ii:case Ec:return{byteLength:1,components:1};case Qs:case Ac:case Ki:return{byteLength:2,components:1};case Ja:case ja:return{byteLength:2,components:4};case si:case tr:case Wn:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yh(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<h.length;p++){let v=h[d],S=h[p];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++d,h[d]=S)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let S=h[p];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,Jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`#ifdef USE_MORPHTARGETS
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
#endif`,hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ud=`float getShadowMask() {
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Fd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,ep=`#if DEPTH_PACKING == 3200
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
}`,np=`#define DISTANCE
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
}`,ip=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,lp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,hp=`#define LAMBERT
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
}`,fp=`#define MATCAP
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
}`,dp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,xp=`#define STANDARD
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
}`,_p=`#define STANDARD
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
}`,yp=`#define TOON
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
}`,Mp=`#define TOON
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
}`,Sp=`uniform float size;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:Zh,alphahash_pars_fragment:$h,alphamap_fragment:Jh,alphamap_pars_fragment:jh,alphatest_fragment:Kh,alphatest_pars_fragment:Qh,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:cf,bumpmap_pars_fragment:lf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:df,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:Tf,colorspace_fragment:wf,colorspace_pars_fragment:Ef,envmap_fragment:Af,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Rf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:kf,envmap_vertex:If,fog_vertex:Lf,fog_pars_vertex:Uf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:zf,lights_pars_begin:Vf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:qf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:$f,lights_fragment_end:Jf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:td,map_fragment:ed,map_pars_fragment:nd,map_particle_fragment:id,map_particle_pars_fragment:sd,metalnessmap_fragment:rd,metalnessmap_pars_fragment:ad,morphinstance_vertex:od,morphcolor_vertex:cd,morphnormal_vertex:ld,morphtarget_pars_vertex:ud,morphtarget_vertex:hd,normal_fragment_begin:fd,normal_fragment_maps:dd,normal_pars_fragment:pd,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:xd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:yd,iridescence_pars_fragment:Md,opaque_fragment:Sd,packing:bd,premultiplied_alpha_fragment:Td,project_vertex:wd,dithering_fragment:Ed,dithering_pars_fragment:Ad,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Id,shadowmap_vertex:Ld,shadowmask_pars_fragment:Ud,skinbase_vertex:Dd,skinning_pars_vertex:Nd,skinning_vertex:Fd,skinnormal_vertex:Od,specularmap_fragment:Bd,specularmap_pars_fragment:zd,tonemapping_fragment:Vd,tonemapping_pars_fragment:kd,transmission_fragment:Hd,transmission_pars_fragment:Gd,uv_pars_fragment:Wd,uv_pars_vertex:qd,uv_vertex:Xd,worldpos_vertex:Yd,background_vert:Zd,background_frag:$d,backgroundCube_vert:Jd,backgroundCube_frag:jd,cube_vert:Kd,cube_frag:Qd,depth_vert:tp,depth_frag:ep,distanceRGBA_vert:np,distanceRGBA_frag:ip,equirect_vert:sp,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:op,meshbasic_vert:cp,meshbasic_frag:lp,meshlambert_vert:up,meshlambert_frag:hp,meshmatcap_vert:fp,meshmatcap_frag:dp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:vp,meshphysical_vert:xp,meshphysical_frag:_p,meshtoon_vert:yp,meshtoon_frag:Mp,points_vert:Sp,points_frag:bp,shadow_vert:Tp,shadow_frag:wp,sprite_vert:Ep,sprite_frag:Ap},Ht={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},mi={basic:{uniforms:On([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:On([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:On([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:On([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:On([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:On([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:On([Ht.points,Ht.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:On([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:On([Ht.common,Ht.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:On([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:On([Ht.sprite,Ht.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:On([Ht.common,Ht.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:On([Ht.lights,Ht.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};mi.physical={uniforms:On([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Ro={r:0,b:0,g:0},Ms=new Gn,Cp=new Oe;function Rp(i,t,e,n,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function v(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function S(w){let b=!1,D=v(w);D===null?f(o,l):D&&D.isColor&&(f(D,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,b){let D=v(b);D&&(D.isCubeTexture||D.mapping===Lr)?(u===void 0&&(u=new Le(new $s(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:ys(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ms.copy(b.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(Ms)),u.material.toneMapped=Be.getTransfer(D.colorSpace)!==qe,(h!==D||d!==D.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=D,d=D.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new Le(new ni(2,2),new ke({name:"BackgroundMaterial",uniforms:ys(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Be.getTransfer(D.colorSpace)!==qe,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||d!==D.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=D,d=D.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,b){w.getRGB(Ro,Fc(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,b,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:S,addToRenderList:g,dispose:E}}function Pp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,I,z,et,nt){let ct=!1,X=h(et,z,I);r!==X&&(r=X,c(r.object)),ct=p(_,et,z,nt),ct&&v(_,et,z,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ct||a)&&(a=!1,b(_,I,z,et),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,z){let et=z.wireframe===!0,nt=n[_.id];nt===void 0&&(nt={},n[_.id]=nt);let ct=nt[I.id];ct===void 0&&(ct={},nt[I.id]=ct);let X=ct[et];return X===void 0&&(X=d(l()),ct[et]=X),X}function d(_){let I=[],z=[],et=[];for(let nt=0;nt<e;nt++)I[nt]=0,z[nt]=0,et[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:et,object:_,attributes:{},index:null}}function p(_,I,z,et){let nt=r.attributes,ct=I.attributes,X=0,ot=z.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let Pt=nt[Y],St=ct[Y];if(St===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(St=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(St=_.instanceColor)),Pt===void 0||Pt.attribute!==St||St&&Pt.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==et}function v(_,I,z,et){let nt={},ct=I.attributes,X=0,ot=z.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let Pt=ct[Y];Pt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Pt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Pt=_.instanceColor));let St={};St.attribute=Pt,Pt&&Pt.data&&(St.data=Pt.data),nt[Y]=St,X++}r.attributes=nt,r.attributesNum=X,r.index=et}function S(){let _=r.newAttributes;for(let I=0,z=_.length;I<z;I++)_[I]=0}function g(_){f(_,0)}function f(_,I){let z=r.newAttributes,et=r.enabledAttributes,nt=r.attributeDivisors;z[_]=1,et[_]===0&&(i.enableVertexAttribArray(_),et[_]=1),nt[_]!==I&&(i.vertexAttribDivisor(_,I),nt[_]=I)}function E(){let _=r.newAttributes,I=r.enabledAttributes;for(let z=0,et=I.length;z<et;z++)I[z]!==_[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function w(_,I,z,et,nt,ct,X){X===!0?i.vertexAttribIPointer(_,I,z,nt,ct):i.vertexAttribPointer(_,I,z,et,nt,ct)}function b(_,I,z,et){S();let nt=et.attributes,ct=z.getAttributes(),X=I.defaultAttributeValues;for(let ot in ct){let Y=ct[ot];if(Y.location>=0){let ft=nt[ot];if(ft===void 0&&(ot==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),ot==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),ft!==void 0){let Pt=ft.normalized,St=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;let Zt=qt.buffer,Se=qt.type,ge=qt.bytesPerElement,j=Se===i.INT||Se===i.UNSIGNED_INT||ft.gpuType===tr;if(ft.isInterleavedBufferAttribute){let st=ft.data,Rt=st.stride,Ft=ft.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<Y.locationSize;Nt++)f(Y.location+Nt,st.meshPerAttribute);_.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)g(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Nt=0;Nt<Y.locationSize;Nt++)w(Y.location+Nt,St/Y.locationSize,Se,Pt,Rt*ge,(Ft+St/Y.locationSize*Nt)*ge,j)}else{if(ft.isInstancedBufferAttribute){for(let st=0;st<Y.locationSize;st++)f(Y.location+st,ft.meshPerAttribute);_.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let st=0;st<Y.locationSize;st++)g(Y.location+st);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let st=0;st<Y.locationSize;st++)w(Y.location+st,St/Y.locationSize,Se,Pt,St*ge,St/Y.locationSize*st*ge,j)}}else if(X!==void 0){let Pt=X[ot];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(Y.location,Pt);break;case 3:i.vertexAttrib3fv(Y.location,Pt);break;case 4:i.vertexAttrib4fv(Y.location,Pt);break;default:i.vertexAttrib1fv(Y.location,Pt)}}}}E()}function D(){L();for(let _ in n){let I=n[_];for(let z in I){let et=I[z];for(let nt in et)u(et[nt].object),delete et[nt];delete I[z]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let z in I){let et=I[z];for(let nt in et)u(et[nt].object),delete et[nt];delete I[z]}delete n[_.id]}function A(_){for(let I in n){let z=n[I];if(z[_.id]===void 0)continue;let et=z[_.id];for(let nt in et)u(et[nt].object),delete et[nt];delete z[_.id]}}function L(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:g,disableUnusedAttributes:E}}function Ip(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let v=0;for(let S=0;S<h;S++)v+=u[S]*d[S];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let L=A===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ii&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:D,maxSamples:P}}function Up(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let v=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,w=E*4,b=f.clippingState||null;l.value=b,b=u(v,d,w,p);for(let D=0;D!==w;++D)b[D]=e[D];f.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,v){let S=h!==null?h.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let f=p+S*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,b=p;w!==S;++w,b+=4)a.copy(h[w]).applyMatrix4(E,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function Dp(i){let t=new WeakMap;function e(a,o){return o===Ya?a.mapping=xs:o===Za&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ya||o===Za)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wa(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rr=4,Su=[.125,.215,.35,.446,.526,.582],Ts=20,kc=new Ba,bu=new Ve,Hc=null,Gc=0,Wc=0,qc=!1,bs=(1+Math.sqrt(5))/2,sr=1/bs,Tu=[new H(-bs,sr,0),new H(bs,sr,0),new H(-sr,0,bs),new H(sr,0,bs),new H(0,bs,-sr),new H(0,bs,sr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Np=new H,Lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Np}=r;Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hc,Gc,Wc),this._renderer.xr.enabled=qc,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ki,format:Tn,colorSpace:Ri,depthBuffer:!1},s=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fp(r)),this._blurMaterial=Op(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,kc)}_sceneToCubeUV(t,e,n,s,r){let l=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(bu),h.toneMapping=ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let S=new ds({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),g=new Le(new $s,S),f=!1,E=t.background;E?E.isColor&&(S.color.copy(E),t.background=null,f=!0):(S.color.copy(bu),f=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let D=this._cubeSize;Po(s,b*D,w>2?D:0,D,D),h.setRenderTarget(s),f&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,kc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Le(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),S=r/v,g=isFinite(r)?1+Math.floor(u*S):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let f=[],E=0;for(let A=0;A<Ts;++A){let L=A/S,y=Math.exp(-L*L/2);f.push(y),A===0?E+=y:A<g&&(E+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=v,d.mipInt.value=w-n;let b=this._sizeLods[s],D=3*b*(s>w-rr?s-w+rr:0),P=4*(this._cubeSize-b);Po(e,D,P,3*b,2*b),l.setRenderTarget(e),l.render(h,kc)}};function Fp(i){let t=[],e=[],n=[],s=i,r=i-rr+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rr?l=Su[a-i+rr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,v=6,S=3,g=2,f=1,E=new Float32Array(S*v*p),w=new Float32Array(g*v*p),b=new Float32Array(f*v*p);for(let P=0;P<p;P++){let A=P%3*2/3-1,L=P>2?0:-1,y=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];E.set(y,S*v*P),w.set(d,g*v*P);let _=[P,P,P,P,P,P];b.set(_,f*v*P)}let D=new ln;D.setAttribute("position",new kn(E,S)),D.setAttribute("uv",new kn(w,g)),D.setAttribute("faceIndex",new kn(b,f)),t.push(D),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(i,t,e){let n=new fn(i,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Op(i,t,e){let n=new Float32Array(Ts),s=new H(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Eu(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Au(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Bp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ya||l===Za,u=l===xs||l===_s;if(c||u){let h=t.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Lo(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Lo(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function zp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vp(i,t,e,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,v=h.attributes.position,S=0;if(p!==null){let E=p.array;S=p.version;for(let w=0,b=E.length;w<b;w+=3){let D=E[w+0],P=E[w+1],A=E[w+2];d.push(D,P,P,A,A,D)}}else if(v!==void 0){let E=v.array;S=v.version;for(let w=0,b=E.length/3-1;w<b;w+=3){let D=w+0,P=w+1,A=w+2;d.push(D,P,P,A,A,D)}}else return;let g=new(Nc(d)?br:Sr)(d,1);g.version=S;let f=r.get(h);f&&t.remove(f),r.set(h,g)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function kp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,d*a,v),e.update(p,n,v))}function u(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,v);let g=0;for(let f=0;f<v;f++)g+=p[f];e.update(g,n,1)}function h(d,p,v,S){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],S[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,S,0,v);let f=0;for(let E=0;E<v;E++)f+=p[E]*S[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gp(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),v===!0&&(w=2),S===!0&&(w=3);let b=o.attributes.position.count*w,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let P=new Float32Array(b*D*4*h),A=new yr(P,b,D,h);A.type=Wn,A.needsUpdate=!0;let L=w*4;for(let _=0;_<h;_++){let I=g[_],z=f[_],et=E[_],nt=b*D*4*_;for(let ct=0;ct<I.count;ct++){let X=ct*L;p===!0&&(s.fromBufferAttribute(I,ct),P[nt+X+0]=s.x,P[nt+X+1]=s.y,P[nt+X+2]=s.z,P[nt+X+3]=0),v===!0&&(s.fromBufferAttribute(z,ct),P[nt+X+4]=s.x,P[nt+X+5]=s.y,P[nt+X+6]=s.z,P[nt+X+7]=0),S===!0&&(s.fromBufferAttribute(et,ct),P[nt+X+8]=s.x,P[nt+X+9]=s.y,P[nt+X+10]=s.z,P[nt+X+11]=et.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new Ae(b,D)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Xu=new Rn,Cu=new ps(1,1),Yu=new yr,Zu=new ba,$u=new Tr,Ru=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Uu=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Do(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function $p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),vn(e,n)}}function Jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),vn(e,n)}}function jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),vn(e,n)}}function Kp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=Uc,r=Cu):r=Xu,e.setTexture2D(t||r,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function um(i){switch(i){case 5126:return qp;case 35664:return Xp;case 35665:return Yp;case 35666:return Zp;case 35674:return $p;case 35675:return Jp;case 35676:return jp;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}function hm(i,t){i.uniform1fv(this.addr,t)}function fm(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vm(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xm(i,t){i.uniform1iv(this.addr,t)}function _m(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function Mm(i,t){i.uniform4iv(this.addr,t)}function Sm(i,t){i.uniform1uiv(this.addr,t)}function bm(i,t){i.uniform2uiv(this.addr,t)}function Tm(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function Em(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function Am(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function Cm(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$u,r[a])}function Rm(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function Pm(i){switch(i){case 5126:return hm;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return _m;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return Tm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}var Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=um(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function Im(i,t,e){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),a=Xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(e,c===void 0?new Yc(o,i,t):new Zc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new $c(o),Du(e,h)),e=h}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Im(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lm=37297,Um=0;function Dm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fu=new we;function Nm(i){Be._getMatrix(Fu,Be.workingColorSpace,i);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dm(i.getShaderSource(t),o)}else return r}function Fm(i,t){let e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case Kl:e="Linear";break;case Ql:e="Reinhard";break;case tu:e="Cineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case su:e="Neutral";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new H;function Bm(){Be.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Vm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vr(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(Hm,Wm)}var Gm=new Map;function Wm(i,t){let e=Ce[t];if(e===void 0){let n=Gm.get(t);if(n!==void 0)e=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(qm,Xm)}function Xm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ym(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Zm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case _s:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case Jl:t="ENVMAP_BLENDING_MIX";break;case jl:t="ENVMAP_BLENDING_ADD";break}return t}function jm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Km(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ym(e),c=Zm(e),u=$m(e),h=Jm(e),d=jm(e),p=zm(e),v=Vm(r),S=s.createProgram(),g,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Vr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Vr).join(`
`),f.length>0&&(f+=`
`)):(g=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),f=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Ce.tonemapping_pars_fragment:"",e.toneMapping!==ui?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Jc(a),a=Bu(a,e),a=zu(a,e),o=Jc(o),o=Bu(o,e),o=zu(o,e),a=Vu(a),o=Vu(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===qn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=E+g+a,b=E+f+o,D=Nu(s,s.VERTEX_SHADER,w),P=Nu(s,s.FRAGMENT_SHADER,b);s.attachShader(S,D),s.attachShader(S,P),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function A(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(S)||"",et=s.getShaderInfoLog(D)||"",nt=s.getShaderInfoLog(P)||"",ct=z.trim(),X=et.trim(),ot=nt.trim(),Y=!0,ft=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,D,P);else{let Pt=Ou(s,D,"vertex"),St=Ou(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ct+`
`+Pt+`
`+St)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(X===""||ot==="")&&(ft=!1);ft&&(I.diagnostics={runnable:Y,programLog:ct,vertexShader:{log:X,prefix:g},fragmentShader:{log:ot,prefix:f}})}s.deleteShader(D),s.deleteShader(P),L=new ar(s,S),y=km(s,S)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(S,Lm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Um++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=D,this.fragmentShader=P,this}var Qm=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}};function t0(i,t,e,n,s,r,a){let o=new Mr,l=new jc,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,_,I,z,et){let nt=z.fog,ct=et.geometry,X=y.isMeshStandardMaterial?z.environment:null,ot=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),Y=ot&&ot.mapping===Lr?ot.image.height:null,ft=v[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let Pt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,St=Pt!==void 0?Pt.length:0,qt=0;ct.morphAttributes.position!==void 0&&(qt=1),ct.morphAttributes.normal!==void 0&&(qt=2),ct.morphAttributes.color!==void 0&&(qt=3);let Zt,Se,ge,j;if(ft){let B=mi[ft];Zt=B.vertexShader,Se=B.fragmentShader}else Zt=y.vertexShader,Se=y.fragmentShader,l.update(y),ge=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let st=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ft=et.isInstancedMesh===!0,Nt=et.isBatchedMesh===!0,pe=!!y.map,ie=!!y.matcap,R=!!ot,_e=!!y.aoMap,ee=!!y.lightMap,ae=!!y.bumpMap,kt=!!y.normalMap,ue=!!y.displacementMap,Xt=!!y.emissiveMap,fe=!!y.metalnessMap,Ge=!!y.roughnessMap,J=y.anisotropy>0,x=y.clearcoat>0,m=y.dispersion>0,U=y.iridescence>0,V=y.sheen>0,Q=y.transmission>0,k=J&&!!y.anisotropyMap,mt=x&&!!y.clearcoatMap,lt=x&&!!y.clearcoatNormalMap,Tt=x&&!!y.clearcoatRoughnessMap,It=U&&!!y.iridescenceMap,bt=U&&!!y.iridescenceThicknessMap,Lt=V&&!!y.sheenColorMap,ne=V&&!!y.sheenRoughnessMap,gt=!!y.specularMap,Ut=!!y.specularColorMap,Ot=!!y.specularIntensityMap,F=Q&&!!y.transmissionMap,vt=Q&&!!y.thicknessMap,$=!!y.gradientMap,Gt=!!y.alphaMap,Mt=y.alphaTest>0,pt=!!y.alphaHash,Yt=!!y.extensions,ve=ui;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ve=i.toneMapping);let T={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:Zt,fragmentShader:Se,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&et._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&et.instanceColor!==null,instancingMorph:Ft&&et.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ri,alphaToCoverage:!!y.alphaToCoverage,map:pe,matcap:ie,envMap:R,envMapMode:R&&ot.mapping,envMapCubeUVHeight:Y,aoMap:_e,lightMap:ee,bumpMap:ae,normalMap:kt,displacementMap:d&&ue,emissiveMap:Xt,normalMapObjectSpace:kt&&y.normalMapType===lu,normalMapTangentSpace:kt&&y.normalMapType===cu,metalnessMap:fe,roughnessMap:Ge,anisotropy:J,anisotropyMap:k,clearcoat:x,clearcoatMap:mt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Tt,dispersion:m,iridescence:U,iridescenceMap:It,iridescenceThicknessMap:bt,sheen:V,sheenColorMap:Lt,sheenRoughnessMap:ne,specularMap:gt,specularColorMap:Ut,specularIntensityMap:Ot,transmission:Q,transmissionMap:F,thicknessMap:vt,gradientMap:$,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Mt,alphaHash:pt,combine:y.combine,mapUv:pe&&S(y.map.channel),aoMapUv:_e&&S(y.aoMap.channel),lightMapUv:ee&&S(y.lightMap.channel),bumpMapUv:ae&&S(y.bumpMap.channel),normalMapUv:kt&&S(y.normalMap.channel),displacementMapUv:ue&&S(y.displacementMap.channel),emissiveMapUv:Xt&&S(y.emissiveMap.channel),metalnessMapUv:fe&&S(y.metalnessMap.channel),roughnessMapUv:Ge&&S(y.roughnessMap.channel),anisotropyMapUv:k&&S(y.anisotropyMap.channel),clearcoatMapUv:mt&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&S(y.sheenRoughnessMap.channel),specularMapUv:gt&&S(y.specularMap.channel),specularColorMapUv:Ut&&S(y.specularColorMap.channel),specularIntensityMapUv:Ot&&S(y.specularIntensityMap.channel),transmissionMapUv:F&&S(y.transmissionMap.channel),thicknessMapUv:vt&&S(y.thicknessMap.channel),alphaMapUv:Gt&&S(y.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(kt||J),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(pe||Gt),fog:!!nt,useFog:y.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:et.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:qt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:pe&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:Xt&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return T.vertexUv1s=c.has(1),T.vertexUv2s=c.has(2),T.vertexUv3s=c.has(3),c.clear(),T}function f(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)_.push(I),_.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(E(_,y),w(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function E(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function w(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let _=v[y.type],I;if(_){let z=mi[_];I=yu.clone(z.uniforms)}else I=y.uniforms;return I}function D(y,_){let I;for(let z=0,et=u.length;z<et;z++){let nt=u[z];if(nt.cacheKey===_){I=nt,++I.usedTimes;break}}return I===void 0&&(I=new Km(i,_,y,r),u.push(I)),I}function P(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:A,programs:u,dispose:L}}function e0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,p,v,S,g){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:v,renderOrder:h.renderOrder,z:S,group:g},i[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=S,f.group=g),t++,f}function o(h,d,p,v,S,g){let f=a(h,d,p,v,S,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,d,p,v,S,g){let f=a(h,d,p,v,S,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||n0),n.length>1&&n.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function i0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gu,i.set(n,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function s0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Ve};break;case"SpotLight":e={position:new H,direction:new H,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":e={color:new Ve,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function r0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a0=0;function o0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c0(i){let t=new s0,e=r0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Oe,a=new Oe;function o(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,v=0,S=0,g=0,f=0,E=0,w=0,b=0,D=0,P=0,A=0;c.sort(o0);for(let y=0,_=c.length;y<_;y++){let I=c[y],z=I.color,et=I.intensity,nt=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=z.r*et,h+=z.g*et,d+=z.b*et;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],et);A++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ot=I.shadow,Y=e.get(I);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=ct,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(z).multiplyScalar(et),X.distance=nt,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[S]=X;let ot=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,ot.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[S]=ot.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=ct,b++}S++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(z).multiplyScalar(et),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=X,g++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ot=I.shadow,Y=e.get(I);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=ct,n.pointShadowMatrix[v]=I.shadow.matrix,w++}n.point[v]=X,v++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(et),X.groundColor.copy(I.groundColor).multiplyScalar(et),n.hemi[f]=X,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==S||L.rectAreaLength!==g||L.hemiLength!==f||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==b||L.numSpotMaps!==D||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=g,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.directionalLength=p,L.pointLength=v,L.spotLength=S,L.rectAreaLength=g,L.hemiLength=f,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=b,L.numSpotMaps=D,L.numLightProbes=A,n.version=a0++)}function l(c,u){let h=0,d=0,p=0,v=0,S=0,g=u.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let w=c[f];if(w.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(w.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let b=n.hemi[S];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(g),S++}}}return{setup:o,setupView:l,state:n}}function Wu(i){let t=new c0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function l0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(i),t.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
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
}`;function f0(i,t,e){let n=new wr,s=new Ae,r=new Ae,a=new Pe,o=new Aa({depthPacking:ou}),l=new Ca,c={},u=e.maxTextureSize,h={[Ci]:Pn,[Pn]:Ci,[mn]:mn},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:u0,fragmentShader:h0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ln;v.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Le(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let f=this.type;this.render=function(P,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Di),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let et=f!==pi&&this.type===pi,nt=f===pi&&this.type!==pi;for(let ct=0,X=P.length;ct<X;ct++){let ot=P[ct],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ft=Y.getFrameExtents();if(s.multiply(ft),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,Y.mapSize.y=r.y)),Y.map===null||et===!0||nt===!0){let St=this.type!==pi?{minFilter:bn,magFilter:bn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new fn(s.x,s.y,St),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Pt=Y.getViewportCount();for(let St=0;St<Pt;St++){let qt=Y.getViewport(St);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),z.viewport(a),Y.updateMatrices(ot,St),n=Y.getFrustum(),b(A,L,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===pi&&E(Y,L),Y.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(y,_,I)};function E(P,A){let L=t.update(S);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,L,p,S,null)}function w(P,A,L,y){let _=null,I=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)_=I;else if(_=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=_.uuid,et=A.uuid,nt=c[z];nt===void 0&&(nt={},c[z]=nt);let ct=nt[et];ct===void 0&&(ct=_.clone(),nt[et]=ct,A.addEventListener("dispose",D)),_=ct}if(_.visible=A.visible,_.wireframe=A.wireframe,y===pi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let z=i.properties.get(_);z.light=L}return _}function b(P,A,L,y,_){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===pi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);let et=t.update(P),nt=P.material;if(Array.isArray(nt)){let ct=et.groups;for(let X=0,ot=ct.length;X<ot;X++){let Y=ct[X],ft=nt[Y.materialIndex];if(ft&&ft.visible){let Pt=w(P,ft,y,_);P.onBeforeShadow(i,P,A,L,et,Pt,Y),i.renderBufferDirect(L,null,et,Pt,P,Y),P.onAfterShadow(i,P,A,L,et,Pt,Y)}}}else if(nt.visible){let ct=w(P,nt,y,_);P.onBeforeShadow(i,P,A,L,et,ct,null),i.renderBufferDirect(L,null,et,ct,P,null),P.onAfterShadow(i,P,A,L,et,ct,null)}}let z=P.children;for(let et=0,nt=z.length;et<nt;et++)b(z[et],A,L,y,_)}function D(P){P.target.removeEventListener("dispose",D);for(let L in c){let y=c[L],_=P.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var d0={[Va]:ka,[Ha]:qa,[Ga]:Xa,[us]:Wa,[ka]:Va,[qa]:Ha,[Xa]:Ga,[Wa]:us};function p0(i,t){function e(){let F=!1,vt=new Pe,$=null,Gt=new Pe(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,pt,Yt,ve,T){T===!0&&(Mt*=ve,pt*=ve,Yt*=ve),vt.set(Mt,pt,Yt,ve),Gt.equals(vt)===!1&&(i.clearColor(Mt,pt,Yt,ve),Gt.copy(vt))},reset:function(){F=!1,$=null,Gt.set(-1,0,0,0)}}}function n(){let F=!1,vt=!1,$=null,Gt=null,Mt=null;return{setReversed:function(pt){if(vt!==pt){let Yt=t.get("EXT_clip_control");pt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),vt=pt;let ve=Mt;Mt=null,this.setClear(ve)}},getReversed:function(){return vt},setTest:function(pt){pt?st(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!F&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(vt&&(pt=d0[pt]),Gt!==pt){switch(pt){case Va:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=pt}},setLocked:function(pt){F=pt},setClear:function(pt){Mt!==pt&&(vt&&(pt=1-pt),i.clearDepth(pt),Mt=pt)},reset:function(){F=!1,$=null,Gt=null,Mt=null,vt=!1}}}function s(){let F=!1,vt=null,$=null,Gt=null,Mt=null,pt=null,Yt=null,ve=null,T=null;return{setTest:function(B){F||(B?st(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(B){vt!==B&&!F&&(i.stencilMask(B),vt=B)},setFunc:function(B,G,q){($!==B||Gt!==G||Mt!==q)&&(i.stencilFunc(B,G,q),$=B,Gt=G,Mt=q)},setOp:function(B,G,q){(pt!==B||Yt!==G||ve!==q)&&(i.stencilOp(B,G,q),pt=B,Yt=G,ve=q)},setLocked:function(B){F=B},setClear:function(B){T!==B&&(i.clearStencil(B),T=B)},reset:function(){F=!1,vt=null,$=null,Gt=null,Mt=null,pt=null,Yt=null,ve=null,T=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],v=null,S=!1,g=null,f=null,E=null,w=null,b=null,D=null,P=null,A=new Ve(0,0,0),L=0,y=!1,_=null,I=null,z=null,et=null,nt=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ot>=2);let ft=null,Pt={},St=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Zt=new Pe().fromArray(St),Se=new Pe().fromArray(qt);function ge(F,vt,$,Gt){let Mt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(F,pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<$;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(vt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return pt}let j={};j[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(us),ae(!1),kt(yc),st(i.CULL_FACE),_e(Di);function st(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Rt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ft(F,vt){return h[F]!==vt?(i.bindFramebuffer(F,vt),h[F]=vt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Nt(F,vt){let $=p,Gt=!1;if(F){$=d.get(vt),$===void 0&&($=[],d.set(vt,$));let Mt=F.textures;if($.length!==Mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Yt=Mt.length;pt<Yt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=Mt.length,Gt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers($)}function pe(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let ie={[Xi]:i.FUNC_ADD,[Dl]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};ie[Fl]=i.MIN,ie[Ol]=i.MAX;let R={[Bl]:i.ZERO,[li]:i.ONE,[zl]:i.SRC_COLOR,[va]:i.SRC_ALPHA,[ql]:i.SRC_ALPHA_SATURATE,[Gl]:i.DST_COLOR,[kl]:i.DST_ALPHA,[Vl]:i.ONE_MINUS_SRC_COLOR,[Yi]:i.ONE_MINUS_SRC_ALPHA,[Wl]:i.ONE_MINUS_DST_COLOR,[Hl]:i.ONE_MINUS_DST_ALPHA,[Xl]:i.CONSTANT_COLOR,[Yl]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(F,vt,$,Gt,Mt,pt,Yt,ve,T,B){if(F===Di){S===!0&&(Rt(i.BLEND),S=!1);return}if(S===!1&&(st(i.BLEND),S=!0),F!==Ni){if(F!==g||B!==y){if((f!==Xi||b!==Xi)&&(i.blendEquation(i.FUNC_ADD),f=Xi,b=Xi),B)switch(F){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,w=null,D=null,P=null,A.set(0,0,0),L=0,g=F,y=B}return}Mt=Mt||vt,pt=pt||$,Yt=Yt||Gt,(vt!==f||Mt!==b)&&(i.blendEquationSeparate(ie[vt],ie[Mt]),f=vt,b=Mt),($!==E||Gt!==w||pt!==D||Yt!==P)&&(i.blendFuncSeparate(R[$],R[Gt],R[pt],R[Yt]),E=$,w=Gt,D=pt,P=Yt),(ve.equals(A)===!1||T!==L)&&(i.blendColor(ve.r,ve.g,ve.b,T),A.copy(ve),L=T),g=F,y=!1}function ee(F,vt){F.side===mn?Rt(i.CULL_FACE):st(i.CULL_FACE);let $=F.side===Pn;vt&&($=!$),ae($),F.blending===ls&&F.transparent===!1?_e(Di):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Gt=F.stencilWrite;o.setTest(Gt),Gt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function kt(F){F!==Il?(st(i.CULL_FACE),F!==I&&(F===yc?i.cullFace(i.BACK):F===Ll?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),I=F}function ue(F){F!==z&&(X&&i.lineWidth(F),z=F)}function Xt(F,vt,$){F?(st(i.POLYGON_OFFSET_FILL),(et!==vt||nt!==$)&&(i.polygonOffset(vt,$),et=vt,nt=$)):Rt(i.POLYGON_OFFSET_FILL)}function fe(F){F?st(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Ge(F){F===void 0&&(F=i.TEXTURE0+ct-1),ft!==F&&(i.activeTexture(F),ft=F)}function J(F,vt,$){$===void 0&&(ft===null?$=i.TEXTURE0+ct-1:$=ft);let Gt=Pt[$];Gt===void 0&&(Gt={type:void 0,texture:void 0},Pt[$]=Gt),(Gt.type!==F||Gt.texture!==vt)&&(ft!==$&&(i.activeTexture($),ft=$),i.bindTexture(F,vt||j[F]),Gt.type=F,Gt.texture=vt)}function x(){let F=Pt[ft];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function ne(F){Se.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Se.copy(F))}function gt(F,vt){let $=c.get(vt);$===void 0&&($=new WeakMap,c.set(vt,$));let Gt=$.get(F);Gt===void 0&&(Gt=i.getUniformBlockIndex(vt,F.name),$.set(F,Gt))}function Ut(F,vt){let Gt=c.get(vt).get(F);l.get(vt)!==Gt&&(i.uniformBlockBinding(vt,Gt,F.__bindingPointIndex),l.set(vt,Gt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,Pt={},h={},d=new WeakMap,p=[],v=null,S=!1,g=null,f=null,E=null,w=null,b=null,D=null,P=null,A=new Ve(0,0,0),L=0,y=!1,_=null,I=null,z=null,et=null,nt=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Rt,bindFramebuffer:Ft,drawBuffers:Nt,useProgram:pe,setBlending:_e,setMaterial:ee,setFlipSided:ae,setCullFace:kt,setLineWidth:ue,setPolygonOffset:Xt,setScissorTest:fe,activeTexture:Ge,bindTexture:J,unbindTexture:x,compressedTexImage2D:m,compressedTexImage3D:U,texImage2D:It,texImage3D:bt,updateUBOMapping:gt,uniformBlockBinding:Ut,texStorage2D:lt,texStorage3D:Tt,texSubImage2D:V,texSubImage3D:Q,compressedTexSubImage2D:k,compressedTexSubImage3D:mt,scissor:Lt,viewport:ne,reset:Ot}}function m0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(x,m){return p?new OffscreenCanvas(x,m):Ws("canvas")}function S(x,m,U){let V=1,Q=J(x);if((Q.width>U||Q.height>U)&&(V=U/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let k=Math.floor(V*Q.width),mt=Math.floor(V*Q.height);h===void 0&&(h=v(k,mt));let lt=m?v(k,mt):h;return lt.width=k,lt.height=mt,lt.getContext("2d").drawImage(x,0,0,k,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+k+"x"+mt+")."),lt}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),x;return x}function g(x){return x.generateMipmaps}function f(x){i.generateMipmap(x)}function E(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(x,m,U,V,Q=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let k=m;if(m===i.RED&&(U===i.FLOAT&&(k=i.R32F),U===i.HALF_FLOAT&&(k=i.R16F),U===i.UNSIGNED_BYTE&&(k=i.R8)),m===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(k=i.R8UI),U===i.UNSIGNED_SHORT&&(k=i.R16UI),U===i.UNSIGNED_INT&&(k=i.R32UI),U===i.BYTE&&(k=i.R8I),U===i.SHORT&&(k=i.R16I),U===i.INT&&(k=i.R32I)),m===i.RG&&(U===i.FLOAT&&(k=i.RG32F),U===i.HALF_FLOAT&&(k=i.RG16F),U===i.UNSIGNED_BYTE&&(k=i.RG8)),m===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(k=i.RG8UI),U===i.UNSIGNED_SHORT&&(k=i.RG16UI),U===i.UNSIGNED_INT&&(k=i.RG32UI),U===i.BYTE&&(k=i.RG8I),U===i.SHORT&&(k=i.RG16I),U===i.INT&&(k=i.RG32I)),m===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(k=i.RGB8UI),U===i.UNSIGNED_SHORT&&(k=i.RGB16UI),U===i.UNSIGNED_INT&&(k=i.RGB32UI),U===i.BYTE&&(k=i.RGB8I),U===i.SHORT&&(k=i.RGB16I),U===i.INT&&(k=i.RGB32I)),m===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),U===i.UNSIGNED_INT&&(k=i.RGBA32UI),U===i.BYTE&&(k=i.RGBA8I),U===i.SHORT&&(k=i.RGBA16I),U===i.INT&&(k=i.RGBA32I)),m===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),m===i.RGBA){let mt=Q?xr:Be.getTransfer(V);U===i.FLOAT&&(k=i.RGBA32F),U===i.HALF_FLOAT&&(k=i.RGBA16F),U===i.UNSIGNED_BYTE&&(k=mt===qe?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function b(x,m){let U;return x?m===null||m===si||m===er?U=i.DEPTH24_STENCIL8:m===Wn?U=i.DEPTH32F_STENCIL8:m===Qs&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===si||m===er?U=i.DEPTH_COMPONENT24:m===Wn?U=i.DEPTH_COMPONENT32F:m===Qs&&(U=i.DEPTH_COMPONENT16),U}function D(x,m){return g(x)===!0||x.isFramebufferTexture&&x.minFilter!==bn&&x.minFilter!==cn?Math.log2(Math.max(m.width,m.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?m.mipmaps.length:1}function P(x){let m=x.target;m.removeEventListener("dispose",P),L(m),m.isVideoTexture&&u.delete(m)}function A(x){let m=x.target;m.removeEventListener("dispose",A),_(m)}function L(x){let m=n.get(x);if(m.__webglInit===void 0)return;let U=x.source,V=d.get(U);if(V){let Q=V[m.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(x),Object.keys(V).length===0&&d.delete(U)}n.remove(x)}function y(x){let m=n.get(x);i.deleteTexture(m.__webglTexture);let U=x.source,V=d.get(U);delete V[m.__cacheKey],a.memory.textures--}function _(x){let m=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(m.__webglFramebuffer[V]))for(let Q=0;Q<m.__webglFramebuffer[V].length;Q++)i.deleteFramebuffer(m.__webglFramebuffer[V][Q]);else i.deleteFramebuffer(m.__webglFramebuffer[V]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[V])}else{if(Array.isArray(m.__webglFramebuffer))for(let V=0;V<m.__webglFramebuffer.length;V++)i.deleteFramebuffer(m.__webglFramebuffer[V]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let V=0;V<m.__webglColorRenderbuffer.length;V++)m.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[V]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let U=x.textures;for(let V=0,Q=U.length;V<Q;V++){let k=n.get(U[V]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(U[V])}n.remove(x)}let I=0;function z(){I=0}function et(){let x=I;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),I+=1,x}function nt(x){let m=[];return m.push(x.wrapS),m.push(x.wrapT),m.push(x.wrapR||0),m.push(x.magFilter),m.push(x.minFilter),m.push(x.anisotropy),m.push(x.internalFormat),m.push(x.format),m.push(x.type),m.push(x.generateMipmaps),m.push(x.premultiplyAlpha),m.push(x.flipY),m.push(x.unpackAlignment),m.push(x.colorSpace),m.join()}function ct(x,m){let U=n.get(x);if(x.isVideoTexture&&fe(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&U.__version!==x.version){let V=x.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(U,x,m);return}}else x.isExternalTexture&&(U.__webglTexture=x.sourceTexture?x.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+m)}function X(x,m){let U=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&U.__version!==x.version){j(U,x,m);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+m)}function ot(x,m){let U=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&U.__version!==x.version){j(U,x,m);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+m)}function Y(x,m){let U=n.get(x);if(x.version>0&&U.__version!==x.version){st(U,x,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+m)}let ft={[hs]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Pt={[bn]:i.NEAREST,[ru]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},St={[uu]:i.NEVER,[gu]:i.ALWAYS,[hu]:i.LESS,[Uc]:i.LEQUAL,[fu]:i.EQUAL,[mu]:i.GEQUAL,[du]:i.GREATER,[pu]:i.NOTEQUAL};function qt(x,m){if(m.type===Wn&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===cn||m.magFilter===$a||m.magFilter===Ur||m.magFilter===In||m.minFilter===cn||m.minFilter===$a||m.minFilter===Ur||m.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,ft[m.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,ft[m.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,ft[m.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,Pt[m.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,Pt[m.minFilter]),m.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,St[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===bn||m.minFilter!==Ur&&m.minFilter!==In||m.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Zt(x,m){let U=!1;x.__webglInit===void 0&&(x.__webglInit=!0,m.addEventListener("dispose",P));let V=m.source,Q=d.get(V);Q===void 0&&(Q={},d.set(V,Q));let k=nt(m);if(k!==x.__cacheKey){Q[k]===void 0&&(Q[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Q[k].usedTimes++;let mt=Q[x.__cacheKey];mt!==void 0&&(Q[x.__cacheKey].usedTimes--,mt.usedTimes===0&&y(m)),x.__cacheKey=k,x.__webglTexture=Q[k].texture}return U}function Se(x,m,U){return Math.floor(Math.floor(x/U)/m)}function ge(x,m,U,V){let k=x.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,U,V,m.data);else{k.sort((bt,Lt)=>bt.start-Lt.start);let mt=0;for(let bt=1;bt<k.length;bt++){let Lt=k[mt],ne=k[bt],gt=Lt.start+Lt.count,Ut=Se(ne.start,m.width,4),Ot=Se(Lt.start,m.width,4);ne.start<=gt+1&&Ut===Ot&&Se(ne.start+ne.count-1,m.width,4)===Ut?Lt.count=Math.max(Lt.count,ne.start+ne.count-Lt.start):(++mt,k[mt]=ne)}k.length=mt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let bt=0,Lt=k.length;bt<Lt;bt++){let ne=k[bt],gt=Math.floor(ne.start/4),Ut=Math.ceil(ne.count/4),Ot=gt%m.width,F=Math.floor(gt/m.width),vt=Ut,$=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Ot,F,vt,$,U,V,m.data)}x.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function j(x,m,U){let V=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(V=i.TEXTURE_3D);let Q=Zt(x,m),k=m.source;e.bindTexture(V,x.__webglTexture,i.TEXTURE0+U);let mt=n.get(k);if(k.version!==mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+U);let lt=Be.getPrimaries(Be.workingColorSpace),Tt=m.colorSpace===wn?null:Be.getPrimaries(m.colorSpace),It=m.colorSpace===wn||lt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let bt=S(m.image,!1,s.maxTextureSize);bt=Ge(m,bt);let Lt=r.convert(m.format,m.colorSpace),ne=r.convert(m.type),gt=w(m.internalFormat,Lt,ne,m.colorSpace,m.isVideoTexture);qt(V,m);let Ut,Ot=m.mipmaps,F=m.isVideoTexture!==!0,vt=mt.__version===void 0||Q===!0,$=k.dataReady,Gt=D(m,bt);if(m.isDepthTexture)gt=b(m.format===nr,m.type),vt&&(F?e.texStorage2D(i.TEXTURE_2D,1,gt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,gt,bt.width,bt.height,0,Lt,ne,null));else if(m.isDataTexture)if(Ot.length>0){F&&vt&&e.texStorage2D(i.TEXTURE_2D,Gt,gt,Ot[0].width,Ot[0].height);for(let Mt=0,pt=Ot.length;Mt<pt;Mt++)Ut=Ot[Mt],F?$&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,Lt,ne,Ut.data):e.texImage2D(i.TEXTURE_2D,Mt,gt,Ut.width,Ut.height,0,Lt,ne,Ut.data);m.generateMipmaps=!1}else F?(vt&&e.texStorage2D(i.TEXTURE_2D,Gt,gt,bt.width,bt.height),$&&ge(m,bt,Lt,ne)):e.texImage2D(i.TEXTURE_2D,0,gt,bt.width,bt.height,0,Lt,ne,bt.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){F&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,gt,Ot[0].width,Ot[0].height,bt.depth);for(let Mt=0,pt=Ot.length;Mt<pt;Mt++)if(Ut=Ot[Mt],m.format!==Tn)if(Lt!==null)if(F){if($)if(m.layerUpdates.size>0){let Yt=Vc(Ut.width,Ut.height,m.format,m.type);for(let ve of m.layerUpdates){let T=Ut.data.subarray(ve*Yt/Ut.data.BYTES_PER_ELEMENT,(ve+1)*Yt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,ve,Ut.width,Ut.height,1,Lt,T)}m.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ut.width,Ut.height,bt.depth,Lt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,gt,Ut.width,Ut.height,bt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ut.width,Ut.height,bt.depth,Lt,ne,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,gt,Ut.width,Ut.height,bt.depth,0,Lt,ne,Ut.data)}else{F&&vt&&e.texStorage2D(i.TEXTURE_2D,Gt,gt,Ot[0].width,Ot[0].height);for(let Mt=0,pt=Ot.length;Mt<pt;Mt++)Ut=Ot[Mt],m.format!==Tn?Lt!==null?F?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,Lt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,gt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?$&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ut.width,Ut.height,Lt,ne,Ut.data):e.texImage2D(i.TEXTURE_2D,Mt,gt,Ut.width,Ut.height,0,Lt,ne,Ut.data)}else if(m.isDataArrayTexture)if(F){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,gt,bt.width,bt.height,bt.depth),$)if(m.layerUpdates.size>0){let Mt=Vc(bt.width,bt.height,m.format,m.type);for(let pt of m.layerUpdates){let Yt=bt.data.subarray(pt*Mt/bt.data.BYTES_PER_ELEMENT,(pt+1)*Mt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,bt.width,bt.height,1,Lt,ne,Yt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Lt,ne,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,bt.width,bt.height,bt.depth,0,Lt,ne,bt.data);else if(m.isData3DTexture)F?(vt&&e.texStorage3D(i.TEXTURE_3D,Gt,gt,bt.width,bt.height,bt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Lt,ne,bt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,bt.width,bt.height,bt.depth,0,Lt,ne,bt.data);else if(m.isFramebufferTexture){if(vt)if(F)e.texStorage2D(i.TEXTURE_2D,Gt,gt,bt.width,bt.height);else{let Mt=bt.width,pt=bt.height;for(let Yt=0;Yt<Gt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,gt,Mt,pt,0,Lt,ne,null),Mt>>=1,pt>>=1}}else if(Ot.length>0){if(F&&vt){let Mt=J(Ot[0]);e.texStorage2D(i.TEXTURE_2D,Gt,gt,Mt.width,Mt.height)}for(let Mt=0,pt=Ot.length;Mt<pt;Mt++)Ut=Ot[Mt],F?$&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Lt,ne,Ut):e.texImage2D(i.TEXTURE_2D,Mt,gt,Lt,ne,Ut);m.generateMipmaps=!1}else if(F){if(vt){let Mt=J(bt);e.texStorage2D(i.TEXTURE_2D,Gt,gt,Mt.width,Mt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,ne,bt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Lt,ne,bt);g(m)&&f(V),mt.__version=k.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function st(x,m,U){if(m.image.length!==6)return;let V=Zt(x,m),Q=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+U);let k=n.get(Q);if(Q.version!==k.__version||V===!0){e.activeTexture(i.TEXTURE0+U);let mt=Be.getPrimaries(Be.workingColorSpace),lt=m.colorSpace===wn?null:Be.getPrimaries(m.colorSpace),Tt=m.colorSpace===wn||mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let It=m.isCompressedTexture||m.image[0].isCompressedTexture,bt=m.image[0]&&m.image[0].isDataTexture,Lt=[];for(let pt=0;pt<6;pt++)!It&&!bt?Lt[pt]=S(m.image[pt],!0,s.maxCubemapSize):Lt[pt]=bt?m.image[pt].image:m.image[pt],Lt[pt]=Ge(m,Lt[pt]);let ne=Lt[0],gt=r.convert(m.format,m.colorSpace),Ut=r.convert(m.type),Ot=w(m.internalFormat,gt,Ut,m.colorSpace),F=m.isVideoTexture!==!0,vt=k.__version===void 0||V===!0,$=Q.dataReady,Gt=D(m,ne);qt(i.TEXTURE_CUBE_MAP,m);let Mt;if(It){F&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Ot,ne.width,ne.height);for(let pt=0;pt<6;pt++){Mt=Lt[pt].mipmaps;for(let Yt=0;Yt<Mt.length;Yt++){let ve=Mt[Yt];m.format!==Tn?gt!==null?F?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,ve.width,ve.height,gt,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,Ot,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,ve.width,ve.height,gt,Ut,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,Ot,ve.width,ve.height,0,gt,Ut,ve.data)}}}else{if(Mt=m.mipmaps,F&&vt){Mt.length>0&&Gt++;let pt=J(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){F?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Lt[pt].width,Lt[pt].height,gt,Ut,Lt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ot,Lt[pt].width,Lt[pt].height,0,gt,Ut,Lt[pt].data);for(let Yt=0;Yt<Mt.length;Yt++){let T=Mt[Yt].image[pt].image;F?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,T.width,T.height,gt,Ut,T.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,Ot,T.width,T.height,0,gt,Ut,T.data)}}else{F?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,gt,Ut,Lt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ot,gt,Ut,Lt[pt]);for(let Yt=0;Yt<Mt.length;Yt++){let ve=Mt[Yt];F?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,gt,Ut,ve.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,Ot,gt,Ut,ve.image[pt])}}}g(m)&&f(i.TEXTURE_CUBE_MAP),k.__version=Q.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function Rt(x,m,U,V,Q,k){let mt=r.convert(U.format,U.colorSpace),lt=r.convert(U.type),Tt=w(U.internalFormat,mt,lt,U.colorSpace),It=n.get(m),bt=n.get(U);if(bt.__renderTarget=m,!It.__hasExternalTextures){let Lt=Math.max(1,m.width>>k),ne=Math.max(1,m.height>>k);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,k,Tt,Lt,ne,m.depth,0,mt,lt,null):e.texImage2D(Q,k,Tt,Lt,ne,0,mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),Xt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Q,bt.__webglTexture,0,ue(m)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Q,bt.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(x,m,U){if(i.bindRenderbuffer(i.RENDERBUFFER,x),m.depthBuffer){let V=m.depthTexture,Q=V&&V.isDepthTexture?V.type:null,k=b(m.stencilBuffer,Q),mt=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ue(m);Xt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,k,m.width,m.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,k,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,k,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,x)}else{let V=m.textures;for(let Q=0;Q<V.length;Q++){let k=V[Q],mt=r.convert(k.format,k.colorSpace),lt=r.convert(k.type),Tt=w(k.internalFormat,mt,lt,k.colorSpace),It=ue(m);U&&Xt(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Tt,m.width,m.height):Xt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Tt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(x,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(m.depthTexture);V.__renderTarget=m,(!V.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),ct(m.depthTexture,0);let Q=V.__webglTexture,k=ue(m);if(m.depthTexture.format===Gs)Xt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(m.depthTexture.format===nr)Xt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function pe(x){let m=n.get(x),U=x.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==x.depthTexture){let V=x.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),V){let Q=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),m.__depthDisposeCallback=Q}m.__boundDepthTexture=V}if(x.depthTexture&&!m.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let V=x.texture.mipmaps;V&&V.length>0?Nt(m.__webglFramebuffer[0],x):Nt(m.__webglFramebuffer,x)}else if(U){m.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[V]),m.__webglDepthbuffer[V]===void 0)m.__webglDepthbuffer[V]=i.createRenderbuffer(),Ft(m.__webglDepthbuffer[V],x,!1);else{let Q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=m.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,k)}}else{let V=x.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Ft(m.__webglDepthbuffer,x,!1);else{let Q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,k)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(x,m,U){let V=n.get(x);m!==void 0&&Rt(V.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&pe(x)}function R(x){let m=x.texture,U=n.get(x),V=n.get(m);x.addEventListener("dispose",A);let Q=x.textures,k=x.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=m.version,a.memory.textures++),k){U.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer[lt]=[];for(let Tt=0;Tt<m.mipmaps.length;Tt++)U.__webglFramebuffer[lt][Tt]=i.createFramebuffer()}else U.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer=[];for(let lt=0;lt<m.mipmaps.length;lt++)U.__webglFramebuffer[lt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(mt)for(let lt=0,Tt=Q.length;lt<Tt;lt++){let It=n.get(Q[lt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(x.samples>0&&Xt(x)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let Tt=Q[lt];U.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[lt]);let It=r.convert(Tt.format,Tt.colorSpace),bt=r.convert(Tt.type),Lt=w(Tt.internalFormat,It,bt,Tt.colorSpace,x.isXRRenderTarget===!0),ne=ue(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,U.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(U.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),qt(i.TEXTURE_CUBE_MAP,m);for(let lt=0;lt<6;lt++)if(m.mipmaps&&m.mipmaps.length>0)for(let Tt=0;Tt<m.mipmaps.length;Tt++)Rt(U.__webglFramebuffer[lt][Tt],x,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt);else Rt(U.__webglFramebuffer[lt],x,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(m)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let lt=0,Tt=Q.length;lt<Tt;lt++){let It=Q[lt],bt=n.get(It),Lt=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(Lt=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,bt.__webglTexture),qt(Lt,It),Rt(U.__webglFramebuffer,x,It,i.COLOR_ATTACHMENT0+lt,Lt,0),g(It)&&f(Lt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(lt=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,V.__webglTexture),qt(lt,m),m.mipmaps&&m.mipmaps.length>0)for(let Tt=0;Tt<m.mipmaps.length;Tt++)Rt(U.__webglFramebuffer[Tt],x,m,i.COLOR_ATTACHMENT0,lt,Tt);else Rt(U.__webglFramebuffer,x,m,i.COLOR_ATTACHMENT0,lt,0);g(m)&&f(lt),e.unbindTexture()}x.depthBuffer&&pe(x)}function _e(x){let m=x.textures;for(let U=0,V=m.length;U<V;U++){let Q=m[U];if(g(Q)){let k=E(x),mt=n.get(Q).__webglTexture;e.bindTexture(k,mt),f(k),e.unbindTexture()}}}let ee=[],ae=[];function kt(x){if(x.samples>0){if(Xt(x)===!1){let m=x.textures,U=x.width,V=x.height,Q=i.COLOR_BUFFER_BIT,k=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(x),lt=m.length>1;if(lt)for(let It=0;It<m.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);let Tt=x.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let It=0;It<m.length;It++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[It]);let bt=n.get(m[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,U,V,0,0,U,V,Q,i.NEAREST),l===!0&&(ee.length=0,ae.length=0,ee.push(i.COLOR_ATTACHMENT0+It),x.depthBuffer&&x.resolveDepthBuffer===!1&&(ee.push(k),ae.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let It=0;It<m.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,mt.__webglColorRenderbuffer[It]);let bt=n.get(m[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){let m=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function ue(x){return Math.min(s.maxSamples,x.samples)}function Xt(x){let m=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function fe(x){let m=a.render.frame;u.get(x)!==m&&(u.set(x,m),x.update())}function Ge(x,m){let U=x.colorSpace,V=x.format,Q=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||U!==Ri&&U!==wn&&(Be.getTransfer(U)===qe?(V!==Tn||Q!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),m}function J(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=z,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Xt}function g0(i,t){function e(n,s=wn){let r,a=Be.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===tr)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Tn)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ir)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oo||n===co||n===lo||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===bo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===Eo||n===Ao||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x0=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:v0,fragmentShader:x0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,v=null,S=typeof XRWebGLBinding<"u",g=new Qc,f={},E=e.getContextAttributes(),w=null,b=null,D=[],P=[],A=new Ae,L=null,y=new Sn;y.viewport=new Pe;let _=new Sn;_.viewport=new Pe;let I=[y,_],z=new za,et=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=D[j];return st===void 0&&(st=new Js,D[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=D[j];return st===void 0&&(st=new Js,D[j]=st),st.getGripSpace()},this.getHand=function(j){let st=D[j];return st===void 0&&(st=new Js,D[j]=st),st.getHandSpace()};function ct(j){let st=P.indexOf(j.inputSource);if(st===-1)return;let Rt=D[st];Rt!==void 0&&(Rt.update(j.inputSource,j.frame,c||a),Rt.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ot);for(let j=0;j<D.length;j++){let st=P[j];st!==null&&(P[j]=null,D[j].disconnect(st))}et=null,nt=null,g.reset();for(let j in f)delete f[j];t.setRenderTarget(w),p=null,d=null,h=null,s=null,b=null,ge.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ot),E.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,Nt=null;E.depth&&(Nt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=E.stencil?nr:Gs,Ft=E.stencil?er:si);let pe={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new fn(d.textureWidth,d.textureHeight,{format:Tn,type:ii,depthTexture:new ps(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new fn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(j){for(let st=0;st<j.removed.length;st++){let Rt=j.removed[st],Ft=P.indexOf(Rt);Ft>=0&&(P[Ft]=null,D[Ft].disconnect(Rt))}for(let st=0;st<j.added.length;st++){let Rt=j.added[st],Ft=P.indexOf(Rt);if(Ft===-1){for(let pe=0;pe<D.length;pe++)if(pe>=P.length){P.push(Rt),Ft=pe;break}else if(P[pe]===null){P[pe]=Rt,Ft=pe;break}if(Ft===-1)break}let Nt=D[Ft];Nt&&Nt.connect(Rt)}}let Y=new H,ft=new H;function Pt(j,st,Rt){Y.setFromMatrixPosition(st.matrixWorld),ft.setFromMatrixPosition(Rt.matrixWorld);let Ft=Y.distanceTo(ft),Nt=st.projectionMatrix.elements,pe=Rt.projectionMatrix.elements,ie=Nt[14]/(Nt[10]-1),R=Nt[14]/(Nt[10]+1),_e=(Nt[9]+1)/Nt[5],ee=(Nt[9]-1)/Nt[5],ae=(Nt[8]-1)/Nt[0],kt=(pe[8]+1)/pe[0],ue=ie*ae,Xt=ie*kt,fe=Ft/(-ae+kt),Ge=fe*-ae;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ge),j.translateZ(fe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Nt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let J=ie+fe,x=R+fe,m=ue-Ge,U=Xt+(Ft-Ge),V=_e*R/x*J,Q=ee*R/x*J;j.projectionMatrix.makePerspective(m,U,V,Q,J,x),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function St(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,Rt=j.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),z.near=_.near=y.near=st,z.far=_.far=y.far=Rt,(et!==z.near||nt!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),et=z.near,nt=z.far),z.layers.mask=j.layers.mask|6,y.layers.mask=z.layers.mask&3,_.layers.mask=z.layers.mask&5;let Ft=j.parent,Nt=z.cameras;St(z,Ft);for(let pe=0;pe<Nt.length;pe++)St(Nt[pe],Ft);Nt.length===2?Pt(z,y,_):z.projectionMatrix.copy(y.projectionMatrix),qt(j,z,Ft)};function qt(j,st,Rt){Rt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(Rt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ya*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(j){return f[j]};let Zt=null;function Se(j,st){if(u=st.getViewerPose(c||a),v=st,u!==null){let Rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ft=!1;Rt.length!==z.cameras.length&&(z.cameras.length=0,Ft=!0);for(let R=0;R<Rt.length;R++){let _e=Rt[R],ee=null;if(p!==null)ee=p.getViewport(_e);else{let kt=h.getViewSubImage(d,_e);ee=kt.viewport,R===0&&(t.setRenderTargetTextures(b,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(b))}let ae=I[R];ae===void 0&&(ae=new Sn,ae.layers.enable(R),ae.viewport=new Pe,I[R]=ae),ae.matrix.fromArray(_e.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(_e.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ee.x,ee.y,ee.width,ee.height),R===0&&(z.matrix.copy(ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ft===!0&&z.cameras.push(ae)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let R=h.getDepthInformation(Rt[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(Nt&&Nt.includes("camera-access")&&S){t.state.unbindTexture(),h=n.getBinding();for(let R=0;R<Rt.length;R++){let _e=Rt[R].camera;if(_e){let ee=f[_e];ee||(ee=new Cr,f[_e]=ee);let ae=h.getCameraImage(_e);ee.sourceTexture=ae}}}}for(let Rt=0;Rt<D.length;Rt++){let Ft=P[Rt],Nt=D[Rt];Ft!==null&&Nt!==void 0&&Nt.update(Ft,st,c||a)}Zt&&Zt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),v=null}let ge=new qu;ge.setAnimationLoop(Se),this.setAnimationLoop=function(j){Zt=j},this.dispose=function(){}}},Ss=new Gn,_0=new Oe;function y0(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Fc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,w,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),S(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,E,w):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=t.get(f),w=E.envMap,b=E.envMapRotation;w&&(g.envMap.value=w,Ss.copy(b),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(Ss)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,E,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=w*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){let E=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let b=w.program;n.uniformBlockBinding(E,b)}function c(E,w){let b=s[E.id];b===void 0&&(v(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",g));let D=w.program;n.updateUBOMapping(E,D);let P=t.render.frame;r[E.id]!==P&&(d(E),r[E.id]=P)}function u(E){let w=h();E.__bindingPointIndex=w;let b=i.createBuffer(),D=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let w=s[E.id],b=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,A=b.length;P<A;P++){let L=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,_=L.length;y<_;y++){let I=L[y];if(p(I,P,y,D)===!0){let z=I.__offset,et=Array.isArray(I.value)?I.value:[I.value],nt=0;for(let ct=0;ct<et.length;ct++){let X=et[ct],ot=S(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+nt,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,nt),nt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,w,b,D){let P=E.value,A=w+"_"+b;if(D[A]===void 0)return typeof P=="number"||typeof P=="boolean"?D[A]=P:D[A]=P.clone(),!0;{let L=D[A];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return D[A]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function v(E){let w=E.uniforms,b=0,D=16;for(let A=0,L=w.length;A<L;A++){let y=Array.isArray(w[A])?w[A]:[w[A]];for(let _=0,I=y.length;_<I;_++){let z=y[_],et=Array.isArray(z.value)?z.value:[z.value];for(let nt=0,ct=et.length;nt<ct;nt++){let X=et[nt],ot=S(X),Y=b%D,ft=Y%ot.boundary,Pt=Y+ft;b+=ft,Pt!==0&&D-Pt<ot.storage&&(b+=D-Pt),z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=ot.storage}}}let P=b%D;return P>0&&(b+=D-P),E.__size=b,E.__cache={},this}function S(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function g(E){let w=E.target;w.removeEventListener("dispose",g);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Uo=class{constructor(t={}){let{canvas:e=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),S=new Int32Array(4),g=null,f=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,D=!1;this._outputColorSpace=Jn;let P=0,A=0,L=null,y=-1,_=null,I=new Pe,z=new Pe,et=null,nt=new Ve(0),ct=0,X=e.width,ot=e.height,Y=1,ft=null,Pt=null,St=new Pe(0,0,X,ot),qt=new Pe(0,0,X,ot),Zt=!1,Se=new wr,ge=!1,j=!1,st=new Oe,Rt=new H,Ft=new Pe,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ie(){return L===null?Y:1}let R=n;function _e(M,N){return e.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),R===null){let N="webgl2";if(R=_e(N,M),R===null)throw _e(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ee,ae,kt,ue,Xt,fe,Ge,J,x,m,U,V,Q,k,mt,lt,Tt,It,bt,Lt,ne,gt,Ut,Ot;function F(){ee=new zp(R),ee.init(),gt=new g0(R,ee),ae=new Lp(R,ee,t,gt),kt=new p0(R,ee),ae.reversedDepthBuffer&&d&&kt.buffers.depth.setReversed(!0),ue=new Hp(R),Xt=new e0,fe=new m0(R,ee,kt,Xt,ae,gt,ue),Ge=new Dp(b),J=new Bp(b),x=new Yh(R),Ut=new Pp(R,x),m=new Vp(R,x,ue,Ut),U=new Wp(R,m,x,ue),bt=new Gp(R,ae,fe),lt=new Up(Xt),V=new t0(b,Ge,J,ee,ae,Ut,lt),Q=new y0(b,Xt),k=new i0,mt=new l0(ee),It=new Rp(b,Ge,J,kt,U,p,l),Tt=new f0(b,U,ae),Ot=new M0(R,ue,ae,kt),Lt=new Ip(R,ee,ue),ne=new kp(R,ee,ue),ue.programs=V.programs,b.capabilities=ae,b.extensions=ee,b.properties=Xt,b.renderLists=k,b.shadowMap=Tt,b.state=kt,b.info=ue}F();let vt=new tl(b,R);this.xr=vt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M!==void 0&&(Y=M,this.setSize(X,ot,!1))},this.getSize=function(M){return M.set(X,ot)},this.setSize=function(M,N,it=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,ot=N,e.width=Math.floor(M*Y),e.height=Math.floor(N*Y),it===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(X*Y,ot*Y).floor()},this.setDrawingBufferSize=function(M,N,it){X=M,ot=N,Y=it,e.width=Math.floor(M*it),e.height=Math.floor(N*it),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(St)},this.setViewport=function(M,N,it,tt){M.isVector4?St.set(M.x,M.y,M.z,M.w):St.set(M,N,it,tt),kt.viewport(I.copy(St).multiplyScalar(Y).round())},this.getScissor=function(M){return M.copy(qt)},this.setScissor=function(M,N,it,tt){M.isVector4?qt.set(M.x,M.y,M.z,M.w):qt.set(M,N,it,tt),kt.scissor(z.copy(qt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(M){kt.setScissorTest(Zt=M)},this.setOpaqueSort=function(M){ft=M},this.setTransparentSort=function(M){Pt=M},this.getClearColor=function(M){return M.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,it=!0){let tt=0;if(M){let W=!1;if(L!==null){let Et=L.texture.format;W=Et===ir||Et===Qa||Et===Ka}if(W){let Et=L.texture.type,zt=Et===ii||Et===si||Et===Qs||Et===er||Et===Ja||Et===ja,Vt=It.getClearColor(),At=It.getClearAlpha(),Jt=Vt.r,te=Vt.g,jt=Vt.b;zt?(v[0]=Jt,v[1]=te,v[2]=jt,v[3]=At,R.clearBufferuiv(R.COLOR,0,v)):(S[0]=Jt,S[1]=te,S[2]=jt,S[3]=At,R.clearBufferiv(R.COLOR,0,S))}else tt|=R.COLOR_BUFFER_BIT}N&&(tt|=R.DEPTH_BUFFER_BIT),it&&(tt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),It.dispose(),k.dispose(),mt.dispose(),Xt.dispose(),Ge.dispose(),J.dispose(),U.dispose(),Ut.dispose(),Ot.dispose(),V.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",q),vt.removeEventListener("sessionend",K),ht.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let M=ue.autoReset,N=Tt.enabled,it=Tt.autoUpdate,tt=Tt.needsUpdate,W=Tt.type;F(),ue.autoReset=M,Tt.enabled=N,Tt.autoUpdate=it,Tt.needsUpdate=tt,Tt.type=W}function Mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function pt(M){let N=M.target;N.removeEventListener("dispose",pt),Yt(N)}function Yt(M){ve(M),Xt.remove(M)}function ve(M){let N=Xt.get(M).programs;N!==void 0&&(N.forEach(function(it){V.releaseProgram(it)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,it,tt,W,Et){N===null&&(N=Nt);let zt=W.isMesh&&W.matrixWorld.determinant()<0,Vt=xe(M,N,it,tt,W);kt.setMaterial(tt,zt);let At=it.index,Jt=1;if(tt.wireframe===!0){if(At=m.getWireframeAttribute(it),At===void 0)return;Jt=2}let te=it.drawRange,jt=it.attributes.position,be=te.start*Jt,Ne=(te.start+te.count)*Jt;Et!==null&&(be=Math.max(be,Et.start*Jt),Ne=Math.min(Ne,(Et.start+Et.count)*Jt)),At!==null?(be=Math.max(be,0),Ne=Math.min(Ne,At.count)):jt!=null&&(be=Math.max(be,0),Ne=Math.min(Ne,jt.count));let Ze=Ne-be;if(Ze<0||Ze===1/0)return;Ut.setup(W,tt,Vt,it,At);let He,Wt=Lt;if(At!==null&&(He=x.get(At),Wt=ne,Wt.setIndex(He)),W.isMesh)tt.wireframe===!0?(kt.setLineWidth(tt.wireframeLinewidth*ie()),Wt.setMode(R.LINES)):Wt.setMode(R.TRIANGLES);else if(W.isLine){let Kt=tt.linewidth;Kt===void 0&&(Kt=1),kt.setLineWidth(Kt*ie()),W.isLineSegments?Wt.setMode(R.LINES):W.isLineLoop?Wt.setMode(R.LINE_LOOP):Wt.setMode(R.LINE_STRIP)}else W.isPoints?Wt.setMode(R.POINTS):W.isSprite&&Wt.setMode(R.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Wt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Kt=W._multiDrawStarts,_t=W._multiDrawCounts,Bt=W._multiDrawCount,ye=At?x.get(At).bytesPerElement:1,We=Xt.get(tt).currentProgram.getUniforms();for(let $e=0;$e<Bt;$e++)We.setValue(R,"_gl_DrawID",$e),Wt.render(Kt[$e]/ye,_t[$e])}else if(W.isInstancedMesh)Wt.renderInstances(be,Ze,W.count);else if(it.isInstancedBufferGeometry){let Kt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,_t=Math.min(it.instanceCount,Kt);Wt.renderInstances(be,Ze,_t)}else Wt.render(be,Ze)};function T(M,N,it){M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=Pn,M.needsUpdate=!0,Dt(M,N,it),M.side=Ci,M.needsUpdate=!0,Dt(M,N,it),M.side=mn):Dt(M,N,it)}this.compile=function(M,N,it=null){it===null&&(it=M),f=mt.get(it),f.init(N),w.push(f),it.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),M!==it&&M.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let tt=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Et=W.material;if(Et)if(Array.isArray(Et))for(let zt=0;zt<Et.length;zt++){let Vt=Et[zt];T(Vt,it,W),tt.add(Vt)}else T(Et,it,W),tt.add(Et)}),f=w.pop(),tt},this.compileAsync=function(M,N,it=null){let tt=this.compile(M,N,it);return new Promise(W=>{function Et(){if(tt.forEach(function(zt){Xt.get(zt).currentProgram.isReady()&&tt.delete(zt)}),tt.size===0){W(M);return}setTimeout(Et,10)}ee.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let B=null;function G(M){B&&B(M)}function q(){ht.stop()}function K(){ht.start()}let ht=new qu;ht.setAnimationLoop(G),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(M){B=M,vt.setAnimationLoop(M),M===null?ht.stop():ht.start()},vt.addEventListener("sessionstart",q),vt.addEventListener("sessionend",K),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(N),N=vt.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,N,L),f=mt.get(M,w.length),f.init(N),w.push(f),st.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Se.setFromProjectionMatrix(st,ci,N.reversedDepth),j=this.localClippingEnabled,ge=lt.init(this.clippingPlanes,j),g=k.get(M,E.length),g.init(),E.push(g),vt.enabled===!0&&vt.isPresenting===!0){let Et=b.xr.getDepthSensingMesh();Et!==null&&at(Et,N,-1/0,b.sortObjects)}at(M,N,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ft,Pt),pe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,pe&&It.addToRenderList(g,M),this.info.render.frame++,ge===!0&&lt.beginShadows();let it=f.state.shadowsArray;Tt.render(it,M,N),ge===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=g.opaque,W=g.transmissive;if(f.setupLights(),N.isArrayCamera){let Et=N.cameras;if(W.length>0)for(let zt=0,Vt=Et.length;zt<Vt;zt++){let At=Et[zt];wt(tt,W,M,At)}pe&&It.render(M);for(let zt=0,Vt=Et.length;zt<Vt;zt++){let At=Et[zt];ut(g,M,At,At.viewport)}}else W.length>0&&wt(tt,W,M,N),pe&&It.render(M),ut(g,M,N);L!==null&&A===0&&(fe.updateMultisampleRenderTarget(L),fe.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(b,M,N),Ut.resetDefaultState(),y=-1,_=null,w.pop(),w.length>0?(f=w[w.length-1],ge===!0&&lt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function at(M,N,it,tt){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)it=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Se.intersectsSprite(M)){tt&&Ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(st);let zt=U.update(M),Vt=M.material;Vt.visible&&g.push(M,zt,Vt,it,Ft.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Se.intersectsObject(M))){let zt=U.update(M),Vt=M.material;if(tt&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ft.copy(M.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ft.copy(zt.boundingSphere.center)),Ft.applyMatrix4(M.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){let At=zt.groups;for(let Jt=0,te=At.length;Jt<te;Jt++){let jt=At[Jt],be=Vt[jt.materialIndex];be&&be.visible&&g.push(M,zt,be,it,Ft.z,jt)}}else Vt.visible&&g.push(M,zt,Vt,it,Ft.z,null)}}let Et=M.children;for(let zt=0,Vt=Et.length;zt<Vt;zt++)at(Et[zt],N,it,tt)}function ut(M,N,it,tt){let W=M.opaque,Et=M.transmissive,zt=M.transparent;f.setupLightsView(it),ge===!0&&lt.setGlobalState(b.clippingPlanes,it),tt&&kt.viewport(I.copy(tt)),W.length>0&&xt(W,N,it),Et.length>0&&xt(Et,N,it),zt.length>0&&xt(zt,N,it),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function wt(M,N,it,tt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[tt.id]===void 0&&(f.state.transmissionRenderTarget[tt.id]=new fn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Ki:ii,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let Et=f.state.transmissionRenderTarget[tt.id],zt=tt.viewport||I;Et.setSize(zt.z*b.transmissionResolutionScale,zt.w*b.transmissionResolutionScale);let Vt=b.getRenderTarget(),At=b.getActiveCubeFace(),Jt=b.getActiveMipmapLevel();b.setRenderTarget(Et),b.getClearColor(nt),ct=b.getClearAlpha(),ct<1&&b.setClearColor(16777215,.5),b.clear(),pe&&It.render(it);let te=b.toneMapping;b.toneMapping=ui;let jt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),f.setupLightsView(tt),ge===!0&&lt.setGlobalState(b.clippingPlanes,tt),xt(M,it,tt),fe.updateMultisampleRenderTarget(Et),fe.updateRenderTargetMipmap(Et),ee.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ne=0,Ze=N.length;Ne<Ze;Ne++){let He=N[Ne],Wt=He.object,Kt=He.geometry,_t=He.material,Bt=He.group;if(_t.side===mn&&Wt.layers.test(tt.layers)){let ye=_t.side;_t.side=Pn,_t.needsUpdate=!0,dt(Wt,it,tt,Kt,_t,Bt),_t.side=ye,_t.needsUpdate=!0,be=!0}}be===!0&&(fe.updateMultisampleRenderTarget(Et),fe.updateRenderTargetMipmap(Et))}b.setRenderTarget(Vt,At,Jt),b.setClearColor(nt,ct),jt!==void 0&&(tt.viewport=jt),b.toneMapping=te}function xt(M,N,it){let tt=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Et=M.length;W<Et;W++){let zt=M[W],Vt=zt.object,At=zt.geometry,Jt=zt.group,te=zt.material;te.allowOverride===!0&&tt!==null&&(te=tt),Vt.layers.test(it.layers)&&dt(Vt,N,it,At,te,Jt)}}function dt(M,N,it,tt,W,Et){M.onBeforeRender(b,N,it,tt,W,Et),M.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(b,N,it,tt,M,Et),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,b.renderBufferDirect(it,N,tt,W,M,Et),W.side=Ci,W.needsUpdate=!0,b.renderBufferDirect(it,N,tt,W,M,Et),W.side=mn):b.renderBufferDirect(it,N,tt,W,M,Et),M.onAfterRender(b,N,it,tt,W,Et)}function Dt(M,N,it){N.isScene!==!0&&(N=Nt);let tt=Xt.get(M),W=f.state.lights,Et=f.state.shadowsArray,zt=W.state.version,Vt=V.getParameters(M,W.state,Et,N,it),At=V.getProgramCacheKey(Vt),Jt=tt.programs;tt.environment=M.isMeshStandardMaterial?N.environment:null,tt.fog=N.fog,tt.envMap=(M.isMeshStandardMaterial?J:Ge).get(M.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Jt===void 0&&(M.addEventListener("dispose",pt),Jt=new Map,tt.programs=Jt);let te=Jt.get(At);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===zt)return se(M,Vt),te}else Vt.uniforms=V.getUniforms(M),M.onBeforeCompile(Vt,b),te=V.acquireProgram(Vt,At),Jt.set(At,te),tt.uniforms=Vt.uniforms;let jt=tt.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(jt.clippingPlanes=lt.uniform),se(M,Vt),tt.needsLights=he(M),tt.lightsStateVersion=zt,tt.needsLights&&(jt.ambientLightColor.value=W.state.ambient,jt.lightProbe.value=W.state.probe,jt.directionalLights.value=W.state.directional,jt.directionalLightShadows.value=W.state.directionalShadow,jt.spotLights.value=W.state.spot,jt.spotLightShadows.value=W.state.spotShadow,jt.rectAreaLights.value=W.state.rectArea,jt.ltc_1.value=W.state.rectAreaLTC1,jt.ltc_2.value=W.state.rectAreaLTC2,jt.pointLights.value=W.state.point,jt.pointLightShadows.value=W.state.pointShadow,jt.hemisphereLights.value=W.state.hemi,jt.directionalShadowMap.value=W.state.directionalShadowMap,jt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,jt.spotShadowMap.value=W.state.spotShadowMap,jt.spotLightMatrix.value=W.state.spotLightMatrix,jt.spotLightMap.value=W.state.spotLightMap,jt.pointShadowMap.value=W.state.pointShadowMap,jt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function $t(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=ar.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function se(M,N){let it=Xt.get(M);it.outputColorSpace=N.outputColorSpace,it.batching=N.batching,it.batchingColor=N.batchingColor,it.instancing=N.instancing,it.instancingColor=N.instancingColor,it.instancingMorph=N.instancingMorph,it.skinning=N.skinning,it.morphTargets=N.morphTargets,it.morphNormals=N.morphNormals,it.morphColors=N.morphColors,it.morphTargetsCount=N.morphTargetsCount,it.numClippingPlanes=N.numClippingPlanes,it.numIntersection=N.numClipIntersection,it.vertexAlphas=N.vertexAlphas,it.vertexTangents=N.vertexTangents,it.toneMapping=N.toneMapping}function xe(M,N,it,tt,W){N.isScene!==!0&&(N=Nt),fe.resetTextureUnits();let Et=N.fog,zt=tt.isMeshStandardMaterial?N.environment:null,Vt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ri,At=(tt.isMeshStandardMaterial?J:Ge).get(tt.envMap||zt),Jt=tt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,te=!!it.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!it.morphAttributes.position,be=!!it.morphAttributes.normal,Ne=!!it.morphAttributes.color,Ze=ui;tt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ze=b.toneMapping);let He=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Wt=He!==void 0?He.length:0,Kt=Xt.get(tt),_t=f.state.lights;if(ge===!0&&(j===!0||M!==_)){let dn=M===_&&tt.id===y;lt.setState(tt,M,dn)}let Bt=!1;tt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==_t.state.version||Kt.outputColorSpace!==Vt||W.isBatchedMesh&&Kt.batching===!1||!W.isBatchedMesh&&Kt.batching===!0||W.isBatchedMesh&&Kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Kt.instancing===!1||!W.isInstancedMesh&&Kt.instancing===!0||W.isSkinnedMesh&&Kt.skinning===!1||!W.isSkinnedMesh&&Kt.skinning===!0||W.isInstancedMesh&&Kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Kt.instancingMorph===!1&&W.morphTexture!==null||Kt.envMap!==At||tt.fog===!0&&Kt.fog!==Et||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==lt.numPlanes||Kt.numIntersection!==lt.numIntersection)||Kt.vertexAlphas!==Jt||Kt.vertexTangents!==te||Kt.morphTargets!==jt||Kt.morphNormals!==be||Kt.morphColors!==Ne||Kt.toneMapping!==Ze||Kt.morphTargetsCount!==Wt)&&(Bt=!0):(Bt=!0,Kt.__version=tt.version);let ye=Kt.currentProgram;Bt===!0&&(ye=Dt(tt,N,W));let We=!1,$e=!1,Yn=!1,Xe=ye.getUniforms(),Bn=Kt.uniforms;if(kt.useProgram(ye.program)&&(We=!0,$e=!0,Yn=!0),tt.id!==y&&(y=tt.id,$e=!0),We||_!==M){kt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Xe.setValue(R,"projectionMatrix",M.projectionMatrix),Xe.setValue(R,"viewMatrix",M.matrixWorldInverse);let _n=Xe.map.cameraPosition;_n!==void 0&&_n.setValue(R,Rt.setFromMatrixPosition(M.matrixWorld)),ae.logarithmicDepthBuffer&&Xe.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Xe.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,$e=!0,Yn=!0)}if(W.isSkinnedMesh){Xe.setOptional(R,W,"bindMatrix"),Xe.setOptional(R,W,"bindMatrixInverse");let dn=W.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Xe.setValue(R,"boneTexture",dn.boneTexture,fe))}W.isBatchedMesh&&(Xe.setOptional(R,W,"batchingTexture"),Xe.setValue(R,"batchingTexture",W._matricesTexture,fe),Xe.setOptional(R,W,"batchingIdTexture"),Xe.setValue(R,"batchingIdTexture",W._indirectTexture,fe),Xe.setOptional(R,W,"batchingColorTexture"),W._colorsTexture!==null&&Xe.setValue(R,"batchingColorTexture",W._colorsTexture,fe));let Qe=it.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&bt.update(W,it,ye),($e||Kt.receiveShadow!==W.receiveShadow)&&(Kt.receiveShadow=W.receiveShadow,Xe.setValue(R,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Bn.envMap.value=At,Bn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&N.environment!==null&&(Bn.envMapIntensity.value=N.environmentIntensity),$e&&(Xe.setValue(R,"toneMappingExposure",b.toneMappingExposure),Kt.needsLights&&De(Bn,Yn),Et&&tt.fog===!0&&Q.refreshFogUniforms(Bn,Et),Q.refreshMaterialUniforms(Bn,tt,Y,ot,f.state.transmissionRenderTarget[M.id]),ar.upload(R,$t(Kt),Bn,fe)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ar.upload(R,$t(Kt),Bn,fe),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Xe.setValue(R,"center",W.center),Xe.setValue(R,"modelViewMatrix",W.modelViewMatrix),Xe.setValue(R,"normalMatrix",W.normalMatrix),Xe.setValue(R,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let dn=tt.uniformsGroups;for(let _n=0,ur=dn.length;_n<ur;_n++){let _i=dn[_n];Ot.update(_i,ye),Ot.bind(_i,ye)}}return ye}function De(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function he(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,N,it){let tt=Xt.get(M);tt.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Xt.get(M.texture).__webglTexture=N,Xt.get(M.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:it,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let it=Xt.get(M);it.__webglFramebuffer=N,it.__useDefaultFramebuffer=N===void 0};let un=R.createFramebuffer();this.setRenderTarget=function(M,N=0,it=0){L=M,P=N,A=it;let tt=!0,W=null,Et=!1,zt=!1;if(M){let At=Xt.get(M);if(At.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(R.FRAMEBUFFER,null),tt=!1;else if(At.__webglFramebuffer===void 0)fe.setupRenderTarget(M);else if(At.__hasExternalTextures)fe.rebindTextures(M,Xt.get(M.texture).__webglTexture,Xt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let jt=M.depthTexture;if(At.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(M.width!==jt.image.width||M.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(M)}}let Jt=M.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(zt=!0);let te=Xt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(te[N])?W=te[N][it]:W=te[N],Et=!0):M.samples>0&&fe.useMultisampledRTT(M)===!1?W=Xt.get(M).__webglMultisampledFramebuffer:Array.isArray(te)?W=te[it]:W=te,I.copy(M.viewport),z.copy(M.scissor),et=M.scissorTest}else I.copy(St).multiplyScalar(Y).floor(),z.copy(qt).multiplyScalar(Y).floor(),et=Zt;if(it!==0&&(W=un),kt.bindFramebuffer(R.FRAMEBUFFER,W)&&tt&&kt.drawBuffers(M,W),kt.viewport(I),kt.scissor(z),kt.setScissorTest(et),Et){let At=Xt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,At.__webglTexture,it)}else if(zt){let At=N;for(let Jt=0;Jt<M.textures.length;Jt++){let te=Xt.get(M.textures[Jt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Jt,te.__webglTexture,it,At)}}else if(M!==null&&it!==0){let At=Xt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,At.__webglTexture,it)}y=-1},this.readRenderTargetPixels=function(M,N,it,tt,W,Et,zt,Vt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&zt!==void 0&&(At=At[zt]),At){kt.bindFramebuffer(R.FRAMEBUFFER,At);try{let Jt=M.textures[Vt],te=Jt.format,jt=Jt.type;if(!ae.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-tt&&it>=0&&it<=M.height-W&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Vt),R.readPixels(N,it,tt,W,gt.convert(te),gt.convert(jt),Et))}finally{let Jt=L!==null?Xt.get(L).__webglFramebuffer:null;kt.bindFramebuffer(R.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(M,N,it,tt,W,Et,zt,Vt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&zt!==void 0&&(At=At[zt]),At)if(N>=0&&N<=M.width-tt&&it>=0&&it<=M.height-W){kt.bindFramebuffer(R.FRAMEBUFFER,At);let Jt=M.textures[Vt],te=Jt.format,jt=Jt.type;if(!ae.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.bufferData(R.PIXEL_PACK_BUFFER,Et.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Vt),R.readPixels(N,it,tt,W,gt.convert(te),gt.convert(jt),0);let Ne=L!==null?Xt.get(L).__webglFramebuffer:null;kt.bindFramebuffer(R.FRAMEBUFFER,Ne);let Ze=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await xu(R,Ze,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Et),R.deleteBuffer(be),R.deleteSync(Ze),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,it=0){let tt=Math.pow(2,-it),W=Math.floor(M.image.width*tt),Et=Math.floor(M.image.height*tt),zt=N!==null?N.x:0,Vt=N!==null?N.y:0;fe.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,it,0,0,zt,Vt,W,Et),kt.unbindTexture()};let en=R.createFramebuffer(),nn=R.createFramebuffer();this.copyTextureToTexture=function(M,N,it=null,tt=null,W=0,Et=null){Et===null&&(W!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=W,W=0):Et=0);let zt,Vt,At,Jt,te,jt,be,Ne,Ze,He=M.isCompressedTexture?M.mipmaps[Et]:M.image;if(it!==null)zt=it.max.x-it.min.x,Vt=it.max.y-it.min.y,At=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,te=it.min.y,jt=it.isBox3?it.min.z:0;else{let Qe=Math.pow(2,-W);zt=Math.floor(He.width*Qe),Vt=Math.floor(He.height*Qe),M.isDataArrayTexture?At=He.depth:M.isData3DTexture?At=Math.floor(He.depth*Qe):At=1,Jt=0,te=0,jt=0}tt!==null?(be=tt.x,Ne=tt.y,Ze=tt.z):(be=0,Ne=0,Ze=0);let Wt=gt.convert(N.format),Kt=gt.convert(N.type),_t;N.isData3DTexture?(fe.setTexture3D(N,0),_t=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(fe.setTexture2DArray(N,0),_t=R.TEXTURE_2D_ARRAY):(fe.setTexture2D(N,0),_t=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Bt=R.getParameter(R.UNPACK_ROW_LENGTH),ye=R.getParameter(R.UNPACK_IMAGE_HEIGHT),We=R.getParameter(R.UNPACK_SKIP_PIXELS),$e=R.getParameter(R.UNPACK_SKIP_ROWS),Yn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,He.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,He.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,te),R.pixelStorei(R.UNPACK_SKIP_IMAGES,jt);let Xe=M.isDataArrayTexture||M.isData3DTexture,Bn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let Qe=Xt.get(M),dn=Xt.get(N),_n=Xt.get(Qe.__renderTarget),ur=Xt.get(dn.__renderTarget);kt.bindFramebuffer(R.READ_FRAMEBUFFER,_n.__webglFramebuffer),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let _i=0;_i<At;_i++)Xe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.get(M).__webglTexture,W,jt+_i),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.get(N).__webglTexture,Et,Ze+_i)),R.blitFramebuffer(Jt,te,zt,Vt,be,Ne,zt,Vt,R.DEPTH_BUFFER_BIT,R.NEAREST);kt.bindFramebuffer(R.READ_FRAMEBUFFER,null),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Xt.has(M)){let Qe=Xt.get(M),dn=Xt.get(N);kt.bindFramebuffer(R.READ_FRAMEBUFFER,en),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,nn);for(let _n=0;_n<At;_n++)Xe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qe.__webglTexture,W,jt+_n):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qe.__webglTexture,W),Bn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,Et,Ze+_n):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,Et),W!==0?R.blitFramebuffer(Jt,te,zt,Vt,be,Ne,zt,Vt,R.COLOR_BUFFER_BIT,R.NEAREST):Bn?R.copyTexSubImage3D(_t,Et,be,Ne,Ze+_n,Jt,te,zt,Vt):R.copyTexSubImage2D(_t,Et,be,Ne,Jt,te,zt,Vt);kt.bindFramebuffer(R.READ_FRAMEBUFFER,null),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Bn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(_t,Et,be,Ne,Ze,zt,Vt,At,Wt,Kt,He.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(_t,Et,be,Ne,Ze,zt,Vt,At,Wt,He.data):R.texSubImage3D(_t,Et,be,Ne,Ze,zt,Vt,At,Wt,Kt,He):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Et,be,Ne,zt,Vt,Wt,Kt,He.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Et,be,Ne,He.width,He.height,Wt,He.data):R.texSubImage2D(R.TEXTURE_2D,Et,be,Ne,zt,Vt,Wt,Kt,He);R.pixelStorei(R.UNPACK_ROW_LENGTH,Bt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,$e),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Yn),Et===0&&N.generateMipmaps&&R.generateMipmap(_t),kt.unbindTexture()},this.initRenderTarget=function(M){Xt.get(M).__webglFramebuffer===void 0&&fe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?fe.setTextureCube(M,0):M.isData3DTexture?fe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?fe.setTexture2DArray(M,0):fe.setTexture2D(M,0),kt.unbindTexture()},this.resetState=function(){P=0,A=0,L=null,kt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Ju="data:image/jpeg;base64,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";var xn=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.28+n3(p*4.3+3.)*.17;}
vec3 tone(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`,ju=`
uniform float uT;
float box(vec2 p,vec2 b,float s){vec2 d=abs(p)-b;return smoothstep(s,-s,max(d.x,d.y));}
float screen(vec2 q){ // un "plano" distinto cada tres segundos, reflejado en la cornea
 float k=floor(uT/3.2),s=h31(vec3(k,2.,5.));float hor=-.25+.4*s+.14*sin(q.x*3.+k*4.+uT*.15)+.06*sin(q.x*9.+k);
 float sky=.55+.5*q.y;float sun=smoothstep(.34,.1,length(q-vec2(sin(k*7.)*.6,.35)));
 return mix(.16+.1*s,sky+sun*.9,smoothstep(-.03,.03,q.y-hor));}
float env(vec3 r){float o=0.;
 vec3 d=normalize(vec3(-.50,.50,.70));float c=dot(r,d);
 if(c>0.){vec3 ux=normalize(cross(vec3(0,1,0),d)),uy=cross(d,ux);vec2 q=vec2(dot(r,ux),dot(r,uy))/c/vec2(.50,.285);
  o+=box(q,vec2(1.),.05)*screen(q)*2.2;}
 o+=smoothstep(.975,.995,dot(r,normalize(vec3(.75,-.25,.6))))*.5;
 o+=pow(max(r.y*.5+.5,0.),4.)*.05;return o;}
`,nl=`uniform sampler2D uScan;vec3 scan(vec2 p,float l){if(p.y>.08)p.y=.08+.15*(1.-exp(-(p.y-.08)/.15));p*=mix(1.,.86,smoothstep(.9,1.4,abs(p.x)));return textureLod(uScan,vec2(.5)+p/3.01,l).rgb;}
uniform float uSide;float aq(float x){return pow(clamp(1.-pow(abs(x)/1.33,2.3),0.,1.),.8);}
float shade(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);float u=.415*q-p.y,l=p.y+.52*q;return mix(.22,1.,smoothstep(-.08,.34,u))*mix(.62,1.,smoothstep(-.05,.14,l))*mix(.60,1.,smoothstep(1.34,.60,abs(p.x)));}
float fuera(vec3 w){vec2 p=w.xy-vec2(uSide>0.?5.365:0.,uSide>0.?-.08:0.);float q=aq(p.x);return max(p.y-.395*q,-.49*q-p.y);}`;function Ku(i){let t=new Ui().load(Ju);t.colorSpace=wn,t.generateMipmaps=!0,t.minFilter=In,t.anisotropy=4;let e={uScan:{value:t},uT:{value:0},uPupil:{value:.16},uNear:{value:0},uFade:{value:1},uLight:{value:1},uL:{value:new H(-.6,.4,.7)},uSide:{value:0}},n={...e,uSide:{value:1},uPupil:{value:.16},uNear:{value:0}},s=new js(1,i?96:64,i?64:40,0,Math.PI*2,Math.asin(.485),Math.PI*.5);s.rotateX(Math.PI/2);{let E=s.attributes.position,w=s.attributes.normal;for(let b=0;b<E.count;b++){let D=E.getX(b),P=E.getY(b),A=E.getZ(b),L=Math.abs(D),y=Math.min(1,Math.max(0,(L-.5)/.45)),_=y*y*(3-2*y),I=D*(1+.44*_);E.setX(b,I),E.setZ(b,A*(1-_)+(.86-.62*(Math.abs(I)-.5))*_);let z=w.getX(b)*(1-.45*_),et=w.getY(b),nt=w.getZ(b)+.5*_,ct=Math.hypot(z,et,nt);w.setXYZ(b,z/ct,et/ct,nt/ct)}}let r=i?384:220,a=i?56:34,o=[],l=[];for(let E=0;E<=a;E++)for(let w=0;w<=r;w++)o.push(w/r*Math.PI*2,E/a,0);for(let E=0;E<a;E++)for(let w=0;w<r;w++){let b=E*(r+1)+w,D=b+r+1;l.push(b,D,b+1,D,D+1,b+1)}let c=new ln;c.setAttribute("position",new Te(o,3)),c.setIndex(l);let u=`uniform float uPupil;
 float fib(float a,float v){vec3 d=vec3(cos(a),sin(a),0.);
  float w=n3(vec3(d.xy*5.,v*2.5))*.20;float a2=a+w*.5;vec3 e=vec3(cos(a2),sin(a2),0.);
  float f=n3(vec3(e.xy*13.,v*1.8))*.34+n3(vec3(e.xy*41.,v*2.6+4.))*.36+n3(vec3(e.xy*97.,v*4.+8.))*.30;
  float cr=n3(vec3(d.xy*6.,v*4.+11.));f-=.13*smoothstep(.60,.80,cr)*smoothstep(.2,.4,v)*smoothstep(.95,.6,v);
  float zz=.27+.07*(n3(vec3(d.xy*9.,3.))-.5)*2.;f+=.34*exp(-pow((v-zz)/.055,2.));return f;}`,h=new js(.65,64,32,0,Math.PI*2,0,Math.asin(.5/.65));h.rotateX(Math.PI/2),h.translate(0,0,.447);let d="varying vec3 vP,vW,vN;void main(){vP=position;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",p=E=>{let w=new Fn,b=(A,L,y={})=>new ke({uniforms:E,vertexShader:A,fragmentShader:L,...y});w.add(new Le(s,b(d,`varying vec3 vP,vW,vN;uniform float uLight;uniform vec3 uL;${xn}${nl}${ju}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float r=length(vP.xy);
  vec3 q=vP*4.2+1.3*(vec3(n3(vP*6.),n3(vP*6.+9.),n3(vP*6.+20.))-.5);float v=smoothstep(.93,1.,1.-abs(n3(q)*2.-1.))*smoothstep(.55,1.,r);
  vec3 o=mix(scan(vP.xy+vec2(0.,0.),1.2),scan(vP.xy,3.2),.45);o*=1.-v*vec3(.01,.035,.035);o*=.965+.07*fbm(vP*22.);o*=mix(.62,1.,smoothstep(.470,.60,r));gl_FragColor=vec4(o,1.);}`)));let D=new Le(c,b(`varying float vA,vV;varying vec3 vW;${xn}${u}void main(){vA=position.x;vV=position.y;
  float r=mix(uPupil,.50,vV);float h=fib(vA,vV);float z=.795+.065*vV*vV+(h-.5)*.030*smoothstep(1.,.8,vV)-.03*smoothstep(.06,0.,vV);vec4 w=modelMatrix*vec4(cos(vA)*r,sin(vA)*r,z,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying float vA,vV;varying vec3 vW;uniform float uNear,uLight;uniform vec3 uL;${xn}${u}${nl}void main(){
  float e=.010,f=fib(vA,vV),fa=fib(vA+e,vV)-f,fv=fib(vA,vV+.02)-f;vec2 t=vec2(-sin(vA),cos(vA)),r=vec2(cos(vA),sin(vA)),L=normalize(vec2(-.5,.6));
  vec3 low=scan(r*mix(.17,.505,vV)-vec2(0.,.035),3.6);float lu=dot(low,vec3(.3,.59,.11));low*=mix(1.,.42/max(lu,.05),smoothstep(.30,.62,lu)*.85);low=max(low,vec3(.085,.066,.056));
  float sl=-(dot(t,L)*fa*3.+dot(r,L)*fv*1.1);float g=smoothstep(.16,.95,f);float det=mix(.16,1.,smoothstep(13.,4.2,length(cameraPosition-vW)));vec3 o=low*mix(.97,.50+.98*g+sl*1.15,det);o=mix(o,o*vec3(1.16,.98,.80),g*.6*det);
  o*=mix(.35,1.,smoothstep(0.,.14,vV))*mix(.55,1.,smoothstep(1.,.80,vV));o=max(o,0.)*uLight;
  o+=vec3(1.,.60,.28)*uNear*(.62*exp(-vV*5.)*(.35+f)+.10*smoothstep(.55,.9,f));gl_FragColor=vec4(min(o,1.),1.);}`,{side:mn}));D.frustumCulled=!1,w.add(D);let P=new Le(h,b(d,`varying vec3 vP,vW,vN;uniform float uFade;${xn}${nl}${ju}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float fr=(.22+.7*pow(1.-max(dot(N,V),0.),4.))*.30;
  float o=env(reflect(-V,N))*fr*smoothstep(.06,-.10,fuera(vW))*uFade;gl_FragColor=vec4(vec3(1.,.95,.88)*o,1.);}`,{transparent:!0,blending:Ir,depthWrite:!1}));return P.renderOrder=1,w.add(P),w},v=p(e),S=p(n),g=new Le(new ms(.5,24),new ds({color:0}));g.position.z=.72,S.add(g),S.position.set(5.365,-.08,0);let f=new Fn;return f.add(v,S),{root:f,a:v,b:S,U:e,U2:n}}function Qu(i,t){let e={type:Ki,format:Tn,minFilter:cn,magFilter:cn},n=new fn(4,4,{...e,count:2,samples:i?4:0,depthBuffer:!0});n.depthTexture=new ps(4,4,si),n.depthTexture.minFilter=n.depthTexture.magFilter=bn;let s=new fn(4,4,{depthBuffer:!1,minFilter:cn,magFilter:cn}),r=new fn(4,4,{...e,depthBuffer:!1,generateMipmaps:!0,minFilter:In}),a=new Ii,o=new fi,l=new Le(new ni(2,2));l.frustumCulled=!1,o.add(l);let c={...t,tA:{value:n.textures[0]},tB:{value:n.textures[1]},tD:{value:n.depthTexture},tO:{value:s.texture},tC:{value:r.texture},uPI:{value:new Oe},uPr:{value:new Oe},uVw:{value:new Oe},uL:{value:[]},uR:{value:new Ae},uT:{value:0},uMb:{value:0},uDim:{value:1},uAir:{value:1},uZ:{value:new Pe},uF:{value:[0,1,2,3].map(()=>new Pe)},uFz:{value:new Pe},uEx:{value:1},uIn:{value:0}},u=0,h=0,d=new H,p=new H,v="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",S=`varying vec2 v;uniform sampler2D tA,tB,tO,tC;uniform highp sampler2D tD;uniform mat4 uPI,uPr,uVw;uniform vec4 uL[6];uniform vec4 uZ;uniform vec2 uR;uniform float uT,uMb,uDim,uAir,uSa;uniform vec3 TU,uAi,uSh,uHi;
  vec3 pos(vec2 u){vec4 p=uPI*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,g=(y,_=v)=>new ke({uniforms:c,vertexShader:_,fragmentShader:S+y,depthTest:!1,depthWrite:!1}),f=i?16:8,E=i?18:8,w=g(`void main(){vec3 P=pos(v);if(P.z<-40.){gl_FragColor=vec4(1.);return;}vec2 e=1./uR;
  vec3 a=pos(v+vec2(e.x,0.))-P,b=P-pos(v-vec2(e.x,0.)),c=pos(v+vec2(0.,e.y))-P,d=P-pos(v-vec2(0.,e.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float j=ign(gl_FragCoord.xy),o=0.,R=.42;vec2 k=vec2(uPr[0][0],uPr[1][1])*.5/-P.z;
  for(int i=0;i<${f};i++){float t=(float(i)+j)/${f}.,h=float(i)*2.39996+j*6.2832;vec2 u=v+vec2(cos(h),sin(h))*R*t*k;vec3 q=pos(u)-P;float l=dot(q,q);o+=max(0.,dot(q,N)-.012-.004*-P.z)/(l+.012)*smoothstep(R*R*1.6,0.,l);}
  o=pow(clamp(1.-o*R*2.1/${f}.,0.,1.),1.5);
  // sombra hacia el bombillo que mas alumbra este punto
  float best=0.;vec3 L=vec3(0.);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz-P;float w=uL[i].w/(.3+dot(q,q))*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  if(uZ.w>.02){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz-P;float w=uZ.w*1.3/(.06+dot(q,q)*1.1)*step(0.,dot(q,N)+.05);if(w>best){best=w;L=q;}}
  float s=1.;if(best>0.){float D=length(L),m=min(D*.85,1.5);vec3 l=L/D;P+=N*(.010+.004*-P.z);float occ=0.;
   for(int i=0;i<${E};i++){float t=(float(i)+.2+j)/${E}.;vec3 q=P+l*m*t*t;if(q.z>-.05)break;vec4 h=uPr*vec4(q,1.);vec2 u=h.xy/h.w*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float dz=pos(u).z-q.z;if(dz>.006+.03*t&&dz<.30){occ=max(occ,1.-t*t*.55);}}
   s=1.-occ;}
  if(!(o*o+s*s<9.)){o=1.;s=1.;}gl_FragColor=vec4(o,s,0.,1.);}`),b=g(`void main(){vec3 P=pos(v);float D=length(P),w=0.;vec2 e=1./(uR*.5),s=vec2(0.);
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 u=v+(vec2(x,y)-.5)*e;float z=pos(u).z,k=1./(.02+abs(z-P.z)*8./(1.+.4*-P.z));s+=texture2D(tO,u).rg*k;w+=k;}s/=w;
  vec3 c=texture2D(tA,v).rgb*mix(vec3(.10,.075,.06),vec3(1.),s.r)+texture2D(tB,v).rgb*mix(.05,1.,s.g)*mix(.55,1.,s.r);
  // aire: luz dispersa de cada bombillo a lo largo del rayo
  vec3 r=P/D,air=vec3(0.);float ex=exp(-D*.060);for(int i=0;i<6;i++){vec3 q=(uVw*vec4(uL[i].xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0016));air+=uAi*uL[i].w*(atan((D-b)/h)-atan(-b/h))/h*exp(-max(b,0.)*.10);}
  vec3 az=vec3(0.);if(uZ.w>.002){vec3 q=(uVw*vec4(uZ.xyz,1.)).xyz;float b=dot(q,r),h=sqrt(max(dot(q,q)-b*b,.0025));az=vec3(.70,.85,1.)*uZ.w*(atan((D-b)/h)-atan(-b/h))/h*.0065;}
  c=c*ex+az+air*.0066*uAir+vec3(.0042,.0036,.0032)*(1.-ex);float mk=1.-clamp(texture2D(tB,v).a,0.,1.);c=mix(min(c,vec3(40.)),texture2D(tA,v).rgb,mk);if(!(dot(c,c)<1e5))c=vec3(0.);if(!(mk>=0.))mk=0.;gl_FragColor=vec4(c,mk);}`),P=g(`varying vec4 vO;uniform vec4 uF[4];uniform float uEx,uIn;${xn}
  float disco(vec2 q,float r,float s){float l=length(q);return smoothstep(r,r-s,l)*(.35+.65*smoothstep(r*.45,r,l));}
  vec3 flare(vec2 n){float as=uR.x/uR.y;vec2 P=n*vec2(as,1.);vec3 o=vec3(0.);float velo=0.;vec3 vc=vec3(0.);
   for(int i=0;i<4;i++){float I=uF[i].z*vO[i];if(I<.002)continue;vec2 S=uF[i].xy*vec2(as,1.),q=P-S;float r=length(q),cold=uF[i].w;vec3 C=mix(TU*vec3(1.,.93,.83),vec3(.62,.80,1.),cold);
    float a=atan(q.y,q.x)+.35,vr=.55+.9*n3(vec3(cos(a)*2.3,sin(a)*2.3,float(i)+2.)),st=pow(abs(cos(a*3.)),110.)*exp(-r*13./vr)*vr+.35*pow(abs(cos(a*3.+.7)),220.)*exp(-r*9./vr);
    o+=C*I*(st*.42+exp(-r*r*(60.+60.*cold))*.34+.0075/(.03+r*r*4.5));
    o+=mix(TU*vec3(1.,.84,.70),vec3(.35,.58,1.),cold)*I*exp(-abs(q.y)*(190.-70.*cold))*exp(-abs(q.x)*(2.6-.9*cold))*.42;
    // reflejos entre los vidrios: sobre la linea que cruza el centro, muy tenues
    vec2 g=P+S*.42;o+=I*.020*vec3(1.,.62,.30)*disco(g,.15,.03);g=P+S*.78;o+=I*.016*vec3(.45,.75,.62)*disco(g,.075,.02);g=P+S*1.25;o+=I*.014*vec3(1.,.48,.26)*disco(g,.26,.05);g=P-S*.45;o+=I*.018*vec3(.55,.66,1.)*disco(g,.045,.015);
    float hr=abs(length(P+S*.10)-.92);o+=I*.010*mix(vec3(1.,.6,.3),vec3(.5,.7,1.),smoothstep(-.02,.02,length(P+S*.10)-.92))*exp(-hr*hr*900.);
    float w=I*.07/(.16+r*r);velo+=w;vc+=C*w;}
   // polvo del vidrio: solo se nota cuando le pega la luz
   if(velo>.004){float m=.22*smoothstep(.42,.75,fbm(vec3(P*2.6,1.)));for(int k=0;k<2;k++){float e=k==0?7.:15.;vec2 b=P*e+float(k)*9.,cl=floor(b);float h=h31(vec3(cl,3.+float(k)));vec2 c=vec2(h31(vec3(cl,11.)),h31(vec3(cl,17.)))*.5+.25;float R=.05+.17*h*h;m+=step(.62,h)*smoothstep(R,R*.35,length(fract(b)-c))*(.35+.4*h);}o+=vc*m*.17;}
   return o;}
  vec3 bl(float l){vec2 e=exp2(l)/uR*.75;vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);s+=textureLod(tC,v+o*e,l).rgb;}return s*.25;}
  void main(){vec2 d=v-.5;float j=ign(gl_FragCoord.xy+fract(uT)*37.),mb=uMb;vec3 c=vec3(0.);
   const int n=${i?10:5};for(int i=0;i<n;i++){float k=((float(i)+j)/float(n)-.5)*mb;vec2 u=v-d*k,ca=d*dot(d,d)*.0055;c+=vec3(textureLod(tC,u+ca,0.).r,textureLod(tC,u,0.).g,textureLod(tC,u-ca,0.).b);}c/=float(n);
   vec3 b=bl(2.)*.30+bl(3.5)*.28+bl(5.)*.24+bl(6.5)*.18;c=mix(c,b,.11)+max(b-.5,0.)*.05;
   c+=flare(v*2.-1.)*(1.+2.8*uIn);c*=uEx;
  c*=1.-.62*smoothstep(.22,.95,length(d*vec2(1.,.92))*1.25);
   float lu=dot(c,vec3(.3,.6,.1));c=mix(vec3(lu),c,uSa)*mix(uSh,uHi,smoothstep(.0,.42,lu));c=tone(c*uDim*1.12)*smoothstep(0.,.25,uDim);
   float g=fract(sin(dot(gl_FragCoord.xy+fract(uT*7.7)*311.,vec2(12.9898,78.233)))*43758.5453)+fract(sin(dot(gl_FragCoord.xy+fract(uT*5.3)*173.,vec2(39.346,11.135)))*24634.63)-1.;
   vec4 lim=textureLod(tC,v,0.);c+=g*.020*(.35+sqrt(max(c.g,0.)));c=mix(c,pow(max(lim.rgb,0.),vec3(1./2.2)),clamp(lim.a,0.,1.));gl_FragColor=vec4(c,1.);}`,`varying vec2 v;varying vec4 vO;uniform highp sampler2D tD;uniform mat4 uPI;uniform vec4 uF[4],uFz;
  void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);for(int i=0;i<4;i++){float o=0.;vec2 c=uF[i].xy*.5+.5;if(uF[i].z>.001)for(int k=0;k<16;k++){float f=float(k),a=f*2.39996;vec2 u=c+vec2(cos(a),sin(a)*1.4)*.011*sqrt((f+.5)/16.);vec4 p=uPI*vec4(vec3(clamp(u,.001,.999),textureLod(tD,clamp(u,.001,.999),0.).r)*2.-1.,1.);o+=step(uFz[i]-.13,-p.z/p.w);}vO[i]=o/16.;}}`),A=0,L=0;return{U:c,size(y,_){A=Math.max(8,Math.round(y)),L=Math.max(8,Math.round(_)),n.setSize(A,L),s.setSize(A>>1,L>>1),r.setSize(A,L),c.uR.value.set(A,L)},mats:[w,b,P],render(y,_,I,z,et,nt=9,ct=null){let X=c.uT.value,ot=Math.min(.1,Math.max(0,X-h));h=X;let Y=c.uZ.value,ft=et.filter(j=>j.w>.01&&!j.day).map(j=>{d.set(j.x,j.y,j.z);let st=p.copy(d).applyMatrix4(I.matrixWorldInverse).z*-1;return[j,st,j.w/(1+st*st*.085)]}).filter(j=>j[1]>.15).sort((j,st)=>st[2]-j[2]).slice(0,3),Pt=(j,st,Rt,Ft,Nt)=>{d.set(st.x,st.y,st.z).project(I);let pe=Math.max(Math.abs(d.x),Math.abs(d.y)),ie=Math.min(1,Math.max(0,(1.06-pe)/.16));c.uF.value[j].set(d.x,d.y,Ft*ie*Math.min(1,Rt*1.6),Nt),c.uFz.value.setComponent(j,Rt)};for(let j=0;j<3;j++){let st=ft[j];st?Pt(j,st[0],st[1],Math.min(st[2],1.1)*.6,0):c.uF.value[j].set(0,0,0,0)}{let j=p.set(Y.x,Y.y,Y.z).applyMatrix4(I.matrixWorldInverse).z*-1;Y.w>.01&&j>.15?Pt(3,Y,j,Y.w*1.05/(1+j*.16),1):c.uF.value[3].set(0,0,0,0)}let St=Math.min(1,Math.max(0,(nt+1.2)/1.8)),qt=Math.min(1,Math.max(0,(nt-.9)/6.5)),Zt=St*St*(3-2*St)*(1-qt*qt*(3-2*qt));c.uIn.value=Zt,u+=(Y.w*.55-u)*(1-Math.exp(-ot*(Y.w*.55>u?14:2.6))),c.uEx.value=(1+.85*Zt)/(1+u),c.uL.value=et,c.uPr.value.copy(I.projectionMatrix),c.uPI.value.copy(I.projectionMatrixInverse),c.uVw.value.copy(I.matrixWorldInverse);let Se=j=>{if(j&&(j.scissorTest=!!ct,ct)){let st=Math.floor(ct[0]*j.width),Rt=Math.floor(ct[1]*j.height);j.scissor.set(st,Rt,Math.max(1,Math.ceil(ct[2]*j.width)-st),Math.max(1,Math.ceil(ct[3]*j.height)-Rt))}};ct&&z&&(z.scissorTest=!1,y.setRenderTarget(z),y.clear()),Se(n),y.setRenderTarget(n),y.render(_,I);let ge=(j,st)=>{l.material=j,Se(st),y.setRenderTarget(st),y.render(o,a)};ge(w,s),ge(b,r),ge(P,z),z&&(z.scissorTest=!1)}}}var b0=[[0,0,1.1],[0,0,-1],[0,0,-4],[.7,-.3,-9],[2.8,-1.3,-15],[3.2,.5,-22],[1.2,1.5,-29],[0,.6,-36],[-.8,-.6,-43],[0,-.3,-50],[0,0,-56],[0,0,-62],[0,0,-68]].map(i=>new H(...i)),Oo=new gs(b0,!1,"centripetal");Oo.arcLengthDivisions=800;var al=Oo.getLength(),Qt=al-4,nh=Qt+2.6,kr=36,Fi=700,Bo=[],Hr=new Float32Array((Fi+1)*16);{let i=new H(0,1,0);for(let t=0;t<=Fi;t++){let e=t/Fi,n=Oo.getPointAt(e),s=Oo.getTangentAt(e),r=new H().crossVectors(s,i).normalize(),a=new H().crossVectors(r,s);Bo.push([n,s,r,a]),Bo[t].forEach((o,l)=>{let c=(l*(Fi+1)+t)*4;Hr[c]=o.x,Hr[c+1]=o.y,Hr[c+2]=o.z,Hr[c+3]=1})}}var sl=new di(Hr,Fi+1,4,Tn,Wn);sl.needsUpdate=!0;var rn=(i,t,e)=>i+(t-i)*e,En=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),T0=i=>i-Math.floor(i);function vi(i){let t=Math.min(Fi-1e-4,Math.max(0,i/al*Fi)),e=Math.floor(t),n=t-e;return Bo[e].map((s,r)=>s.clone().lerp(Bo[e+1][r],n))}var Fo=i=>En(kr-9,kr-5,i)*(1-En(kr+5,kr+9,i)),ih=i=>En(Qt-13,Qt-7,i),gi=i=>rn(.5,1.5,En(1,7,i))+.1*Math.sin(i*.31)*En(6,10,i)+2.3*Fo(i)+.55*ih(i),th=i=>(i%2?1:-1)*(.55+.75*T0(Math.sin(i*12.9)*43.7)),Es=new Pe(0,.05,0,0),sh=i=>En(1,6,i)*(1-En(Qt-15,Qt-8,i)),w0=(i,t,e,n)=>{let s=i*.85-Es.x,r=Math.sin(s+.35*Math.sin(s)),a=e*e+n*n+1e-4,o=(e*e-n*n)/a,l=2*e*n/a;return 1+Es.y*sh(t)*(.25+.75*r)*(1+.45*(o*Math.cos(t*.5)+l*Math.sin(t*.5)))},eh=(i,t,e,n,s,r)=>{let a=e-s,o=En(1.6,13,a)*(1-En(Qt-15,Qt-8,e))*(.92+.08*Math.sin(r*.4+e*.2)),l=e/4.2,c=Math.floor(l),u=rn(th(c),th(c+1),En(.3,.7,l-c)),h=o*(u+n)+Es.z*.045*Math.max(a,0)*sh(e),d=(1+.16*o*Math.sin(e*1.1+r*.3))*w0(a,e,i,t),p=Math.pow(Math.max(a-4,0),2)*.01*(1-En(Qt-30,Qt-16,e)),v=Math.cos(h),S=Math.sin(h);return[(i*v-t*S)*d+p*Math.sin(s*.13+1),(i*S+t*v)*d+p*Math.cos(s*.17)]},il=`uniform highp sampler2D uPath;uniform float uS,uT;uniform vec4 uBr;
 float sst(float a,float b,float x){return smoothstep(a,b,x);}
 float gk(float i){return (mod(i,2.)>.5?1.:-1.)*(.55+.75*fract(sin(i*12.9)*43.7));}
 vec4 pt(float s,int r){float f=clamp(s/${al.toFixed(4)}*${Fi}.,0.,${Fi}.-.001);int i=int(f);return mix(texelFetch(uPath,ivec2(i,r),0),texelFetch(uPath,ivec2(i+1,r),0),f-float(i));}
 void bendIt(vec3 l,vec3 n,float ext,out vec3 W,out vec3 N){float s=l.z,d=s-uS,am=sst(1.6,13.,d)*(1.-sst(${(Qt-15).toFixed(3)},${(Qt-8).toFixed(3)},s))*(.92+.08*sin(uT*.4+s*.2));
  float q=s/4.2,i=floor(q),g=mix(gk(i),gk(i+1.),sst(.3,.7,q-i));float vv=sst(1.,6.,s)*(1.-sst(${(Qt-15).toFixed(3)},${(Qt-8).toFixed(3)},s)),h=d*.85-uBr.x,hh=h+.35*sin(h);vec2 lq=l.xy*l.xy;float lo=1.+.45*dot(vec2(lq.x-lq.y,2.*l.x*l.y)/(lq.x+lq.y+1e-4),vec2(cos(s*.5),sin(s*.5))),so=1.+uBr.y*vv*(.25+.75*sin(hh))*lo,ds=uBr.y*vv*.75*cos(hh)*(1.+.35*cos(h))*.85*lo;float a=am*(g+ext)+uBr.z*.045*max(d,0.)*vv,k=(1.+.16*am*sin(s*1.1+uT*.3))*so,b=pow(max(d-4.,0.),2.)*.010*(1.-sst(${(Qt-30).toFixed(3)},${(Qt-16).toFixed(3)},s));
  mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));vec2 p=m*l.xy*k+b*vec2(sin(uS*.13+1.),cos(uS*.17));vec2 e=m*n.xy;
  vec3 R=pt(s,2).xyz,U=pt(s,3).xyz,Z=pt(s,1).xyz;W=pt(s,0).xyz+R*p.x+U*p.y;N=normalize(R*e.x+U*e.y+Z*(n.z-ds*dot(l.xy,n.xy)));}`,rl=11,re=()=>(rl=rl*16807%2147483647)/2147483647,zn=(i,t,e)=>new H(i,t,e),ws=(...i)=>new H(...i),xi={TU:{value:ws()},uEm:{value:ws()},uAi:{value:ws()},uFi:{value:ws()},uHl:{value:ws()},uSa:{value:1},uSh:{value:ws()},uHi:{value:ws()}},rh=[[[1,.6,.29],[1,.5,.17],[1,.58,.27],[.03,.034,.04],[1,.93,.84],.94,[1,1,1],[1,1,1]],[[1,.69,.42],[1,.56,.23],[.6,.66,.66],[.034,.066,.092],[.7,.88,1],.8,[.66,.95,1.2],[1,.99,.95]],[[.64,.84,1],[.74,.9,1],[.36,.58,.8],[.026,.048,.076],[.68,.86,1],.5,[.68,.93,1.22],[.92,1,1.06]],[[.92,1,.76],[.92,1,.76],[.5,.62,.46],[.03,.046,.038],[.86,1,.88],.5,[.76,1.06,.86],[.97,1.02,.9]],[[.86,.8,.74],[.96,.8,.62],[.46,.62,.74],[.03,.057,.084],[.69,.87,1],.66,[.67,.94,1.21],[.97,.995,1]]];function ol(i){let t=rh[i];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?xi[n].value=t[s]:xi[n].value.set(...t[s])})}ol(1);var No=[[.66,.95,.86],[.8,1,.93],[.2,.4,.39],[.016,.026,.03],[.78,.92,1],.96,[.72,.95,1.05],[1.02,1,.95]];function ah(i){let t=rh[1];["TU","uEm","uAi","uFi","uHl","uSa","uSh","uHi"].forEach((n,s)=>{n==="uSa"?xi[n].value=rn(t[s],No[s],i):xi[n].value.set(rn(t[s][0],No[s][0],i),rn(t[s][1],No[s][1],i),rn(t[s][2],No[s][2],i))})}function oh(i){rl=11;let t=[[0,0]],e=Array.from({length:6},()=>new Pe),n=[],s=zn(0,0,-99),r={...xi,uZ:{value:new Pe},uZp:{value:s},uZd:{value:zn()},uZv:{value:new Pe(9,0,0,0)},uBr:{value:Es},uT:{value:0},uS:{value:0},uPath:{value:sl},uL:{value:e},uDir:{value:zn(0,0,-1)},uHead:{value:1},uDim:{value:1}},a=new Fn,o={p:[],n:[],t:[],i:[],u:[]},l=0,c=zn(),u=zn(),h=zn(),d=zn(),p=zn(),v=zn();function S(J,x,m,U,V,Q,k=0){let lt=zn(.31,.95,.1),Tt=V===3?1.6:V===4?1.25:V===1?.8:.42;J(.5,p);let It=typeof U=="function"?U(.5,p.z):U,bt=Math.max(1,Math.round(6.2832*It/Tt)),Lt=Math.max(6.2832*It/bt,Tt*.6),ne=Q*7.31%1,gt=0,Ut=zn();for(let Ot=0;Ot<=x;Ot++){let F=Ot/x;J(F,p),Ot&&(gt+=Ut.distanceTo(p)),Ut.copy(p),J(Math.min(1,F+.002),v),F+.002>1&&(J(1-.002,c),v.copy(p).add(p).sub(c)),c.subVectors(v,p).normalize(),u.copy(lt).addScaledVector(c,-lt.dot(c)).normalize(),lt.copy(u),h.crossVectors(c,u);let vt=typeof U=="function"?U(F,p.z):U;for(let $=0;$<=m;$++){let Gt=$/m*Math.PI*2;d.copy(u).multiplyScalar(Math.cos(Gt)).addScaledVector(h,Math.sin(Gt)),o.p.push(p.x+d.x*vt,p.y+d.y*vt,p.z+d.z*vt),o.n.push(d.x,d.y,d.z),o.t.push(V,p.z+(Math.abs(c.z)<.5?F*2:0),Q,k),o.u.push($/m*bt+ne,gt/Lt+ne*3)}}for(let Ot=0;Ot<x;Ot++)for(let F=0;F<m;F++){let vt=l+Ot*(m+1)+F,$=vt+m+1;o.i.push(vt,vt+1,$,$,vt+1,$+1)}l+=(x+1)*(m+1)}let g=(J,x,m,U,V,Q,k,mt=0,lt=i?36:24)=>S((Tt,It)=>It.set(J+Math.cos(Tt*6.2832)*U,x+Math.sin(Tt*6.2832)*U,m),lt,i?8:6,V,Q,k,mt),f=(J,x,m,U)=>S((V,Q)=>Q.set(J.x,J.y,J.z+(V-.5)*2*x),8,10,V=>x*Math.sqrt(Math.max(4e-4,1-(2*V-1)**2)),m,U),E=()=>0,w=J=>{let x={tw:(re()-.5)*.1,f:.18+re()*.28,p:re()*6.28,f2:.5+re()*.8,phi:(J.th||0)+(re()-.5)*1.1,sd:re(),...J};return x.ch=E(x.th),x.at=(m,U)=>{let V=En(3,9,m),Q=x.th+x.tw*(m-4)*V*.5+x.w*Math.sin(m*x.f+x.p)*V+x.w*.5*Math.sin(m*x.f2+x.p*2)*V,k=gi(m)+x.off*rn(.4,1,V)+x.w*.5*Math.sin(m*x.f2*.9+x.p)*V-x.off*0,mt=Math.cos(Q)*k,lt=Math.sin(Q)*k,Tt=En(Qt-13,Qt-3.3,m);if(Tt>0){let It=t[x.ch],bt=1.16+x.r*1.1;mt=rn(mt,It[0]+Math.cos(x.phi)*bt,Tt),lt=rn(lt,It[1]+Math.sin(x.phi)*bt,Tt)}return U.set(mt,lt,m)},x},b=i?300:190,D=.9,P=Qt-2.1,A=(J,x,m)=>S((U,V)=>J.at(rn(D,P,U),V),b,m,(U,V)=>J.r*rn(.28,1,En(1,6,V))*(x===4?1+.035*Math.sin(V*2.3+J.sd*40)+.022*Math.sin(V*6.1+J.sd*90)-.07*Math.pow(Math.max(0,Math.sin(V*.83+J.sd*70)),24):1+.05*Math.sin(V*3.1+J.sd*50)+.04*Math.sin(V*9.7+J.sd*20)),x,J.sd);for(let J=0;J<9;J++){let x=w({th:(J+re()*.5)/9*6.283+.3,off:-.05,r:.14+re()*.1,w:.012});x.tw=0,A(x,4,i?28:18);for(let m=5+re()*5;m<Qt-4;m+=4+re()*6){x.at(m,p);let U=p.x,V=p.y;g(U,V,m,x.r+.012,.034,4,x.sd,0,i?22:16),g(U,V,m+.085,x.r+.012,.034,4,x.sd,0,i?22:16)}}for(let J=0;J<7;J++)A(w({th:re()*6.283,off:-.2-re()*.1,r:.07+re()*.07,w:.05}),1,i?30:18);let L=i?40:25;for(let J=0;J<L;J++){let x=re()<.55,m=x?-1.57+(re()-.5)*2.1:re()*6.283;A(w({th:m,off:-.14-re()*(x?.46:.28),r:.022+re()*re()*.06,w:x?.15:.09}),0,i?12:7)}let y=i?30:18;for(let J=0;J<y;J++){let x=6+J/y*(Qt-24)+re()*1.2,m=re()<.72?.25+re()*2.64:re()*6.283,U=.026+re()*.04,V=1.6+re()*2.2,Q=.45+re()*.5,k=(re()-.5)*.7,mt=gi(x)-.08,lt=.55+re()*.25,Tt=(Lt,ne)=>{let gt=x+V*(1-Math.pow(Lt,1.6)*.25)*Lt,Ut=gi(gt)-.08,Ot=Lt*Lt,F=Math.cos(m+k*Lt*.3)*rn(mt,Ut,Lt),vt=Math.sin(m+k*Lt*.3)*rn(mt,Ut,Lt);F=rn(F,F*.72+k*.3,Ot),vt=vt-Q*Ot*(vt>0?1:-.5);let $=Math.hypot(F,vt);return $<lt&&(F*=lt/$,vt*=lt/$),ne.set(F,vt,gt)};S(Tt,i?34:22,i?14:8,U,0,re()),Tt(1,p),Tt(.97,v);let It=p.clone(),bt=p.clone().sub(v).normalize();n.push({p:It,d:bt});for(let Lt=0;Lt<(i?9:5);Lt++){let ne=zn(re()-.5,re()-.5,re()-.5).multiplyScalar(1.5),gt=.1+re()*.16;S((Ut,Ot)=>Ot.copy(It).addScaledVector(bt,gt*Ut-.01).addScaledVector(ne,gt*Ut*Ut*.9),5,4,Ut=>.0055*(1-Ut*.4),2,re())}}for(let J=0;J<(i?22:12);J++){let x=7+re()*(Qt-26),m=1+re()*2,U=.9+re()*1.3,V=.9+re()*1.3;S((Q,k)=>{let mt=x+m*Q,lt=gi(mt)-.12,Tt=rn(U,V,Q),It=Math.sin(Tt)*lt-Math.sin(Math.PI*Q)*(.25+m*.1);return k.set(Math.cos(Tt)*lt,Math.max(It,.56),mt)},24,i?7:5,.014+re()*.026,0,re())}S((J,x)=>x.set(0,0,rn(1,Qt-2.15,J)),i?240:170,36,(J,x)=>rn(gi(x)+.22+.25*ih(x),1.08,En(Qt-3.3,Qt-2.2,x)),3,0);for(let J=7;J<Qt-13;J+=2.6+re()*1.8)g(0,0,J,gi(J)+.17,.05,4,re());let _=i?17:12;for(let J=0;J<_;J++){let x=kr-7+J*14/(_-1),m=1.35+.95*Math.sin(Math.PI*J/(_-1)),U=(J%2?1:-1)*(.8+J*.19),V=[[-m,-m,m,-m],[m,-m,m,m],[m,m,-m,m],[-m,m,-m,-m]];for(let Q of[1,1.42])for(let k of V)S((mt,lt)=>lt.set(rn(k[0],k[2],mt)*Q*1.06,rn(k[1],k[3],mt)*Q,x),2,i?10:7,Q>1?.035:.062,4,re(),U*(Q>1?-1:1));for(let Q of[[-1,-1],[1,-1],[1,1],[-1,1]])S((k,mt)=>mt.set(Q[0]*m*1.06*rn(1,1.9,k),Q[1]*m*rn(1,1.9,k),x),2,6,.028,4,re(),U)}let I=[],z=(J,x,m,U=0,V=1)=>{let Q=zn(J,x,m);I.push({x:J,y:x,s:m,ext:U,pw:V,fl:re()<.22,ph:re()*9});let k=Math.hypot(J,x)||1,mt=J/k,lt=x/k;f(Q,.052,5,I.length-1),S((Tt,It)=>It.set(J+mt*rn(.05,.2,Tt),x+lt*rn(.05,.2,Tt),m),2,9,.035,4,re(),U);for(let Tt of[-.05,0,.05])g(J,x,m+Tt,Math.sqrt(.085*.085-Tt*Tt),.005,4,0,U,14);S((Tt,It)=>It.set(J+Math.cos(Tt*6.283)*.085*mt,x+Math.cos(Tt*6.283)*.085*lt,m+Math.sin(Tt*6.283)*.085),14,4,.005,4,0)};{let J=0;for(let x=5.2;x<Qt-14;x+=4.6+re()*1.4,J++){let m=J%2?.75+re()*.4:2+re()*.5,U=Fo(x)>.3?1.5:gi(x)-.36;z(Math.cos(m)*U,Math.sin(m)*U,x,0,Fo(x)>.3?2.2:J?1:.4)}}I.push({x:0,y:0,s:Qt+1.2,ext:0,pw:1.1,fl:!1,ph:0,day:1},{x:0,y:.2,s:Qt-2.9,ext:0,pw:.26,fl:!1,ph:0,day:1});for(let J of t){g(J[0],J[1],Qt-2.3,1.1,.13,4,re(),0,56),g(J[0],J[1],Qt-2.5,1,.045,4,re(),0,48);for(let x=0;x<10;x++){let m=x/10*6.283;f(zn(J[0]+Math.cos(m)*1.12,J[1]+Math.sin(m)*.93,Qt-2.44),.032,4,re())}}let et=new ln;et.setAttribute("position",new Te(o.p,3)),et.setAttribute("normal",new Te(o.n,3)),et.setAttribute("aT",new Te(o.t,4)),et.setAttribute("aU",new Te(o.u,2)),et.setIndex(o.i);let nt=384,ct=1536,X=new Float32Array(nt*ct);for(let J=0;J<o.p.length/3;J++){let x=o.t[J*4];if(x===3||x>4.5||x===2)continue;let m=o.p[J*3],U=o.p[J*3+1],V=o.p[J*3+2],Q=gi(V)+.22-Math.hypot(m,U);if(Q>.75||Q<-.2)continue;let k=Math.floor((Math.atan2(U,m)/6.28319+1)%1*nt),mt=Math.floor(V/Qt*ct);mt<0||mt>=ct||(X[mt*nt+k]+=Math.exp(-Math.max(Q,0)*2.2))}let ot=(J,x,m,U,V)=>{let Q=new Float32Array(J.length);for(let k=0;k<ct;k++)for(let mt=0;mt<nt;mt++){let lt=0;for(let Tt=-V;Tt<=V;Tt++){let It=(mt+Tt*x+nt)%nt,bt=Math.min(ct-1,Math.max(0,k+Tt*m));lt+=J[bt*nt+It]*(V+1-Math.abs(Tt))}Q[k*nt+mt]=lt/((V+1)*(V+1))}return Q},Y=ot(ot(X,1,0,0,4),0,1,0,7),ft=new Uint8Array(nt*ct);for(let J=0;J<ft.length;J++)ft[J]=255*Math.exp(-Y[J]*2.6);let Pt=new di(ft,nt,ct,Dr,ii);Pt.minFilter=Pt.magFilter=cn,Pt.wrapS=hs,Pt.needsUpdate=!0;let St=(...J)=>{let x=new di(new Uint8Array([...J,255]),1,1);return x.needsUpdate=!0,x},qt={uMa:{value:St(70,45,30)},uMn:{value:St(128,128,170)},uCa:{value:St(190,185,180)},uCn:{value:St(128,128,140)},uOc:{value:Pt}},Zt=new Ui,Se={n:0,t:[]};Se.ok=Promise.all([["uMa","ma"],["uMn","mn"],["uCa","ca"],["uCn","cn"]].map(([J,x])=>new Promise(m=>Zt.load(x+".webp",U=>{U.wrapS=U.wrapT=hs,U.anisotropy=i?8:2,U.flipY=!1,U.colorSpace=wn,U.needsUpdate=!0,qt[J].value=U,Se.t.push(U),Se.n++,m()},void 0,()=>m())))),Se.t.push(Pt,sl),Object.assign(qt,r),qt.uLp={value:zn()};let ge=i?6:4,j="uniform vec4 uL[6];uniform vec3 TU;",st=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,Rt=new ke({glslVersion:qn,uniforms:qt,side:mn,vertexShader:`attribute vec4 aT;attribute vec2 aU;varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;${il}uniform vec3 uZp,uZd;uniform vec4 uZv;void main(){vec3 q=position;if(aT.x<.5||(aT.x>1.5&&aT.x<2.5))q+=(vec3(uZd.y,-uZd.x,0.)*.10+vec3(0.,.05,0.))*uZv.z*exp(-2.6*distance(q,uZp));bendIt(q,normal,aT.w,vW,vN);vL=position;vT=aT;vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:st+`varying vec3 vW,vN,vL;varying vec4 vT;varying vec2 vU;uniform float uT,uHead;uniform vec3 uEm,uFi,uHl;uniform vec4 uZ,uZv;uniform vec3 uZp;uniform vec3 uDir,uLp;uniform sampler2D uMa,uMn,uCa,uCn,uOc;${xn}${j}
 vec3 sq(vec3 c){return c*c*(c*.3+.7);}
 float ggx(vec3 N,vec3 V,vec3 L,float a){vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.04),a2=a*a,d=nh*nh*(a2-1.)+1.,k=a*.5+.06;return a2/(3.1416*d*d)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
 void main(){vec3 N=normalize(vN),V=cameraPosition-vW;float D=length(V);V/=D;if(dot(N,V)<0.)N=-N;float ty=vT.x,ro=.6,f0=.04,ao=1.,nk=1.;vec3 al,em=vec3(0.),nt=vec3(0.);
  vec3 dp1=dFdx(vW),dp2=dFdy(vW);vec2 du1=dFdx(vU),du2=dFdy(vU);vec3 p2=cross(dp2,N),p1=cross(N,dp1),Tg=p2*du1.x+p1*du2.x,Bg=p2*du1.y+p1*du2.y;float im=inversesqrt(max(dot(Tg,Tg),dot(Bg,Bg))+1e-20);Tg*=im;Bg*=im;
  bool cab=ty<.5||(ty>.5&&ty<1.5);vec2 uv=vU;
  if(ty<2.5){float k=vT.z;al=ty>1.5?vec3(.30,.105,.036):ty>.5?vec3(.052,.050,.047):k<.60?vec3(.020,.019,.0185):k<.76?vec3(.115,.018,.012):k<.88?vec3(.165,.098,.020):vec3(.105,.103,.095);
   vec3 c=sq(texture2D(uCa,uv).rgb),n=texture2D(uCn,uv).rgb;al=al*c*2.6+vec3(.030,.022,.014)*smoothstep(.28,.62,c.r-c.b*.55)*step(ty,1.5)*.9;nt=vec3(n.rg*2.-1.,0.)*.8;ro=min(1.,n.b*1.12);f0=ty>1.5?.5:.035;if(ty>1.5)ro=.34;
   // manguera corrugada: anillos con hollin en el fondo
   if(ty>.5&&ty<1.5){float w=smoothstep(9.,4.,D),ph=vT.y*72.;nt.y+=cos(ph)*.95*w;float pit=smoothstep(-1.,.35,sin(ph));ao*=mix(.72,.22+.78*pit,w);vec3 m=sq(texture2D(uMa,uv*.8).rgb);al=mix(al,m*.8,smoothstep(.06,.12,m.r-m.b)*.8);f0=.12;f0=.09;ro=mix(.50,.85,smoothstep(.05,.12,m.r-m.b));}}
  else if(ty<4.5){vec2 u2=uv*(ty<3.5?1.:1.)+vT.z*3.7;vec3 c=sq(texture2D(uMa,u2).rgb),n=texture2D(uMn,u2).rgb,n2=texture2D(uMn,u2*3.7+.3).rgb;al=c;nt=vec3(n.rg*2.-1.,0.)*.95+vec3(n2.rg*2.-1.,0.)*.45*smoothstep(5.,1.5,D);ro=min(1.,n.b*1.15);f0=mix(.14,.035,smoothstep(.42,.74,ro));
   float big=fbm(vL*vec3(1.1,1.1,.6)+vT.z*9.);al*=.45+1.1*big;
   if(ty<3.5){float th=atan(vL.y,vL.x),row=floor(vT.y/1.7);vec2 cc=vec2(vT.y/1.7,th*1.2732+row*.37),f=fract(cc);vec2 ed=min(f,1.-f)*vec2(1.7,1.25);float e=min(ed.x,ed.y),id=h31(vec3(floor(cc),3.));al*=.62+.62*id;
    float gr=smoothstep(.022,.0,e);nt.xy+=(ed.x<ed.y?vec2(0.,f.x<.5?1.:-1.):vec2(f.y<.5?1.:-1.,0.))*smoothstep(.045,.012,e)*.8;ao*=1.-.92*gr;
    al=mix(al,vec3(.060,.024,.010)*(.6+.8*big),smoothstep(.30,.0,e)*.55*smoothstep(.35,.6,fbm(vL*5.)));
    vec2 bc=vec2(fract(cc.x*7.)-.5,fract(cc.y*5.)-.5)*vec2(.243,.25);float rb=length(bc),isr=step(e,.17)*step(.055,e);float rv=smoothstep(.034,.026,rb)*isr*smoothstep(10.,5.,D);nt.yx+=bc/.03*rv*1.2*step(.012,rb);ao*=1.-.55*smoothstep(.052,.034,rb)*smoothstep(.026,.034,rb)*isr*smoothstep(9.,4.,D);
    ao*=.62;}}
  else{em=uEm*17.;al=vec3(0.);}
  // humedad: baja por las paredes y se queda en el piso
  float dn=smoothstep(.1,-.9,normalize(vL.xy+1e-4).y),wet=smoothstep(.56,.68,fbm(vL*vec3(1.7,.7,1.2)+3.)+.09*dn)*step(ty,4.5);al*=1.-.45*wet;ro=mix(ro,.16,wet*.85);f0=max(f0,.05*wet);nt*=1.-.55*wet;
  vec3 N0=N;N=normalize(N-(Tg*nt.x+Bg*nt.y)*smoothstep(26.,6.,D));if(dot(N,V)<.02)N=normalize(N+V*(.04-dot(N,V)));
  vec3 fw=fwidth(N);ro=clamp(sqrt(ro*ro+min(.20,dot(fw,fw)*.30)),.10,1.);float a=ro*ro;
  float aw=atan(vL.y,vL.x)/6.28319,oz=vL.z/${Qt.toFixed(3)};bool sh=ty>2.5&&ty<3.5;if(sh)ao*=mix(.30,1.,texture2D(uOc,vec2(aw,oz)).r);
  vec3 amb=vec3(0.),dir=vec3(0.);float fr=f0+(1.-f0)*pow(1.-max(dot(N,V),0.),5.)*(1.-ro)*.8;
  for(int i=0;i<${ge};i++){vec3 l=uL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float p=uL[i].w/(.35+d2)*1.25;
   float so=1.;if(sh){vec3 ln=l-N0*dot(l,N0);float tz=dot(l,normalize(Bg+1e-6)),ta=dot(l,normalize(Tg+1e-6)),q=.16/max(dot(l,N0),.22);so=texture2D(uOc,vec2(aw+ta*q/(6.283*length(vL.xy)),oz+tz*q/${Qt.toFixed(3)})).r;so=mix(.12,1.,so);}
   vec3 H=normalize(l+V);float F=f0+(1.-f0)*pow(1.-max(dot(V,H),0.),5.);
   dir+=TU*p*so*(al*max(dot(N,l),0.)*3.4+F*ggx(N,V,l,a)*6.*(f0>.3?al*1.8:vec3(1.)));amb+=TU*uL[i].w/(1.+d2*.42)*(al*.30*(.6+.4*dot(N,l)));
   vec3 rf=reflect(-V,N);float sp=smoothstep(.0,1.,dot(rf,l));amb+=TU*uL[i].w/(1.+d2*.30)*fr*(.10+.5*sp*sp)*(1.-ro*.7)*.55;}
  amb+=al*uFi*(.7+.3*N.y);
  // luz del corto: blanca, dura y de corto alcance; el cobre queda al rojo un momento
  if(uZ.w>.001){vec3 l=uZ.xyz-vW;float d2=dot(l,l);l/=sqrt(d2);float p=uZ.w/(.06+d2*1.1);dir+=vec3(.80,.90,1.)*p*(al*max(dot(N,l),0.)*3.4+(f0+.03)*ggx(N,V,l,max(a,.04))*6.);amb+=vec3(.80,.90,1.)*al*uZ.w*.16/(1.+d2);}
  if(ty>1.5&&ty<2.5)em+=vec3(1.,.28,.05)*uZv.w*7.*smoothstep(.34,.04,distance(vL,uZp));
  // linterna del visitante: suave y corrida del ojo, para que haga relieve
  vec3 hl=uLp-vW;float hd=length(hl);hl/=hd;float cone=smoothstep(.62,.99,dot(-hl,uDir));vec3 HL=uHl*cone/(.8+hd*hd*.30)*uHead;dir+=HL*(al*max(dot(N,hl),0.)*.95+fr*ggx(N,V,hl,max(a,.05))*2.2);
  vec3 qa=amb*ao,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(min(qa,vec3(5.))+em,1.);gB=vec4(qb,1.);}`}),Ft=new Le(et,Rt);Ft.frustumCulled=!1,a.add(Ft);let Nt=new ji;Nt.setAttribute("position",new Te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),Nt.setIndex([0,1,2,0,2,3]);let pe=[],ie=[];I.forEach((J,x)=>{J.day||(pe.push(J.x,J.y,J.s),ie.push(.55*Math.sqrt(J.pw),0,x,J.ext))});let R=i?46:20;for(let J=0;J<R;J++){let x=8+J/R*(Qt-13),m=gi(x)*(.45+re()*.35),U=-1.57+(re()-.5)*3.6;pe.push(Math.cos(U)*m,Math.sin(U)*m,x),ie.push(.7+re()*.8+Fo(x)*.8,1,re()*20,0)}Nt.setAttribute("aP",new Li(new Float32Array(pe),3)),Nt.setAttribute("aQ",new Li(new Float32Array(ie),4)),Nt.instanceCount=pe.length/3;let _e=new Float32Array(32);r.uFl={value:_e};let ee=new Le(Nt,new ke({glslVersion:qn,uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ni,blendSrc:li,blendDst:Yi,vertexShader:`attribute vec3 aP;attribute vec4 aQ;varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uFl[32];${il}void main(){vec3 W,N;vec3 p=aP;float k=fract(uT*.045+aQ.z*.37);if(aQ.y>.5)p.y+=k*.9;bendIt(p,vec3(0,1,0),aQ.w,W,N);vW=W;
   vF=aQ.y>.5?sin(3.1416*k):uFl[int(mod(aQ.z,32.))];vec4 m=viewMatrix*vec4(W,1.);vZ=-m.z;m.xy+=position.xy*aQ.x*(aQ.y>.5?.7+k*.8:1.);if(aQ.y<.5)m.z+=.07;vU=position.xy;vQ=aQ;gl_Position=projectionMatrix*m;}`,fragmentShader:st+`varying vec2 vU;varying vec4 vQ;varying vec3 vW;varying float vZ,vF;uniform float uT,uDim;${xn}${j}void main(){if(uDim<.99)discard;float r=length(vU);if(r>1.)discard;
   if(vQ.y<.5){float g=pow(1.-r,3.4)*.42+pow(1.-r,14.)*.8;g*=vF*exp(-vZ*.05)*smoothstep(.3,1.4,vZ);gA=vec4(TU*g*.30,0.);gB=vec4(0.);return;}
   float n=fbm(vec3(vU*1.5+vQ.z,uT*.10+vQ.z));n=smoothstep(.34,.78,n)*smoothstep(1.,.25,r)*vF*smoothstep(.5,2.4,vZ)*exp(-vZ*.05);
   vec3 c=vec3(.012);for(int i=0;i<${ge};i++){float d=length(uL[i].xyz-vW);c+=TU*uL[i].w*.20/(1.+d*d*.9);}
   n*=smoothstep(.9,2.6,vZ);gA=vec4(c*.16*n,n*.20);gB=vec4(0.,0.,0.,n*.20);}`}));ee.frustumCulled=!1,ee.renderOrder=5,a.add(ee);let ae=vi(Qt-2.4),kt={uT:r.uT,uK:{value:0},TU:xi.TU};{let J=new Rr(1.02,1.02,9,i?56:32,30,!0);J.rotateX(Math.PI/2),J.translate(0,0,-4.5);let x=new Le(J,new ke({glslVersion:qn,side:Pn,uniforms:kt,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:st+`varying vec3 vP;uniform float uT,uK;uniform vec3 TU;${xn}void main(){float d=-vP.z,a=atan(vP.y,vP.x);float g=fbm(vec3(cos(a)*3.,sin(a)*3.,d*1.4)),h=n3(vec3(cos(a)*16.,sin(a)*16.,d*6.)),m=smoothstep(.25,.85,g);vec3 al=mix(vec3(.034,.027,.022),vec3(.095,.050,.026),m)*(.75+.5*h);al*=.55+.45*smoothstep(0.,.10,abs(fract(d*.9)-.5)-.03);
   float l=.02+1.6*exp(-(9.-d)*.42)+3.*exp(-(9.-d)*1.3);float gl=pow(n3(vec3(a*9.,d*.6,2.)),3.)*exp(-(9.-d)*.5)*1.4;gA=vec4(TU*vec3(1.05,1.05,1.1)*(al*l*1.7+gl*.22),1.);gB=vec4(0.,0.,0.,1.);}`}));x.position.copy(ae[0]),a.add(x);let m=new Le(new ms(1.04,48),new ke({glslVersion:qn,uniforms:kt,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:st+`varying vec2 v;uniform float uT;${xn}void main(){float h=-.18+.05*sin(v.x*3.);float n=fbm(vec3(v*vec2(1.8,2.6)-vec2(uT*.10,uT*.03),uT*.07));vec3 sky=mix(vec3(1.,.83,.58),vec3(.86,.76,.62),smoothstep(-.1,.9,v.y)),gr=mix(vec3(.50,.29,.13),vec3(.74,.50,.27),smoothstep(-1.,h,v.y));vec3 c=mix(gr,sky,smoothstep(-.02,.05,v.y-h));c=mix(c,vec3(1.,.85,.62),smoothstep(.30,.72,n)*smoothstep(.7,-.2,abs(v.y-h)));gA=vec4(vec3(.62,.95,.86)*1.7,1.);gB=vec4(0.,0.,0.,1.);}`}));m.position.copy(ae[0]).addScaledVector(ae[1],9),m.name="dk",x.name="me",a.add(m)}{let J=i?70:34,x=new ji;x.setAttribute("position",new Te([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),x.setIndex([0,1,2,0,2,3]);let m=new Float32Array(J*4);for(let k=0;k<m.length;k++)m[k]=re();x.setAttribute("aS",new Li(m,4)),x.instanceCount=J;let U={forceSinglePass:!0,glslVersion:qn,uniforms:r,transparent:!0,depthWrite:!1,blending:Ni,blendSrc:li,blendDst:li,side:mn},V=new Le(x,new ke({...U,vertexShader:`attribute vec4 aS;varying vec3 vC;varying float vX;uniform vec3 uZp,uZd;uniform vec4 uZv;${il}
   vec3 vuelo(float t,float piso){vec3 r=vec3(aS.x-.5,aS.y-.35,aS.z-.5)*2.;vec3 v=(uZd*.9+r*1.25)*(.5+1.9*aS.w*aS.w);float k=1.-exp(-1.6*t);vec3 p=uZp+v*k/1.6;float g=5.2,y=uZp.y+v.y*t*.8-.5*g*t*t;
    if(y<piso){float vy=v.y*.8,h=max(uZp.y-piso,.0),th=(vy+sqrt(vy*vy+2.*g*h))/g,b=(.25+.3*aS.x)*sqrt(vy*vy+2.*g*h),u=t-th;y=piso+max(0.,b*u-.5*g*u*u);}
    p.y=y;return p;}
   void main(){float t0=aS.x<.45?0.:aS.x<.75?.14:.30,t=uZv.x-t0-aS.y*.05,li=.35+.85*aS.z;if(t<0.||t>li){gl_Position=vec4(0.,0.,-9.,1.);vC=vec3(0.);vX=0.;return;}
    float piso=-uZv.y+.10*aS.w;vec3 a=vuelo(t,piso),b=vuelo(max(0.,t-.028),piso),A,B,N;bendIt(a,vec3(0,1,0),0.,A,N);bendIt(b,vec3(0,1,0),0.,B,N);
    vec4 p=projectionMatrix*viewMatrix*vec4(A,1.),q=projectionMatrix*viewMatrix*vec4(B,1.);if(p.w<.12||q.w<.12){gl_Position=vec4(0.,0.,-9.,1.);return;}
    float as=projectionMatrix[1][1]/projectionMatrix[0][0];vec2 e=(p.xy/p.w-q.xy/q.w)*vec2(as,1.);float L=length(e);e=L>1e-5?e/L:vec2(0.,1.);vec4 c=position.y>.5?p:q;float w=max(.0035*projectionMatrix[1][1]/c.w,.0016);
    c.xy+=(vec2(-e.y,e.x)*position.x*w+e*(position.y>.5?1.:-1.)*w)/vec2(as,1.)*c.w;gl_Position=c;vX=position.x;float f=1.-t/li;vC=mix(vec3(1.,.20,.03),vec3(1.,.78,.46),f*f)*f*(7.+16.*f)*(position.y>.5?1.:.35);}`,fragmentShader:st+"varying vec3 vC;varying float vX;void main(){gA=vec4(vC*(1.-vX*vX),0.);gB=vec4(0.);}"}));V.frustumCulled=!1,V.renderOrder=7;let Q=new Le(new ni(2,2),new ke({...U,vertexShader:"varying vec2 v;uniform vec4 uZ;void main(){v=position.xy;vec4 m=viewMatrix*vec4(uZ.xyz,1.);m.xy+=position.xy*.26;m.z+=.04;gl_Position=uZ.w>.001?projectionMatrix*m:vec4(0.,0.,-9.,1.);}",fragmentShader:st+`varying vec2 v;uniform vec4 uZ,uZv;${xn}void main(){float r=length(v);if(r>1.)discard;float k=floor(uZv.x*34.),e=0.;
    for(int i=0;i<3;i++){float f=float(i),an=h31(vec3(k,f,3.))*6.283,ln=.35+.5*h31(vec3(f,k,8.));vec2 d=vec2(cos(an),sin(an)),q=vec2(dot(v,d),dot(v,vec2(-d.y,d.x)));float x=q.x/ln,w=(n3(vec3(q.x*9.,k,f*7.))-.5)*.34+(n3(vec3(q.x*27.,k+3.,f))-.5)*.13;e+=smoothstep(.030,.0,abs(q.y-w*smoothstep(0.,.3,x)))*step(0.,x)*smoothstep(1.,.75,x);}
    gA=vec4(min(uZ.w,1.2)*(vec3(.62,.80,1.)*e*16.+vec3(.75,.88,1.)*(exp(-r*r*70.)*22.+exp(-r*r*9.)*.55*(1.-r))),0.);gB=vec4(0.);}`}));Q.frustumCulled=!1,Q.renderOrder=8,a.add(V,Q)}let ue={t0:-9,nx:0,i:-1,p:[[0,.07,1]],on:null,f:null};function Xt(J,x,m){let U=x-ue.t0;if(ue.f!=null||!m&&x>ue.nx&&U>1.2){let k=n.map((mt,lt)=>[mt.p.z-J,lt]).filter(([mt,lt])=>mt>1.7&&mt<7.5&&(ue.f!=null||lt!==ue.i));if(k.length){ue.i=k[ue.f!=null?0:Math.floor(Math.random()*Math.min(3,k.length))][1];let mt=n[ue.i],lt=Math.random();s.copy(mt.p),r.uZd.value.copy(mt.d),r.uZv.value.y=gi(mt.p.z)-.12,ue.p=ue.f!=null||lt<.6?[[0,.07,1],[.14,.05,.6],[.3,.1,.85]]:[[0,.09,1],[.22,.06,.55]],ue.f!=null?ue.t0=x-ue.f:(ue.t0=x,ue.on&&ue.on(mt.p.z-J,ue.p)),U=x-ue.t0}else ue.f!=null&&(U=9);ue.nx=x+1.5+Math.random()*2.6}let V=0,Q=0;for(let[k,mt,lt]of ue.p){let Tt=U-k;Tt>=0&&(V=Math.max(V,lt*(Tt<mt?1:Math.exp(-(Tt-mt)*38))),Q+=lt*Math.exp(-Tt*9)*Math.cos(Tt*38))}if(r.uZv.value.x=U,r.uZv.value.z=U<2?Q:0,r.uZv.value.w=U>=0&&U<2.5?Math.exp(-U*2.1):0,V>.004&&s.z-J>-1){let[k,mt]=eh(s.x,s.y,s.z,0,J,x),lt=vi(s.z);lt[0].addScaledVector(lt[2],k).addScaledVector(lt[3],mt),r.uZ.value.set(lt[0].x,lt[0].y,lt[0].z,V)}else r.uZ.value.w=0}let fe=I.map(()=>1);function Ge(J,x,m){r.uT.value=x,r.uS.value=J,Xt(J,x,m),I.forEach((V,Q)=>{let k=.94+.06*Math.sin(x*9+V.ph*7);if(V.fl){let mt=Math.sin(x*3.1+V.ph)+Math.sin(x*7.7+V.ph*3)+Math.sin(x*17.3);k*=mt>-1.1?1:.18}fe[Q]=k,_e[Q]=k*V.pw});let U=I.map((V,Q)=>[V,Q]).filter(([V])=>V.s>J-2.5).slice(0,ge);for(let V=0;V<6;V++){let Q=U[V];if(!Q){e[V].w=0;continue}let[k,mt]=Q;e[V].day=!!k.day;let[lt,Tt]=eh(k.x,k.y,k.s,k.ext,J,x),It=vi(k.s);It[0].addScaledVector(It[2],lt).addScaledVector(It[3],Tt),e[V].set(It[0].x,It[0].y,It[0].z,fe[mt]*k.pw*En(-2.5,-1,k.s-J)*(k.day?k.s<Qt?1-En(Qt-12,Qt-6,J):1-En(Qt-7,Qt-1.5,J):1)*(V===ge-1&&U.length>=ge?.6:1))}}return{group:a,dk:a.getObjectByName("dk"),me:a.getObjectByName("me"),TX:qt,U:r,ev:ue,update:Ge,L:e,lp:qt.uLp.value,tx:Se,tris:o.i.length/3}}var je=-1.95,An=2,Gr=new H(0,-.04,-2.6),Kn=20,rt=(i=0,t=0,e=0)=>new H(i,t,e),an=(i,t,e)=>i+(t-i)*e;function ch(i,t){let e=77,n=()=>(e=e*16807%2147483647)/2147483647,s=T=>(n()-.5)*T,r={p:[],n:[],o:[],t:[],i:[],e:[]},a=null,o=0,l=0,c=rt(),u=rt(),h=new we,d=new Oe,p=(T,B,G,q,K)=>{let ht=T.a,at=T.f;K[0]=ht*(Math.sin(G*5.1*at+T.s)+.6*Math.sin(q*7.3*at+T.s*2.1+B*3)),K[1]=ht*(Math.sin(B*4.3*at+T.s*1.7)+.7*Math.sin(q*6.1*at+T.s*.6)),K[2]=ht*.7*(Math.sin(B*6.7*at+T.s*3)+Math.sin(G*5.9*at+T.s*.9));for(let ut of T.d){let wt=B-ut[0],xt=G-ut[1],dt=q-ut[2],Dt=ut[6]*Math.exp(-(wt*wt+xt*xt+dt*dt)/(ut[7]*ut[7]));K[0]+=ut[3]*Dt,K[1]+=ut[4]*Dt,K[2]+=ut[5]*Dt}return K},v=[0,0,0],S=[0,0,0],g=.008,f=(T,B,G,q,K,ht,at,ut,wt,xt,dt,Dt)=>{if(a){let $t=a;p($t,B,G,q,v);let se=[0,0,0];for(let xe=0;xe<3;xe++)p($t,B+(xe===0?g:0),G+(xe===1?g:0),q+(xe===2?g:0),S),se[xe]=((S[0]-v[0])*K+(S[1]-v[1])*ht+(S[2]-v[2])*at*1)/g;B+=v[0],G+=v[1],q+=v[2],K-=se[0],ht-=se[1],at-=se[2]}r.e.push(o),c.set(B,G,q).applyMatrix4(T),u.set(K,ht,at).transformDirection(T),r.p.push(c.x,c.y,c.z),r.n.push(u.x,u.y,u.z),r.o.push(ut,wt,xt),r.t.push(dt,Dt)},E=(T,B,G)=>{let q=G?B:B-1;for(let K=0;K<T-1;K++)for(let ht=0;ht<q;ht++){let at=l+K*B+ht,ut=l+K*B+(ht+1)%B,wt=at+B,xt=ut+B;r.i.push(at,ut,wt,wt,ut,xt)}l+=T*B},w=i?5:3,b=(T,B,G)=>{let q=[];for(let[at,ut,wt]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let xt=0;xt<=w;xt++){let dt=(wt+xt/w)*Math.PI/2,Dt=Math.cos(dt),$t=Math.sin(dt);q.push([at*(T-G)+Dt*G,ut*(B-G)+$t*G,Dt,$t,1])}let K=[],ht=w+1;for(let at=0;at<4;at++){for(let dt=0;dt<ht;dt++)K.push(q[at*ht+dt]);let ut=q[at*ht+w],wt=q[(at+1)%4*ht],xt=D;for(let dt=1;dt<xt;dt++){let Dt=dt/xt;K.push([an(ut[0],wt[0],Dt),an(ut[1],wt[1],Dt),ut[2],ut[3],Math.pow(Math.abs(2*Dt-1),5)])}}return K},D=1;function P(T,B,G,q,K){D=a?5:1;let ht=[B[0]];for(let at=1;at<B.length;at++){let ut=B[at-1],wt=B[at],xt=a&&Math.abs(wt[0]-ut[0])>.1?4:1;for(let dt=1;dt<=xt;dt++)ht.push(dt===xt?wt:wt.map((Dt,$t)=>an(ut[$t]||0,Dt||0,dt/xt)))}for(let at=0;at<ht.length-1;at++){let[ut,wt,xt,dt,Dt=0,$t=0]=ht[at],[se,xe,De,he,un=0,en=0]=ht[at+1],nn=b(wt,xt,dt),M=b(xe,De,he),N=se-ut;for(let[it,tt,W,Et]of[[nn,ut,Dt,$t],[M,se,un,en]])it.forEach((zt,Vt)=>{let At=(xe-wt)*Math.abs(nn[Vt][2])+(De-xt)*Math.abs(nn[Vt][3]),Jt=Math.hypot(N,At)||1;o=Math.max(nn[Vt][4]*.85,Math.abs(At)>1e-5&&Math.abs(At)<.06&&Math.abs(N)<.06?1:0);let te=nn[Vt][2]*N/Jt,jt=nn[Vt][3]*N/Jt,be=Math.abs(N)<1e-6?1:-At/Jt;f(T,zt[0]+W,zt[1]+Et,tt,te,jt,be,zt[0]+W+q*9,zt[1]+Et+q*5,tt,G,q)});E(2,nn.length,!0)}if(o=0,K){let[at,ut,wt,xt,dt=0,Dt=0]=ht[ht.length-1],$t=b(ut,wt,xt);f(T,dt,Dt,at,0,0,1,dt+q*9,Dt+q*5,at,G,q),$t.forEach(se=>f(T,se[0]+dt,se[1]+Dt,at,0,0,1,se[0]+dt+q*9,se[1]+Dt+q*5,at,G,q));for(let se=0;se<$t.length;se++)r.i.push(l,l+1+se,l+1+(se+1)%$t.length);l+=$t.length+1}}let A=(T,B,G,q,K,ht,at=.012)=>{let ut=Math.min(at,B*.4,G*.4,q*.4);P(T,[[-q,0,0,0],[-q,B-ut,G-ut,ut],[-q+ut,B,G,ut],[q-ut,B,G,ut],[q,B-ut,G-ut,ut]],K,ht,!0)},L=(T,B,G,q=0,K=0,ht=0)=>new Oe().compose(rt(T,B,G),new Hn().setFromEuler(new Gn(K,q,ht,"YXZ")),rt(1,1,1)),y=(T,B)=>T.clone().multiply(B);function _(T,B,G,q,K,ht){let at=T.length>2?new gs(T,!1,"centripetal"):null,ut=rt(),wt=rt(.2,.9,.3),xt=rt(),dt=rt(),Dt=0,$t=rt(),se=Math.max(1,Math.round(6.283*B/.42));for(let xe=0;xe<=K;xe++){let De=xe/K;at?(at.getPoint(De,dt),at.getTangent(De,ut)):(dt.lerpVectors(T[0],T[1],De),ut.subVectors(T[1],T[0]).normalize()),xe&&(Dt+=$t.distanceTo(dt)),$t.copy(dt),wt.addScaledVector(ut,-wt.dot(ut)).normalize(),xt.crossVectors(ut,wt);let he=(Math.sin(Dt*5.3+q*40)+.6*Math.sin(Dt*11.7+q*70))*(G<2?Math.min(B*.35,.01):G===4?Math.min(B*.05,.004):0)*Math.min(1,xe,K-xe),un=B*(1+(G<2?.05*Math.sin(Dt*17+q*30)+.05*Math.sin(Dt*3.1+q*9):G===4?.018*Math.sin(Dt*4.7+q*20)+.012*Math.sin(Dt*13+q*5):0));dt.addScaledVector(wt,he).addScaledVector(xt,he*.7);for(let en=0;en<=ht;en++){let nn=en/ht*6.28319,M=Math.cos(nn),N=Math.sin(nn),it=wt.x*M+xt.x*N,tt=wt.y*M+xt.y*N,W=wt.z*M+xt.z*N;f(d,dt.x+it*un,dt.y+tt*un,dt.z+W*un,it,tt,W,en/ht*se*.42+q*3,Dt,0,G,q)}dt.copy($t)}E(K+1,ht+1,!1)}let I=(T,B,G,q,K,ht=i?18:12)=>{let at=Math.min(.006,G*.3);for(let[ut,wt,xt,dt]of[[0,B,G-at,B],[G-at,B,G,B-at],[G,B-at,G,0]]){let Dt=xt-ut,$t=dt-wt,se=Math.hypot(Dt,$t);for(let[xe,De]of[[ut,wt],[xt,dt]])for(let he=0;he<=ht;he++){let un=he/ht*6.28319,en=Math.cos(un),nn=Math.sin(un);f(T,en*De,nn*De,xe,en*Dt/se,nn*Dt/se,-$t/se,en*De+K*4,nn*De,xe,q,K)}E(2,ht+1,!1)}},z=5.6,et=-8.6,nt=(T,B,G,q,K,ht)=>{let at=rt().crossVectors(B,G).normalize();for(let ut=0;ut<=K;ut++)for(let wt=0;wt<=q;wt++){let xt=T.clone().addScaledVector(B,wt/q).addScaledVector(G,ut/K);f(d,xt.x,xt.y,xt.z,at.x,at.y,at.z,wt/q*B.length(),ut/K*G.length(),0,ht,ht*.07)}E(K+1,q+1,!1)};nt(rt(-z,je,0),rt(2*z,0,0),rt(0,0,et),8,8,10),nt(rt(-z,An,et),rt(2*z,0,0),rt(0,0,-et),8,8,13),nt(rt(-z,je,et),rt(2*z,0,0),rt(0,An-je,0),8,4,3),nt(rt(-z,je,0),rt(0,0,et),rt(0,An-je,0),8,4,3),nt(rt(z,je,et),rt(0,0,-et),rt(0,An-je,0),8,4,3);for(let T=0;T<6;T++)for(let B of[-1,1])A(L(B*(z-.06),(je+An)/2,-.5-T*1.6),.08,(An-je)/2,.09,4,n());for(let T=0;T<5;T++)A(L(0,An-.07,-.8-T*1.8),z,.09,.06,4,n());let ct=(T,B,G,q,K=0,ht=0)=>{let at=L(T,B,G,ht,K);I(at,q*1.75,.022,4,n());for(let ut=0;ut<6;ut++)I(y(at,L(Math.cos(ut*1.047)*q*1.48,Math.sin(ut*1.047)*q*1.48,.02)),.014,.016,4,n(),6)};for(let[T,B,G,q,K]of[[-4.35,1.62,.15,-7.7,1],[-3.95,1.72,.08,-8.2,0],[4.3,1.6,.17,-7.5,1],[3.85,1.74,.07,-8.1,0]]){let ht=Math.sign(T),at=ht*(z-.2-(K?0:.42)),ut=.3+G,wt=n();_([rt(T,B,0),rt(T,B,q+ut),rt(T+ht*.02,B,q+ut*.45),rt(T+ht*ut*.4,B,q+.03),rt(an(T,at,.6),B,q),rt(at-ht*.1,B-.02,q),rt(at,B-.14,q),rt(at,B-.6,q),rt(at,je,q)],G,4,wt,i?64:34,i?22:12),ct(T,B,-.005,G,0,Math.PI),ct(at,je+.005,q,G,-Math.PI/2);for(let xt=-1.1-n()*.5;xt>q+ut+.3;xt-=1.5+n()*.5)_([rt(T,B,xt+.03),rt(T,B,xt-.03)],G+.012,4,n(),1,i?22:12),_([rt(T,B+G,xt),rt(T,An,xt)],.012,4,n(),1,6);for(let xt of[-2.3-n(),-5.2-n()*.6])_([rt(T,B,xt),rt(T,B,xt-.05)],G*1.42,4,n(),1,i?22:12),_([rt(T,B,xt-.055),rt(T,B,xt-.105)],G*1.42,4,n(),1,i?22:12);if(K){let dt=B-G-.2;_([rt(T,B-G*.6,-3.9),rt(T,dt,-3.9)],.028,4,n(),2,10);let Dt=[];for(let $t=0;$t<=20;$t++)Dt.push(rt(T+Math.cos($t*.31416)*.125,dt,-3.9+Math.sin($t*.31416)*.125));_(Dt,.014,8,.95,i?40:20,8);for(let $t=0;$t<4;$t++)_([rt(T,dt,-3.9),rt(T+Math.cos($t*1.5708)*.12,dt,-3.9+Math.sin($t*1.5708)*.12)],.009,8,.95,1,6)}}let X=rt(0,0,-2.1),ot=5,Y=[],ft={p:[],u:[],i:[],n:[],r:[]},Pt=0,St=[{p:"cliff",u:0,y:-1,sw:1.2,A:1.85,st:0},{p:"pancho",u:-2.27,y:-1,sw:.83,A:1.778,st:1},{p:"delirio",u:2.27,y:-1,sw:.79,A:1.4556,st:2},{p:"medusa",u:-2.27,y:.26,sw:.8,A:1.778,st:3},{p:"outer",u:2.27,y:.36,sw:.84,A:2.382,st:4},{p:"bkw",u:-.665,y:.64,sw:.575,A:1.778,st:5},{p:"viaje",u:3.9,y:-.98,sw:.57,A:1.778},{p:"iniciados",u:.665,y:.64,sw:.555,A:2.389},{p:"nafnaf",u:-.86,y:-1.655,sw:.375,A:1.778},{p:"dux",u:.86,y:-1.655,sw:.375,A:1.778},{p:"virginia",u:0,y:-1.655,sw:.375,A:1.778},{p:"perfil",u:3.9,y:-.16,sw:.5,A:1.778},{p:"alicia",u:-3.9,y:-.1,sw:.5,A:1.778},{p:"perro",u:1.82,y:-1.655,sw:.36,A:1.778},{p:"sur",u:-2.72,y:-1.655,sw:.37,A:1.778},{p:"flow",u:-1.82,y:-1.655,sw:.36,A:1.778},{p:"club57",u:2.72,y:-1.655,sw:.37,A:1.778},{c:0,u:-3.9,y:-.98,sw:.54,A:1.778},{c:1,u:-3.9,y:.66,sw:.44,A:1.778},{c:2,u:3.9,y:.62,sw:.44,A:1.778}],qt={p:[],u:[],i:[]};St.forEach((T,B)=>{let G=n(),q=T.st??-1,K=q>=0,ht=!0,at=T.sw,ut=at/T.A,wt=K?[.05,.085,.036,.05,.05,.036][q]:.024,xt=K?[.17,.16,.125,.125,.125,.115][q]:.082,dt=at+wt,Dt=(ut*2+wt+xt)/2,$t=0,se=(xt-wt)/2,xe=!K&&n()<.4?.008+n()*.015:0,De=q===0?.07:0,he=-Dt+xt*.5,un=T.u/ot+(K?0:s(.006)),en=T.y+.028+Dt+xe+De,nn=en>.3?.07:en<-1?-.07:0,M=ot+(K?-.1:s(.08)),N=L(X.x+Math.sin(un)*M,en,X.z-Math.cos(un)*M,-un+s(K?.02:.06),nn,s(K?.003:.01)),it=Math.min(dt*1.1,.8);if(xe)for(let _t of[-.55,.5])A(y(N,L(_t*dt,-Dt-xe*.5,-.1-n()*.06,s(.5))),.055,xe*.5+.002,.1,14,n(),.003);a={a:.0022*Math.min(dt,.8),f:1,s:n()*60,d:[]};for(let _t=0;_t<3;_t++){let Bt=n()<.5?-1:1,ye=n()<.65?1:-1;a.d.push([Bt*dt*(.85+n()*.15),ye*Dt*(.9+n()*.1),-.12-n()*.25,-Bt*(.4+n()*.6),-ye*(.4+n()*.6),-n()*.5,.006+n()*.014,.07+n()*.07])}let[tt,W,Et,zt]=K?[[6,.88,.03,44],[17,.3,.13,34],[19,.2,.022,60],[12,.4,.016,60],[16,.5,.036,50],[19,.3,.018,60]][q]:[6,G,.026,40],Vt=.016;P(N,[[-it*1.05,0,0,0],[-it*1.05,dt*.42,Dt*.46,.05],[-it*.62,dt*(K&&q!==1?.92:.6),Dt*(K&&q!==1?.92:.64),.05],[-it*.46,dt*.97,Dt*.97,Math.max(.03,Et)],[-.03,dt,Dt,Et],[0,dt-.016,Dt-.016,Math.max(.01,Et-.006)],[0,at+.012,ut+.012,Vt,$t,se]],tt,W),P(N,[[0,at+.012,ut+.012,Vt,$t,se],[-.012,at+.003,ut+.003,Vt-.004,$t,se],[-.03,at,ut,Vt-.006,$t,se]],7,G),a=null;let At=(_t,Bt,ye,We,$e=8,Yn=n())=>{I(y(N,L(_t,Bt,.002)),ye,We,$e,Yn),I(y(N,L(_t,Bt,.002+We)),ye*.35,.003,7,Yn)},Jt=(_t,Bt,ye)=>A(y(N,L(_t,Bt,.006)),.0065,.0065,.004,9,ye,.002);if(q===0){for(let _t of[-1,1]){A(y(N,L(_t*dt*.7,he,.002)),dt*.255,xt*.34,.006,15,.4,.004);for(let Bt=-5;Bt<=5;Bt++)A(y(N,L(_t*dt*.7+Bt*dt*.046,he,.009)),.0045,xt*.34,.004,6,.86,.002)}At(dt*.36,he,.044,.04,18,.3),At(dt*.36,he,.024,.065,8,.1),At(dt*.265,he,.02,.04,18,.6),A(y(N,L(0,he+xt*.43,.002)),dt*.95,.004,.005,18,.5,.002);for(let _t of[-1,1])for(let Bt of[-.1,-it*.8])_([rt(_t*(dt-.16),-Dt,Bt).applyMatrix4(N),rt(_t*(dt-.11),-Dt-De,Bt+(Bt>-.2?.02:-.02)).applyMatrix4(N)],.022,6,.88,1,10)}else if(q===1){let _t=dt*.74;I(y(N,L(_t,he,.001)),.066,.012,18,.3,i?28:16),At(_t,he,.044,.026,7,.1),At(_t,he,.014,.042,18,.4);for(let Bt=0;Bt<12;Bt++){let ye=Bt*.5236;A(y(N,L(_t+Math.cos(ye)*.055,he+Math.sin(ye)*.055,.0145,0,0,ye)),.006,.002,.0015,14,.8,.001)}At(dt*.54,he,.026,.038,17,.5),At(dt*.43,he,.026,.038,17,.6);for(let Bt=0;Bt<4;Bt++)A(y(N,L(dt*.12,he+.036-Bt*.024,.002)),dt*.17,.0055,.004,7,G,.002);A(y(N,L(0,se-ut-.022,.003)),at*.98,.0035,.005,18,.4,.002)}else if(q===2){A(y(N,L(dt*.3,he,.002)),dt*.62,xt*.3,.005,12,.5,.003);for(let _t=0;_t<10;_t++)A(y(N,L(dt*(-.1+_t*.062),he,.009)),.017,.014,.007,_t===3?9:8,_t===3?.2:.1,.002);At(dt*.66,he,.022,.026,8,.1),At(dt*.78,he,.022,.026,8,.1),Jt(dt*.87,he,.9)}else if(q===3){for(let _t of[-1,1]){A(y(N,L(_t*(dt+.026),0,-.02)),.028,Dt*.97,.009,12,.45,.003);for(let Bt of[-.84,-.28,.28,.84])I(y(N,L(_t*(dt+.03),Bt*Dt,-.011)),.01,.01,4,n(),6)}for(let _t=0;_t<10;_t++)A(y(N,L(dt*(-.02+_t*.062),he,.006)),.018,.013,.008,_t===2||_t===6?9:8,_t===2?.2:_t===6?.6:.1,.002);for(let _t=0;_t<4;_t++)At(dt*(.66+_t*.085),he,.017,.024,8,.1);A(y(N,L(0,Dt-wt*.5,.004)),.06,.008,.007,9,.9,.002)}else if(q===4){for(let _t of[-1,1])for(let Bt of[-1,1])A(y(N,L(_t*(dt-.028),Bt*(Dt-.028),-.055)),.04,.04,.07,4,n(),.008);A(y(N,L(0,Dt+.004,.04)),at+.03,.006,.065,16,.5,.002),At(dt*.3,he,.03,.035,8,.1),At(dt*.42,he,.021,.032,8,.1),At(dt*.52,he,.021,.032,8,.95);for(let _t=0;_t<4;_t++){let Bt=dt*(.64+_t*.058);I(y(N,L(Bt,he,.002)),.009,.01,4,.2),_([rt(Bt,he,.012),rt(Bt,he+.013,.04)].map(ye=>ye.applyMatrix4(N)),.0042,4,.2,1,6)}Jt(dt*.885,he,.1)}else if(q===5){for(let _t of[se-ut-.022,se+ut+.02])A(y(N,L(0,_t,.003)),at+.012,.0045,.005,19,.9,.002);for(let _t=0;_t<12;_t++)A(y(N,L(dt*(.1+_t*.032),he,.002)),.0042,xt*.26,.004,7,.2,.001);At(dt*.62,he,.024,.032,19,.9),At(dt*.76,he,.024,.032,8,.1),Jt(dt*.88,he,.9)}else{for(let _t=0;_t<3;_t++)At(dt*(.58+_t*.12),he,.015,.022,8,n());for(let _t=0;_t<4;_t++)A(y(N,L(dt*(.22+_t*.075),he,.004)),.011,.009,.006,_t===1?9:8,n(),.002);Jt(dt*.93,he,n())}if(q<1||q>1)for(let[_t,Bt]of[[-1,1],[1,1],[-1,-1],[1,-1]])q!==4&&n()<.85&&I(y(N,L(_t*(dt-wt*.45),Bt*(Dt-wt*.45),-.002,0,0,n()*3)),Math.min(.009,wt*.3),.006,4,n(),8);for(let _t=0;_t<9;_t++)A(y(N,L(-dt*.5+_t*dt*.125,Dt*.985,-.24)),dt*.018,.006,.11,7,G,.002);let te=i?18:10,jt=i?14:8,be=.006,Ne=rt(0,0,1).transformDirection(N),Ze=rt(1,0,0).transformDirection(N),He=rt($t,se,0).applyMatrix4(N);for(let _t=0;_t<=jt;_t++)for(let Bt=0;Bt<=te;Bt++){let ye=Bt/te*2-1,We=_t/jt*2-1,$e=-.026+be*(1-.55*ye*ye-.45*We*We);c.set($t+ye*at,se+We*ut,$e).applyMatrix4(N),ft.p.push(c.x,c.y,c.z),ft.u.push(ye,We,B,at/ut),ft.r.push(zt),u.set(ye*.9*be/at,We*.75*be/ut,1).normalize().transformDirection(N),ft.n.push(u.x,u.y,u.z)}for(let _t=0;_t<jt;_t++)for(let Bt=0;Bt<te;Bt++){let ye=Pt+_t*(te+1)+Bt;ft.i.push(ye,ye+1,ye+te+1,ye+te+1,ye+1,ye+te+2)}Pt+=(te+1)*(jt+1);let Wt=T.p?t.findIndex(_t=>_t.k===T.p):-1,Kt=T.p?{pr:Wt}:{cam:T.c};if(Wt>=0){let _t=Math.min(xt*.4,.052),Bt=_t/.15*(K?1:.94),ye=-dt+wt+Bt*(q===0?1.62:1)+(q===0?0:.01),We=y(N,L(q===0?-dt*.08:ye,he,.011,0,0,s(.022))),$e=qt.p.length/3;for(let[Yn,Xe]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.set(Yn*Bt,Xe*_t,0).applyMatrix4(We),qt.p.push(c.x,c.y,c.z),qt.u.push(Yn*.5+.5,(Wt+.5-Xe*.5)/t.length);qt.i.push($e,$e+1,$e+2,$e,$e+2,$e+3)}T.k=K?0:1,Y.push({c:He,n:Ne,x:Ze,y:rt().crossVectors(Ne,Ze),hw:at,hh:ut,id:Kt,a:un,M:N,w:dt,h:Dt,d:it,k:T.k,B:ht})});let Zt=(T,B,G)=>rt(X.x+Math.sin(T)*B,G,X.z-Math.cos(T)*B),Se=Math.PI/180,ge=(T,B,G)=>{let q=Math.max(1,Math.round((B-T)/.5));for(let K of[ot-.02,ot+.58])for(let ht=0;ht<q;ht++){let at=ut=>Zt(an(T,B,ut/q)/ot,K,G-.012*Math.sin(ut/q*3.14)+0);_([at(ht),at(ht+1)],.026,4,.52+T*.01,2,i?10:6)}for(let K=1;K<q*2;K++){let ht=an(T,B,K/(q*2))/ot;_([Zt(ht,ot-.02,G),Zt(ht,ot+.58,G)],.012,4,n(),1,6)}},j=[-4.58,-3.25,-1.315,1.315,3.25,4.58];for(let T of j)for(let B of[ot-.02,ot+.6]){_([Zt(T/ot,B,je),Zt(T/ot,B,B>ot?An:1.5)],.03,4,n(),6,i?10:6);for(let G=je+.25;G<1.45;G+=.22)I(L(Zt(T/ot,B,0).x,G,Zt(T/ot,B,0).z,-T/ot),.009,.034,7,.2,6)}for(let T=0;T<j.length-1;T++){let B=[...new Set(St.filter(G=>G.u>j[T]&&G.u<j[T+1]).map(G=>G.y))];for(let G of B)ge(j[T],j[T+1],G);_([Zt(j[T]/ot,ot+.6,je+.3),Zt(j[T+1]/ot,ot+.6,1.2)],.012,4,n(),3,6)}let st=1.64,Rt=-.8,Ft=ot+.4,Nt=X.z-Math.sqrt(Ft*Ft-Rt*Rt),pe=Math.asin(Rt/Ft);for(let T of[-.27,.27])A(L(Rt+T,st+.035,(Nt-.35)/2,0,0,s(.02)),.01,.05,Math.abs(Nt+.35)/2,4,n(),.004);for(let T=-.45;T>Nt+.1;T-=.34)_([rt(Rt-.27,st+s(.004),T+s(.02)),rt(Rt+.27,st+s(.004),T+s(.02))],.011,4,n(),1,6);{let T=[[],[]];for(let B=-56;B<=56;B+=6)[-.22,.22].forEach((G,q)=>T[q].push(Zt(B*Se,Ft+G,st+.03)));for(let B of T)for(let G=0;G<B.length-1;G++)_([B[G],B[G+1]],.016,4,.37,1,6);for(let B=-60;B<=60;B+=3.6)_([Zt(B*Se,Ft-.22,st),Zt(B*Se,Ft+.22,st)],.01,4,n(),1,6)}for(let T=-1;T>Nt;T-=1.55)for(let B of[-.27,.27])_([rt(Rt+B,st+.05,T),rt(Rt+B+s(.02),An,T)],.008,4,n(),1,6);for(let T=-52;T<=52;T+=17.3)for(let B of[-.22,.22])_([Zt(T*Se,Ft+B,st),Zt(T*Se,Ft+B,An)],.008,4,n(),1,6);Y.forEach((T,B)=>{let G=i?3:2;for(let q=0;q<G;q++){let K=q===0?.03+n()*.026:.012+n()*n()*.02,ht=q===0&&n()<.4?1:0,at=s(.42),ut=K+n()*.085,wt=1.571+(n()-.3)*1.9,xt=1.1+n()*.1,dt=rt(Math.cos(wt)*xt,Math.sin(wt)*xt,-.02),Dt=rt(s(.35)*T.w,(n()-.3)*.4*T.h,-T.d*1.03).applyMatrix4(T.M),$t=n()<.16,se=[rt(dt.x*.92,dt.y*.92,.5),dt,rt(an(dt.x,Rt+at,.45),an(dt.y,st,.6)+.1,-.22),rt(Rt+at*.95,st+ut,-.62)];for(let M=-1.35;M>Nt+.9;M-=.8)se.push(rt(Rt+at+s(.05),st+ut+($t&&n()<.4?-.16-n()*.12:s(.012)),M));let xe=T.a+s(.07),De=Math.sign(xe-pe)||1,he=Ft+at*.8;se.push(rt(Rt+at*.7+De*.04,st+ut,Nt+.42));let un=.17;for(let M=pe+De*.1;De*(xe-M)>.05;M+=De*un)se.push(Zt(M,he+s(.03),st+ut+s(.012)));let en=Zt(xe,Ft+.3,st+.05+ut*.5);se.push(en,rt(an(en.x,Dt.x,.35)+s(.05),an(st,Dt.y,.5),an(en.z,Dt.z,.3)-.1),rt(Dt.x,Dt.y-.02,Dt.z).addScaledVector(T.n,-.16),Dt.clone().addScaledVector(T.n,-.06)),_(se,K,ht,n(),i?Math.min(130,se.length*9):se.length*4,i?10:6);let nn=new Oe().lookAt(rt(),T.n,rt(0,1,0)).setPosition(Dt.clone().addScaledVector(T.n,-.075));I(y(nn,L(0,0,-.085)),K*1.45+.006,.085,8,.2,10)}});for(let T=-1;T>Nt+.4;T-=.95+n()*.4){let B=.2+n()*.05,G=Rt+s(.08);_([rt(G-B,st+.012,T),rt(G-B*.9,st+.13,T+.01),rt(G,st+.175,T),rt(G+B*.9,st+.13,T-.01),rt(G+B,st+.012,T),rt(G,st-.012,T),rt(G-B,st+.012,T)],.0065,8,n()<.3?.95:.2,24,5)}let ie=rt(z-.1,.28,-3.3);{let T=L(ie.x,ie.y,ie.z,-Math.PI/2);a={a:.003,f:1.2,s:8,d:[[.25,.3,.06,-.5,-.5,-.6,.02,.1]]},A(T,.3,.44,.085,12,.31,.012),a=null,A(y(T,L(0,.02,.088)),.255,.375,.01,4,.52,.008),I(y(T,L(.2,-.05,.095)),.026,.035,8,.2);for(let B=0;B<4;B++)A(y(T,L(-.15+B*.06,.31,.099)),.012,.012,.006,9,[.2,.6,.6,.1][B],.003);for(let B of[-.28,.28])for(let G of[-.262,.262])I(y(T,L(G,B,.09)),.012,.022,4,n(),6)}let R=(T,B=.019)=>{let G=[];T.forEach((K,ht)=>{if(ht===0||ht===T.length-1){G.push(K);return}let at=T[ht-1].clone().sub(K).normalize(),ut=T[ht+1].clone().sub(K).normalize();G.push(K.clone().addScaledVector(at,.09),K.clone().addScaledVector(at,.035).addScaledVector(ut,.035),K.clone().addScaledVector(ut,.09))});let q=G.length;for(let K=0;K<q-1;K++)if(G[K].distanceTo(G[K+1])>.14){_([G[K],G[K+1]],B,4,.61,Math.max(1,Math.round(G[K].distanceTo(G[K+1])*3)),i?10:6);let ht=Math.floor(G[K].distanceTo(G[K+1])/.9);for(let at=1;at<=ht;at++){let ut=rt().lerpVectors(G[K],G[K+1],at/(ht+1)),wt=rt().subVectors(G[K+1],G[K]).normalize().multiplyScalar(.012);_([ut.clone().sub(wt),ut.clone().add(wt)],B+.007,4,n(),1,8)}}for(let K=1;K<T.length-1;K++)_(G.slice(1+(K-1)*3,4+(K-1)*3),B+.004,4,.44,8,i?10:6)},_e=[[-1.95,-3.1,.07],[1.95,-3.5,-.06],[.62,-5.7,1.53]],ee=An-.045;R([rt(ie.x+.02,ie.y+.44,ie.z),rt(ie.x+.02,ee,ie.z),rt(_e[1][0],ee,_e[1][1]+.2),rt(_e[1][0],An-.16,_e[1][1]+.2)]),R([rt(ie.x+.02,ie.y+.44,ie.z-.07),rt(ie.x+.02,ee-.01,ie.z-.07),rt(_e[0][0],ee-.01,ie.z-.07),rt(_e[0][0],An-.16,ie.z-.07)]),R([rt(ie.x+.02,ie.y+.44,ie.z+.07),rt(ie.x+.02,ee-.02,ie.z+.07),rt(3.1,ee-.02,ie.z+.07),rt(3.1,ee-.02,_e[2][1]),rt(_e[2][0]+.7,ee-.02,_e[2][1]),rt(_e[2][0]+.7,An-.16,_e[2][1])]),R([rt(_e[0][0]-.2,An-.2,-3),rt(_e[0][0]-.5,ee,-3),rt(-z+.06,ee,-3),rt(-z+.06,1.25,-3),rt(-z+.06,1.25,-2.76)],.016);let ae=[-.66,-.02,.62].map((T,B)=>{let G=Zt(T,ot-.55,je+.075),q=L(G.x,G.y,G.z,-T+s(.5));a={a:.002,f:2,s:B*9,d:[]},A(q,.21,.072,.1,B===1?6:12,[.2,.5,.9][B],.012),a=null;for(let K=0;K<5;K++)I(y(q,L(-.15+K*.075,.004,.098)),.023,.012,7,.2,10);return A(y(q,L(.16,.073,.05)),.018,.006,.012,9,.8,.003),{q:G,M:q,a:T}}),kt=(T,B,G,q)=>{let K=T.map((ht,at)=>at<1||at>T.length-2?ht:rt(ht.x,je+B*.98,ht.z));_(K,B,G,q,i?K.length*10:K.length*5,i?10:6)};{let T=rt(ie.x+.02,ie.y-.44,ie.z);R([T,rt(ie.x+.02,je+.14,ie.z),rt(ie.x-.12,je+.14,ie.z)],.026);let B=rt(ie.x-.12,je+.14,ie.z),G=ae.slice().reverse(),q=B;G.forEach((K,ht)=>{let at=rt(.205,-.01,.02).applyMatrix4(K.M),ut=rt(.36,0,.05).applyMatrix4(K.M);kt([q,rt(an(q.x,ut.x,.12),0,an(q.z,ut.z,.1)+.12),rt(an(q.x,ut.x,.45)+s(.2),0,an(q.z,ut.z,.5)+.28+s(.2)),ut,at],.026,0,.08+ht*.01),q=rt(-.205,-.01,0).applyMatrix4(K.M)})}for(let T=0;T<(i?11:7);T++){let B=ae[T%3],G=-1.571+(T/(i?10:6)-.5)*1.9+s(.12),q=rt(Math.cos(G)*1.14,Math.sin(G)*1.14,-.02),K=.017+n()*.02,ht=T%5,at=rt(-.15+ht*.075,.004,.11).applyMatrix4(B.M),ut=rt(-.15+ht*.075+s(.04),0,.34+n()*.1).applyMatrix4(B.M),wt=q.x*1.35+s(.3),xt=s(1.3);kt([rt(q.x*.9,q.y*.9,.5),q,rt(q.x*1.12,0,-.42),rt(wt,0,-1),rt(an(wt,ut.x,.3)+xt*.6,0,an(-1,ut.z,.33)),rt(an(wt,ut.x,.62)+xt,0,an(-1,ut.z,.62)+s(.3)),rt(an(wt,ut.x,.88)+xt*.25,0,an(-1,ut.z,.88)),ut,at],K,T%4===2?1:0,n())}ae.forEach((T,B)=>{for(let G=0;G<(i?5:3);G++){let q=T.a+(G-2)*.115+s(.04),K=rt(-.15+G*.075,.072,-.02).applyMatrix4(T.M),ht=Zt(q,ot+.3,je+.02),at=Zt(q+s(.06),ot+.7,je+.45);_([K,rt(K.x,K.y+.07,K.z),rt(an(K.x,ht.x,.4),je+.07,an(K.z,ht.z,.4)),rt(ht.x,je+.012,ht.z),at,Zt(q,ot+.74,-.9)],.01,0,.3,i?34:18,6)}});{let T=Zt(.2,ot-.66,je),B=[];for(let q=0;q<=24;q++)B.push(rt(T.x+Math.cos(q*.2618)*.052,T.y+.022,T.z+Math.sin(q*.2618)*.052));for(let[q,K]of[[0,.018],[.014,.016],[-.008,.018]])_(B.map(ht=>rt(ht.x,ht.y+q,ht.z)),K,14,.8,i?40:24,8);let G=rt(T.x-.22,je+.013,T.z+.06);_([G,rt(G.x+.13,G.y,G.z+.05)],.012,8,.1,1,10),_([rt(G.x+.13,G.y,G.z+.05),rt(G.x+.17,G.y,G.z+.066)],.0135,8,.95,1,10);for(let q=0;q<(i?46:20);q++){let K=s(7),ht=-.8-n()*5.2,at=je;n()<.6?I(L(K,at,ht,n()*6,-Math.PI/2+s(.3)),.01+n()*.008,.01+n()*.02,4,n(),6):A(L(K,at+.003,ht,n()*6),.012+n()*.03,.0015,.008+n()*.02,14,n(),.001)}}for(let[T,B,G]of[[1.1,.1,-.04],[1.26,.035,-.02]]){let q=[];for(let K=0;K<=48;K++)q.push(rt(Math.cos(K/48*6.28319)*T,Math.sin(K/48*6.28319)*T,G));_(q,B,4,n(),i?72:40,12)}{let T=L(-5.5,1.25,-2.6,Math.PI/2);I(T,.15,.07,4,.4),I(y(T,L(0,0,.07)),.085,.16,11,.9);for(let B=0;B<4;B++)_([rt(.12*Math.cos(B*1.571),.12*Math.sin(B*1.571),.06).applyMatrix4(T),rt(.11*Math.cos(B*1.571),.11*Math.sin(B*1.571),.22).applyMatrix4(T),rt(0,0,.27).applyMatrix4(T)],.007,4,.3,8,6)}let ue=[];_e.forEach(([T,B,G],q)=>{let K=L(T,An-.2,B,G,0,s(.03));a={a:.004,f:1.1,s:q*7,d:[[.2,0,.6,-.4,.5,0,.025,.12]]},A(K,.26,.05,.86,12,n()),a=null;for(let ht of[-.6,.6])for(let at of[-.2,.2])_([rt(at,.04,ht).applyMatrix4(K),rt(at,.205,ht).applyMatrix4(K)],.007,4,.4,1,6);A(y(K,L(0,-.045,0)),.22,.012,.8,7,n(),.004);for(let ht of[-.1,.1]){let at=[rt(ht,-.085,-.76).applyMatrix4(K),rt(ht,-.085,.76).applyMatrix4(K)];_(at,.03,11,q*.1,2,10)}for(let ht=-6;ht<=6;ht++)_([rt(-.24,-.145,ht*.125).applyMatrix4(K),rt(.24,-.145,ht*.125).applyMatrix4(K)],.005,4,.3,1,5);for(let ht of[-.24,-.08,.08,.24])_([rt(ht,-.145,-.8).applyMatrix4(K),rt(ht,-.145,.8).applyMatrix4(K)],.005,4,.3,1,5);for(let ht of[-.45,.45])ue.push({p:rt(0,-.12,ht).applyMatrix4(K),i:q,w:q===2?.42:.72})});let Xt=ue.map(T=>{let B=new Pe(T.p.x,T.p.y,T.p.z,T.w);return B.day=!0,B}),fe=Y.map(()=>rt()),Ge=[1,1,1],J={uT:{value:0},uRL:{value:ue.map(T=>new Pe(T.p.x,T.p.y,T.p.z,T.w))},uLz:{value:new H(1,1,1)},uSp:{value:Y.map(T=>T.c)},uSn:{value:Y.map(T=>T.n)},uSx:{value:Y.map(T=>new Pe(T.x.x,T.x.y,T.x.z,T.hw))},uSh:{value:Y.map(T=>T.hh)},uSc:{value:fe},uMa:{value:null},uMn:{value:null},uCa:{value:null},uCn:{value:null},uHl:xi.uHl,uLp:{value:rt()},uDir:{value:rt(0,0,-1)},uOr:{value:rt()},uAt:{value:null},uFe:{value:null},uTa:{value:null},uFoc:{value:-1},uHov:{value:-1},uFk:{value:0},uRj:{value:new Pe(-4.9,1.25,-2.6,2.6)},uCh:{value:Y.map(()=>0)},uKi:{value:Y.map(T=>T.id.cam!=null?-1-T.id.cam:Math.max(0,T.id.pr))},uVl:{value:Y.map(T=>T.id.pr>=0?t[T.id.pr].v??-1:-1)},uVr:{value:[[0,0,2],[896,0,2],[1792,0,2],[0,504,2],[896,504,2],[1792,504,1],[2240,504,1],[1792,756,1],[2240,756,1],[0,1008,1],[448,1008,1],[896,1008,1],[1344,1008,1]].map(([T,B,G])=>new Pe(T/2688,B/1260,448*G/2688,252*G/1260))},uVp:{value:new Ae(1.5/2688,1.5/1260)},uVi:{value:null},uHd:{value:null},uHf:{value:0},uSel:{value:-1},uSk:{value:0}},x=`layout(location=0) out highp vec4 gA;layout(location=1) out highp vec4 gB;
`,m=Kn,U=`uniform vec4 uRL[6];uniform vec3 uLz;uniform vec3 uSp[${Kn}],uSn[${Kn}],uSc[${Kn}];uniform vec4 uSx[${Kn}];uniform float uSh[${Kn}];const vec3 FL=vec3(.66,1.,.90);
 float ggx(vec3 N,vec3 V,vec3 L,float a){vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.04),a2=a*a,d=nh*nh*(a2-1.)+1.,k=a*.5+.06;return a2/(3.1416*d*d)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
 // reflejo de las pantallas en una superficie: rayo contra cada rectangulo, borde mas blando mientras mas rugoso y lejos
 vec3 espejo(vec3 P,vec3 r,float ro){vec3 o=vec3(0.);for(int i=0;i<${Kn};i++){float dn=dot(r,uSn[i]);if(dn>-.02)continue;vec3 q=uSp[i]-P;float t=dot(q,uSn[i])/dn;if(t<.02)continue;vec3 h=r*t-q,sx=uSx[i].xyz,sy=cross(uSn[i],sx);float b=.02+ro*t*.75,hw=uSx[i].w,hh=uSh[i];
   float m=smoothstep(hw+b,hw-b,abs(dot(h,sx)))*smoothstep(hh+b,hh-b,abs(dot(h,sy)));o+=uSc[i]*m*min(1.,hw/(hw+b*.8));}return o;}
`,V=new ke({glslVersion:qn,uniforms:J,side:mn,vertexShader:"attribute vec3 aO;attribute vec2 aT;attribute float aE;varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;void main(){vE=aE;vP=position;vN=normal;vO=aO;vT=aT;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:x+`varying float vE;varying vec3 vP,vN,vO,vW;varying vec2 vT;uniform float uT,uFk;uniform sampler2D uMa,uMn,uCa,uCn;uniform vec3 uHl,uLp,uDir,uOr;uniform vec4 uRj;${xn}${U}
 vec3 sq(vec3 c){return c*c*(c*.3+.7);}
 void main(){vec3 N=normalize(vN),V=cameraPosition-vW;float D=length(V);V/=D;if(dot(N,V)<0.)N=-N;float ty=floor(vT.x+.5),s=vT.y,ro=.6,f0=.04,ao=1.;vec3 al=vec3(.05),em=vec3(0.),nt=vec3(0.);
  vec3 d1=dFdx(vO),d2=dFdy(vO),no=abs(cross(d1,d2));vec2 uv,u1,u2;if(no.z>=no.x&&no.z>=no.y){uv=vO.xy;u1=d1.xy;u2=d2.xy;}else if(no.x>no.y){uv=vO.zy;u1=d1.zy;u2=d2.zy;}else{uv=vO.xz;u1=d1.xz;u2=d2.xz;}
  vec3 p1=dFdx(vW),p2=dFdy(vW),q2=cross(p2,N),q1=cross(N,p1),Tg=q2*u1.x+q1*u2.x,Bg=q2*u1.y+q1*u2.y;float im=inversesqrt(max(dot(Tg,Tg),dot(Bg,Bg))+1e-20);Tg*=im;Bg*=im;
  #define TX(t,k) textureGrad(t,uv*(k)+s*3.1,u1*(k),u2*(k)).rgb
  if(ty<1.5){vec3 c=sq(TX(uCa,2.4)),n=TX(uCn,2.4);vec3 b=s<.62?vec3(.020,.019,.0185):s<.78?vec3(.115,.018,.012):s<.88?vec3(.165,.098,.020):vec3(.105,.103,.095);if(ty>.5)b=vec3(.052,.050,.047);al=b*c*2.6+vec3(.022,.019,.016)*smoothstep(.28,.62,c.r-c.b*.55);nt=vec3(n.rg*2.-1.,0.)*.8;ro=min(1.,n.b*1.1);
   if(ty>.5){float w=smoothstep(9.,4.,D),h=vO.y*72.;nt.y+=cos(h)*.95*w;ao*=mix(.72,.25+.75*smoothstep(-1.,.35,sin(h)),w);f0=.09;ro=.5;}}
  else if(ty<4.5||ty>12.5&&ty<13.5){vec3 c=sq(TX(uMa,.72)),n=TX(uMn,.72);al=c;nt=vec3(n.rg*2.-1.,0.)*.9;ro=min(1.,n.b*1.15);f0=mix(.14,.035,smoothstep(.42,.74,ro));float big=fbm(vP*vec3(.9,.9,.7)+s*7.);al*=.35+1.0*big;
   if(ty<3.5||ty>12.5&&ty<13.5){vec2 pn=ty>12.5?vec2(1.2,.9):vec2(1.35,1.25),g=vO.xy/pn;g.x+=floor(g.y)*.5*step(ty,4.);vec2 f=fract(g),e2=min(f,1.-f)*pn;float e=min(e2.x,e2.y),id=h31(vec3(floor(g),ty));al*=.55+.6*id;float gr=smoothstep(.020,.0,e);{vec2 w=vec2(h31(vec3(floor(g),5.)),h31(vec3(floor(g),8.)))-.5;nt.xy+=w*.10+(f-.5)*(h31(vec3(floor(g),11.))-.35)*.34;vec2 dq=vO.xy*2.1+id*9.;nt.xy+=(vec2(n3(vec3(dq+vec2(.15,0.),3.)),n3(vec3(dq+vec2(0.,.15),3.)))-n3(vec3(dq,3.)))*1.6;}ao*=1.-.9*gr;nt.xy+=(e2.x<e2.y?vec2(f.x<.5?1.:-1.,0.):vec2(0.,f.y<.5?1.:-1.))*smoothstep(.04,.01,e)*.8;
    al=mix(al,vec3(.050,.022,.011)*(.6+.8*big),smoothstep(.28,0.,e)*.5*smoothstep(.35,.6,fbm(vP*4.)));vec2 bc=fract(g*vec2(6.,5.))-.5;float rb=length(bc*pn/vec2(6.,5.));float rv=smoothstep(.026,.018,rb)*step(e,.14)*step(.05,e);nt.xy+=bc*3.*rv;al*=1.-.25*rv;
    if(ty<3.5)al*=mix(1.,.55,smoothstep(.2,-1.6,vP.y));else{al*=.40;ao*=.8;}}}
  else if(ty<6.5){vec3 c=sq(TX(uCa,1.1)),n=TX(uCn,3.);vec3 b=s<.34?vec3(.050,.052,.050):s<.60?vec3(.085,.088,.074):s<.82?vec3(.135,.125,.100):vec3(.034,.036,.040);al=b*(.6+.9*c);float w=fbm(vP*2.3+s*9.);al=mix(al,vec3(.040,.030,.021),smoothstep(.50,.80,w)*.55);al=mix(al,vec3(.15,.135,.11),smoothstep(.35,.9,N.y)*.30);nt=vec3(n.rg*2.-1.,0.)*.28;ro=.42+.25*n.b;f0=.045;
   if(s>.82&&s<.93){float g1=n3(vec3(vO.x*3.,vO.y*46.,vO.z*3.)+s*20.),g2=n3(vec3(vO.x*9.,vO.y*140.,vO.z*9.));al=mix(vec3(.070,.030,.013),vec3(.155,.075,.032),g1*.75+g2*.25);ro=.36;}else if(s>.93)al=mix(vec3(.23,.075,.018),vec3(.13,.045,.016),w)*(.6+.8*c);
   // amarillento disparejo, mugre en las juntas, bordes pelados y rayones
   al*=mix(vec3(1.),vec3(1.08,.98,.78),smoothstep(.3,.7,n3(vP*1.7+s*4.)));vec3 tm=TX(uMa,1.15),t2=TX(uMa,3.1);float gm=smoothstep(.02,.30,tm.r-tm.b)*.72+smoothstep(.02,.30,t2.r-t2.b)*.28,ch=smoothstep(.58,.80,vE*.50+gm*.42);al=mix(al,s<.6?vec3(.155,.15,.135):vec3(.030,.028,.025),ch*.85);ro=mix(ro,.72,ch);al*=1.-.45*smoothstep(.45,.75,n3(vP*9.+3.))*(1.-vE)*.6;float ry=smoothstep(.93,.985,n3(vec3(vO.xy*vec2(7.,120.),vO.z*9.)+s*11.));al+=.035*ry;ro-=.12*smoothstep(.55,.7,n3(vP*6.+9.));}
  else if(ty<7.5){al=vec3(.010);ro=.45;}
  else if(ty<8.5){al=s<.6?vec3(.018):s<.85?vec3(.16,.15,.13):vec3(.12,.025,.018);ro=.35;f0=.05;}
  else if(ty<9.5){em=(s<.45?vec3(1.,.42,.08):s<.75?vec3(.25,1.,.42):vec3(1.,.10,.05))*(2.2+1.2*sin(uT*(1.+s*3.)+s*40.));al=vec3(.02);}
  else if(ty<10.5){vec3 c=sq(TX(uMa,.55)),n=TX(uMn,.55);al=c*.42;vec2 g=vO.xy/vec2(1.12,1.43),f=fract(g),e2=min(f,1.-f)*vec2(1.12,1.43);float e=min(e2.x,e2.y);float gr=smoothstep(.016,0.,e);ao*=1.-.9*gr;nt=vec3(n.rg*2.-1.,0.)*.75;ro=min(1.,n.b*1.05);
   // lamina antideslizante y charcos
   vec2 k=vO.xy*9.;k=mat2(.707,-.707,.707,.707)*k;vec2 ck=floor(k),fk=fract(k)-.5;if(mod(ck.x+ck.y,2.)>.5)fk=fk.yx;float ld=length(fk*vec2(1.,3.4));float bp=smoothstep(.46,.30,ld);nt.xy+=fk*vec2(2.,7.)*smoothstep(.10,.5,ld)*step(ld,.46)*smoothstep(9.,3.,D)*.6;al*=1.+.35*bp;
   float wt=smoothstep(.44,.60,fbm(vec3(vP.xz*.62,2.))+.06*fbm(vec3(vP.xz*4.,1.)));al*=mix(1.,.42,wt);ro=mix(ro,.07,wt);nt*=1.-.93*wt;f0=mix(.06,.045,wt);al*=.7;}
  else if(ty<11.5){float q=uLz[int(min(s,.2)*10.+.5)];em=s>.5?vec3(1.,.09,.03)*9.:vec3(.80,1.,.93)*15.*q;al=vec3(0.);}
  else if(ty>18.5){vec3 c=sq(TX(uCa,1.3)),n=TX(uCn,3.4),tm=TX(uMa,1.2);nt=vec3(n.rg*2.-1.,0.)*.22;al=s>.6?vec3(.20,.014,.010)*(.6+.8*c):vec3(.017,.018,.019)*(.6+.9*c);ro=.34+.28*n.b;f0=.045;float ch=smoothstep(.62,.84,vE*.52+smoothstep(.02,.30,tm.r-tm.b)*.42);al=mix(al,vec3(.085,.083,.078),ch*.8);ro=mix(ro,.7,ch);al=mix(al,vec3(.11,.10,.082),smoothstep(.45,.95,N.y)*.30);}
  else if(ty>17.5){vec3 c=sq(TX(uCa,2.)),n=TX(uCn,3.);al=vec3(.36,.215,.075)*(.45+.8*c);al=mix(al,vec3(.05,.032,.014),smoothstep(.5,.8,fbm(vP*9.+s*9.))*.75);nt=vec3(n.rg*2.-1.,0.)*.3;ro=.34+.2*n.b;f0=.42;}
  else if(ty>16.5){vec3 c=sq(TX(uCa,.8)),n=TX(uCn,2.6);float m=n3(vec3(vO.x*2.3,vO.y*5.,vO.z*2.)+s*9.)*.6+fbm(vP*6.)*.4;al=mix(vec3(.040,.015,.008),vec3(.105,.040,.017),smoothstep(.3,.75,m))*(.7+.6*c);nt=vec3(n.rg*2.-1.,0.)*.16;ro=.24+.30*n.b*smoothstep(.35,.7,fbm(vP*4.+2.));f0=.05;al=mix(al,vec3(.12,.105,.085),smoothstep(.40,.95,N.y)*.35);}
  else if(ty>15.5){vec3 c=sq(TX(uCa,1.2)),n=TX(uCn,2.8),tm=TX(uMa,1.0);al=vec3(.060,.070,.040)*(.55+.9*c);nt=vec3(n.rg*2.-1.,0.)*.4;ro=.55+.25*n.b;float ch=smoothstep(.50,.74,vE*.50+smoothstep(.02,.30,tm.r-tm.b)*.48);al=mix(al,tm.r-tm.b>.16?vec3(.085,.035,.015):vec3(.16,.158,.15),ch*.9);f0=mix(.04,.16,ch);al=mix(al,vec3(.12,.10,.075),smoothstep(.4,.95,N.y)*.35);}
  else if(ty>14.5){vec2 w=vO.xy*210.;float t=(.5+.5*sin(w.x))*(.5+.5*sin(w.y))+.5*step(.5,fract((floor(w.x/6.283)+floor(w.y/6.283))*.5));al=mix(vec3(.050,.038,.024),vec3(.155,.122,.075),t*.75)*(.6+.7*fbm(vP*7.));al=mix(al,vec3(.035,.026,.017),smoothstep(.5,.8,fbm(vP*3.+5.))*.5);nt=vec3(cos(w.x),cos(w.y),0.)*.35*smoothstep(4.,1.5,D);ro=.95;}
  else if(ty>13.5){vec3 c=sq(TX(uCa,3.));al=mix(vec3(.20,.125,.062),vec3(.34,.31,.24),step(.5,s))*(.5+.7*c);ro=.85;}
  else{vec3 c=sq(TX(uCa,1.6)),n=TX(uCn,2.);nt=vec3(n.rg*2.-1.,0.)*.35;al=vec3(.17,.165,.15)*(.5+.7*c);al=mix(al,vec3(.04,.028,.018),smoothstep(.5,.8,fbm(vP*5.+s*9.))*.6);ro=.38+.2*n.b;f0=.18;vec3 tm=TX(uMa,1.3),t2=TX(uMa,3.7);float ch=smoothstep(.56,.80,vE*.46+(smoothstep(.02,.30,tm.r-tm.b)*.7+smoothstep(.02,.30,t2.r-t2.b)*.3)*.46);al=mix(al,vec3(.055,.026,.013),ch*.8);ro=mix(ro,.85,ch);f0=mix(f0,.04,ch);al+=.05*smoothstep(.94,.99,n3(vec3(vO.x*8.,vO.y*130.,s*9.)));}
  N=normalize(N-(Tg*nt.x+Bg*nt.y)*smoothstep(26.,6.,D));if(dot(N,V)<.02)N=normalize(N+V*(.04-dot(N,V)));vec3 fw=fwidth(N);ro=clamp(sqrt(ro*ro+min(.2,dot(fw,fw)*.3)),.06,1.);float a=max(ro*ro,.012);
  vec3 amb=al*vec3(.018,.028,.032),dir=vec3(0.);float fr=f0+(1.-f0)*pow(1.-max(dot(N,V),0.),5.)*(1.-ro)*.85;
  for(int i=0;i<6;i++){vec3 l=uRL[i].xyz-vP;float d2=dot(l,l);l/=sqrt(d2);float w=uRL[i].w*uLz[i/2]*smoothstep(-.12,.35,l.y+.0);float p=w/(.35+d2);dir+=FL*p*(al*max(dot(N,l),0.)*5.2+(f0+(1.-f0)*pow(1.-max(dot(V,normalize(l+V)),0.),5.))*ggx(N,V,l,max(a,.03))*5.);amb+=FL*al*uRL[i].w*uLz[i/2]*.13/(1.+d2*.35);}
  for(int i=0;i<${Kn};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);vec3 l=q/sqrt(d2);float c=max(-dot(l,uSn[i]),0.);if(c<=0.)continue;float ar=uSx[i].w*uSh[i]*4.;amb+=uSc[i]*al*max(dot(N,l)*.85+.15,0.)*c*ar/(.25+d2)*.75;}
  {vec3 l=uRj.xyz-vP;float d2=dot(l,l);l/=sqrt(d2);float p=uRj.w/(.25+d2*.8);dir+=vec3(1.,.10,.035)*p*(al*(max(dot(N,l),0.)*6.)+(f0+.03)*ggx(N,V,l,max(a,.04))*5.);amb+=vec3(1.,.10,.035)*al*uRj.w*.30/(1.+d2*.5);}
  if(ro<.5||ty>9.5&&ty<10.5){vec3 r=reflect(-V,N);amb+=espejo(vP+N*.01,r,ro)*(ty>9.5&&ty<10.5?fr*5.5+.05*(1.-ro):fr*1.5)*mix(1.,.25,ro);}
  vec3 hl=uLp-vW;float hd=length(hl);hl/=hd;dir+=uHl*smoothstep(.55,.99,dot(-hl,uDir))/(1.+hd*hd*.25)*al*max(dot(N,hl),0.)*.28;
  vec3 qa=amb*ao+em,qb=dir*mix(ao,1.,.35);if(!(dot(qa,vec3(1.))<1e4))qa=vec3(0.);if(!(dot(qb,vec3(1.))<1e4))qb=vec3(0.);qb*=min(1.,5./max(max(qb.r,qb.g),max(qb.b,1e-3)));gA=vec4(qa,1.);gB=vec4(qb,1.);}`}),Q=new ln;Q.setAttribute("position",new Te(r.p,3)),Q.setAttribute("normal",new Te(r.n,3)),Q.setAttribute("aO",new Te(r.o,3)),Q.setAttribute("aE",new Te(r.e,1)),Q.setAttribute("aT",new Te(r.t,2)),Q.setIndex(r.i);let k=new Fn,mt=new Le(Q,V);mt.frustumCulled=!1,k.add(mt);let lt=new ln;lt.setAttribute("position",new Te(ft.p,3)),lt.setAttribute("normal",new Te(ft.n,3)),lt.setAttribute("aU",new Te(ft.u,4)),lt.setAttribute("aR",new Te(ft.r,1)),lt.setIndex(ft.i);let Tt=new ke({glslVersion:qn,uniforms:J,vertexShader:"attribute vec4 aU;attribute float aR;varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;void main(){vR=aR;vU=aU;vP=position;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:x+`varying float vR;varying vec4 vU;varying vec3 vP,vN,vW;uniform sampler2D uAt,uFe,uVi,uHd;uniform float uHf,uVl[${Kn}];uniform float uT,uFoc,uHov;uniform float uCh[${Kn}],uKi[${Kn}];${xn}${U}
 // la imagen se entrega tal cual: sin lineas, sin ruido, sin recorte. gB.a=0 le avisa a la camara que no la toque
 uniform vec4 uVr[13];uniform vec2 uVp;uniform float uSel;
 vec3 senal(vec2 u,float ki,int id){float vl=uVl[id];u=clamp(u,0.,1.);
  if(vl>=0.){vec4 r=uVr[int(vl+.5)];vec2 q=r.xy+r.zw*clamp(vec2(u.x,1.-u.y),uVp/r.zw,1.-uVp/r.zw);vec3 v=texture2D(uVi,vec2(q.x,1.-q.y)).rgb;float g=uSel==float(id)?uHf:0.;return g>0.?mix(v,texture2D(uHd,u).rgb,g):v;}
  if(ki<0.){float c=-1.-ki;vec3 v=texture2D(uFe,vec2((c+mix(.004,.996,u.x))/3.,u.y)).rgb;float l=dot(v,vec3(.35,.5,.15));return mix(vec3(l)*vec3(.88,.98,1.02),v,.18);}
  vec2 c=vec2(mod(ki,5.),floor(ki/5.));return texture2D(uAt,vec2((c.x+mix(.004,.996,u.x))/5.,1.-(c.y+1.-u.y)/4.)).rgb;}
 uniform float uSk;
 void main(){int id=int(vU.z+.5);vec2 p=vU.xy;float rr=pow(pow(abs(p.x),vR)+pow(abs(p.y),vR),1./vR);if(rr>1.)discard;
  // tv: 1 = televisor encendido en la pared, 0 = el plano limpio. Se va suave mientras la camara se acerca
  float tv=uSel==float(id)?1.-uSk:1.,ki=uKi[id],s=fract(float(id)*.618);vec2 u=p*.5+.5;
  vec2 m=p*vec2(uSx[id].w,uSh[id]);float fy=max(fwidth(m.y),1e-6),fx=max(fwidth(m.x),1e-6);
  if(tv>.002){float t=uT+s*37.,ev=step(.86,h31(vec3(floor(t*.4),s*9.,1.)))*smoothstep(.10,0.,abs(fract(t*.4)-.12));u.x+=tv*((h31(vec3(floor(m.y*70.),floor(uT*40.),s))-.5)*(.0010+.018*ev)+sin(m.y*9.+t*2.)*.0006);}
  vec3 c;if(tv>.002){float ca=.0011*tv;c=vec3(senal(u+vec2(ca,0.),ki,id).r,senal(u,ki,id).g,senal(u-vec2(ca,0.),ki,id).b);
   vec3 k=c;float li=.5+.5*cos(m.y/.0152*6.2832),al=smoothstep(.50,.12,fy/.0152);k*=1.+al*(.17-.40*li);
   float q=m.x/.0114*3.,am=smoothstep(.21,.07,fx/.0114);vec3 ms=.5+.5*cos((q+vec3(0.,1.,2.))*2.0944);k*=mix(vec3(1.),.80+.42*ms,am);
   k+=(h31(vec3(floor(m*260.),floor(uT*24.)+s*50.))-.5)*.075;k*=1.+.07*smoothstep(.18,0.,abs(fract(u.y*.8-uT*.09-s)-.5));
   k=k*.93+vec3(.022,.032,.036);k*=1.-.34*pow(max(abs(p.x),abs(p.y)),6.)-.10*dot(p,p)*.5;c=mix(c,k,tv);}
  else c=senal(u,ki,id);
  c=pow(max(c,0.),vec3(2.2));float I=uHov==float(id)?1.18:1.;if(uSk>0.&&uSel!=float(id))I*=mix(1.,.22,uSk);c*=I;
  vec3 N=normalize(vN+vec3(uSx[id].xyz)*p.x*.10*tv),V=normalize(cameraPosition-vW);float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);vec3 rf=reflect(-V,N),sp=vec3(0.);for(int i=0;i<6;i++){vec3 l=normalize(uRL[i].xyz-vP);sp+=FL*uLz[i/2]*uRL[i].w*pow(max(dot(rf,l),0.),320.);}
  c+=(sp*fr*3.2+vec3(.0016,.0022,.0025))*tv;gA=vec4(c,1.);gB=vec4(0.);}`}),It=new Le(lt,Tt);It.frustumCulled=!1,k.add(It);let bt=new ln;bt.setAttribute("position",new Te(qt.p,3)),bt.setAttribute("uv",new Te(qt.u,2)),bt.setIndex(qt.i);let Lt=new ke({glslVersion:qn,uniforms:J,side:mn,vertexShader:"varying vec2 vU;varying vec3 vP,vW;void main(){vU=uv;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:x+`varying vec2 vU;varying vec3 vP,vW;uniform sampler2D uTa,uCn;${xn}${U}void main(){vec4 t=texture2D(uTa,vU);if(t.a<.5)discard;vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),V=cameraPosition-vW;if(dot(N,V)<0.)N=-N;vec3 al=t.rgb*t.rgb*(.8+.3*texture2D(uCn,vU*vec2(3.,9.)).b),o=al*.06;
  for(int i=0;i<6;i++){vec3 l=uRL[i].xyz-vP;float d2=dot(l,l);o+=FL*uRL[i].w*uLz[i/2]*al*(max(dot(N,normalize(l)),0.)*2.2+.35)/(.5+d2);}for(int i=0;i<${Kn};i++){vec3 q=uSp[i]-vP;float d2=dot(q,q);o+=uSc[i]*al*.05/(.15+d2);}gA=vec4(o,1.);gB=vec4(0.,0.,0.,1.);}`}),ne=new Le(bt,Lt);ne.frustumCulled=!1,k.add(ne);{let T=[],B=[],G=[],q=0;_e.forEach(([at,ut,wt],xt)=>{let dt=L(at,An-.34,ut,wt),Dt=i?9:5;for(let $t=0;$t<Dt;$t++){let se=($t/(Dt-1)-.5)*2;for(let[xe,De]of[[-1,0],[1,0],[1,1],[-1,1]]){let he=1+De*.75;c.set(se*.2*he+se*De*.25,-De*2.9,xe*.8*he).applyMatrix4(dt),T.push(c.x,c.y,c.z),B.push(xe,De,xt,$t*.37+xt)}G.push(q,q+1,q+2,q,q+2,q+3),q+=4}});let K=new ln;K.setAttribute("position",new Te(T,3)),K.setAttribute("aU",new Te(B,4)),K.setIndex(G);let ht=new Le(K,new ke({glslVersion:qn,uniforms:J,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:mn,blending:Ni,blendSrc:li,blendDst:li,vertexShader:"attribute vec4 aU;varying vec4 vU;varying vec3 vP,vW;void main(){vU=aU;vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:x+`varying vec4 vU;varying vec3 vP,vW;uniform float uT;uniform vec3 uLz;${xn}void main(){vec3 V=cameraPosition-vW;float D=length(V);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float f=abs(dot(n,V/D));float e=smoothstep(1.,.55,abs(vU.x))*exp(-vU.y*3.6)*smoothstep(1.,.6,vU.y)*smoothstep(0.,.05,vU.y);float g=.45+.9*fbm(vec3(vP.x*1.3,vP.y*.9-uT*.04,vP.z*1.3+uT*.05)+vU.w);gA=vec4(0.);gB=vec4(vec3(.42,1.,.84)*e*g*smoothstep(.03,.55,f)*smoothstep(.3,1.6,D)*uLz[int(vU.z+.5)]*${i?".030":".050"},0.);}`}));ht.frustumCulled=!1,ht.renderOrder=6,k.add(ht)}let gt=(T,B)=>{let G=document.createElement("canvas");return G.width=T,G.height=B,[G,G.getContext("2d")]},Ut=T=>{let B=new Ar(T);return B.colorSpace=wn,B.generateMipmaps=!0,B.minFilter=In,B.anisotropy=i?8:2,B},Ot=i?640:320,F=Ot*.5625,[vt,$]=gt(Ot*5,F*4),[Gt,Mt]=gt(1024,t.length*96);J.uAt.value=Ut(vt),J.uTa.value=Ut(Gt),J.uTa.value.flipY=!1;function pt(T){let B=Ot/640;$.fillStyle="#000",$.fillRect(0,0,vt.width,vt.height),t.forEach((K,ht)=>{if(K.v!=null)return;let at=ht%5*Ot,ut=Math.floor(ht/5)*F,wt=xe=>Array.isArray(xe)?xe[T?1:0]:xe;$.save(),$.beginPath(),$.rect(at,ut,Ot,F),$.clip(),$.translate(at,ut),$.scale(B,B);let xt=$.createRadialGradient(320,170,20,320,180,420);xt.addColorStop(0,"#101314"),xt.addColorStop(1,"#040505"),$.fillStyle=xt,$.fillRect(0,0,640,360),$.textAlign="center",$.textBaseline="alphabetic",$.fillStyle="#ece7db";let dt=K.t.split(" "),Dt=96,$t;do{Dt-=4,$.font=`${Dt}px Mano,"Segoe Print",cursive`,$t=[""];for(let xe of dt){let De=($t[$t.length-1]+" "+xe).trim();$.measureText(De).width>540&&$t[$t.length-1]?$t.push(xe):$t[$t.length-1]=De}}while($t.length>2&&Dt>40);let se=178-($t.length-1)*Dt*.4;$t.forEach((xe,De)=>$.fillText(xe,320,se+De*Dt*.8)),$.fillStyle="#9fa6a5",$.font="500 23px Archivo,Arial,sans-serif",$.fillText(wt(K.r),320,262,580),$.font="400 20px Archivo,Arial,sans-serif",$.fillText(wt(K.s),320,292,580),$.restore()}),J.uAt.value.needsUpdate=!0,Mt.clearRect(0,0,1024,Gt.height);let G=5,q=()=>(G=G*16807%2147483647)/2147483647;t.forEach((K,ht)=>{let at=ht*96;Mt.fillStyle=["#e8dfc6","#dfe0da","#e6d6a4"][ht%3],Mt.beginPath(),Mt.moveTo(8+q()*8,at+7);for(let wt=0;wt<=8;wt++)Mt.lineTo(1002+q()*16,at+7+wt*10);Mt.lineTo(1006,at+89);for(let wt=8;wt>=0;wt--)Mt.lineTo(4+q()*16,at+7+wt*10);Mt.fill(),Mt.fillStyle="#15161a",Mt.textAlign="center",Mt.textBaseline="middle";let ut=92;do Mt.font=`${ut}px Mano,"Segoe Print",cursive`,ut-=3;while(Mt.measureText(K.t).width>940&&ut>30);Mt.fillText(K.t,512,at+50)}),J.uTa.value.needsUpdate=!0}let Yt=Array.from({length:15},()=>[.25,.28,.3]);function ve(T,B,G,q){J.uT.value=T,J.uFoc.value=G,J.uHov.value=q;let K=Math.sin(T*1.7)+Math.sin(T*2.9+1)+Math.sin(T*.83);Ge[0]=1,Ge[1]=K>2.1?.35+.65*Math.abs(Math.sin(T*43)):1,Ge[2]=.95,J.uLz.value.set(...Ge),Y.forEach((ht,at)=>{let ut=at*.618%1,wt=J.uVl.value[at],xt=wt>=0?Yt[wt]:null;if(xt){let Dt=(.94+.06*Math.sin(T*(3+ut*5)+ut*30))*(G>=0?G===at?1.15:.45:1)*(q===at?1.3:1);fe[at].set(xt[0],xt[1],xt[2]).multiplyScalar(Dt);return}let dt=(ht.id.cam!=null?.42:.24)*(.93+.07*Math.sin(T*(3+ut*5)+ut*30))*(G>=0?G===at?1:.45:1)*(q===at?1.3:1);fe[at].set(.74,.93,1).multiplyScalar(dt)}),Xt.forEach((ht,at)=>{ht.w=ue[at].w*Ge[ue[at].i]*B*.8})}return{group:k,U:J,L:Xt,mons:Y,medida:Yt,update:ve,rotular:pt,tris:r.i.length/3,mats:[J.uAt,J.uTa]}}var lh=`const S=1/1.34,EX=-3.494,EY=-28.437,EZ=-9.80;let P,n;
const f32=new Float32Array(1),i32=new Int32Array(f32.buffer);
function hf(v){f32[0]=v;const x=i32[0],s=x>>16&0x8000,e=(x>>23&255)-112,m=x&0x7fffff;if(e<=0){if(e<-10)return s;return s|((m|0x800000)>>(14-e));}if(e>=31)return s|0x7bff;return s|e<<10|m>>13;}
async function png(buf){const b=new Uint8Array(buf),v=new DataView(buf);let o=8,w=0;const z=[];while(o<b.length){const l=v.getUint32(o),t=String.fromCharCode(b[o+4],b[o+5],b[o+6],b[o+7]);if(t==='IHDR')w=v.getUint32(o+8);if(t==='IDAT')z.push(b.subarray(o+8,o+8+l));o+=l+12;}
 const r=new Uint8Array(await new Response(new Blob(z).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),h=r.length/(w+1),u=new Uint8Array(w*h);for(let i=0;i<h;i++)u.set(r.subarray(i*(w+1)+1,(i+1)*(w+1)),i*w);return u.buffer;}
function dec(b){const h=new DataView(b);n=h.getUint32(0,true);const lo=[0,1,2].map(i=>h.getFloat32(4+4*i,true)),hi=[0,1,2].map(i=>h.getFloat32(16+4*i,true)),u=new Uint8Array(b,28),pl=k=>k*n;
 const W=2048,H=Math.ceil(n/W),A=new Float32Array(W*H*4),B=new Uint32Array(W*H*4);P=new Float32Array(n*3);const acc=[0,0,0],se=new Float32Array(256);for(let i=0;i<256;i++)se[i]=Math.exp(i/255*9.5-9)*S;
 const G=.2,gx=130,gy=150,x0=2.68-13,y0=-3.8-15,zs=new Float32Array(gx*gy),zw=new Float32Array(gx*gy),r=[0,0,0],q=[0,0,0,0],s=[0,0,0],M=new Float32Array(9),m=new Float32Array(9);
 for(let i=0;i<n;i++){for(let a=0;a<3;a++){const z=u[pl(a*2)+i]<<8|u[pl(a*2+1)+i];acc[a]=(acc[a]+(z&1?-((z+1)>>1):z>>1))&65535;}
  const x=(lo[0]+acc[0]/65535*(hi[0]-lo[0])-EX)*S,y=-(lo[1]+acc[1]/65535*(hi[1]-lo[1])-EY)*S,z=-(lo[2]+acc[2]/65535*(hi[2]-lo[2])-EZ)*S;P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;
  for(let k=0;k<3;k++)s[k]=se[u[pl(10+k)+i]];
  const v=(u[pl(13)+i]<<24|u[pl(14)+i]<<16|u[pl(15)+i]<<8|u[pl(16)+i])>>>0,k=v>>>30;r[0]=((v>>>20&1023)/1023*2-1)*.70710678;r[1]=((v>>>10&1023)/1023*2-1)*.70710678;r[2]=((v&1023)/1023*2-1)*.70710678;
  q[k]=Math.sqrt(Math.max(0,1-r[0]*r[0]-r[1]*r[1]-r[2]*r[2]));for(let j=0;j<3;j++)q[(k+1+j)%4]=r[j];
  const w=q[0],a=q[1],c=q[2],d=q[3];M[0]=1-2*(c*c+d*d);M[1]=2*(a*c-w*d);M[2]=2*(a*d+w*c);M[3]=-2*(a*c+w*d);M[4]=-(1-2*(a*a+d*d));M[5]=-2*(c*d-w*a);M[6]=-2*(a*d-w*c);M[7]=-2*(c*d+w*a);M[8]=-(1-2*(a*a+c*c));
  for(let j=0;j<9;j++)m[j]=M[j]*s[j%3];const g=64,cv=(p,t)=>(m[p*3]*m[t*3]+m[p*3+1]*m[t*3+1]+m[p*3+2]*m[t*3+2])*g,j=i*4,op=u[pl(9)+i];
  A[j]=x;A[j+1]=y;A[j+2]=z;B[j]=hf(cv(0,0))|hf(cv(0,1))<<16;B[j+1]=hf(cv(0,2))|hf(cv(1,1))<<16;B[j+2]=hf(cv(1,2))|hf(cv(2,2))<<16;B[j+3]=(u[pl(6)+i]|u[pl(7)+i]<<8|u[pl(8)+i]<<16|op<<24)>>>0;
  if(op>30&&z>-14){const I=Math.round((x-x0)/G),J=Math.round((y-y0)/G);if(I>=0&&J>=0&&I<gx&&J<gy){const t=op*s[0]*s[1]*s[2]/Math.min(s[0],s[1],s[2])*Math.exp((z+6)*2);zs[J*gx+I]+=t*z;zw[J*gx+I]+=t;}}}
 for(let c=0;c<gx*gy;c++)zs[c]=zw[c]>1e-9?zs[c]/zw[c]:-99;postMessage({A,B,W,H,n,z:{d:zs,G,gx,gy,x0,y0}},[A.buffer,B.buffer,zs.buffer]);}
onmessage=async e=>{if(e.data.b){try{dec(await png(e.data.b));}catch(x){postMessage({err:String(x)});}return;}
 const[fx,fy,fz]=e.data.f,d=new Float32Array(n);let lo=1e9,hi=-1e9;for(let i=0,j=0;i<n;i++,j+=3){const v=P[j]*fx+P[j+1]*fy+P[j+2]*fz;d[i]=v;if(v<lo)lo=v;if(v>hi)hi=v;}
 const N=65536,c=new Uint32Array(N+1),k=(N-1)/(hi-lo||1),q=new Uint16Array(n);for(let i=0;i<n;i++){const b=N-1-((d[i]-lo)*k|0);q[i]=b;c[b+1]++;}for(let i=0;i<N;i++)c[i+1]+=c[i];const o=new Uint32Array(n);for(let i=0;i<n;i++)o[c[q[i]]++]=i;postMessage({o},[o.buffer]);};
`;async function zo(i,t,e){let n=await fetch(i);if(!n.ok)throw Error(i+" "+n.status);let s=n.body.getReader(),r=[],a=0;for(;;){let{done:X,value:ot}=await s.read();if(X)break;r.push(ot),a+=ot.length,t&&t(a)}let o=await new Blob(r).arrayBuffer(),l=new Worker(URL.createObjectURL(new Blob([lh],{type:"text/javascript"}))),c=await new Promise((X,ot)=>{l.onmessage=Y=>Y.data.err?ot(Error(Y.data.err)):X(Y.data),l.onerror=ot,l.postMessage({b:o},[o])}),{A:u,B:h,W:d,H:p,n:v,z:S}=c,g=new di(u,d,p,Tn,Wn),f=new di(h,d,p,ir,si);f.internalFormat="RGBA32UI";for(let X of[g,f])X.minFilter=X.magFilter=bn,X.needsUpdate=!0;if(e){let X=e.getContext(),ot=40;for(let[Y,ft,Pt,St]of[[g,u,X.RGBA,X.FLOAT],[f,h,X.RGBA_INTEGER,X.UNSIGNED_INT]]){Y.source.dataReady=!1,e.initTexture(Y);let qt=e.properties.get(Y).__webglTexture;for(let Zt=0;Zt<p;Zt+=ot){let Se=Math.min(ot,p-Zt);e.state.activeTexture(X.TEXTURE0),e.state.bindTexture(X.TEXTURE_2D,qt),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,!1),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),X.pixelStorei(X.UNPACK_ALIGNMENT,4),X.texSubImage2D(X.TEXTURE_2D,0,0,Zt,d,Se,Pt,St,ft,Zt*d*4),e.state.unbindTexture(),await new Promise(ge=>requestAnimationFrame(ge))}}}let E=new ji;E.setAttribute("position",new Te([-2,-2,0,2,-2,0,2,2,0,-2,2,0],3)),E.setIndex([0,1,2,0,2,3]);let w=new Li(new Uint32Array(v),1);w.gpuType=tr,w.setUsage(Dc),E.setAttribute("aI",w),E.instanceCount=0;let b={tA:{value:g},tB:{value:f},uView:{value:new Ae},uF:{value:1},uIn:{value:0},uG:{value:null},uD:{value:null}},D=new ke({uniforms:b,transparent:!0,depthWrite:!1,blending:Ni,blendSrc:li,blendDst:Yi,vertexShader:`precision highp usampler2D;uniform sampler2D tA;uniform usampler2D tB;uniform vec2 uView;uniform float uF,uIn;uniform vec4 uG[3];uniform vec3 uD[3];attribute uint aI;varying vec2 vP;varying vec4 vC;
  void main(){ivec2 t=ivec2(int(aI)&2047,int(aI)>>11);vec3 a=texelFetch(tA,t,0).xyz;gl_Position=vec4(0.,0.,2.,1.);float al=1.;
   if(uIn>0.){vec2 r=a.xy*1.34;r.y=-r.y;float q=pow(clamp(1.-pow(abs(r.x/(r.x>0.?1.82:1.71)),2.2),0.,1.),.8);
    if((q>0.&&r.y>-.56*q&&r.y<.64*q&&a.z<1.239&&a.z>-3.)||length(a)<1.045||(a.z<.35&&length(a.xy)<1.25))al=1.-uIn;if(al<.01)return;}
   uvec4 b=texelFetch(tB,t,0);vec2 p0=unpackHalf2x16(b.x),p1=unpackHalf2x16(b.y),p2=unpackHalf2x16(b.z);mat3 C=mat3(p0.x,p0.y,p1.x,p0.y,p1.y,p2.x,p1.x,p2.x,p2.y)/64.;
   // cara elastica: cada agarre arrastra la piel con caida suave, y estira tambien la forma de cada splat
   vec3 w=a;mat3 J=mat3(1.);for(int i=0;i<3;i++){vec3 d=uD[i];if(dot(d,d)<1e-7)continue;vec3 e=a-uG[i].xyz;e.z*=.55;float r2=uG[i].w*uG[i].w,k=exp(-dot(e,e)/(2.*r2));w+=d*k;vec3 gk=-e*vec3(1.,1.,.55)/r2*k;J+=mat3(d*gk.x,d*gk.y,d*gk.z);}
   vec4 c=modelViewMatrix*vec4(w,1.);float d=-c.z;if(d<.12)return;mat3 R=mat3(modelViewMatrix)*J;C=R*C*transpose(R);float f=uF/d;vec3 jx=vec3(f,0.,f*c.x/d),jy=vec3(0.,f,f*c.y/d);
   float A=dot(jx,C*jx)+.10,B=dot(jx,C*jy),D=dot(jy,C*jy)+.10;float m=.5*(A+D),r=length(vec2(.5*(A-D),B)),l1=m+r,l2=max(m-r,.05);
   vec2 e=abs(B)<1e-5?(A>=D?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(B,l1-A));vec2 u=min(sqrt(2.*l1),1400.)*e,v=min(sqrt(2.*l2),1400.)*vec2(-e.y,e.x);
   vec4 q=projectionMatrix*c;vec2 n=q.xy/q.w;if(any(greaterThan(abs(n),vec2(1.8))))return;
   vP=position.xy;gl_Position=vec4(n+(position.x*u+position.y*v)/uView*2.,q.z/q.w,1.);vec4 k=vec4(uvec4(b.w,b.w>>8,b.w>>16,b.w>>24)&255u)/255.;
   vC=vec4(k.rgb*mix(.0,1.,smoothstep(-21.,-13.,a.y)),k.a*al*smoothstep(.12,.5,d));}`,fragmentShader:"varying vec2 vP;varying vec4 vC;void main(){float r=dot(vP,vP);if(r>4.)discard;float a=vC.a*exp(-r);if(a<.002)discard;gl_FragColor=vec4(vC.rgb*a,a);}"}),P=new Le(E,D);P.frustumCulled=!1,P.renderOrder=3;let A=!1,L=new H,y=new H,_,I=new Promise(X=>_=X);l.onmessage=X=>{X.data.o&&(w.array.set(X.data.o),w.needsUpdate=!0,E.instanceCount=v,A=!1,_())};let z=new Oe;function et(X){z.copy(X.matrixWorldInverse).multiply(P.matrixWorld);let ot=z.elements;y.set(-ot[2],-ot[6],-ot[10]).normalize(),!(A||y.dot(L)>.99992)&&(L.copy(y),A=!0,l.postMessage({f:[y.x,y.y,y.z]}))}let nt=(X,ot)=>{let Y=Math.round((X-S.x0)/S.G),ft=Math.round((ot-S.y0)/S.G);return Y<0||ft<0||Y>=S.gx||ft>=S.gy?-99:S.d[ft*S.gx+Y]};function ct(X,ot){let Y=(2.5-X.z)/ot.z;for(let ft=0;ft<200;ft++,Y+=.09/-ot.z){let Pt=X.x+ot.x*Y,St=X.y+ot.y*Y,qt=X.z+ot.z*Y;if(qt<-13)return null;let Zt=nt(Pt,St);if(Zt>-50&&qt<=Zt+.05)return new H(Pt,St,Zt)}return null}return{mesh:P,U:b,sort:et,busy:()=>A,first:I,pick:ct,n:v,dispose(){l.terminate(),E.dispose(),D.dispose(),g.dispose(),f.dispose()}}}var Cn=i=>document.getElementById(i),lr=document.documentElement,Xn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),me=(i,t,e)=>(e=Xn((e-i)/(t-i)),e*e*(3-2*e)),As=(i,t,e)=>i+(t-i)*e,Oi=matchMedia("(prefers-reduced-motion:reduce)").matches,Qi=window.__TEST,ts=Qt+6.6,cl=1.46,uh=[2.66,-1.9],Wr=.185,qr=.235,A0=.965,ll=1.7;function C0(i,t){let e=Math.log(t/ll),n=1.3;if(i<=Wr)return .26-t*Math.exp(-e*Math.pow(Math.max(i,0)/Wr,n));let s=ll*e*n/Wr,r=.26-ll,a=qr-Wr,o=(nh-r-s*a/2)/(a/2+A0-qr),l=Math.min(1,(i-Wr)/a),c=r+s*a*l+(o-s)*a*(l*l*l-l*l*l*l/2);if(i<=1)return i<qr?c:c+o*(i-qr);let u=c+o*(1-qr),h=ts-Gr.z-u,d=.24,p=o*d/h;return u+h*(1-Math.pow(1-Math.min(1,(i-1)/d),p))}async function R0(){let i=Cn("lienzo"),t=matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)<700,e=!t,n=new Uo({canvas:i,antialias:e&&(devicePixelRatio||1)<1.4,powerPreference:"high-performance",preserveDrawingBuffer:!!Qi});n.setClearColor(328707,1),n.outputColorSpace=Ri,n.toneMapping=ui;let s=new fi,r=new Sn(26,1,.02,160),a=new Fn;s.add(a);let o=Ku(e);o.root.remove(o.b),a.add(o.root),o.U.uL.value.set(-.3,.3,.9).normalize();let l=null,c=0,u=oh(e),h=new fi,d=Qu(e,xi);h.add(u.group);let p=globalThis.PROY||[],v=ch(e,p);{for(let O of["uMa","uMn","uCa","uCn","uLp"])v.U[O]=u.TX[O];v.U.uDir=u.U.uDir,v.group.traverse(O=>{if(O.material)for(let Z of["uMa","uMn","uCa","uCn","uLp","uDir"])O.material.uniforms[Z]=v.U[Z]});let C=vi(Qt);v.group.position.copy(C[0]),v.group.position.z-=ts-Qt,v.group.updateMatrixWorld(!0);for(let O of v.L)O.x+=v.group.position.x,O.y+=v.group.position.y,O.z+=v.group.position.z;h.add(v.group),u.dk.visible=!1}let S=Cn("viaje"),g=Cn("marco"),f=[...Cn("pie").children],E=Cn("ficha"),w=Cn("hueco"),b=Cn("hoja"),D=Cn("barra"),P=Cn("notas"),A=Cn("saltar"),L=Cn("carga"),y=1,_=1,I=Math.min(devicePixelRatio||1,e?2:1.75),z=I,et={depthBuffer:!0,generateMipmaps:!0,minFilter:In},nt=new fn(4,4,{...et,samples:e?4:0}),ct=new fn(4,4,et),X=new fn(4,4,et),ot=new fi,Y=new Ii,ft={tE:{value:nt.texture},tS:{value:ct.texture},uM:{value:new Oe},uK:{value:0},uAll:{value:0},uPx:{value:1},uAsp:{value:1},uZ:{value:0},uB:{value:0},uPu:{value:.165},uW:{value:0},uWp:{value:0},uC:{value:new Ae},uH:{value:1},uLs:{value:0},uT:{value:0}};{let C=new Le(new ni(2,2),new ke({uniforms:ft,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tE,tS;uniform mat4 uM;uniform float uK,uAll,uPx,uAsp,uZ,uT,uB,uPu,uH,uW,uWp,uLs;uniform vec2 uC;float L=0.;${xn}
 float h2(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec2 loc(vec2 n){vec4 a=uM*vec4(n,-1.,1.),b=uM*vec4(n,1.,1.);vec3 o=a.xyz/a.w,d=b.xyz/b.w-o;return(o+d*((1.10-o.z)/d.z)).xy;}
 vec3 comp(vec2 n,vec2 p){float x=abs(p.x),x2=x*x;float up=p.x>0.?.375-.184*x2-.165*x2*x2:.375-.327*x2-.1325*x2*x2,lw=p.x>0.?-.517+.13*x2:-.517+.30*x2;float f=max(p.y-up,lw-p.y);
  float m=1.-smoothstep(-.24,.02,f),r=length(p*vec2(1.,1.05));m*=smoothstep(0.,1.,uK*1.32-r*.30)*mix(smoothstep(.12,.92,uK),1.,smoothstep(uPu*.35,uPu*1.9,r));m=max(m,uAll);vec2 u=n*.5+.5;return mix(textureLod(tS,u,max(0.,L-uLs)).rgb,textureLod(tE,u,L).rgb,m);}
 void main(){vec2 q0=v;
  // viento: el centro (el ojo) queda quieto; hacia los lados la imagen ondula, se estira y deja estelas de distinto largo
  vec2 w0=v-uC,wn=normalize(w0*vec2(uAsp,1.)+1e-5);float wr=length(w0*vec2(1.,.82)),w1=max(.26,uPx*.72),W=uW*smoothstep(w1,w1+.84,wr),est=0.,luz=0.;
  if(W>.001){float z=wr*1.5-uWp;est=smoothstep(.15,.85,n3(vec3(wn*2.6,z*.8)));
   float o1=n3(vec3(wn*3.2,wr*3.4-uWp*2.1))-.5,o2=n3(vec3(wn*3.8+5.,wr*4.6-uWp*2.6))-.5;float o3=n3(vec3(wn*3.2,(wr+.05)*3.4-uWp*2.1))-.5;luz=(o3-o1)*2.2;w0*=1.-W*(.12+.30*o1);w0+=vec2(-wn.y/uAsp,wn.x)*o2*W*.11;q0=uC+w0;}
  float lar=W*(.16+.16*est);
  vec2 p=loc(q0),px=vec2(uPx/uAsp,uPx);float r=length(p),k=uB;
  // el foco esta al fondo de la pupila: iris, esclera, parpado y piel se van juntos, con el mismo radio
  float R=(.052*smoothstep(uPu*.12,uPu*1.10,r)+.012*smoothstep(.5,1.7,r))*uB;L=max(0.,log2(max(1.,max(R*uPx*.30,lar*wr*.045)*uH*.5)));vec3 c=vec3(0.);float j=h2(gl_FragCoord.xy+fract(uT)*61.);
  for(int i=0;i<18;i++){float fi=float(i)+.5,a=fi*2.39996+j*6.283,q=sqrt(fi/18.);vec2 o=vec2(cos(a),sin(a))*q*R*px+v*((fi+j-.5)/18.-.5)*uZ*.16;float u=(fi+j-.5)/18.;o-=w0*(u-.12)*lar;vec2 n=clamp(q0+o,-.999,.999);float ca=min(1.,W*1.3)*(u-.5);vec3 kk=vec3(1.-ca*.9,1.,1.+ca*.9);c+=comp(n,p+(n-q0)/px)*kk;}c*=1.+W*luz*.34;
  c/=18.;float g=h2(gl_FragCoord.xy*.83+fract(uT*7.3)*113.)+h2(gl_FragCoord.xy*1.31+fract(uT*5.1)*71.)-1.;c+=g*.030*k*(.35+c.g)*(1.-smoothstep(.6,1.,uAll)*(1.-uZ));gl_FragColor=vec4(c,1.);}`}));C.frustumCulled=!1,ot.add(C)}let Pt=()=>{y=g.clientWidth,_=g.clientHeight,n.setPixelRatio(z),n.setSize(y,_,!1);for(let C of[nt,ct])C.setSize(Math.max(4,Math.round(y*z)),Math.max(4,Math.round(_*z)));X.setSize(Math.max(4,Math.round(y*z/2)),Math.max(4,Math.round(_*z/2))),d.size(y*z,_*z)},St={x:0,y:0,gx:0,gy:0,fx:0,fy:0,seen:!1};addEventListener("pointermove",C=>{St.x=C.clientX/innerWidth*2-1,St.y=1-C.clientY/innerHeight*2,St.seen=!0},{passive:!0});let qt=[0,1,2].map(()=>({g:new Pe(0,0,0,2.4),d:new H,v:new H,to:new H,on:!1})),Zt={value:qt.map(C=>C.g)},Se={value:qt.map(C=>C.d)},ge=new Zs,j=new Oe,st=new ti,Rt=new H,Ft=new H,Nt=null,pe=null,ie=0,R=0,_e=0,ee=0,ae=0,kt=0,ue=C=>{let O=i.getBoundingClientRect();return Ft.set((C.clientX-O.left)/O.width*2-1,1-(C.clientY-O.top)/O.height*2,.5).unproject(r),ge.origin.copy(r.position),ge.direction.copy(Ft).sub(r.position).normalize(),j.copy(a.matrixWorld).invert(),ge.applyMatrix4(j),ge},Xt=C=>{if(!l||kt>.03)return null;let O=ue(C);return l.pick(O.origin,O.direction)};i.addEventListener("pointerdown",C=>{if(kt>.03||!l||C.button>0)return;let O=Xt(C);if(O){let Z=qt[ae++%3];Z.g.set(O.x,O.y,O.z,2.3),Z.d.set(0,0,0),Z.v.set(0,0,0),Z.to.set(0,0,0),Z.on=!0,Nt=Z,st.setFromNormalAndCoplanarPoint(new H(0,0,1),O);try{navigator.vibrate&&navigator.vibrate(8)}catch{}}else if(C.pointerType==="mouse")pe=[C.clientX,C.clientY];else return;fe=O&&Math.abs(O.y)<1.3&&(Math.abs(O.x)<1.9||Math.abs(O.x-5.365)<1.9)?[C.clientX,C.clientY]:null,i.setPointerCapture(C.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",C=>{if(Nt){if(ue(C).intersectPlane(st,Rt)){Nt.to.set(Rt.x-Nt.g.x,Rt.y-Nt.g.y,0);let Z=Nt.to.length();Nt.to.multiplyScalar(11*Math.tanh(Z/11)/(Z||1)),Nt.to.z=.3*Nt.to.length()}}else if(pe)ee+=(C.clientX-pe[0])*.012,_e+=(C.clientY-pe[1])*.008,pe=[C.clientX,C.clientY];else if(C.pointerType==="mouse"){let O=Xt(C);i.style.cursor=O?Math.abs(O.y)<1.1&&(Math.abs(O.x)<1.7||Math.abs(O.x-5.365)<1.7)?"pointer":"grab":"default"}});let fe=null,Ge=C=>{fe&&C&&C.type==="pointerup"&&Math.hypot(C.clientX-fe[0],C.clientY-fe[1])<6&&Cn("entrar").click(),fe=null,Nt&&(Nt.on=!1,Xe(Nt.d.length())),Nt=null,pe=null,i.style.cursor=""};i.addEventListener("pointerup",Ge),i.addEventListener("pointercancel",Ge),i.addEventListener("touchstart",C=>{Xt(C.touches[0])&&C.preventDefault()},{passive:!1}),i.addEventListener("touchmove",C=>{Nt&&C.preventDefault()},{passive:!1});function J(C){let O=Math.max(1,Math.ceil(C/.006)),Z=C/O;for(let yt=0;yt<O;yt++){for(let Ct of qt)Ct.on?(Ft.copy(Ct.to).sub(Ct.d),Ct.v.addScaledVector(Ft,900*Z).multiplyScalar(Math.exp(-42*Z))):Ct.v.addScaledVector(Ct.d,-310*Z).multiplyScalar(Math.exp(-6.2*Z)),Ct.d.addScaledVector(Ct.v,Z),!Ct.on&&Ct.d.lengthSq()<1e-5&&Ct.v.lengthSq()<.001&&(Ct.d.set(0,0,0),Ct.v.set(0,0,0));_e*=Math.exp(-5*Z),ee*=Math.exp(-5*Z),ie+=_e*Z*6,R+=ee*Z*6,pe||(ie*=Math.exp(-1.6*Z),R*=Math.exp(-1.6*Z)),ie=Xn(ie,-.22,.22),R=Xn(R,-.5,.5)}}let x=Cn("trazos"),m=x.getContext("2d"),U=Cn("entrar"),V=Cn("jala"),Q=Array.from({length:9001},(C,O)=>{let Z=Math.sin(O*127.1+3.7)*43758.5453;return Z-Math.floor(Z)}),k=new H,mt=new H;function lt(C,O,Z){k.set(C,O,Z),mt.set(0,0,0);for(let yt of qt){if(yt.d.lengthSq()<1e-7)continue;let oe=C-yt.g.x,de=O-yt.g.y,ce=(Z-yt.g.z)*.55;mt.addScaledVector(yt.d,Math.exp(-(oe*oe+de*de+ce*ce)/(2*yt.g.w*yt.g.w)))}return k.add(mt).applyMatrix4(a.matrixWorld).project(r),[(k.x*.5+.5)*y,(.5-k.y*.5)*_]}let Tt=Array.from({length:90},(C,O)=>{let Z=O/89,yt=-2.5-Z*11.2,Ct=1+.06*Math.sin(Z*9)-.05*Z;return[.12+1.95*Ct*Math.cos(yt)+.16*Math.sin(Z*5),-.02-1.42*Ct*Math.sin(yt)*-1+.12*Math.cos(Z*7),1.35]});function It(C,O,Z,yt,Ct){O=Math.ceil(O*2.4);for(let oe=0;oe<O;oe++){let de=oe/(O-1),[ce,Ee]=C(de),Ue=Q[(oe*3+Ct)%9001],Re=Q[(oe*7+Ct+9)%9001],le=Q[(oe+Ct*5)%9001];m.globalAlpha=yt*(.4+.45*Ue),m.beginPath(),m.arc(ce+(Re-.5)*Z*.34,Ee+(le-.5)*Z*.34,Z*(.34+.2*Ue),0,6.3),m.fill()}}let bt=(C,O,Z)=>yt=>{let Ct=1-yt;return[Ct*Ct*C[0]+2*Ct*yt*O[0]+yt*yt*Z[0],Ct*Ct*C[1]+2*Ct*yt*O[1]+yt*yt*Z[1]]};function Lt(C,O,Z,yt,Ct,oe,de){let ce=O[0]-C[0],Ee=O[1]-C[1],Ue=Math.hypot(ce,Ee)||1,Re=[(C[0]+O[0])/2-Ee*Z,(C[1]+O[1])/2+ce*Z],le=bt(C,Re,O);if(It(ze=>le(ze*Math.min(1,yt/.75)),Math.ceil(Ue*.75*Math.min(1,yt/.75)),Ct,oe,de),yt>.75){let ze=Math.atan2(O[1]-Re[1],O[0]-Re[0]),Je=Math.max(16,Ct*7),pn=(yt-.75)/.25;for(let yn of[.62,-.55]){let Ln=O[0]-Math.cos(ze+yn)*Je*pn,Ye=O[1]-Math.sin(ze+yn)*Je*pn*1.05;It(bt(O,[(O[0]+Ln)/2+yn*3,(O[1]+Ye)/2],[Ln,Ye]),Math.ceil(Je),Ct,oe,de+50)}}}function ne(C,O){let Z=Math.min(devicePixelRatio||1,2);if((x.width!==Math.round(y*Z)||x.height!==Math.round(_*Z))&&(x.width=Math.round(y*Z),x.height=Math.round(_*Z)),m.setTransform(Z,0,0,Z,0,0),m.clearRect(0,0,y,_),C<.01||!l)return;let yt=y/_<1.06,Ct=lt(0,0,1.2),oe=lt(5.365,0,1.2),de=Math.hypot(oe[0]-Ct[0],oe[1]-Ct[1])/5.365,ce=_/27.4,Ee=yt?Xn(Math.min(y*.125,_*.075),38,84):Xn(Math.min(_*.098,y*.068),34,104);P.style.setProperty("--f",Ee+"px");let Ue=Oi||Qi?9:O-c,Re=Xn((Ue-.9)/.9),le=Xn((Ue-1.7)/.5),ze=Xn((Ue-2.5)/.5),Je=Math.max(2.6,Ee*.052);m.fillStyle="#f3efe6";let pn=lt(2.7,8.4,-6),yn=lt(9.35,-4.75,-5.2),Ln=[U.offsetWidth,U.offsetHeight],Ye=[V.offsetWidth,V.offsetHeight],tn=Math.max(y*.04,18),Me,on,Mi,Fe;if(yt)Me=[tn,Math.max(56,pn[1]-Ln[1]*.55)],Mi=[Me[0]+Ln[0]*.75,Me[1]+Ln[1]+Ee*.06],on=[y-Ye[0]-tn,lt(9,-10.2,-6)[1]],Fe=[on[0]+Ye[0]*.62,on[1]-Ee*.12];else{let es=y/2;Me=[Math.max(tn,es-14.6*ce-Ln[0]*.35),_*.265],Mi=[Me[0]+Ln[0]+Ee*.34,Me[1]+Ee*.44],on=[Math.min(y-Ye[0]-tn,es+12.2*ce),_*.585],Fe=[on[0]-Ee*.16,on[1]+Ee*.42]}if(U.style.transform=`translate(${Me[0]}px,${Me[1]}px)`,V.style.transform=`translate(${on[0]}px,${on[1]}px)`,U.style.opacity=Xn((Ue-.5)/.35),V.style.opacity=Xn((Ue-2.2)/.35),Re>0){let es=Tt.length-1;It($r=>{let ns=$r*Re*es,is=Math.min(es-1,Math.floor(ns)),hr=ns-is,sn=lt(...Tt[is]),hi=lt(...Tt[is+1]);return[sn[0]+(hi[0]-sn[0])*hr,sn[1]+(hi[1]-sn[1])*hr]},Math.ceil(17*de*Re*1.5),Je,C,11)}let Zr=lt(yt?-.9:-2.35,yt?1.75:.75,1.2);le>0&&Lt(Mi,Zr,yt?-.16:-.13,le,Je,C,300),ze>0&&Lt(Fe,yn,yt?.2:.16,ze,Je,C,700),m.globalAlpha=1}let gt={s:null,e:0,v:0,en:0,ph:0,b:0,o:null};function Ut(C,O){gt.s===null&&(gt.s=C);let Z=C-gt.s;if(gt.s=C,Oi){Es.set(gt.ph+=O*.5,.02,0,0);return}if(gt.o!=null)gt.ph=gt.o[0],gt.e=gt.o[1],gt.en=Math.abs(gt.e);else{let yt=Math.max(-45,Math.min(45,Z/Math.max(O,.004))),Ct=C>0?yt/(Math.abs(yt)+6):0;for(let de=0,ce=O/4;de<4;de++)gt.v+=((Ct-gt.e)*30-gt.v*4.2)*ce,gt.e+=gt.v*ce;let oe=Math.abs(Ct);gt.en+=(oe-gt.en)*(1-Math.exp(-O*(oe>gt.en?7:1.1))),gt.ph=(gt.ph+O*(.85+.9*gt.en)+Math.max(-1.5,Math.min(1.5,Z))*.3)%6.28318}gt.b=Math.sin(gt.ph),Es.set(gt.ph,.0255+.108*gt.en,gt.e,gt.en)}let Ot={d:null,v:0,p:0,o:null,w:0};function F(C,O){Ot.d===null&&(Ot.d=C);let Z=Math.log(Math.max(Ot.d,.3)/Math.max(C,.3))/Math.max(O,.004);Ot.d=C;let yt=(1-me(13,29,C))*me(1.2,3.6,C);if(Ot.o!=null)Ot.v=Ot.o[0],Ot.p=Ot.o[1];else{let Ct=Math.max(-1.6,Math.min(1.6,Z));Ot.v+=(Ct-Ot.v)*(1-Math.exp(-O*(Math.abs(Ct)>Math.abs(Ot.v)?6:2.2))),Ot.p=(Ot.p+O*(.35+2.3*Ot.v))%400}Ot.w=Oi?0:yt*(.14+.86*Math.min(1,Math.abs(Ot.v)/1.05)),ft.uW.value=Ot.w,ft.uWp.value=Ot.p}let vt=vi(Qt),$={f:-1,u:0,k:0,h:-1,yaw:0,pit:0,n:0},Gt=new Hn,Mt=new Hn,pt=new Oe,Yt=new H,ve=new Gn(0,0,0,"YXZ"),T=!1;function B(C,O,Z,yt){let Ct=y/_,oe=v.group.position,de=me(ts-1.2,ts-Gr.z,C),ce=Qi?1:1-Math.exp(-yt*3.2),Ee=(.4*me(1.17,1.27,O)-.8*me(1.27,1.41,O))*(Ct<1?1.5:1);$.yaw+=((-St.fx*(Ct<1?.95:.72)+Ee)*de-$.yaw)*ce,$.pit+=((St.fy*.34+.02)*de-$.pit)*ce,r.position.y+=Gr.y*de+.012*Math.sin(Z*.9)*de,r.position.x+=St.fx*.22*de+.01*Math.sin(Z*.6)*de,ve.set($.pit,$.yaw,gt.e*.01),Gt.setFromEuler(ve),r.quaternion.slerp(Gt,de),$.f>=0&&($.u=$.f);let Ue=$.f>=0?1:0;if($.k+=(Ue-$.k)*(Qi?1:1-Math.exp(-yt*3.4)),Math.abs(Ue-$.k)<.001&&($.k=Ue),$.k>0){let Re=v.mons[$.u],le=Math.tan(r.fov*Math.PI/360),ze=1-w.offsetHeight/_,Je=Math.max(Re.h/((1-ze)*.965*le),Re.w/.975/(le*Ct)),pn=Je*le*ze+(Re.h*2-Re.hh*2-(Re.w-Re.hw)*2)*.5,yn=me(0,1,$.k);Yt.copy(Re.c).add(oe).addScaledVector(Re.n,Je),Yt.addScaledVector(Re.y,-pn),pt.lookAt(Yt,Ft.copy(Re.c).add(oe).addScaledVector(Re.y,-pn),Re.y),Mt.setFromRotationMatrix(pt),r.position.lerp(Yt,yn),r.quaternion.slerp(Mt,yn);let Ln=E.scrollTop;Ln>0&&$.k>.5&&r.setViewOffset(y,_,0,Ln*yn,y,_)}}let G=(C,O)=>{if(kt<1.08)return-1;let Z=g.getBoundingClientRect(),yt=r.position,Ct=new H((C-Z.left)/y*2-1,1-(O-Z.top)/_*2,.5).unproject(r).sub(yt).normalize(),oe=-1,de=1e9;return v.mons.forEach((ce,Ee)=>{let Ue=Ft.copy(ce.c).add(v.group.position).sub(yt),Re=Ct.dot(ce.n);if(Re>-.05)return;let le=Ue.dot(ce.n)/Re;if(le<0||le>de)return;let ze=Ct.clone().multiplyScalar(le).sub(Ue);Math.abs(ze.dot(ce.x))<ce.hw*1.06&&Math.abs(ze.dot(ce.y))<ce.hh*1.06&&(oe=Ee,de=le)}),oe},q=()=>lr.lang==="es",K=()=>{let C=v.mons[$.f];if(!C)return;let O=q()?1:0,Z=Ye=>Array.isArray(Ye)?Ye[O]:Ye,yt=(Ye,tn,Me)=>{let on=document.createElement(Ye);return tn&&(on.className=tn),Me!=null&&(on.textContent=Me),on};b.textContent="";let Ct=(Ye,tn,Me)=>{let on=yt("button",tn,Ye);return on.type="button",on.onclick=Me,on},oe=()=>Ct(O?"volver al cuarto":"back to the room","vol",()=>at(-1)),de=yt("div","tira");if(b.append(de),C.id.cam!=null){de.append(yt("span","",O?"En vivo, la c\xE1mara que te vio entrar":"Live, the camera that watched you come in"),oe()),b.classList.add("corta");return}b.classList.remove("corta");let ce=p[C.id.pr],Ee=(globalThis.FICHAS||{})[ce.k]||{},Ue=yt("div","cuerpo");de.append(yt("span","",Z(ce.r)),Ct(O?"ver el proyecto":"see the project","baja",()=>E.scrollTo({top:w.offsetHeight,behavior:Oi?"auto":"smooth"})),oe()),b.append(Ue),Ue.append(yt("h2","",ce.t));let Re=yt("dl"),le=(Ye,tn)=>{tn&&Re.append(yt("dt","",Ye),yt("dd","",tn))};le(O?"Rol":"Role",Z(ce.r)),le(O?"Producci\xF3n":"Production",Z(ce.s)),le(O?"Direcci\xF3n":"Directed by",ce.d),le(O?"Herramientas":"Tools",Ee.h),le(O?"Premios":"Awards",Ee.a&&Z(Ee.a));let ze=yt("div","texto");for(let Ye of Ee[O?"es":"en"]||[O?"Todav\xEDa no hay planos para mostrar.":"No shots to show yet."])ze.append(yt("p","",Ye));let Je=yt("div","dos");Je.append(ze,Re),Ue.append(Je);for(let[Ye,tn,Me,on]of Ee.tomas||[]){let Mi=yt("figure"),Fe=document.createElement("video");Object.assign(Fe,{muted:!0,playsInline:!0,preload:"none"}),Fe.setAttribute("muted",""),Fe.setAttribute("playsinline",""),Fe._t=[Ye,Ye+tn],Fe.dataset.src="clips/"+ce.k+".mp4",Fe.style.aspectRatio=String(C.hw/C.hh),Fe.style.opacity=0,Fe.onseeked=()=>{Math.abs(Fe.currentTime-Fe._t[0])<1&&(Fe.style.opacity=1)},Fe.ontimeupdate=()=>{(Fe.currentTime>=Fe._t[1]-.06||Fe.currentTime<Fe._t[0]-.3)&&(Fe.currentTime=Fe._t[0]+.02)},Fe.onended=()=>{Fe.currentTime=Fe._t[0]+.02,Fe.play().catch(()=>{})},Fe.onclick=()=>Fe.paused?Fe.play().catch(()=>{}):Fe.pause(),Mi.append(Fe,yt("figcaption","",O?on:Me)),Ue.append(Mi),ht.observe(Fe)}for(let Ye of Ee.fotos||[]){let tn=yt("figure"),Me=new Image;Me.loading="lazy",Me.alt="",Me.src="img/"+Ye+".jpg",tn.append(Me,yt("figcaption","",O?"Detr\xE1s de c\xE1maras":"Behind the scenes")),Ue.append(tn)}let pn=v.mons.findIndex((Ye,tn)=>tn>$.f&&Ye.id.pr>=0),yn=pn<0?0:pn,Ln=yt("div","sigue");Ln.append(Ct((O?"sigue: ":"next: ")+p[v.mons[yn].id.pr].t,"sig",()=>at(yn)),oe()),Ue.append(Ln)},ht=new IntersectionObserver(C=>{for(let O of C){let Z=O.target;O.isIntersecting?(Z.src||(Z.src=Z.dataset.src+"#t="+Z._t[0],Z.onloadedmetadata=()=>{Z.currentTime=Z._t[0]+.02}),Z.play().catch(()=>{})):Z.pause()}},{root:E,rootMargin:"120px 0px",threshold:.15});function at(C){if(C!==$.f){if($.f=C,zt(C),C>=0){for(let O of b.querySelectorAll("video"))ht.unobserve(O),O.pause();K(),E.scrollTop=0,Qe=null,E.focus({preventScroll:!0})}else{for(let O of b.querySelectorAll("video"))O.pause();E.scrollTo({top:0,behavior:Oi?"auto":"smooth"})}$.h=-1,i.style.cursor=""}}let ut=null;i.addEventListener("pointerdown",C=>{ut=kt>1.05&&C.button<1?[C.clientX,C.clientY]:null}),i.addEventListener("pointerup",C=>{if(!(!ut||Math.hypot(C.clientX-ut[0],C.clientY-ut[1])>8)){if(ut=null,$.f>=0){at(-1);return}at(G(C.clientX,C.clientY))}}),i.addEventListener("pointermove",C=>{kt<1.05||C.pointerType!=="mouse"||$.f>=0||($.h=G(C.clientX,C.clientY),i.style.cursor=$.h>=0?"pointer":"")}),E.addEventListener("scroll",()=>b.classList.toggle("abajo",E.scrollTop>w.offsetHeight*.6),{passive:!0}),w.onclick=C=>{G(C.clientX,C.clientY)!==$.f&&at(-1)},addEventListener("keydown",C=>{if(!(kt<1.08||C.target.matches("input"))){if(C.key==="Escape")at(-1);else if(C.key==="ArrowRight"||C.key==="ArrowLeft"){let O=v.mons.map((yt,Ct)=>Ct),Z=O.indexOf($.f);at(O[(Z+(C.key==="ArrowRight"?1:-1)+O.length+(Z<0&&C.key==="ArrowLeft"?1:0))%O.length]),C.preventDefault()}}}),addEventListener("idioma",()=>{v.rotular(q()),$.f>=0&&K()});let wt=document.createElement("video"),xt=document.createElement("video");for(let C of[wt,xt])C.muted=C.loop=C.playsInline=!0,C.setAttribute("muted",""),C.setAttribute("playsinline",""),C.preload="auto";let dt=C=>{let O=new Er(C);return O.colorSpace=wn,O.minFilter=O.magFilter=cn,O.generateMipmaps=!1,O},Dt=null,$t=null,se=0,xe=0,De=0,he=document.createElement("canvas");he.width=96,he.height=45;let un=he.getContext("2d",{willReadFrequently:!0}),en=C=>{try{un.drawImage(C,0,0,96,45);let O=un.getImageData(0,0,96,45).data;v.U.uVr.value.forEach((Z,yt)=>{let Ct=0,oe=0,de=0,ce=0,Ee=Math.round(Z.x*96),Ue=Math.round(Z.y*45),Re=Math.round(Z.z*96),le=Math.round(Z.w*45);for(let Je=0;Je<le;Je+=2)for(let pn=0;pn<Re;pn+=2){let yn=((Ue+Je)*96+Ee+pn)*4;Ct+=(O[yn]/255)**2.2,oe+=(O[yn+1]/255)**2.2,de+=(O[yn+2]/255)**2.2,ce++}let ze=v.medida[yt];ze[0]+=(Ct/ce*1.5+.02-ze[0])*.35,ze[1]+=(oe/ce*1.5+.02-ze[1])*.35,ze[2]+=(de/ce*1.5+.02-ze[2])*.35})}catch{}},nn=new Promise(C=>new Ui().load("clips/pared.jpg",O=>{if(O.colorSpace=wn,O.generateMipmaps=!0,O.minFilter=In,!Dt){v.U.uVi.value=O;for(let Z=0;Z<14;Z++)en(O.image)}C()},void 0,C));wt.addEventListener("playing",()=>{Dt||(Dt=dt(wt),v.U.uVi.value=Dt)});function M(C,O,Z){C>Qt-24&&kt<cl-.01&&!Qi?(wt.src||(wt.src=e?"clips/pared.mp4":"clips/pared-m.mp4"),Et(),wt.paused&&!wt._p&&!tt&&(wt._p=1,wt.play().catch(()=>{}).finally(()=>setTimeout(()=>wt._p=0,1500))),Dt&&O-De>.16&&(De=O,en(wt))):wt.paused||wt.pause(),(xe&&xt._ok&&(se>.01||xt.readyState>1)?1:0)?(xt._t||(xt._t=performance.now()),se=Math.max(se,me(0,.45,(performance.now()-xt._t)/1e3))):(xt._t=0,se*=Math.exp(-Z*5)),!xe&&se<.01&&!xt.paused&&(se=0,xt.pause()),v.U.uHf.value=se,v.U.uSel.value=$.u,v.U.uSk.value=me(.22,.96,$.k)}let N={medusa:[[0,3.5],[4,12.12],[8,20.12]],outer:[[0,0],[4,4],[7.1,-.02],[11.1,3.98]],pancho:[[0,.88],[4.5,13],[8.5,18.54]],bkw:[[0,0],[5,0],[10,0]],delirio:[[0,0],[1.8,1.79],[3,-.04],[4.8,1.75],[6,-.08],[7.8,1.71],[9,-.12],[10.8,1.66]],viaje:[[0,0],[4.5,7.84],[9,12.84]],nafnaf:[[0,1],[3,15.5],[8,5]],dux:[[0,1]],iniciados:[[0,4]],virginia:[[0,0],[6.8,11.54],[9.9,7.88]]},it=(C,O)=>{let Z=N[C];if(!Z)return 0;let yt=Z[0];for(let Ct of Z)O>=Ct[0]&&(yt=Ct);return Math.min(Math.max(0,yt[1]+O-yt[0]),Math.max(0,(xt.duration||99)-.1))},tt=null,W=(C,O)=>{tt={k:C,w:O,ok:0},xt.pause(),xt.currentTime=it(C,O)},Et=()=>{if(!tt||!tt.ok||!xe)return;let C=(wt.currentTime-tt.w+18)%12-6;wt.paused||Math.abs(C)<.06||C>=0&&C<.12?(xt._ok=1,xt.play().catch(()=>{}),wt.play().catch(()=>{}),tt=null):C>0?(wt.pause(),W(tt.k,wt.currentTime)):C<-1&&W(tt.k,(wt.currentTime+.3)%12)};xt.onseeked=()=>{tt&&(tt.ok=1,Et())};function zt(C){let O=C>=0?v.mons[C]:null,Z=O&&O.id.pr>=0&&p[O.id.pr].v!=null?p[O.id.pr].k:null;xe=Z?1:0,tt=null,Z&&(se=0,v.U.uHf.value=0,xt._ok=0,xt.src="clips/"+Z+".mp4",$t||($t=dt(xt),v.U.uHd.value=$t),location.hash==="#des"&&(globalThis.__des=()=>[+xt.currentTime.toFixed(2),+it(Z,wt.currentTime).toFixed(2),xt._ok,+se.toFixed(2)]),xt.onloadeddata=()=>{xt.onloadeddata=null,W(Z,(wt.currentTime+.3)%12)},xt.load())}let Vt=e?512:256,At=e?288:144,Jt=new fn(Vt*3,At,{depthBuffer:!1}),te=new Sn(26,Vt/At,.1,160);v.U.uFe.value=Jt.texture;let jt=0,be=0;function Ne(C,O){let Z=a.rotation.x,yt=a.rotation.y,Ct=a.position.clone(),oe=a.visible,de=o.a.visible,ce=l.mesh.visible;a.rotation.set(-.03*St.fy,[.1*St.fx+.05*Math.sin(O*.4),.03*Math.sin(O*.5),.52+.06*Math.sin(O*.3)][C],0),Ft.set(2.68,-6,-8.8),Rt.copy(Ft).applyEuler(a.rotation),a.position.copy(Ft).sub(Rt),a.updateMatrixWorld(!0),te.position.set(...[[2.68,-2.6,50],[.35,-.25,12.5],[4.2,-3.2,36]][C]),te.updateMatrixWorld(),l.sort(te);let Ee=Qi||!l.busy()||be++>20;return Ee&&(be=0,a.visible=!0,o.a.visible=!1,l.mesh.visible=!0,l.U.uF.value=At/2/Math.tan(13*Math.PI/180),l.U.uView.value.set(Vt,At),Jt.viewport.set(C*Vt,0,Vt,At),Jt.scissor.set(C*Vt,0,Vt,At),Jt.scissorTest=!0,n.setRenderTarget(Jt),n.render(s,te),n.setRenderTarget(null)),a.rotation.set(Z,yt,0),a.position.copy(Ct),a.updateMatrixWorld(!0),a.visible=oe,o.a.visible=de,l.mesh.visible=ce,Ee}function Ze(C){if(Qi){for(let O=0;O<3;O++)Ne(O,C);return}$.n++%5||Ne(jt,C)&&(jt=(jt+1)%3)}function He(C,O,Z){let yt=y/_,Ct=yt<1.06,oe=1-Math.exp(-Z*6),de=1-Math.exp(-Z*2.2),ce=St.seen?St.x:Math.sin(O*.31)*.45,Ee=St.seen?St.y:.18*Math.sin(O*.23+1);St.gx+=(ce-St.gx)*oe,St.gy+=(Ee-St.gy)*oe,St.fx+=(ce-St.fx)*de,St.fy+=(Ee-St.fy)*de;let Ue=me(.03,.22,C),Re=1-Ue,le=0,ze=l?me(0,1.4,O-c):0;J(Z);let Je=0,pn=0;for(let sn of qt)Je+=sn.d.y,pn+=sn.d.x;let yn=(St.fx*.1+R+pn*.012)*Re,Ln=(-St.fy*.045+ie-Je*.01)*Re;a.rotation.set(Ln,yn,0),Ft.set(2.68,-6,-8.8),Rt.copy(Ft).applyEuler(a.rotation),a.position.copy(Ft).sub(Rt);let Ye=Math.tan(13*Math.PI/180),tn=Math.max((Ct?37:27.5)/2/Ye,(Ct?21.5:24)/2/Ye/yt);le=C0(C,tn);let Me=.26-le;Ut(le,Z),F(Me,Z);let on=me(3,9,le)*(1-me(Qt-14,Qt-6,le));if(le<0){let sn=Me/tn,hi=Math.pow(sn,1.5)*me(2,9,Me),Un=me(tn*.12,tn*.9,Me);r.position.set(uh[0]*hi,uh[1]*hi+(Ct?-4.6:0)*hi,1.1-le),r.up.set(0,1,0),r.rotation.set(0,0,0),r.setViewOffset(y,_,0,(Ct?0:_*-.015)*Un,y,_)}else{let sn=vi(le),hi=vi(Math.min(le+2.6,Qt+4));le>Qt+3.5&&sn[0].copy(vt[0]).addScaledVector(vt[1],le-Qt);let Un=me(4,8,le)*(1-me(Qt-9,Qt-3,le));r.position.copy(sn[0]).addScaledVector(sn[2],St.fx*.16*Un+.05*Math.sin(O*.6)*Un).addScaledVector(sn[3],St.fy*.12*Un+.04*Math.sin(O*.83)*Un);let Cs=hi[0].clone().addScaledVector(sn[2],St.fx*.32*Un).addScaledVector(sn[3],St.fy*.22*Un);le>Qt&&Cs.copy(sn[0]).addScaledVector(sn[1],3),r.up.copy(sn[3]).applyAxisAngle(sn[1],Math.sin(le*.16)*.32*me(4,10,le)*(1-me(Qt-14,Qt-4,le))+gt.e*.027*on),r.lookAt(Cs),r.clearViewOffset(),le>Qt+2?B(le,C,O,Z):($.f=-1,$.k=0)}r.aspect=yt,r.fov=As(26,Ct?78:As(66,60,me(ts-1,ts+2.2,le)),me(-1.2,6,-Me))+(gt.e*4+gt.b*(.18+.66*gt.en))*on,r.updateProjectionMatrix(),r.updateMatrixWorld(),a.updateMatrixWorld();let Mi=1-me(1.9,9,Me);ft.uK.value=Mi,ft.uAll.value=1-me(1.2,2.2,Me),o.U.uT.value=O,o.U.uPupil.value=As(.165,.46,1-me(.45,4.5,Me)),o.a.position.y=-.035*me(1.2,3.5,Me),u.U.uDim.value=1-me(.5,8.5,Me),o.U.uNear.value=1-me(.35,2.2,Me),o.U.uFade.value=0,o.U.uLight.value=1,a.visible=Me>-.12&&!!l,u.group.visible=Me<8.6&&le<ts+.4,v.group.visible=le>Qt-26;let Fe=me(Qt+3.2,ts+1.5,le);(gt.o==null||!T)&&ah(me(Qt-11,Qt+3,le)),v.group.visible&&(M(le,O,Z),v.update(O,Fe,$.f,$.h));let Zr=le>Qt+3.2?v.L:u.L;l&&(l.U.uF.value=_*z/2/Math.tan(r.fov*Math.PI/360),l.U.uView.value.set(y*z,_*z),l.mesh.visible=Me>1.15,l.mesh.visible&&l.sort(r));let es=new H(St.fx*.8,St.fy*.7,.5).unproject(r).sub(r.position).normalize();u.U.uDir.value.copy(es),u.U.uHead.value=me(-1.6,1.6,-Me)*As(1,.5,me(.88,.95,C))*(1+2.3*me(.74,.83,C)),u.update(Math.max(le,0),O,Oi||Me>-2),l&&le>Qt-6&&Ze(O);let $r=(u.group.visible||v.group.visible)&&u.U.uDim.value>.002,ns=d.U;if(ns.uT.value=O,ns.uZ.value=u.U.uZ.value,ns.uDim.value=u.U.uDim.value,ns.uMb.value=Oi?0:Math.min(.022,Math.abs(gt.e)*.022)*on+.002,u.lp.copy(r.position).addScaledVector(Ft.set(1,0,0).applyQuaternion(r.quaternion),.42).addScaledVector(Ft.set(0,1,0).applyQuaternion(r.quaternion),.5),l&&Me<31&&Me>-5){let sn=l.mesh.visible;l.mesh.visible=!1,o.a.visible=!0;let hi=Math.tan(r.fov*Math.PI/360);Ft.set(0,0,1.1).applyMatrix4(a.matrixWorld).project(r);let Un=null;if(Me>1.3){let ko=o.U.uPupil.value*1.35/hi/Me+.06,dl=ko/yt;Un=[(Ft.x-dl)*.5+.5,(Ft.y-ko)*.5+.5,(Ft.x+dl)*.5+.5,(Ft.y+ko)*.5+.5].map(dh=>Xn(dh)),(Un[2]-Un[0])*(Un[3]-Un[1])>.85&&(Un=null)}$r&&(d.render(n,h,r,nt,Zr,le,Un),n.autoClear=!1,n.clearDepth()),n.setRenderTarget(nt),n.render(s,r),n.autoClear=!0,o.a.visible=!1,l.mesh.visible=sn;let Cs=Me<8.5,fl=Cs?X:ct;ft.tS.value=fl.texture,ft.uLs.value=Cs?1:0,sn&&(Cs&&(l.U.uF.value*=.5,l.U.uView.value.multiplyScalar(.5)),n.setRenderTarget(fl),n.render(s,r)),n.setRenderTarget(null),j.copy(a.matrixWorld).invert().multiply(r.matrixWorld).multiply(r.projectionMatrixInverse),ft.uM.value.copy(j),ft.uPx.value=1/Math.tan(r.fov*Math.PI/360)/Math.max(Me,.2),ft.uAsp.value=yt,ft.uZ.value=(1-me(.4,2.6,Me))*(1-me(.1,2.6,-Me))*.38,ft.uB.value=(1-me(4.5,19,Me))*me(.15,.75,Me),ft.uPu.value=o.U.uPupil.value,ft.uH.value=_*z,ft.uT.value=O,Ft.set(0,0,1.1).applyMatrix4(a.matrixWorld).project(r),ft.uC.value.set(Ft.x,Ft.y),n.render(ot,Y)}else $r?d.render(n,h,r,null,Zr,le):(o.a.visible=Mi>0,n.render(s,r));i.style.opacity=l?ze:0;let is=1-me(.012,.07,C);P.style.opacity=is,P.style.visibility=is<.02?"hidden":"visible",ne(is,O);let hr=me(.06,.1,C);A.style.opacity=hr,A.style.visibility=hr>.02?"visible":"hidden",f[0].style.opacity=me(.43,.47,C)*(1-me(.56,.6,C)),f[1].style.opacity=me(.64,.68,C)*(1-me(.78,.82,C)),f[2].style.opacity=me(1.13,1.19,C)*(1-me(1.36,1.41,C))*(1-$.k),E.style.opacity=me(.55,1,$.k),D.style.opacity=1-me(.3,.8,$.k),D.style.visibility=$.k>.8?"hidden":"visible",E.style.visibility=$.k>.5?"visible":"hidden",E.style.pointerEvents=$.f>=0?"auto":"none",Yn(C)}let Wt=null,Kt,_t,Bt,ye,We=Cn("son"),$e=Cn("vol");function Yn(C){if(!Wt)return;let O=me(.2,.45,C),Z=1-me(1.41,1.46,C),yt=Wt.currentTime;_t.frequency.setTargetAtTime(As(90,420,O)+520*Ot.w+me(.8,.95,C)*(1-me(1,1.12,C))*700+O*gt.en*220*(.7-.2*gt.b),yt,.12),Bt.gain.setTargetAtTime(.03*O*Z,yt,.2),ye.gain.setTargetAtTime((.012*O+.05*me(.82,.95,C)*(1-.8*me(1,1.12,C))+.014*O*gt.en*(.6-.25*gt.b)+.055*Ot.w)*Z,yt,.12),Kt.gain.setTargetAtTime(We.getAttribute("aria-pressed")==="true"?$e.value/100*.8*(.35+.65*Z):0,yt,.15)}We.onclick=()=>{let C=We.getAttribute("aria-pressed")!=="true";if(We.setAttribute("aria-pressed",C),$e.hidden=!C,We.dataset.on=C?1:0,Bn(),C&&!Wt)try{Wt=new(window.AudioContext||window.webkitAudioContext),Kt=Wt.createGain(),Kt.gain.value=0,Kt.connect(Wt.destination);let O=Wt.createBuffer(1,Wt.sampleRate*4,Wt.sampleRate),Z=O.getChannelData(0),yt=0;for(let ce=0;ce<Z.length;ce++)yt=.98*yt+.02*(Math.random()*2-1),Z[ce]=yt*6;let Ct=ce=>{let Ee=Wt.createBufferSource();return Ee.buffer=O,Ee.loop=!0,Ee.playbackRate.value=ce,Ee.start(),Ee};_t=Wt.createBiquadFilter(),_t.type="lowpass",_t.frequency.value=90;let oe=Wt.createGain();oe.gain.value=.3,Ct(.6).connect(_t).connect(oe).connect(Kt);let de=Wt.createBiquadFilter();de.type="highpass",de.frequency.value=2600,ye=Wt.createGain(),ye.gain.value=0,Ct(3).connect(de).connect(ye).connect(Kt),Bt=Wt.createGain(),Bt.gain.value=0,[60,120,180.5].forEach((ce,Ee)=>{let Ue=Wt.createOscillator(),Re=Wt.createGain();Ue.frequency.value=ce,Re.gain.value=[1,.5,.2][Ee],Ue.connect(Re).connect(Bt),Ue.start()}),Bt.connect(Kt)}catch{Wt=null}else Wt&&Wt.resume()},u.ev.on=(C,O)=>{if(!Wt||We.getAttribute("aria-pressed")!=="true")return;let Z=Wt.currentTime+.01,yt=.55/(1+C*.45),Ct=Wt.createOscillator(),oe=Wt.createGain(),de=Wt.createBufferSource(),ce=Wt.createBiquadFilter(),Ee=Wt.createGain(),Ue=Wt.createGain(),Re=Wt.createBuffer(1,Wt.sampleRate*.6|0,Wt.sampleRate),le=Re.getChannelData(0);for(let ze=0,Je=0;ze<le.length;ze++)Math.random()<.02&&(Je=Math.random()*2-1),Je*=.93,le[ze]=Je+(Math.random()*2-1)*.25;de.buffer=Re,ce.type="bandpass",ce.frequency.value=3200,ce.Q.value=.6,Ct.type="sawtooth",Ct.frequency.value=118,Ue.gain.value=.16,oe.gain.setValueAtTime(0,Z);for(let[ze,Je,pn]of O)oe.gain.setTargetAtTime(yt*pn,Z+ze,.004),oe.gain.setTargetAtTime(yt*.05,Z+ze+Je,.03);oe.gain.setTargetAtTime(0,Z+.5,.05),de.connect(ce).connect(Ee).connect(oe),Ct.connect(Ue).connect(oe),oe.connect(Kt),de.start(Z),Ct.start(Z),de.stop(Z+.6),Ct.stop(Z+.6)};function Xe(C){if(!Wt||We.getAttribute("aria-pressed")!=="true"||C<.6)return;let O=Wt.currentTime,Z=Wt.createOscillator(),yt=Wt.createGain(),Ct=Wt.createOscillator(),oe=Wt.createGain();Z.type="triangle",Z.frequency.setValueAtTime(210,O),Z.frequency.exponentialRampToValueAtTime(95,O+.5),Ct.frequency.value=13,oe.gain.setValueAtTime(34,O),oe.gain.linearRampToValueAtTime(0,O+.55),Ct.connect(oe).connect(Z.frequency),yt.gain.setValueAtTime(1e-4,O),yt.gain.linearRampToValueAtTime(Math.min(.5,C*.07),O+.02),yt.gain.exponentialRampToValueAtTime(5e-4,O+.6),Z.connect(yt).connect(Kt),Z.start(),Ct.start(),Z.stop(O+.65),Ct.stop(O+.65)}let Bn=()=>{We.textContent=We.dataset[(We.dataset.on==="1"?"off":"on")+lr.lang]||We.textContent};addEventListener("idioma",Bn);let Qe=null;["wheel","touchstart","keydown"].forEach(C=>addEventListener(C,()=>Qe=null,{passive:!0})),Cn("entrar").onclick=()=>{let C=S.offsetHeight-innerHeight,Z=S.getBoundingClientRect().top+scrollY+C*1.2/cl;if(Oi){scrollTo(0,Z);return}Qe={t:0,from:scrollY,to:Z}},Pt(),new ResizeObserver(Pt).observe(g);let dn=0,_n=C=>{C.U.uG=Zt,C.U.uD=Se,C.mesh.material.uniforms.uG=Zt,C.mesh.material.uniforms.uD=Se,a.add(C.mesh);let O=l;l=C,O&&(a.remove(O.mesh),O.dispose())},ur={lo:7588437,hi:20860888},_i=C=>O=>{L.firstElementChild.style.width=Xn(O/ur[C])*100+"%"},Xr=()=>new Promise(C=>requestAnimationFrame(C));async function ul(){try{let C=new fi,O=new ni(2,2);for(let de of d.mats)C.add(new Le(O,de));r.updateMatrixWorld(),await Promise.all([n.compileAsync(h,r),n.compileAsync(s,r),n.compileAsync(C,Y),n.compileAsync(ot,Y),u.tx.ok,nn]);for(let de of u.tx.t)n.initTexture(de),await Xr();let Z=new Sn(66,y/_,.02,160),yt=vi(1.2);Z.position.copy(yt[0]),Z.up.copy(yt[3]),Z.lookAt(vi(4)[0]),Z.updateProjectionMatrix(),Z.updateMatrixWorld(),u.update(1.2,0,!0),u.U.uDim.value=1,d.render(n,h,Z,nt,u.L,1.2),await Xr(),v.group.visible=!0,u.group.visible=!1,v.update(0,1,-1,-1),Z.position.copy(v.group.position).add(Gr),Z.rotation.set(0,0,0),Z.updateMatrixWorld(),d.render(n,h,Z,nt,v.L,99),u.group.visible=!0,n.setRenderTarget(null),await Xr();let Ct=o.a.visible;o.a.visible=!0,r.position.set(0,0,6),r.updateMatrixWorld(),n.setRenderTarget(nt),n.render(s,r),o.a.visible=Ct,await Xr();let oe=new fn(16,16);for(let de of[ct,X])n.setRenderTarget(de),n.clear(),ft.tS.value=de.texture,n.setRenderTarget(oe),n.render(ot,Y);n.setRenderTarget(null),oe.dispose(),O.dispose()}catch(C){console.error(C),n.setRenderTarget(null)}}if(Qi){window.__warm=ul,window.__tx=()=>u.tx.n,window.__load=async C=>{await document.fonts.load("60px Mano"),await document.fonts.load("600 24px Archivo"),v.rotular(q()),await nn;let O=await zo("head_"+C+".png",()=>{});return _n(O),r.position.set(0,0,60),r.updateMatrixWorld(),a.updateMatrixWorld(!0),O.sort(r),await O.first,c=-99,O.n},window.__draw=(C,O,Z={})=>{if(kt=C,Z.pull){let yt=qt[0];yt.g.set(...Z.pull[0],2.3),yt.d.set(...Z.pull[1]),yt.to.copy(yt.d),yt.v.set(0,0,0),yt.on=!0}else qt[0].d.set(0,0,0);return Z.yaw!=null&&(R=Z.yaw),Z.look!=null&&(ol(Z.look),T=!0),$.f=Z.f??-1,$.f>=0&&K(),gt.o=Z.br||[0,0],u.ev.f=Z.z,Ot.o=Z.w||[0,0],Z.m&&(St.seen=!0,St.x=St.fx=St.gx=Z.m[0],St.y=St.fy=St.gy=Z.m[1]),He(C,O,1e-4),{tris:n.info.render.triangles}},lr.classList.add("listo");return}let Vo=performance.now(),yi=0,Yr=[];function hl(C){requestAnimationFrame(hl);let O=(C-Vo)/1e3;Vo=C;let Z=Math.min(O,.05);if(S.getBoundingClientRect().bottom<=0){Wt&&Kt.gain.setTargetAtTime(0,Wt.currentTime,.2);return}if(dn+=Z,Qe){Qe.t+=Math.min(O,.2)/21;let Ct=Xn(Qe.t);scrollTo(0,As(Qe.from,Qe.to,As(Ct,me(0,1,Ct),.22))),Ct>=1&&(Qe=null)}let yt=S.getBoundingClientRect();if(kt=Xn(-yt.top/Math.max(1,yt.height-innerHeight))*cl,yi+=(kt-yi)*(1-Math.exp(-Z*(Oi?60:8))),Math.abs(kt-yi)<1e-5&&(yi=kt),$.k>.99&&E.scrollTop>_*1.05){wt.paused||wt.pause(),xt.paused||xt.pause();return}if(xe&&xt._ok&&xt.paused&&$.f>=0&&xt.play().catch(()=>{}),He(yi,dn,Z),$.f>=0&&$.k>.995&&z<1&&(z=1,Pt()),O<.2&&Yr.push(O),Yr.length>=50){let Ct=Yr.sort((de,ce)=>de-ce)[25];Yr.length=0;let oe=$.k>.99?1:.75;Ct>.03&&z>oe?(z=Math.max(oe,z*.85),Pt()):Ct<.0175&&z<I&&!l.low&&yi<.02&&!Qe&&(z=Math.min(I,z*1.12),Pt()),Ct>.03&&(l.low=!0)}}let hh=document.fonts?Promise.all([document.fonts.load("60px Mano"),document.fonts.load("600 24px Archivo")]).catch(()=>{}):0;Promise.resolve(hh).then(()=>v.rotular(q()));let fh=ul();try{let C=await zo("head_lo.png",_i("lo"));await Promise.race([fh,new Promise(O=>setTimeout(O,7e3))]),_n(C)}catch(C){console.error(C),lr.classList.add("no3d");return}if(requestAnimationFrame(C=>{Vo=C,hl(C)}),await l.first,c=dn,L.hidden=!0,lr.classList.add("listo"),e&&!(navigator.connection&&navigator.connection.saveData))try{let C=await zo("head_hi.png",null,n);for(;yi>.02&&yi<.26||Qe&&yi<.26;)await new Promise(O=>setTimeout(O,200));C.mesh.visible=!1,C.mesh.material.uniforms.uG=Zt,C.mesh.material.uniforms.uD=Se,a.add(C.mesh),a.updateMatrixWorld(!0),C.sort(r),await C.first,C.mesh.visible=!0,_n(C)}catch(C){console.error(C)}}R0().catch(i=>{console.error(i),lr.classList.add("no3d","listo")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
